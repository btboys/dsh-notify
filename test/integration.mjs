/**
 * Integration test: load the notify plugin on a host-like context and verify
 * the /dsh-notify RPC channel serves the configuration — the primary surface
 * for the Web "通知" settings page.
 *
 * The channel is a `webServer` prefix route (NOT `connection.rpc.handle()`,
 * which a third-party plugin cannot use: its registry captures the Connection
 * service's own context as owner, and that fiber does not inject `webServer`).
 *
 * Two host generations are covered, because registration must work on both:
 *   - DSH >= 0.3.0 removes `connection.requestRejection`; admission is declared
 *     on the route (`auth: 'required'`) and the host passes the admitted Peer to
 *     the handler. Requiring `requestRejection` here is exactly the regression
 *     that left the settings page loading forever on 0.3.0 (the mount returned
 *     early and no route was ever registered).
 *   - DSH < 0.3.0 has no route-level admission, so the handler keeps the inline
 *     `requestRejection` fence.
 *
 * Each generation's route is captured and driven with a real request/response
 * pair to exercise the whole wire path: path parsing → JSON envelope → endpoint
 * dispatch → response envelope.
 */

import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Context } from '@deepseek-ai/cordis'
import notifyPlugin, { NOTIFY_RPC_CHANNEL, NOTIFY_ENDPOINTS } from '../lib/index.js'

/** One buffered node:http request built from a JSON envelope. */
function makeRequest(endpoint, message) {
  const body = Buffer.from(JSON.stringify(message))
  return {
    method: 'POST',
    url: `${NOTIFY_RPC_CHANNEL}/${endpoint}`,
    headers: { 'content-type': 'application/json', 'content-length': String(body.byteLength) },
    async *[Symbol.asyncIterator]() { yield body },
    destroy() {},
  }
}

/** Capture status/headers/body written by the route handler. */
function makeResponse() {
  const res = {
    statusCode: null,
    headers: null,
    body: '',
    writableEnded: false,
    writeHead(code, headers) {
      res.statusCode = code
      res.headers = headers ?? null
      return res
    },
    end(chunk) {
      res.writableEnded = true
      if (chunk !== undefined) res.body += String(chunk)
      return res
    },
    on() { return res },
  }
  return res
}

/** The admitted Peer a 0.3.0 host hands to an `auth: 'required'` route. */
const ADMITTED_PEER = Object.freeze({ id: 'peer-1' })

/**
 * Call the captured route the way the host web server does.
 *
 * `peer` is a rest argument so an explicit `undefined` (a host that admitted no
 * Peer) is distinguishable from "caller did not care" — a default parameter
 * would silently substitute the admitted Peer.
 */
async function callRoute(route, endpoint, message, request = makeRequest(endpoint, message), ...peerArg) {
  const res = makeResponse()
  const peer = peerArg.length === 0 ? ADMITTED_PEER : peerArg[0]
  await route.handler(request, res, peer)
  return res
}

async function run() {
  console.log('🔍 Integration test: notify plugin RPC config channel\n')

  // Isolate the plugin's config persistence into a throwaway DSH_HOME.
  const home = mkdtempSync(join(tmpdir(), 'dsh-notify-integration-'))
  process.env.DSH_HOME = home

  let route = null
  const fenced = []
  const ctx = new Context()
  // DSH >= 0.3.0 shape: Connection exposes no `requestRejection` at all.
  ctx.provide('connection', {})
  ctx.provide('webServer', {
    register: (registered) => { route = registered; return () => { route = null } },
  })

  await ctx.plugin(notifyPlugin, {
    enabled: true,
    channels: {
      system: { enabled: true, sound: true },
      wecom: { enabled: false, webhookUrl: '' },
    },
    titlePrefix: '[DSH]',
  })
  console.log('✓ Notify plugin mounted')
  if (route === null) {
    console.error('✗ /dsh-notify route was NOT registered')
    process.exitCode = 1
    return
  }
  if (route.kind !== 'prefix' || route.path !== NOTIFY_RPC_CHANNEL) {
    console.error(`✗ route shape wrong: ${route.kind} ${route.path}`)
    process.exitCode = 1
    return
  }
  // Admission must be declared on the route; without it a 0.3.0 host would keep
  // the default (still `required`) but the declaration is the documented
  // contract and what makes the Peer reach the handler.
  if (route.auth !== 'required') {
    console.error(`✗ route must declare auth: 'required', got ${String(route.auth)}`)
    process.exitCode = 1
    return
  }
  console.log(`✓ route registered: prefix ${route.path}`)
  console.log("✓ route declares auth: 'required'")

  // A 0.3.0 handler that receives no admitted Peer must refuse before dispatch:
  // the bridge must never serve an unresolved admission.
  const unadmittedMessage = { type: 'client-request', rpcId: 'x', method: NOTIFY_ENDPOINTS.configGet, payload: {} }
  const unadmittedRes = await callRoute(
    route,
    NOTIFY_ENDPOINTS.configGet,
    unadmittedMessage,
    makeRequest(NOTIFY_ENDPOINTS.configGet, unadmittedMessage),
    undefined,
  )
  if (unadmittedRes.statusCode !== 401 || unadmittedRes.body !== 'unauthorized') {
    console.error(`✗ missing Peer must answer 401: ${unadmittedRes.statusCode} ${JSON.stringify(unadmittedRes.body)}`)
    process.exitCode = 1
    return
  }
  console.log('✓ missing admitted Peer answers 401 before dispatch')

  // Legacy (< 0.3.0) host: the inline requestRejection fence still applies.
  const fenceCtx = new Context()
  let fencedRoute = null
  fenceCtx.provide('connection', { requestRejection: (req) => { fenced.push(req); return 401 } })
  fenceCtx.provide('webServer', { register: (registered) => { fencedRoute = registered; return () => {} } })
  await fenceCtx.plugin(notifyPlugin, { enabled: true })
  if (fencedRoute === null) {
    console.error('✗ a legacy host (no route-level admission) must still register the route')
    process.exitCode = 1
    return
  }
  const fenceRes = makeResponse()
  await fencedRoute.handler(
    makeRequest(NOTIFY_ENDPOINTS.configGet, { type: 'client-request', rpcId: 'x', method: NOTIFY_ENDPOINTS.configGet, payload: {} }),
    fenceRes,
    undefined,
  )
  if (fenceRes.statusCode !== 401 || fenceRes.body !== 'unauthorized') {
    console.error(`✗ fence not applied: ${fenceRes.statusCode} ${JSON.stringify(fenceRes.body)}`)
    process.exitCode = 1
    return
  }
  if (fenced.length !== 1) {
    console.error('✗ the legacy route must consult connection.requestRejection')
    process.exitCode = 1
    return
  }
  console.log('✓ requestRejection fence answers 401 before dispatch')
  await fenceCtx.fiber.dispose()

  // DSH 0.2.x host: no route-level `auth`, no Peer, but requestRejection admits
  // the request. The extra `auth` key is inert there — 0.2.x matches only
  // (kind, path) — so the request must reach the bridge normally. This pins the
  // backwards-compatibility claim for the 0.2.2.x → 0.3.x upgrade path.
  const legacyAdmitCtx = new Context()
  let legacyAdmitRoute = null
  legacyAdmitCtx.provide('connection', { requestRejection: () => undefined })
  legacyAdmitCtx.provide('webServer', { register: (registered) => { legacyAdmitRoute = registered; return () => {} } })
  await legacyAdmitCtx.plugin(notifyPlugin, { enabled: true, titlePrefix: '[OLD]' })
  if (legacyAdmitRoute === null) {
    console.error('✗ a 0.2.x host must register the route')
    process.exitCode = 1
    return
  }
  const legacyAdmitRes = await callRoute(
    legacyAdmitRoute,
    NOTIFY_ENDPOINTS.configGet,
    { type: 'client-request', rpcId: 'old-1', method: NOTIFY_ENDPOINTS.configGet, payload: {} },
    makeRequest(NOTIFY_ENDPOINTS.configGet, { type: 'client-request', rpcId: 'old-1', method: NOTIFY_ENDPOINTS.configGet, payload: {} }),
    undefined,
  )
  const legacyAdmitBody = JSON.parse(legacyAdmitRes.body)
  if (legacyAdmitRes.statusCode !== 200 || legacyAdmitBody.result?.ok !== true) {
    console.error(`✗ a 0.2.x host must be served normally: ${legacyAdmitRes.statusCode} ${legacyAdmitRes.body}`)
    process.exitCode = 1
    return
  }
  console.log('✓ 0.2.x host (admitted, no Peer) still served')
  await legacyAdmitCtx.fiber.dispose()

  // config.get returns the effective config through the wire envelope.
  const getRes = await callRoute(route, NOTIFY_ENDPOINTS.configGet, {
    type: 'client-request', rpcId: 'rpc-1', method: NOTIFY_ENDPOINTS.configGet, payload: {},
  })
  if (getRes.statusCode !== 200 || getRes.headers?.['content-type'] !== 'application/json') {
    console.error(`✗ configGet response not JSON: ${getRes.statusCode}`)
    process.exitCode = 1
    return
  }
  const getBody = JSON.parse(getRes.body)
  console.log('  configGet ok:', getBody.result.ok, '| titlePrefix:', getBody.result.value?.titlePrefix)
  if (getBody.type !== 'server-response' || getBody.rpcId !== 'rpc-1') {
    console.error('✗ response envelope malformed')
    process.exitCode = 1
    return
  }
  if (!getBody.result.ok || getBody.result.value?.titlePrefix !== '[DSH]') {
    console.error('✗ configGet returned unexpected config')
    process.exitCode = 1
    return
  }
  console.log('✓ configGet works')

  // config.set applies and returns the updated config.
  const setRes = await callRoute(route, NOTIFY_ENDPOINTS.configSet, {
    type: 'client-request', rpcId: 'rpc-2', method: NOTIFY_ENDPOINTS.configSet, payload: { titlePrefix: '[WEB]' },
  })
  const setBody = JSON.parse(setRes.body)
  console.log('  configSet titlePrefix:', setBody.result.value?.titlePrefix)
  if (!setBody.result.ok || setBody.result.value?.titlePrefix !== '[WEB]') {
    console.error('✗ configSet did not apply')
    process.exitCode = 1
    return
  }
  const config = ctx.notify.getConfig()
  console.log('  service titlePrefix after update:', config.titlePrefix)
  if (config.titlePrefix !== '[WEB]') {
    console.error('✗ Plugin did not apply config from RPC write')
    process.exitCode = 1
    return
  }
  console.log('✓ configSet reconfigures the running service')

  // A method/endpoint mismatch is refused without touching the service.
  const mismatch = await callRoute(route, NOTIFY_ENDPOINTS.configGet, {
    type: 'client-request', rpcId: 'rpc-3', method: 'notify.other', payload: {},
  })
  const mismatchBody = JSON.parse(mismatch.body)
  if (mismatchBody.result.ok || mismatchBody.result.error?.code !== 'gateway/bad-request') {
    console.error('✗ mismatched method was not refused')
    process.exitCode = 1
    return
  }
  console.log('✓ method/endpoint mismatch refused')

  // A non-POST method on the channel path is a 404, like the built-in channels.
  const wrongMethod = await callRoute(route, NOTIFY_ENDPOINTS.configGet, {}, {
    ...makeRequest(NOTIFY_ENDPOINTS.configGet, {}), method: 'GET',
  })
  if (wrongMethod.statusCode !== 404) {
    console.error(`✗ non-POST should 404, got ${wrongMethod.statusCode}`)
    process.exitCode = 1
    return
  }
  console.log('✓ non-POST requests 404')

  await ctx.fiber.dispose()
  if (route !== null) {
    console.error('✗ disposing the plugin must remove the route')
    process.exitCode = 1
    return
  }
  console.log('✓ route removed with the plugin fiber')

  // Regression: the pre-1.4.5 channel called `connection.rpc.handle(...)`, whose
  // registry makes the Connection service's own context the route owner and then
  // reads `owner.webServer` — a throw that aborted the WHOLE plugin activation
  // (`1 entry did not activate notify: cannot get property "webServer" without
  // inject`). A host that still exposes that face must not break activation.
  const legacyCtx = new Context()
  let legacyRoute = null
  let legacyCalls = 0
  legacyCtx.provide('connection', {
    requestRejection: () => undefined,
    rpc: {
      handle: () => {
        legacyCalls += 1
        throw new Error('cannot get property "webServer" without inject')
      },
    },
  })
  legacyCtx.provide('webServer', { register: (registered) => { legacyRoute = registered; return () => {} } })
  let activationError = null
  try {
    await legacyCtx.plugin(notifyPlugin, { enabled: true })
  } catch (error) {
    activationError = error
  }
  if (activationError !== null) {
    console.error(`✗ activation must not fail on a legacy connection.rpc face: ${activationError.message}`)
    process.exitCode = 1
    return
  }
  if (legacyCalls !== 0) {
    console.error('✗ the plugin must not call connection.rpc.handle')
    process.exitCode = 1
    return
  }
  if (legacyRoute === null) {
    console.error('✗ the plugin must still register its own route')
    process.exitCode = 1
    return
  }
  const legacyService = legacyCtx.notify
  if (legacyService === undefined) {
    console.error('✗ the notify service must be published after activation')
    process.exitCode = 1
    return
  }
  console.log('✓ legacy connection.rpc.handle is neither called nor fatal')
  await legacyCtx.fiber.dispose()

  rmSync(home, { recursive: true, force: true })
  console.log('\n✅ Integration test passed')
}

run().catch((error) => {
  console.error('❌ Integration test failed:', error)
  process.exit(1)
})
