window.__ModuleLoader__.load({ id: "dsh-notify-plugin", factory: (require) => {


		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region \0rolldown/runtime.js
		var __create = Object.create;
		var __defProp = Object.defineProperty;
		var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
		var __getOwnPropNames = Object.getOwnPropertyNames;
		var __getProtoOf = Object.getPrototypeOf;
		var __hasOwnProp = Object.prototype.hasOwnProperty;
		var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod), cb = null), mod.exports);
		var __copyProps = (to, from, except, desc) => {
			if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
				key = keys[i];
				if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
					get: ((k) => from[k]).bind(null, key),
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
				});
			}
			return to;
		};
		var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
			value: mod,
			enumerable: true
		}) : target, mod));
		//#endregion
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region node_modules/qrcode/lib/can-promise.js
		var require_can_promise = /* @__PURE__ */ __commonJSMin(((exports, module) => {
			module.exports = function() {
				return typeof Promise === "function" && Promise.prototype && Promise.prototype.then;
			};
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/utils.js
		var require_utils$1 = /* @__PURE__ */ __commonJSMin(((exports) => {
			let toSJISFunction;
			const CODEWORDS_COUNT = [
				0,
				26,
				44,
				70,
				100,
				134,
				172,
				196,
				242,
				292,
				346,
				404,
				466,
				532,
				581,
				655,
				733,
				815,
				901,
				991,
				1085,
				1156,
				1258,
				1364,
				1474,
				1588,
				1706,
				1828,
				1921,
				2051,
				2185,
				2323,
				2465,
				2611,
				2761,
				2876,
				3034,
				3196,
				3362,
				3532,
				3706
			];
			/**
			* Returns the QR Code size for the specified version
			*
			* @param  {Number} version QR Code version
			* @return {Number}         size of QR code
			*/
			exports.getSymbolSize = function getSymbolSize(version) {
				if (!version) throw new Error("\"version\" cannot be null or undefined");
				if (version < 1 || version > 40) throw new Error("\"version\" should be in range from 1 to 40");
				return version * 4 + 17;
			};
			/**
			* Returns the total number of codewords used to store data and EC information.
			*
			* @param  {Number} version QR Code version
			* @return {Number}         Data length in bits
			*/
			exports.getSymbolTotalCodewords = function getSymbolTotalCodewords(version) {
				return CODEWORDS_COUNT[version];
			};
			/**
			* Encode data with Bose-Chaudhuri-Hocquenghem
			*
			* @param  {Number} data Value to encode
			* @return {Number}      Encoded value
			*/
			exports.getBCHDigit = function(data) {
				let digit = 0;
				while (data !== 0) {
					digit++;
					data >>>= 1;
				}
				return digit;
			};
			exports.setToSJISFunction = function setToSJISFunction(f) {
				if (typeof f !== "function") throw new Error("\"toSJISFunc\" is not a valid function.");
				toSJISFunction = f;
			};
			exports.isKanjiModeEnabled = function() {
				return typeof toSJISFunction !== "undefined";
			};
			exports.toSJIS = function toSJIS(kanji) {
				return toSJISFunction(kanji);
			};
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/error-correction-level.js
		var require_error_correction_level = /* @__PURE__ */ __commonJSMin(((exports) => {
			exports.L = { bit: 1 };
			exports.M = { bit: 0 };
			exports.Q = { bit: 3 };
			exports.H = { bit: 2 };
			function fromString(string) {
				if (typeof string !== "string") throw new Error("Param is not a string");
				switch (string.toLowerCase()) {
					case "l":
					case "low": return exports.L;
					case "m":
					case "medium": return exports.M;
					case "q":
					case "quartile": return exports.Q;
					case "h":
					case "high": return exports.H;
					default: throw new Error("Unknown EC Level: " + string);
				}
			}
			exports.isValid = function isValid(level) {
				return level && typeof level.bit !== "undefined" && level.bit >= 0 && level.bit < 4;
			};
			exports.from = function from(value, defaultValue) {
				if (exports.isValid(value)) return value;
				try {
					return fromString(value);
				} catch (e) {
					return defaultValue;
				}
			};
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/bit-buffer.js
		var require_bit_buffer = /* @__PURE__ */ __commonJSMin(((exports, module) => {
			function BitBuffer() {
				this.buffer = [];
				this.length = 0;
			}
			BitBuffer.prototype = {
				get: function(index) {
					const bufIndex = Math.floor(index / 8);
					return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) === 1;
				},
				put: function(num, length) {
					for (let i = 0; i < length; i++) this.putBit((num >>> length - i - 1 & 1) === 1);
				},
				getLengthInBits: function() {
					return this.length;
				},
				putBit: function(bit) {
					const bufIndex = Math.floor(this.length / 8);
					if (this.buffer.length <= bufIndex) this.buffer.push(0);
					if (bit) this.buffer[bufIndex] |= 128 >>> this.length % 8;
					this.length++;
				}
			};
			module.exports = BitBuffer;
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/bit-matrix.js
		var require_bit_matrix = /* @__PURE__ */ __commonJSMin(((exports, module) => {
			/**
			* Helper class to handle QR Code symbol modules
			*
			* @param {Number} size Symbol size
			*/
			function BitMatrix(size) {
				if (!size || size < 1) throw new Error("BitMatrix size must be defined and greater than 0");
				this.size = size;
				this.data = new Uint8Array(size * size);
				this.reservedBit = new Uint8Array(size * size);
			}
			/**
			* Set bit value at specified location
			* If reserved flag is set, this bit will be ignored during masking process
			*
			* @param {Number}  row
			* @param {Number}  col
			* @param {Boolean} value
			* @param {Boolean} reserved
			*/
			BitMatrix.prototype.set = function(row, col, value, reserved) {
				const index = row * this.size + col;
				this.data[index] = value;
				if (reserved) this.reservedBit[index] = true;
			};
			/**
			* Returns bit value at specified location
			*
			* @param  {Number}  row
			* @param  {Number}  col
			* @return {Boolean}
			*/
			BitMatrix.prototype.get = function(row, col) {
				return this.data[row * this.size + col];
			};
			/**
			* Applies xor operator at specified location
			* (used during masking process)
			*
			* @param {Number}  row
			* @param {Number}  col
			* @param {Boolean} value
			*/
			BitMatrix.prototype.xor = function(row, col, value) {
				this.data[row * this.size + col] ^= value;
			};
			/**
			* Check if bit at specified location is reserved
			*
			* @param {Number}   row
			* @param {Number}   col
			* @return {Boolean}
			*/
			BitMatrix.prototype.isReserved = function(row, col) {
				return this.reservedBit[row * this.size + col];
			};
			module.exports = BitMatrix;
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/alignment-pattern.js
		var require_alignment_pattern = /* @__PURE__ */ __commonJSMin(((exports) => {
			/**
			* Alignment pattern are fixed reference pattern in defined positions
			* in a matrix symbology, which enables the decode software to re-synchronise
			* the coordinate mapping of the image modules in the event of moderate amounts
			* of distortion of the image.
			*
			* Alignment patterns are present only in QR Code symbols of version 2 or larger
			* and their number depends on the symbol version.
			*/
			const getSymbolSize = require_utils$1().getSymbolSize;
			/**
			* Calculate the row/column coordinates of the center module of each alignment pattern
			* for the specified QR Code version.
			*
			* The alignment patterns are positioned symmetrically on either side of the diagonal
			* running from the top left corner of the symbol to the bottom right corner.
			*
			* Since positions are simmetrical only half of the coordinates are returned.
			* Each item of the array will represent in turn the x and y coordinate.
			* @see {@link getPositions}
			*
			* @param  {Number} version QR Code version
			* @return {Array}          Array of coordinate
			*/
			exports.getRowColCoords = function getRowColCoords(version) {
				if (version === 1) return [];
				const posCount = Math.floor(version / 7) + 2;
				const size = getSymbolSize(version);
				const intervals = size === 145 ? 26 : Math.ceil((size - 13) / (2 * posCount - 2)) * 2;
				const positions = [size - 7];
				for (let i = 1; i < posCount - 1; i++) positions[i] = positions[i - 1] - intervals;
				positions.push(6);
				return positions.reverse();
			};
			/**
			* Returns an array containing the positions of each alignment pattern.
			* Each array's element represent the center point of the pattern as (x, y) coordinates
			*
			* Coordinates are calculated expanding the row/column coordinates returned by {@link getRowColCoords}
			* and filtering out the items that overlaps with finder pattern
			*
			* @example
			* For a Version 7 symbol {@link getRowColCoords} returns values 6, 22 and 38.
			* The alignment patterns, therefore, are to be centered on (row, column)
			* positions (6,22), (22,6), (22,22), (22,38), (38,22), (38,38).
			* Note that the coordinates (6,6), (6,38), (38,6) are occupied by finder patterns
			* and are not therefore used for alignment patterns.
			*
			* let pos = getPositions(7)
			* // [[6,22], [22,6], [22,22], [22,38], [38,22], [38,38]]
			*
			* @param  {Number} version QR Code version
			* @return {Array}          Array of coordinates
			*/
			exports.getPositions = function getPositions(version) {
				const coords = [];
				const pos = exports.getRowColCoords(version);
				const posLength = pos.length;
				for (let i = 0; i < posLength; i++) for (let j = 0; j < posLength; j++) {
					if (i === 0 && j === 0 || i === 0 && j === posLength - 1 || i === posLength - 1 && j === 0) continue;
					coords.push([pos[i], pos[j]]);
				}
				return coords;
			};
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/finder-pattern.js
		var require_finder_pattern = /* @__PURE__ */ __commonJSMin(((exports) => {
			const getSymbolSize = require_utils$1().getSymbolSize;
			const FINDER_PATTERN_SIZE = 7;
			/**
			* Returns an array containing the positions of each finder pattern.
			* Each array's element represent the top-left point of the pattern as (x, y) coordinates
			*
			* @param  {Number} version QR Code version
			* @return {Array}          Array of coordinates
			*/
			exports.getPositions = function getPositions(version) {
				const size = getSymbolSize(version);
				return [
					[0, 0],
					[size - FINDER_PATTERN_SIZE, 0],
					[0, size - FINDER_PATTERN_SIZE]
				];
			};
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/mask-pattern.js
		var require_mask_pattern = /* @__PURE__ */ __commonJSMin(((exports) => {
			/**
			* Data mask pattern reference
			* @type {Object}
			*/
			exports.Patterns = {
				PATTERN000: 0,
				PATTERN001: 1,
				PATTERN010: 2,
				PATTERN011: 3,
				PATTERN100: 4,
				PATTERN101: 5,
				PATTERN110: 6,
				PATTERN111: 7
			};
			/**
			* Weighted penalty scores for the undesirable features
			* @type {Object}
			*/
			const PenaltyScores = {
				N1: 3,
				N2: 3,
				N3: 40,
				N4: 10
			};
			/**
			* Check if mask pattern value is valid
			*
			* @param  {Number}  mask    Mask pattern
			* @return {Boolean}         true if valid, false otherwise
			*/
			exports.isValid = function isValid(mask) {
				return mask != null && mask !== "" && !isNaN(mask) && mask >= 0 && mask <= 7;
			};
			/**
			* Returns mask pattern from a value.
			* If value is not valid, returns undefined
			*
			* @param  {Number|String} value        Mask pattern value
			* @return {Number}                     Valid mask pattern or undefined
			*/
			exports.from = function from(value) {
				return exports.isValid(value) ? parseInt(value, 10) : void 0;
			};
			/**
			* Find adjacent modules in row/column with the same color
			* and assign a penalty value.
			*
			* Points: N1 + i
			* i is the amount by which the number of adjacent modules of the same color exceeds 5
			*/
			exports.getPenaltyN1 = function getPenaltyN1(data) {
				const size = data.size;
				let points = 0;
				let sameCountCol = 0;
				let sameCountRow = 0;
				let lastCol = null;
				let lastRow = null;
				for (let row = 0; row < size; row++) {
					sameCountCol = sameCountRow = 0;
					lastCol = lastRow = null;
					for (let col = 0; col < size; col++) {
						let module$1 = data.get(row, col);
						if (module$1 === lastCol) sameCountCol++;
						else {
							if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
							lastCol = module$1;
							sameCountCol = 1;
						}
						module$1 = data.get(col, row);
						if (module$1 === lastRow) sameCountRow++;
						else {
							if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
							lastRow = module$1;
							sameCountRow = 1;
						}
					}
					if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
					if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
				}
				return points;
			};
			/**
			* Find 2x2 blocks with the same color and assign a penalty value
			*
			* Points: N2 * (m - 1) * (n - 1)
			*/
			exports.getPenaltyN2 = function getPenaltyN2(data) {
				const size = data.size;
				let points = 0;
				for (let row = 0; row < size - 1; row++) for (let col = 0; col < size - 1; col++) {
					const last = data.get(row, col) + data.get(row, col + 1) + data.get(row + 1, col) + data.get(row + 1, col + 1);
					if (last === 4 || last === 0) points++;
				}
				return points * PenaltyScores.N2;
			};
			/**
			* Find 1:1:3:1:1 ratio (dark:light:dark:light:dark) pattern in row/column,
			* preceded or followed by light area 4 modules wide
			*
			* Points: N3 * number of pattern found
			*/
			exports.getPenaltyN3 = function getPenaltyN3(data) {
				const size = data.size;
				let points = 0;
				let bitsCol = 0;
				let bitsRow = 0;
				for (let row = 0; row < size; row++) {
					bitsCol = bitsRow = 0;
					for (let col = 0; col < size; col++) {
						bitsCol = bitsCol << 1 & 2047 | data.get(row, col);
						if (col >= 10 && (bitsCol === 1488 || bitsCol === 93)) points++;
						bitsRow = bitsRow << 1 & 2047 | data.get(col, row);
						if (col >= 10 && (bitsRow === 1488 || bitsRow === 93)) points++;
					}
				}
				return points * PenaltyScores.N3;
			};
			/**
			* Calculate proportion of dark modules in entire symbol
			*
			* Points: N4 * k
			*
			* k is the rating of the deviation of the proportion of dark modules
			* in the symbol from 50% in steps of 5%
			*/
			exports.getPenaltyN4 = function getPenaltyN4(data) {
				let darkCount = 0;
				const modulesCount = data.data.length;
				for (let i = 0; i < modulesCount; i++) darkCount += data.data[i];
				return Math.abs(Math.ceil(darkCount * 100 / modulesCount / 5) - 10) * PenaltyScores.N4;
			};
			/**
			* Return mask value at given position
			*
			* @param  {Number} maskPattern Pattern reference value
			* @param  {Number} i           Row
			* @param  {Number} j           Column
			* @return {Boolean}            Mask value
			*/
			function getMaskAt(maskPattern, i, j) {
				switch (maskPattern) {
					case exports.Patterns.PATTERN000: return (i + j) % 2 === 0;
					case exports.Patterns.PATTERN001: return i % 2 === 0;
					case exports.Patterns.PATTERN010: return j % 3 === 0;
					case exports.Patterns.PATTERN011: return (i + j) % 3 === 0;
					case exports.Patterns.PATTERN100: return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
					case exports.Patterns.PATTERN101: return i * j % 2 + i * j % 3 === 0;
					case exports.Patterns.PATTERN110: return (i * j % 2 + i * j % 3) % 2 === 0;
					case exports.Patterns.PATTERN111: return (i * j % 3 + (i + j) % 2) % 2 === 0;
					default: throw new Error("bad maskPattern:" + maskPattern);
				}
			}
			/**
			* Apply a mask pattern to a BitMatrix
			*
			* @param  {Number}    pattern Pattern reference number
			* @param  {BitMatrix} data    BitMatrix data
			*/
			exports.applyMask = function applyMask(pattern, data) {
				const size = data.size;
				for (let col = 0; col < size; col++) for (let row = 0; row < size; row++) {
					if (data.isReserved(row, col)) continue;
					data.xor(row, col, getMaskAt(pattern, row, col));
				}
			};
			/**
			* Returns the best mask pattern for data
			*
			* @param  {BitMatrix} data
			* @return {Number} Mask pattern reference number
			*/
			exports.getBestMask = function getBestMask(data, setupFormatFunc) {
				const numPatterns = Object.keys(exports.Patterns).length;
				let bestPattern = 0;
				let lowerPenalty = Infinity;
				for (let p = 0; p < numPatterns; p++) {
					setupFormatFunc(p);
					exports.applyMask(p, data);
					const penalty = exports.getPenaltyN1(data) + exports.getPenaltyN2(data) + exports.getPenaltyN3(data) + exports.getPenaltyN4(data);
					exports.applyMask(p, data);
					if (penalty < lowerPenalty) {
						lowerPenalty = penalty;
						bestPattern = p;
					}
				}
				return bestPattern;
			};
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/error-correction-code.js
		var require_error_correction_code = /* @__PURE__ */ __commonJSMin(((exports) => {
			const ECLevel = require_error_correction_level();
			const EC_BLOCKS_TABLE = [
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				2,
				2,
				1,
				2,
				2,
				4,
				1,
				2,
				4,
				4,
				2,
				4,
				4,
				4,
				2,
				4,
				6,
				5,
				2,
				4,
				6,
				6,
				2,
				5,
				8,
				8,
				4,
				5,
				8,
				8,
				4,
				5,
				8,
				11,
				4,
				8,
				10,
				11,
				4,
				9,
				12,
				16,
				4,
				9,
				16,
				16,
				6,
				10,
				12,
				18,
				6,
				10,
				17,
				16,
				6,
				11,
				16,
				19,
				6,
				13,
				18,
				21,
				7,
				14,
				21,
				25,
				8,
				16,
				20,
				25,
				8,
				17,
				23,
				25,
				9,
				17,
				23,
				34,
				9,
				18,
				25,
				30,
				10,
				20,
				27,
				32,
				12,
				21,
				29,
				35,
				12,
				23,
				34,
				37,
				12,
				25,
				34,
				40,
				13,
				26,
				35,
				42,
				14,
				28,
				38,
				45,
				15,
				29,
				40,
				48,
				16,
				31,
				43,
				51,
				17,
				33,
				45,
				54,
				18,
				35,
				48,
				57,
				19,
				37,
				51,
				60,
				19,
				38,
				53,
				63,
				20,
				40,
				56,
				66,
				21,
				43,
				59,
				70,
				22,
				45,
				62,
				74,
				24,
				47,
				65,
				77,
				25,
				49,
				68,
				81
			];
			const EC_CODEWORDS_TABLE = [
				7,
				10,
				13,
				17,
				10,
				16,
				22,
				28,
				15,
				26,
				36,
				44,
				20,
				36,
				52,
				64,
				26,
				48,
				72,
				88,
				36,
				64,
				96,
				112,
				40,
				72,
				108,
				130,
				48,
				88,
				132,
				156,
				60,
				110,
				160,
				192,
				72,
				130,
				192,
				224,
				80,
				150,
				224,
				264,
				96,
				176,
				260,
				308,
				104,
				198,
				288,
				352,
				120,
				216,
				320,
				384,
				132,
				240,
				360,
				432,
				144,
				280,
				408,
				480,
				168,
				308,
				448,
				532,
				180,
				338,
				504,
				588,
				196,
				364,
				546,
				650,
				224,
				416,
				600,
				700,
				224,
				442,
				644,
				750,
				252,
				476,
				690,
				816,
				270,
				504,
				750,
				900,
				300,
				560,
				810,
				960,
				312,
				588,
				870,
				1050,
				336,
				644,
				952,
				1110,
				360,
				700,
				1020,
				1200,
				390,
				728,
				1050,
				1260,
				420,
				784,
				1140,
				1350,
				450,
				812,
				1200,
				1440,
				480,
				868,
				1290,
				1530,
				510,
				924,
				1350,
				1620,
				540,
				980,
				1440,
				1710,
				570,
				1036,
				1530,
				1800,
				570,
				1064,
				1590,
				1890,
				600,
				1120,
				1680,
				1980,
				630,
				1204,
				1770,
				2100,
				660,
				1260,
				1860,
				2220,
				720,
				1316,
				1950,
				2310,
				750,
				1372,
				2040,
				2430
			];
			/**
			* Returns the number of error correction block that the QR Code should contain
			* for the specified version and error correction level.
			*
			* @param  {Number} version              QR Code version
			* @param  {Number} errorCorrectionLevel Error correction level
			* @return {Number}                      Number of error correction blocks
			*/
			exports.getBlocksCount = function getBlocksCount(version, errorCorrectionLevel) {
				switch (errorCorrectionLevel) {
					case ECLevel.L: return EC_BLOCKS_TABLE[(version - 1) * 4 + 0];
					case ECLevel.M: return EC_BLOCKS_TABLE[(version - 1) * 4 + 1];
					case ECLevel.Q: return EC_BLOCKS_TABLE[(version - 1) * 4 + 2];
					case ECLevel.H: return EC_BLOCKS_TABLE[(version - 1) * 4 + 3];
					default: return;
				}
			};
			/**
			* Returns the number of error correction codewords to use for the specified
			* version and error correction level.
			*
			* @param  {Number} version              QR Code version
			* @param  {Number} errorCorrectionLevel Error correction level
			* @return {Number}                      Number of error correction codewords
			*/
			exports.getTotalCodewordsCount = function getTotalCodewordsCount(version, errorCorrectionLevel) {
				switch (errorCorrectionLevel) {
					case ECLevel.L: return EC_CODEWORDS_TABLE[(version - 1) * 4 + 0];
					case ECLevel.M: return EC_CODEWORDS_TABLE[(version - 1) * 4 + 1];
					case ECLevel.Q: return EC_CODEWORDS_TABLE[(version - 1) * 4 + 2];
					case ECLevel.H: return EC_CODEWORDS_TABLE[(version - 1) * 4 + 3];
					default: return;
				}
			};
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/galois-field.js
		var require_galois_field = /* @__PURE__ */ __commonJSMin(((exports) => {
			const EXP_TABLE = /* @__PURE__ */ new Uint8Array(512);
			const LOG_TABLE = /* @__PURE__ */ new Uint8Array(256);
			(function initTables() {
				let x = 1;
				for (let i = 0; i < 255; i++) {
					EXP_TABLE[i] = x;
					LOG_TABLE[x] = i;
					x <<= 1;
					if (x & 256) x ^= 285;
				}
				for (let i = 255; i < 512; i++) EXP_TABLE[i] = EXP_TABLE[i - 255];
			})();
			/**
			* Returns log value of n inside Galois Field
			*
			* @param  {Number} n
			* @return {Number}
			*/
			exports.log = function log(n) {
				if (n < 1) throw new Error("log(" + n + ")");
				return LOG_TABLE[n];
			};
			/**
			* Returns anti-log value of n inside Galois Field
			*
			* @param  {Number} n
			* @return {Number}
			*/
			exports.exp = function exp(n) {
				return EXP_TABLE[n];
			};
			/**
			* Multiplies two number inside Galois Field
			*
			* @param  {Number} x
			* @param  {Number} y
			* @return {Number}
			*/
			exports.mul = function mul(x, y) {
				if (x === 0 || y === 0) return 0;
				return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
			};
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/polynomial.js
		var require_polynomial = /* @__PURE__ */ __commonJSMin(((exports) => {
			const GF = require_galois_field();
			/**
			* Multiplies two polynomials inside Galois Field
			*
			* @param  {Uint8Array} p1 Polynomial
			* @param  {Uint8Array} p2 Polynomial
			* @return {Uint8Array}    Product of p1 and p2
			*/
			exports.mul = function mul(p1, p2) {
				const coeff = new Uint8Array(p1.length + p2.length - 1);
				for (let i = 0; i < p1.length; i++) for (let j = 0; j < p2.length; j++) coeff[i + j] ^= GF.mul(p1[i], p2[j]);
				return coeff;
			};
			/**
			* Calculate the remainder of polynomials division
			*
			* @param  {Uint8Array} divident Polynomial
			* @param  {Uint8Array} divisor  Polynomial
			* @return {Uint8Array}          Remainder
			*/
			exports.mod = function mod(divident, divisor) {
				let result = new Uint8Array(divident);
				while (result.length - divisor.length >= 0) {
					const coeff = result[0];
					for (let i = 0; i < divisor.length; i++) result[i] ^= GF.mul(divisor[i], coeff);
					let offset = 0;
					while (offset < result.length && result[offset] === 0) offset++;
					result = result.slice(offset);
				}
				return result;
			};
			/**
			* Generate an irreducible generator polynomial of specified degree
			* (used by Reed-Solomon encoder)
			*
			* @param  {Number} degree Degree of the generator polynomial
			* @return {Uint8Array}    Buffer containing polynomial coefficients
			*/
			exports.generateECPolynomial = function generateECPolynomial(degree) {
				let poly = new Uint8Array([1]);
				for (let i = 0; i < degree; i++) poly = exports.mul(poly, new Uint8Array([1, GF.exp(i)]));
				return poly;
			};
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/reed-solomon-encoder.js
		var require_reed_solomon_encoder = /* @__PURE__ */ __commonJSMin(((exports, module) => {
			const Polynomial = require_polynomial();
			function ReedSolomonEncoder(degree) {
				this.genPoly = void 0;
				this.degree = degree;
				if (this.degree) this.initialize(this.degree);
			}
			/**
			* Initialize the encoder.
			* The input param should correspond to the number of error correction codewords.
			*
			* @param  {Number} degree
			*/
			ReedSolomonEncoder.prototype.initialize = function initialize(degree) {
				this.degree = degree;
				this.genPoly = Polynomial.generateECPolynomial(this.degree);
			};
			/**
			* Encodes a chunk of data
			*
			* @param  {Uint8Array} data Buffer containing input data
			* @return {Uint8Array}      Buffer containing encoded data
			*/
			ReedSolomonEncoder.prototype.encode = function encode(data) {
				if (!this.genPoly) throw new Error("Encoder not initialized");
				const paddedData = new Uint8Array(data.length + this.degree);
				paddedData.set(data);
				const remainder = Polynomial.mod(paddedData, this.genPoly);
				const start = this.degree - remainder.length;
				if (start > 0) {
					const buff = new Uint8Array(this.degree);
					buff.set(remainder, start);
					return buff;
				}
				return remainder;
			};
			module.exports = ReedSolomonEncoder;
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/version-check.js
		var require_version_check = /* @__PURE__ */ __commonJSMin(((exports) => {
			/**
			* Check if QR Code version is valid
			*
			* @param  {Number}  version QR Code version
			* @return {Boolean}         true if valid version, false otherwise
			*/
			exports.isValid = function isValid(version) {
				return !isNaN(version) && version >= 1 && version <= 40;
			};
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/regex.js
		var require_regex = /* @__PURE__ */ __commonJSMin(((exports) => {
			const numeric = "[0-9]+";
			const alphanumeric = "[A-Z $%*+\\-./:]+";
			let kanji = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
			kanji = kanji.replace(/u/g, "\\u");
			const byte = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kanji + ")(?:.|[\r\n]))+";
			exports.KANJI = new RegExp(kanji, "g");
			exports.BYTE_KANJI = /* @__PURE__ */ new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
			exports.BYTE = new RegExp(byte, "g");
			exports.NUMERIC = new RegExp(numeric, "g");
			exports.ALPHANUMERIC = new RegExp(alphanumeric, "g");
			const TEST_KANJI = new RegExp("^" + kanji + "$");
			const TEST_NUMERIC = /* @__PURE__ */ new RegExp("^[0-9]+$");
			const TEST_ALPHANUMERIC = /* @__PURE__ */ new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
			exports.testKanji = function testKanji(str) {
				return TEST_KANJI.test(str);
			};
			exports.testNumeric = function testNumeric(str) {
				return TEST_NUMERIC.test(str);
			};
			exports.testAlphanumeric = function testAlphanumeric(str) {
				return TEST_ALPHANUMERIC.test(str);
			};
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/mode.js
		var require_mode = /* @__PURE__ */ __commonJSMin(((exports) => {
			const VersionCheck = require_version_check();
			const Regex = require_regex();
			/**
			* Numeric mode encodes data from the decimal digit set (0 - 9)
			* (byte values 30HEX to 39HEX).
			* Normally, 3 data characters are represented by 10 bits.
			*
			* @type {Object}
			*/
			exports.NUMERIC = {
				id: "Numeric",
				bit: 1,
				ccBits: [
					10,
					12,
					14
				]
			};
			/**
			* Alphanumeric mode encodes data from a set of 45 characters,
			* i.e. 10 numeric digits (0 - 9),
			*      26 alphabetic characters (A - Z),
			*   and 9 symbols (SP, $, %, *, +, -, ., /, :).
			* Normally, two input characters are represented by 11 bits.
			*
			* @type {Object}
			*/
			exports.ALPHANUMERIC = {
				id: "Alphanumeric",
				bit: 2,
				ccBits: [
					9,
					11,
					13
				]
			};
			/**
			* In byte mode, data is encoded at 8 bits per character.
			*
			* @type {Object}
			*/
			exports.BYTE = {
				id: "Byte",
				bit: 4,
				ccBits: [
					8,
					16,
					16
				]
			};
			/**
			* The Kanji mode efficiently encodes Kanji characters in accordance with
			* the Shift JIS system based on JIS X 0208.
			* The Shift JIS values are shifted from the JIS X 0208 values.
			* JIS X 0208 gives details of the shift coded representation.
			* Each two-byte character value is compacted to a 13-bit binary codeword.
			*
			* @type {Object}
			*/
			exports.KANJI = {
				id: "Kanji",
				bit: 8,
				ccBits: [
					8,
					10,
					12
				]
			};
			/**
			* Mixed mode will contain a sequences of data in a combination of any of
			* the modes described above
			*
			* @type {Object}
			*/
			exports.MIXED = { bit: -1 };
			/**
			* Returns the number of bits needed to store the data length
			* according to QR Code specifications.
			*
			* @param  {Mode}   mode    Data mode
			* @param  {Number} version QR Code version
			* @return {Number}         Number of bits
			*/
			exports.getCharCountIndicator = function getCharCountIndicator(mode, version) {
				if (!mode.ccBits) throw new Error("Invalid mode: " + mode);
				if (!VersionCheck.isValid(version)) throw new Error("Invalid version: " + version);
				if (version >= 1 && version < 10) return mode.ccBits[0];
				else if (version < 27) return mode.ccBits[1];
				return mode.ccBits[2];
			};
			/**
			* Returns the most efficient mode to store the specified data
			*
			* @param  {String} dataStr Input data string
			* @return {Mode}           Best mode
			*/
			exports.getBestModeForData = function getBestModeForData(dataStr) {
				if (Regex.testNumeric(dataStr)) return exports.NUMERIC;
				else if (Regex.testAlphanumeric(dataStr)) return exports.ALPHANUMERIC;
				else if (Regex.testKanji(dataStr)) return exports.KANJI;
				else return exports.BYTE;
			};
			/**
			* Return mode name as string
			*
			* @param {Mode} mode Mode object
			* @returns {String}  Mode name
			*/
			exports.toString = function toString(mode) {
				if (mode && mode.id) return mode.id;
				throw new Error("Invalid mode");
			};
			/**
			* Check if input param is a valid mode object
			*
			* @param   {Mode}    mode Mode object
			* @returns {Boolean} True if valid mode, false otherwise
			*/
			exports.isValid = function isValid(mode) {
				return mode && mode.bit && mode.ccBits;
			};
			/**
			* Get mode object from its name
			*
			* @param   {String} string Mode name
			* @returns {Mode}          Mode object
			*/
			function fromString(string) {
				if (typeof string !== "string") throw new Error("Param is not a string");
				switch (string.toLowerCase()) {
					case "numeric": return exports.NUMERIC;
					case "alphanumeric": return exports.ALPHANUMERIC;
					case "kanji": return exports.KANJI;
					case "byte": return exports.BYTE;
					default: throw new Error("Unknown mode: " + string);
				}
			}
			/**
			* Returns mode from a value.
			* If value is not a valid mode, returns defaultValue
			*
			* @param  {Mode|String} value        Encoding mode
			* @param  {Mode}        defaultValue Fallback value
			* @return {Mode}                     Encoding mode
			*/
			exports.from = function from(value, defaultValue) {
				if (exports.isValid(value)) return value;
				try {
					return fromString(value);
				} catch (e) {
					return defaultValue;
				}
			};
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/version.js
		var require_version = /* @__PURE__ */ __commonJSMin(((exports) => {
			const Utils = require_utils$1();
			const ECCode = require_error_correction_code();
			const ECLevel = require_error_correction_level();
			const Mode = require_mode();
			const VersionCheck = require_version_check();
			const G18 = 7973;
			const G18_BCH = Utils.getBCHDigit(G18);
			function getBestVersionForDataLength(mode, length, errorCorrectionLevel) {
				for (let currentVersion = 1; currentVersion <= 40; currentVersion++) if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, mode)) return currentVersion;
			}
			function getReservedBitsCount(mode, version) {
				return Mode.getCharCountIndicator(mode, version) + 4;
			}
			function getTotalBitsFromDataArray(segments, version) {
				let totalBits = 0;
				segments.forEach(function(data) {
					const reservedBits = getReservedBitsCount(data.mode, version);
					totalBits += reservedBits + data.getBitsLength();
				});
				return totalBits;
			}
			function getBestVersionForMixedData(segments, errorCorrectionLevel) {
				for (let currentVersion = 1; currentVersion <= 40; currentVersion++) if (getTotalBitsFromDataArray(segments, currentVersion) <= exports.getCapacity(currentVersion, errorCorrectionLevel, Mode.MIXED)) return currentVersion;
			}
			/**
			* Returns version number from a value.
			* If value is not a valid version, returns defaultValue
			*
			* @param  {Number|String} value        QR Code version
			* @param  {Number}        defaultValue Fallback value
			* @return {Number}                     QR Code version number
			*/
			exports.from = function from(value, defaultValue) {
				if (VersionCheck.isValid(value)) return parseInt(value, 10);
				return defaultValue;
			};
			/**
			* Returns how much data can be stored with the specified QR code version
			* and error correction level
			*
			* @param  {Number} version              QR Code version (1-40)
			* @param  {Number} errorCorrectionLevel Error correction level
			* @param  {Mode}   mode                 Data mode
			* @return {Number}                      Quantity of storable data
			*/
			exports.getCapacity = function getCapacity(version, errorCorrectionLevel, mode) {
				if (!VersionCheck.isValid(version)) throw new Error("Invalid QR Code version");
				if (typeof mode === "undefined") mode = Mode.BYTE;
				const dataTotalCodewordsBits = (Utils.getSymbolTotalCodewords(version) - ECCode.getTotalCodewordsCount(version, errorCorrectionLevel)) * 8;
				if (mode === Mode.MIXED) return dataTotalCodewordsBits;
				const usableBits = dataTotalCodewordsBits - getReservedBitsCount(mode, version);
				switch (mode) {
					case Mode.NUMERIC: return Math.floor(usableBits / 10 * 3);
					case Mode.ALPHANUMERIC: return Math.floor(usableBits / 11 * 2);
					case Mode.KANJI: return Math.floor(usableBits / 13);
					case Mode.BYTE:
					default: return Math.floor(usableBits / 8);
				}
			};
			/**
			* Returns the minimum version needed to contain the amount of data
			*
			* @param  {Segment} data                    Segment of data
			* @param  {Number} [errorCorrectionLevel=H] Error correction level
			* @param  {Mode} mode                       Data mode
			* @return {Number}                          QR Code version
			*/
			exports.getBestVersionForData = function getBestVersionForData(data, errorCorrectionLevel) {
				let seg;
				const ecl = ECLevel.from(errorCorrectionLevel, ECLevel.M);
				if (Array.isArray(data)) {
					if (data.length > 1) return getBestVersionForMixedData(data, ecl);
					if (data.length === 0) return 1;
					seg = data[0];
				} else seg = data;
				return getBestVersionForDataLength(seg.mode, seg.getLength(), ecl);
			};
			/**
			* Returns version information with relative error correction bits
			*
			* The version information is included in QR Code symbols of version 7 or larger.
			* It consists of an 18-bit sequence containing 6 data bits,
			* with 12 error correction bits calculated using the (18, 6) Golay code.
			*
			* @param  {Number} version QR Code version
			* @return {Number}         Encoded version info bits
			*/
			exports.getEncodedBits = function getEncodedBits(version) {
				if (!VersionCheck.isValid(version) || version < 7) throw new Error("Invalid QR Code version");
				let d = version << 12;
				while (Utils.getBCHDigit(d) - G18_BCH >= 0) d ^= G18 << Utils.getBCHDigit(d) - G18_BCH;
				return version << 12 | d;
			};
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/format-info.js
		var require_format_info = /* @__PURE__ */ __commonJSMin(((exports) => {
			const Utils = require_utils$1();
			const G15 = 1335;
			const G15_MASK = 21522;
			const G15_BCH = Utils.getBCHDigit(G15);
			/**
			* Returns format information with relative error correction bits
			*
			* The format information is a 15-bit sequence containing 5 data bits,
			* with 10 error correction bits calculated using the (15, 5) BCH code.
			*
			* @param  {Number} errorCorrectionLevel Error correction level
			* @param  {Number} mask                 Mask pattern
			* @return {Number}                      Encoded format information bits
			*/
			exports.getEncodedBits = function getEncodedBits(errorCorrectionLevel, mask) {
				const data = errorCorrectionLevel.bit << 3 | mask;
				let d = data << 10;
				while (Utils.getBCHDigit(d) - G15_BCH >= 0) d ^= G15 << Utils.getBCHDigit(d) - G15_BCH;
				return (data << 10 | d) ^ G15_MASK;
			};
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/numeric-data.js
		var require_numeric_data = /* @__PURE__ */ __commonJSMin(((exports, module) => {
			const Mode = require_mode();
			function NumericData(data) {
				this.mode = Mode.NUMERIC;
				this.data = data.toString();
			}
			NumericData.getBitsLength = function getBitsLength(length) {
				return 10 * Math.floor(length / 3) + (length % 3 ? length % 3 * 3 + 1 : 0);
			};
			NumericData.prototype.getLength = function getLength() {
				return this.data.length;
			};
			NumericData.prototype.getBitsLength = function getBitsLength() {
				return NumericData.getBitsLength(this.data.length);
			};
			NumericData.prototype.write = function write(bitBuffer) {
				let i, group, value;
				for (i = 0; i + 3 <= this.data.length; i += 3) {
					group = this.data.substr(i, 3);
					value = parseInt(group, 10);
					bitBuffer.put(value, 10);
				}
				const remainingNum = this.data.length - i;
				if (remainingNum > 0) {
					group = this.data.substr(i);
					value = parseInt(group, 10);
					bitBuffer.put(value, remainingNum * 3 + 1);
				}
			};
			module.exports = NumericData;
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/alphanumeric-data.js
		var require_alphanumeric_data = /* @__PURE__ */ __commonJSMin(((exports, module) => {
			const Mode = require_mode();
			/**
			* Array of characters available in alphanumeric mode
			*
			* As per QR Code specification, to each character
			* is assigned a value from 0 to 44 which in this case coincides
			* with the array index
			*
			* @type {Array}
			*/
			const ALPHA_NUM_CHARS = [
				"0",
				"1",
				"2",
				"3",
				"4",
				"5",
				"6",
				"7",
				"8",
				"9",
				"A",
				"B",
				"C",
				"D",
				"E",
				"F",
				"G",
				"H",
				"I",
				"J",
				"K",
				"L",
				"M",
				"N",
				"O",
				"P",
				"Q",
				"R",
				"S",
				"T",
				"U",
				"V",
				"W",
				"X",
				"Y",
				"Z",
				" ",
				"$",
				"%",
				"*",
				"+",
				"-",
				".",
				"/",
				":"
			];
			function AlphanumericData(data) {
				this.mode = Mode.ALPHANUMERIC;
				this.data = data;
			}
			AlphanumericData.getBitsLength = function getBitsLength(length) {
				return 11 * Math.floor(length / 2) + 6 * (length % 2);
			};
			AlphanumericData.prototype.getLength = function getLength() {
				return this.data.length;
			};
			AlphanumericData.prototype.getBitsLength = function getBitsLength() {
				return AlphanumericData.getBitsLength(this.data.length);
			};
			AlphanumericData.prototype.write = function write(bitBuffer) {
				let i;
				for (i = 0; i + 2 <= this.data.length; i += 2) {
					let value = ALPHA_NUM_CHARS.indexOf(this.data[i]) * 45;
					value += ALPHA_NUM_CHARS.indexOf(this.data[i + 1]);
					bitBuffer.put(value, 11);
				}
				if (this.data.length % 2) bitBuffer.put(ALPHA_NUM_CHARS.indexOf(this.data[i]), 6);
			};
			module.exports = AlphanumericData;
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/byte-data.js
		var require_byte_data = /* @__PURE__ */ __commonJSMin(((exports, module) => {
			const Mode = require_mode();
			function ByteData(data) {
				this.mode = Mode.BYTE;
				if (typeof data === "string") this.data = new TextEncoder().encode(data);
				else this.data = new Uint8Array(data);
			}
			ByteData.getBitsLength = function getBitsLength(length) {
				return length * 8;
			};
			ByteData.prototype.getLength = function getLength() {
				return this.data.length;
			};
			ByteData.prototype.getBitsLength = function getBitsLength() {
				return ByteData.getBitsLength(this.data.length);
			};
			ByteData.prototype.write = function(bitBuffer) {
				for (let i = 0, l = this.data.length; i < l; i++) bitBuffer.put(this.data[i], 8);
			};
			module.exports = ByteData;
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/kanji-data.js
		var require_kanji_data = /* @__PURE__ */ __commonJSMin(((exports, module) => {
			const Mode = require_mode();
			const Utils = require_utils$1();
			function KanjiData(data) {
				this.mode = Mode.KANJI;
				this.data = data;
			}
			KanjiData.getBitsLength = function getBitsLength(length) {
				return length * 13;
			};
			KanjiData.prototype.getLength = function getLength() {
				return this.data.length;
			};
			KanjiData.prototype.getBitsLength = function getBitsLength() {
				return KanjiData.getBitsLength(this.data.length);
			};
			KanjiData.prototype.write = function(bitBuffer) {
				let i;
				for (i = 0; i < this.data.length; i++) {
					let value = Utils.toSJIS(this.data[i]);
					if (value >= 33088 && value <= 40956) value -= 33088;
					else if (value >= 57408 && value <= 60351) value -= 49472;
					else throw new Error("Invalid SJIS character: " + this.data[i] + "\nMake sure your charset is UTF-8");
					value = (value >>> 8 & 255) * 192 + (value & 255);
					bitBuffer.put(value, 13);
				}
			};
			module.exports = KanjiData;
		}));
		//#endregion
		//#region node_modules/dijkstrajs/dijkstra.js
		var require_dijkstra = /* @__PURE__ */ __commonJSMin(((exports, module) => {
			/******************************************************************************
			* Created 2008-08-19.
			*
			* Dijkstra path-finding functions. Adapted from the Dijkstar Python project.
			*
			* Copyright (C) 2008
			*   Wyatt Baldwin <self@wyattbaldwin.com>
			*   All rights reserved
			*
			* Licensed under the MIT license.
			*
			*   http://www.opensource.org/licenses/mit-license.php
			*
			* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
			* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
			* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
			* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
			* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
			* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
			* THE SOFTWARE.
			*****************************************************************************/
			var dijkstra = {
				single_source_shortest_paths: function(graph, s, d) {
					var predecessors = {};
					var costs = {};
					costs[s] = 0;
					var open = dijkstra.PriorityQueue.make();
					open.push(s, 0);
					var closest, u, v, cost_of_s_to_u, adjacent_nodes, cost_of_e, cost_of_s_to_u_plus_cost_of_e, cost_of_s_to_v, first_visit;
					while (!open.empty()) {
						closest = open.pop();
						u = closest.value;
						cost_of_s_to_u = closest.cost;
						adjacent_nodes = graph[u] || {};
						for (v in adjacent_nodes) if (adjacent_nodes.hasOwnProperty(v)) {
							cost_of_e = adjacent_nodes[v];
							cost_of_s_to_u_plus_cost_of_e = cost_of_s_to_u + cost_of_e;
							cost_of_s_to_v = costs[v];
							first_visit = typeof costs[v] === "undefined";
							if (first_visit || cost_of_s_to_v > cost_of_s_to_u_plus_cost_of_e) {
								costs[v] = cost_of_s_to_u_plus_cost_of_e;
								open.push(v, cost_of_s_to_u_plus_cost_of_e);
								predecessors[v] = u;
							}
						}
					}
					if (typeof d !== "undefined" && typeof costs[d] === "undefined") {
						var msg = [
							"Could not find a path from ",
							s,
							" to ",
							d,
							"."
						].join("");
						throw new Error(msg);
					}
					return predecessors;
				},
				extract_shortest_path_from_predecessor_list: function(predecessors, d) {
					var nodes = [];
					var u = d;
					while (u) {
						nodes.push(u);
						predecessors[u];
						u = predecessors[u];
					}
					nodes.reverse();
					return nodes;
				},
				find_path: function(graph, s, d) {
					var predecessors = dijkstra.single_source_shortest_paths(graph, s, d);
					return dijkstra.extract_shortest_path_from_predecessor_list(predecessors, d);
				},
				/**
				* A very naive priority queue implementation.
				*/
				PriorityQueue: {
					make: function(opts) {
						var T = dijkstra.PriorityQueue, t = {}, key;
						opts = opts || {};
						for (key in T) if (T.hasOwnProperty(key)) t[key] = T[key];
						t.queue = [];
						t.sorter = opts.sorter || T.default_sorter;
						return t;
					},
					default_sorter: function(a, b) {
						return a.cost - b.cost;
					},
					/**
					* Add a new item to the queue and ensure the highest priority element
					* is at the front of the queue.
					*/
					push: function(value, cost) {
						var item = {
							value,
							cost
						};
						this.queue.push(item);
						this.queue.sort(this.sorter);
					},
					/**
					* Return the highest priority element in the queue.
					*/
					pop: function() {
						return this.queue.shift();
					},
					empty: function() {
						return this.queue.length === 0;
					}
				}
			};
			if (typeof module !== "undefined") module.exports = dijkstra;
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/segments.js
		var require_segments = /* @__PURE__ */ __commonJSMin(((exports) => {
			const Mode = require_mode();
			const NumericData = require_numeric_data();
			const AlphanumericData = require_alphanumeric_data();
			const ByteData = require_byte_data();
			const KanjiData = require_kanji_data();
			const Regex = require_regex();
			const Utils = require_utils$1();
			const dijkstra = require_dijkstra();
			/**
			* Returns UTF8 byte length
			*
			* @param  {String} str Input string
			* @return {Number}     Number of byte
			*/
			function getStringByteLength(str) {
				return unescape(encodeURIComponent(str)).length;
			}
			/**
			* Get a list of segments of the specified mode
			* from a string
			*
			* @param  {Mode}   mode Segment mode
			* @param  {String} str  String to process
			* @return {Array}       Array of object with segments data
			*/
			function getSegments(regex, mode, str) {
				const segments = [];
				let result;
				while ((result = regex.exec(str)) !== null) segments.push({
					data: result[0],
					index: result.index,
					mode,
					length: result[0].length
				});
				return segments;
			}
			/**
			* Extracts a series of segments with the appropriate
			* modes from a string
			*
			* @param  {String} dataStr Input string
			* @return {Array}          Array of object with segments data
			*/
			function getSegmentsFromString(dataStr) {
				const numSegs = getSegments(Regex.NUMERIC, Mode.NUMERIC, dataStr);
				const alphaNumSegs = getSegments(Regex.ALPHANUMERIC, Mode.ALPHANUMERIC, dataStr);
				let byteSegs;
				let kanjiSegs;
				if (Utils.isKanjiModeEnabled()) {
					byteSegs = getSegments(Regex.BYTE, Mode.BYTE, dataStr);
					kanjiSegs = getSegments(Regex.KANJI, Mode.KANJI, dataStr);
				} else {
					byteSegs = getSegments(Regex.BYTE_KANJI, Mode.BYTE, dataStr);
					kanjiSegs = [];
				}
				return numSegs.concat(alphaNumSegs, byteSegs, kanjiSegs).sort(function(s1, s2) {
					return s1.index - s2.index;
				}).map(function(obj) {
					return {
						data: obj.data,
						mode: obj.mode,
						length: obj.length
					};
				});
			}
			/**
			* Returns how many bits are needed to encode a string of
			* specified length with the specified mode
			*
			* @param  {Number} length String length
			* @param  {Mode} mode     Segment mode
			* @return {Number}        Bit length
			*/
			function getSegmentBitsLength(length, mode) {
				switch (mode) {
					case Mode.NUMERIC: return NumericData.getBitsLength(length);
					case Mode.ALPHANUMERIC: return AlphanumericData.getBitsLength(length);
					case Mode.KANJI: return KanjiData.getBitsLength(length);
					case Mode.BYTE: return ByteData.getBitsLength(length);
				}
			}
			/**
			* Merges adjacent segments which have the same mode
			*
			* @param  {Array} segs Array of object with segments data
			* @return {Array}      Array of object with segments data
			*/
			function mergeSegments(segs) {
				return segs.reduce(function(acc, curr) {
					const prevSeg = acc.length - 1 >= 0 ? acc[acc.length - 1] : null;
					if (prevSeg && prevSeg.mode === curr.mode) {
						acc[acc.length - 1].data += curr.data;
						return acc;
					}
					acc.push(curr);
					return acc;
				}, []);
			}
			/**
			* Generates a list of all possible nodes combination which
			* will be used to build a segments graph.
			*
			* Nodes are divided by groups. Each group will contain a list of all the modes
			* in which is possible to encode the given text.
			*
			* For example the text '12345' can be encoded as Numeric, Alphanumeric or Byte.
			* The group for '12345' will contain then 3 objects, one for each
			* possible encoding mode.
			*
			* Each node represents a possible segment.
			*
			* @param  {Array} segs Array of object with segments data
			* @return {Array}      Array of object with segments data
			*/
			function buildNodes(segs) {
				const nodes = [];
				for (let i = 0; i < segs.length; i++) {
					const seg = segs[i];
					switch (seg.mode) {
						case Mode.NUMERIC:
							nodes.push([
								seg,
								{
									data: seg.data,
									mode: Mode.ALPHANUMERIC,
									length: seg.length
								},
								{
									data: seg.data,
									mode: Mode.BYTE,
									length: seg.length
								}
							]);
							break;
						case Mode.ALPHANUMERIC:
							nodes.push([seg, {
								data: seg.data,
								mode: Mode.BYTE,
								length: seg.length
							}]);
							break;
						case Mode.KANJI:
							nodes.push([seg, {
								data: seg.data,
								mode: Mode.BYTE,
								length: getStringByteLength(seg.data)
							}]);
							break;
						case Mode.BYTE: nodes.push([{
							data: seg.data,
							mode: Mode.BYTE,
							length: getStringByteLength(seg.data)
						}]);
					}
				}
				return nodes;
			}
			/**
			* Builds a graph from a list of nodes.
			* All segments in each node group will be connected with all the segments of
			* the next group and so on.
			*
			* At each connection will be assigned a weight depending on the
			* segment's byte length.
			*
			* @param  {Array} nodes    Array of object with segments data
			* @param  {Number} version QR Code version
			* @return {Object}         Graph of all possible segments
			*/
			function buildGraph(nodes, version) {
				const table = {};
				const graph = { start: {} };
				let prevNodeIds = ["start"];
				for (let i = 0; i < nodes.length; i++) {
					const nodeGroup = nodes[i];
					const currentNodeIds = [];
					for (let j = 0; j < nodeGroup.length; j++) {
						const node = nodeGroup[j];
						const key = "" + i + j;
						currentNodeIds.push(key);
						table[key] = {
							node,
							lastCount: 0
						};
						graph[key] = {};
						for (let n = 0; n < prevNodeIds.length; n++) {
							const prevNodeId = prevNodeIds[n];
							if (table[prevNodeId] && table[prevNodeId].node.mode === node.mode) {
								graph[prevNodeId][key] = getSegmentBitsLength(table[prevNodeId].lastCount + node.length, node.mode) - getSegmentBitsLength(table[prevNodeId].lastCount, node.mode);
								table[prevNodeId].lastCount += node.length;
							} else {
								if (table[prevNodeId]) table[prevNodeId].lastCount = node.length;
								graph[prevNodeId][key] = getSegmentBitsLength(node.length, node.mode) + 4 + Mode.getCharCountIndicator(node.mode, version);
							}
						}
					}
					prevNodeIds = currentNodeIds;
				}
				for (let n = 0; n < prevNodeIds.length; n++) graph[prevNodeIds[n]].end = 0;
				return {
					map: graph,
					table
				};
			}
			/**
			* Builds a segment from a specified data and mode.
			* If a mode is not specified, the more suitable will be used.
			*
			* @param  {String} data             Input data
			* @param  {Mode | String} modesHint Data mode
			* @return {Segment}                 Segment
			*/
			function buildSingleSegment(data, modesHint) {
				let mode;
				const bestMode = Mode.getBestModeForData(data);
				mode = Mode.from(modesHint, bestMode);
				if (mode !== Mode.BYTE && mode.bit < bestMode.bit) throw new Error("\"" + data + "\" cannot be encoded with mode " + Mode.toString(mode) + ".\n Suggested mode is: " + Mode.toString(bestMode));
				if (mode === Mode.KANJI && !Utils.isKanjiModeEnabled()) mode = Mode.BYTE;
				switch (mode) {
					case Mode.NUMERIC: return new NumericData(data);
					case Mode.ALPHANUMERIC: return new AlphanumericData(data);
					case Mode.KANJI: return new KanjiData(data);
					case Mode.BYTE: return new ByteData(data);
				}
			}
			/**
			* Builds a list of segments from an array.
			* Array can contain Strings or Objects with segment's info.
			*
			* For each item which is a string, will be generated a segment with the given
			* string and the more appropriate encoding mode.
			*
			* For each item which is an object, will be generated a segment with the given
			* data and mode.
			* Objects must contain at least the property "data".
			* If property "mode" is not present, the more suitable mode will be used.
			*
			* @param  {Array} array Array of objects with segments data
			* @return {Array}       Array of Segments
			*/
			exports.fromArray = function fromArray(array) {
				return array.reduce(function(acc, seg) {
					if (typeof seg === "string") acc.push(buildSingleSegment(seg, null));
					else if (seg.data) acc.push(buildSingleSegment(seg.data, seg.mode));
					return acc;
				}, []);
			};
			/**
			* Builds an optimized sequence of segments from a string,
			* which will produce the shortest possible bitstream.
			*
			* @param  {String} data    Input string
			* @param  {Number} version QR Code version
			* @return {Array}          Array of segments
			*/
			exports.fromString = function fromString(data, version) {
				const graph = buildGraph(buildNodes(getSegmentsFromString(data, Utils.isKanjiModeEnabled())), version);
				const path = dijkstra.find_path(graph.map, "start", "end");
				const optimizedSegs = [];
				for (let i = 1; i < path.length - 1; i++) optimizedSegs.push(graph.table[path[i]].node);
				return exports.fromArray(mergeSegments(optimizedSegs));
			};
			/**
			* Splits a string in various segments with the modes which
			* best represent their content.
			* The produced segments are far from being optimized.
			* The output of this function is only used to estimate a QR Code version
			* which may contain the data.
			*
			* @param  {string} data Input string
			* @return {Array}       Array of segments
			*/
			exports.rawSplit = function rawSplit(data) {
				return exports.fromArray(getSegmentsFromString(data, Utils.isKanjiModeEnabled()));
			};
		}));
		//#endregion
		//#region node_modules/qrcode/lib/core/qrcode.js
		var require_qrcode = /* @__PURE__ */ __commonJSMin(((exports) => {
			const Utils = require_utils$1();
			const ECLevel = require_error_correction_level();
			const BitBuffer = require_bit_buffer();
			const BitMatrix = require_bit_matrix();
			const AlignmentPattern = require_alignment_pattern();
			const FinderPattern = require_finder_pattern();
			const MaskPattern = require_mask_pattern();
			const ECCode = require_error_correction_code();
			const ReedSolomonEncoder = require_reed_solomon_encoder();
			const Version = require_version();
			const FormatInfo = require_format_info();
			const Mode = require_mode();
			const Segments = require_segments();
			/**
			* QRCode for JavaScript
			*
			* modified by Ryan Day for nodejs support
			* Copyright (c) 2011 Ryan Day
			*
			* Licensed under the MIT license:
			*   http://www.opensource.org/licenses/mit-license.php
			*
			//---------------------------------------------------------------------
			// QRCode for JavaScript
			//
			// Copyright (c) 2009 Kazuhiko Arase
			//
			// URL: http://www.d-project.com/
			//
			// Licensed under the MIT license:
			//   http://www.opensource.org/licenses/mit-license.php
			//
			// The word "QR Code" is registered trademark of
			// DENSO WAVE INCORPORATED
			//   http://www.denso-wave.com/qrcode/faqpatent-e.html
			//
			//---------------------------------------------------------------------
			*/
			/**
			* Add finder patterns bits to matrix
			*
			* @param  {BitMatrix} matrix  Modules matrix
			* @param  {Number}    version QR Code version
			*/
			function setupFinderPattern(matrix, version) {
				const size = matrix.size;
				const pos = FinderPattern.getPositions(version);
				for (let i = 0; i < pos.length; i++) {
					const row = pos[i][0];
					const col = pos[i][1];
					for (let r = -1; r <= 7; r++) {
						if (row + r <= -1 || size <= row + r) continue;
						for (let c = -1; c <= 7; c++) {
							if (col + c <= -1 || size <= col + c) continue;
							if (r >= 0 && r <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (r === 0 || r === 6) || r >= 2 && r <= 4 && c >= 2 && c <= 4) matrix.set(row + r, col + c, true, true);
							else matrix.set(row + r, col + c, false, true);
						}
					}
				}
			}
			/**
			* Add timing pattern bits to matrix
			*
			* Note: this function must be called before {@link setupAlignmentPattern}
			*
			* @param  {BitMatrix} matrix Modules matrix
			*/
			function setupTimingPattern(matrix) {
				const size = matrix.size;
				for (let r = 8; r < size - 8; r++) {
					const value = r % 2 === 0;
					matrix.set(r, 6, value, true);
					matrix.set(6, r, value, true);
				}
			}
			/**
			* Add alignment patterns bits to matrix
			*
			* Note: this function must be called after {@link setupTimingPattern}
			*
			* @param  {BitMatrix} matrix  Modules matrix
			* @param  {Number}    version QR Code version
			*/
			function setupAlignmentPattern(matrix, version) {
				const pos = AlignmentPattern.getPositions(version);
				for (let i = 0; i < pos.length; i++) {
					const row = pos[i][0];
					const col = pos[i][1];
					for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) if (r === -2 || r === 2 || c === -2 || c === 2 || r === 0 && c === 0) matrix.set(row + r, col + c, true, true);
					else matrix.set(row + r, col + c, false, true);
				}
			}
			/**
			* Add version info bits to matrix
			*
			* @param  {BitMatrix} matrix  Modules matrix
			* @param  {Number}    version QR Code version
			*/
			function setupVersionInfo(matrix, version) {
				const size = matrix.size;
				const bits = Version.getEncodedBits(version);
				let row, col, mod;
				for (let i = 0; i < 18; i++) {
					row = Math.floor(i / 3);
					col = i % 3 + size - 8 - 3;
					mod = (bits >> i & 1) === 1;
					matrix.set(row, col, mod, true);
					matrix.set(col, row, mod, true);
				}
			}
			/**
			* Add format info bits to matrix
			*
			* @param  {BitMatrix} matrix               Modules matrix
			* @param  {ErrorCorrectionLevel}    errorCorrectionLevel Error correction level
			* @param  {Number}    maskPattern          Mask pattern reference value
			*/
			function setupFormatInfo(matrix, errorCorrectionLevel, maskPattern) {
				const size = matrix.size;
				const bits = FormatInfo.getEncodedBits(errorCorrectionLevel, maskPattern);
				let i, mod;
				for (i = 0; i < 15; i++) {
					mod = (bits >> i & 1) === 1;
					if (i < 6) matrix.set(i, 8, mod, true);
					else if (i < 8) matrix.set(i + 1, 8, mod, true);
					else matrix.set(size - 15 + i, 8, mod, true);
					if (i < 8) matrix.set(8, size - i - 1, mod, true);
					else if (i < 9) matrix.set(8, 15 - i - 1 + 1, mod, true);
					else matrix.set(8, 15 - i - 1, mod, true);
				}
				matrix.set(size - 8, 8, 1, true);
			}
			/**
			* Add encoded data bits to matrix
			*
			* @param  {BitMatrix}  matrix Modules matrix
			* @param  {Uint8Array} data   Data codewords
			*/
			function setupData(matrix, data) {
				const size = matrix.size;
				let inc = -1;
				let row = size - 1;
				let bitIndex = 7;
				let byteIndex = 0;
				for (let col = size - 1; col > 0; col -= 2) {
					if (col === 6) col--;
					while (true) {
						for (let c = 0; c < 2; c++) if (!matrix.isReserved(row, col - c)) {
							let dark = false;
							if (byteIndex < data.length) dark = (data[byteIndex] >>> bitIndex & 1) === 1;
							matrix.set(row, col - c, dark);
							bitIndex--;
							if (bitIndex === -1) {
								byteIndex++;
								bitIndex = 7;
							}
						}
						row += inc;
						if (row < 0 || size <= row) {
							row -= inc;
							inc = -inc;
							break;
						}
					}
				}
			}
			/**
			* Create encoded codewords from data input
			*
			* @param  {Number}   version              QR Code version
			* @param  {ErrorCorrectionLevel}   errorCorrectionLevel Error correction level
			* @param  {ByteData} data                 Data input
			* @return {Uint8Array}                    Buffer containing encoded codewords
			*/
			function createData(version, errorCorrectionLevel, segments) {
				const buffer = new BitBuffer();
				segments.forEach(function(data) {
					buffer.put(data.mode.bit, 4);
					buffer.put(data.getLength(), Mode.getCharCountIndicator(data.mode, version));
					data.write(buffer);
				});
				const dataTotalCodewordsBits = (Utils.getSymbolTotalCodewords(version) - ECCode.getTotalCodewordsCount(version, errorCorrectionLevel)) * 8;
				if (buffer.getLengthInBits() + 4 <= dataTotalCodewordsBits) buffer.put(0, 4);
				while (buffer.getLengthInBits() % 8 !== 0) buffer.putBit(0);
				const remainingByte = (dataTotalCodewordsBits - buffer.getLengthInBits()) / 8;
				for (let i = 0; i < remainingByte; i++) buffer.put(i % 2 ? 17 : 236, 8);
				return createCodewords(buffer, version, errorCorrectionLevel);
			}
			/**
			* Encode input data with Reed-Solomon and return codewords with
			* relative error correction bits
			*
			* @param  {BitBuffer} bitBuffer            Data to encode
			* @param  {Number}    version              QR Code version
			* @param  {ErrorCorrectionLevel} errorCorrectionLevel Error correction level
			* @return {Uint8Array}                     Buffer containing encoded codewords
			*/
			function createCodewords(bitBuffer, version, errorCorrectionLevel) {
				const totalCodewords = Utils.getSymbolTotalCodewords(version);
				const dataTotalCodewords = totalCodewords - ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
				const ecTotalBlocks = ECCode.getBlocksCount(version, errorCorrectionLevel);
				const blocksInGroup1 = ecTotalBlocks - totalCodewords % ecTotalBlocks;
				const totalCodewordsInGroup1 = Math.floor(totalCodewords / ecTotalBlocks);
				const dataCodewordsInGroup1 = Math.floor(dataTotalCodewords / ecTotalBlocks);
				const dataCodewordsInGroup2 = dataCodewordsInGroup1 + 1;
				const ecCount = totalCodewordsInGroup1 - dataCodewordsInGroup1;
				const rs = new ReedSolomonEncoder(ecCount);
				let offset = 0;
				const dcData = new Array(ecTotalBlocks);
				const ecData = new Array(ecTotalBlocks);
				let maxDataSize = 0;
				const buffer = new Uint8Array(bitBuffer.buffer);
				for (let b = 0; b < ecTotalBlocks; b++) {
					const dataSize = b < blocksInGroup1 ? dataCodewordsInGroup1 : dataCodewordsInGroup2;
					dcData[b] = buffer.slice(offset, offset + dataSize);
					ecData[b] = rs.encode(dcData[b]);
					offset += dataSize;
					maxDataSize = Math.max(maxDataSize, dataSize);
				}
				const data = new Uint8Array(totalCodewords);
				let index = 0;
				let i, r;
				for (i = 0; i < maxDataSize; i++) for (r = 0; r < ecTotalBlocks; r++) if (i < dcData[r].length) data[index++] = dcData[r][i];
				for (i = 0; i < ecCount; i++) for (r = 0; r < ecTotalBlocks; r++) data[index++] = ecData[r][i];
				return data;
			}
			/**
			* Build QR Code symbol
			*
			* @param  {String} data                 Input string
			* @param  {Number} version              QR Code version
			* @param  {ErrorCorretionLevel} errorCorrectionLevel Error level
			* @param  {MaskPattern} maskPattern     Mask pattern
			* @return {Object}                      Object containing symbol data
			*/
			function createSymbol(data, version, errorCorrectionLevel, maskPattern) {
				let segments;
				if (Array.isArray(data)) segments = Segments.fromArray(data);
				else if (typeof data === "string") {
					let estimatedVersion = version;
					if (!estimatedVersion) {
						const rawSegments = Segments.rawSplit(data);
						estimatedVersion = Version.getBestVersionForData(rawSegments, errorCorrectionLevel);
					}
					segments = Segments.fromString(data, estimatedVersion || 40);
				} else throw new Error("Invalid data");
				const bestVersion = Version.getBestVersionForData(segments, errorCorrectionLevel);
				if (!bestVersion) throw new Error("The amount of data is too big to be stored in a QR Code");
				if (!version) version = bestVersion;
				else if (version < bestVersion) throw new Error("\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + bestVersion + ".\n");
				const dataBits = createData(version, errorCorrectionLevel, segments);
				const moduleCount = Utils.getSymbolSize(version);
				const modules = new BitMatrix(moduleCount);
				setupFinderPattern(modules, version);
				setupTimingPattern(modules);
				setupAlignmentPattern(modules, version);
				setupFormatInfo(modules, errorCorrectionLevel, 0);
				if (version >= 7) setupVersionInfo(modules, version);
				setupData(modules, dataBits);
				if (isNaN(maskPattern)) maskPattern = MaskPattern.getBestMask(modules, setupFormatInfo.bind(null, modules, errorCorrectionLevel));
				MaskPattern.applyMask(maskPattern, modules);
				setupFormatInfo(modules, errorCorrectionLevel, maskPattern);
				return {
					modules,
					version,
					errorCorrectionLevel,
					maskPattern,
					segments
				};
			}
			/**
			* QR Code
			*
			* @param {String | Array} data                 Input data
			* @param {Object} options                      Optional configurations
			* @param {Number} options.version              QR Code version
			* @param {String} options.errorCorrectionLevel Error correction level
			* @param {Function} options.toSJISFunc         Helper func to convert utf8 to sjis
			*/
			exports.create = function create(data, options) {
				if (typeof data === "undefined" || data === "") throw new Error("No input text");
				let errorCorrectionLevel = ECLevel.M;
				let version;
				let mask;
				if (typeof options !== "undefined") {
					errorCorrectionLevel = ECLevel.from(options.errorCorrectionLevel, ECLevel.M);
					version = Version.from(options.version);
					mask = MaskPattern.from(options.maskPattern);
					if (options.toSJISFunc) Utils.setToSJISFunction(options.toSJISFunc);
				}
				return createSymbol(data, version, errorCorrectionLevel, mask);
			};
		}));
		//#endregion
		//#region node_modules/qrcode/lib/renderer/utils.js
		var require_utils = /* @__PURE__ */ __commonJSMin(((exports) => {
			function hex2rgba(hex) {
				if (typeof hex === "number") hex = hex.toString();
				if (typeof hex !== "string") throw new Error("Color should be defined as hex string");
				let hexCode = hex.slice().replace("#", "").split("");
				if (hexCode.length < 3 || hexCode.length === 5 || hexCode.length > 8) throw new Error("Invalid hex color: " + hex);
				if (hexCode.length === 3 || hexCode.length === 4) hexCode = Array.prototype.concat.apply([], hexCode.map(function(c) {
					return [c, c];
				}));
				if (hexCode.length === 6) hexCode.push("F", "F");
				const hexValue = parseInt(hexCode.join(""), 16);
				return {
					r: hexValue >> 24 & 255,
					g: hexValue >> 16 & 255,
					b: hexValue >> 8 & 255,
					a: hexValue & 255,
					hex: "#" + hexCode.slice(0, 6).join("")
				};
			}
			exports.getOptions = function getOptions(options) {
				if (!options) options = {};
				if (!options.color) options.color = {};
				const margin = typeof options.margin === "undefined" || options.margin === null || options.margin < 0 ? 4 : options.margin;
				const width = options.width && options.width >= 21 ? options.width : void 0;
				const scale = options.scale || 4;
				return {
					width,
					scale: width ? 4 : scale,
					margin,
					color: {
						dark: hex2rgba(options.color.dark || "#000000ff"),
						light: hex2rgba(options.color.light || "#ffffffff")
					},
					type: options.type,
					rendererOpts: options.rendererOpts || {}
				};
			};
			exports.getScale = function getScale(qrSize, opts) {
				return opts.width && opts.width >= qrSize + opts.margin * 2 ? opts.width / (qrSize + opts.margin * 2) : opts.scale;
			};
			exports.getImageWidth = function getImageWidth(qrSize, opts) {
				const scale = exports.getScale(qrSize, opts);
				return Math.floor((qrSize + opts.margin * 2) * scale);
			};
			exports.qrToImageData = function qrToImageData(imgData, qr, opts) {
				const size = qr.modules.size;
				const data = qr.modules.data;
				const scale = exports.getScale(size, opts);
				const symbolSize = Math.floor((size + opts.margin * 2) * scale);
				const scaledMargin = opts.margin * scale;
				const palette = [opts.color.light, opts.color.dark];
				for (let i = 0; i < symbolSize; i++) for (let j = 0; j < symbolSize; j++) {
					let posDst = (i * symbolSize + j) * 4;
					let pxColor = opts.color.light;
					if (i >= scaledMargin && j >= scaledMargin && i < symbolSize - scaledMargin && j < symbolSize - scaledMargin) {
						const iSrc = Math.floor((i - scaledMargin) / scale);
						const jSrc = Math.floor((j - scaledMargin) / scale);
						pxColor = palette[data[iSrc * size + jSrc] ? 1 : 0];
					}
					imgData[posDst++] = pxColor.r;
					imgData[posDst++] = pxColor.g;
					imgData[posDst++] = pxColor.b;
					imgData[posDst] = pxColor.a;
				}
			};
		}));
		//#endregion
		//#region node_modules/qrcode/lib/renderer/canvas.js
		var require_canvas = /* @__PURE__ */ __commonJSMin(((exports) => {
			const Utils = require_utils();
			function clearCanvas(ctx, canvas, size) {
				ctx.clearRect(0, 0, canvas.width, canvas.height);
				if (!canvas.style) canvas.style = {};
				canvas.height = size;
				canvas.width = size;
				canvas.style.height = size + "px";
				canvas.style.width = size + "px";
			}
			function getCanvasElement() {
				try {
					return document.createElement("canvas");
				} catch (e) {
					throw new Error("You need to specify a canvas element");
				}
			}
			exports.render = function render(qrData, canvas, options) {
				let opts = options;
				let canvasEl = canvas;
				if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
					opts = canvas;
					canvas = void 0;
				}
				if (!canvas) canvasEl = getCanvasElement();
				opts = Utils.getOptions(opts);
				const size = Utils.getImageWidth(qrData.modules.size, opts);
				const ctx = canvasEl.getContext("2d");
				const image = ctx.createImageData(size, size);
				Utils.qrToImageData(image.data, qrData, opts);
				clearCanvas(ctx, canvasEl, size);
				ctx.putImageData(image, 0, 0);
				return canvasEl;
			};
			exports.renderToDataURL = function renderToDataURL(qrData, canvas, options) {
				let opts = options;
				if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
					opts = canvas;
					canvas = void 0;
				}
				if (!opts) opts = {};
				const canvasEl = exports.render(qrData, canvas, opts);
				const type = opts.type || "image/png";
				const rendererOpts = opts.rendererOpts || {};
				return canvasEl.toDataURL(type, rendererOpts.quality);
			};
		}));
		//#endregion
		//#region node_modules/qrcode/lib/renderer/svg-tag.js
		var require_svg_tag = /* @__PURE__ */ __commonJSMin(((exports) => {
			const Utils = require_utils();
			function getColorAttrib(color, attrib) {
				const alpha = color.a / 255;
				const str = attrib + "=\"" + color.hex + "\"";
				return alpha < 1 ? str + " " + attrib + "-opacity=\"" + alpha.toFixed(2).slice(1) + "\"" : str;
			}
			function svgCmd(cmd, x, y) {
				let str = cmd + x;
				if (typeof y !== "undefined") str += " " + y;
				return str;
			}
			function qrToPath(data, size, margin) {
				let path = "";
				let moveBy = 0;
				let newRow = false;
				let lineLength = 0;
				for (let i = 0; i < data.length; i++) {
					const col = Math.floor(i % size);
					const row = Math.floor(i / size);
					if (!col && !newRow) newRow = true;
					if (data[i]) {
						lineLength++;
						if (!(i > 0 && col > 0 && data[i - 1])) {
							path += newRow ? svgCmd("M", col + margin, .5 + row + margin) : svgCmd("m", moveBy, 0);
							moveBy = 0;
							newRow = false;
						}
						if (!(col + 1 < size && data[i + 1])) {
							path += svgCmd("h", lineLength);
							lineLength = 0;
						}
					} else moveBy++;
				}
				return path;
			}
			exports.render = function render(qrData, options, cb) {
				const opts = Utils.getOptions(options);
				const size = qrData.modules.size;
				const data = qrData.modules.data;
				const qrcodesize = size + opts.margin * 2;
				const bg = !opts.color.light.a ? "" : "<path " + getColorAttrib(opts.color.light, "fill") + " d=\"M0 0h" + qrcodesize + "v" + qrcodesize + "H0z\"/>";
				const path = "<path " + getColorAttrib(opts.color.dark, "stroke") + " d=\"" + qrToPath(data, size, opts.margin) + "\"/>";
				const viewBox = "viewBox=\"0 0 " + qrcodesize + " " + qrcodesize + "\"";
				const svgTag = "<svg xmlns=\"http://www.w3.org/2000/svg\" " + (!opts.width ? "" : "width=\"" + opts.width + "\" height=\"" + opts.width + "\" ") + viewBox + " shape-rendering=\"crispEdges\">" + bg + path + "</svg>\n";
				if (typeof cb === "function") cb(null, svgTag);
				return svgTag;
			};
		}));
		//#endregion
		//#region src/client/rpc.ts
		var import_browser = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports) => {
			const canPromise = require_can_promise();
			const QRCode = require_qrcode();
			const CanvasRenderer = require_canvas();
			const SvgRenderer = require_svg_tag();
			function renderCanvas(renderFunc, canvas, text, opts, cb) {
				const args = [].slice.call(arguments, 1);
				const argsNum = args.length;
				const isLastArgCb = typeof args[argsNum - 1] === "function";
				if (!isLastArgCb && !canPromise()) throw new Error("Callback required as last argument");
				if (isLastArgCb) {
					if (argsNum < 2) throw new Error("Too few arguments provided");
					if (argsNum === 2) {
						cb = text;
						text = canvas;
						canvas = opts = void 0;
					} else if (argsNum === 3) {
						if (canvas.getContext && typeof cb === "undefined") {
							cb = opts;
							opts = void 0;
						} else {
							cb = opts;
							opts = text;
							text = canvas;
							canvas = void 0;
						}
					}
				} else {
					if (argsNum < 1) throw new Error("Too few arguments provided");
					if (argsNum === 1) {
						text = canvas;
						canvas = opts = void 0;
					} else if (argsNum === 2 && !canvas.getContext) {
						opts = text;
						text = canvas;
						canvas = void 0;
					}
					return new Promise(function(resolve, reject) {
						try {
							resolve(renderFunc(QRCode.create(text, opts), canvas, opts));
						} catch (e) {
							reject(e);
						}
					});
				}
				try {
					const data = QRCode.create(text, opts);
					cb(null, renderFunc(data, canvas, opts));
				} catch (e) {
					cb(e);
				}
			}
			exports.create = QRCode.create;
			exports.toCanvas = renderCanvas.bind(null, CanvasRenderer.render);
			exports.toDataURL = renderCanvas.bind(null, CanvasRenderer.renderToDataURL);
			exports.toString = renderCanvas.bind(null, function(data, _, opts) {
				return SvgRenderer.render(data, opts);
			});
		})))(), 1);
		/**
		* Browser-side RPC contract for the notify configuration channel.
		*
		* The channel/endpoint strings and the config wire shape are DUPLICATED with
		* `src/notify-rpc.ts` / `src/types.ts` (the browser bundle cannot import a Host
		* file). Keep them in lockstep. The client calls a loopback-only channel on the
		* host `connection.rpc`; the host applies the write and persists it.
		*/
		/** Absolute logical channel the host registers (see src/notify-rpc.ts). */
		const NOTIFY_RPC_CHANNEL = "/dsh-notify";
		/** Endpoint names (see src/notify-rpc.ts). */
		const NOTIFY_ENDPOINTS = Object.freeze({
			configGet: "notify.config.get",
			configSet: "notify.config.set",
			wechatStatus: "notify.wechat.status",
			wechatRelogin: "notify.wechat.relogin",
			wecomAibotStatus: "notify.wecom-aibot.status",
			wecomAibotQrStart: "notify.wecom-aibot.qr-start"
		});
		//#endregion
		//#region \0dsh-css:src/client/NotifySettings.module.css.mjs
		const css = ".MGFJ8G_page{flex-direction:column;gap:20px;max-width:640px;padding:8px 4px 32px;font-size:13px;display:flex}.MGFJ8G_pageHint{opacity:.68;margin:0;font-size:12px;line-height:1.5}.MGFJ8G_status{opacity:.7;margin:0;font-size:13px}.MGFJ8G_section{border:1px solid var(--dsw-alias-border-l2,#7f7f7f38);border-radius:12px;flex-direction:column;gap:4px;padding:14px 16px;display:flex}.MGFJ8G_sectionTitle{text-transform:uppercase;letter-spacing:.04em;opacity:.55;margin:0 0 6px;font-size:12px;font-weight:600}.MGFJ8G_field{flex-direction:column;gap:6px;padding:6px 0;display:flex}.MGFJ8G_fieldHead{justify-content:space-between;align-items:center;gap:8px;display:flex}.MGFJ8G_label{font-size:13px;line-height:1.3}.MGFJ8G_hint{opacity:.6;margin:0;font-size:11px}.MGFJ8G_input{box-sizing:border-box;width:100%;font:inherit;color:inherit;background:var(--dsw-alias-bg-layer-2,#7f7f7f0d);border:1px solid var(--dsw-alias-border-l2,#7f7f7f40);border-radius:8px;padding:8px 10px;font-size:13px}.MGFJ8G_input:focus{outline:2px solid var(--dsw-alias-brand-primary,#4f6ef7);outline-offset:-1px;border-color:#0000}.MGFJ8G_input:disabled{opacity:.55}.MGFJ8G_toggle{flex:none;width:34px;height:20px;position:relative}.MGFJ8G_toggleInput{z-index:1;opacity:0;cursor:pointer;margin:0;position:absolute;top:0;bottom:0;left:0;right:0}.MGFJ8G_toggleInput:disabled{cursor:default}.MGFJ8G_toggleTrack{background:var(--dsw-alias-border-l2,#7f7f7f4d);pointer-events:none;border-radius:999px;transition:background .14s;position:absolute;top:0;bottom:0;left:0;right:0}.MGFJ8G_toggleInput:checked+.MGFJ8G_toggleTrack{background:var(--dsw-alias-brand-primary,#4f6ef7)}.MGFJ8G_toggleThumb{pointer-events:none;background:#fff;border-radius:50%;width:16px;height:16px;transition:transform .14s;position:absolute;top:2px;left:2px;box-shadow:0 1px 2px #0000004d}.MGFJ8G_toggleInput:checked+.MGFJ8G_toggleTrack+.MGFJ8G_toggleThumb{transform:translate(14px)}.MGFJ8G_toggleInput:disabled+.MGFJ8G_toggleTrack,.MGFJ8G_toggleInput:disabled+.MGFJ8G_toggleTrack+.MGFJ8G_toggleThumb{opacity:.6}.MGFJ8G_select{border:1px solid var(--dsw-alias-border-l2,#7f7f7f40);border-radius:8px;width:fit-content;display:inline-flex;overflow:hidden}.MGFJ8G_selectOption{font:inherit;cursor:pointer;color:inherit;opacity:.7;background:0 0;border:0;padding:6px 12px;font-size:12px}.MGFJ8G_selectOption+.MGFJ8G_selectOption{border-left:1px solid var(--dsw-alias-border-l2,#7f7f7f40)}.MGFJ8G_selectOption[data-active]{background:var(--dsw-alias-brand-primary,#4f6ef7);color:#fff;opacity:1}.MGFJ8G_selectOption:disabled{opacity:.4;cursor:default}.MGFJ8G_qrBox{flex-direction:column;align-items:flex-start;gap:8px;padding:10px 0 4px;display:flex}.MGFJ8G_qrImg{border:1px solid var(--dsw-alias-border-l2,#7f7f7f40);background:#fff;border-radius:8px;width:180px;height:180px;padding:6px}.MGFJ8G_footer{justify-content:flex-end;align-items:center;gap:10px;margin-top:4px;display:flex}.MGFJ8G_failed{color:var(--dsw-alias-state-error-primary,#dc2626);margin:0 auto 0 0;font-size:12px}.MGFJ8G_discard{font:inherit;border:1px solid var(--dsw-alias-border-l2,#7f7f7f4d);cursor:pointer;color:inherit;background:0 0;border-radius:8px;padding:7px 14px;font-size:13px}.MGFJ8G_discard:hover{background:var(--dsw-alias-bg-layer-2,#7f7f7f14)}.MGFJ8G_discard:disabled{opacity:.5;cursor:default}.MGFJ8G_save{font:inherit;background:var(--dsw-alias-brand-primary,#4f6ef7);color:#fff;cursor:pointer;border:0;border-radius:8px;padding:7px 16px;font-size:13px;font-weight:600}.MGFJ8G_save:hover{filter:brightness(1.06)}.MGFJ8G_save:disabled{opacity:.5;cursor:default}";
		const tagId = "dsh-notify-plugin/NotifySettings.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-notify-plugin";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var NotifySettings_module_css_default = {
			"discard": "MGFJ8G_discard",
			"failed": "MGFJ8G_failed",
			"field": "MGFJ8G_field",
			"fieldHead": "MGFJ8G_fieldHead",
			"footer": "MGFJ8G_footer",
			"hint": "MGFJ8G_hint",
			"input": "MGFJ8G_input",
			"label": "MGFJ8G_label",
			"page": "MGFJ8G_page",
			"pageHint": "MGFJ8G_pageHint",
			"qrBox": "MGFJ8G_qrBox",
			"qrImg": "MGFJ8G_qrImg",
			"save": "MGFJ8G_save",
			"section": "MGFJ8G_section",
			"sectionTitle": "MGFJ8G_sectionTitle",
			"select": "MGFJ8G_select",
			"selectOption": "MGFJ8G_selectOption",
			"status": "MGFJ8G_status",
			"toggle": "MGFJ8G_toggle",
			"toggleInput": "MGFJ8G_toggleInput",
			"toggleThumb": "MGFJ8G_toggleThumb",
			"toggleTrack": "MGFJ8G_toggleTrack"
		};
		//#endregion
		//#region src/client/NotifySettings.tsx
		/**
		* The "通知" settings page — a top-level Settings sidebar entry that lets the
		* user configure notify channels and event filters. Data is read/written over
		* the host's /dsh-notify RPC channel; edits are staged locally and committed as
		* one config write on Save, and the host persists them for the next start.
		*/
		/**
		* Recursively set a path like `channels.system.sound` in a shallow copy.
		* @param obj - source object.
		* @param path - dot path to the leaf.
		* @param value - leaf value.
		* @returns a new object with the leaf replaced.
		*/
		function setAt(obj, path, value) {
			const parts = path.split(".");
			const head = parts[0];
			if (parts.length === 1) return {
				...obj,
				[head]: value
			};
			const next = obj[head] ?? {};
			return {
				...obj,
				[head]: setAt(next, parts.slice(1).join("."), value)
			};
		}
		/** Read a value at a dot path. */
		function getAt(obj, path) {
			return path.split(".").reduce((acc, key) => acc && typeof acc === "object" ? acc[key] : void 0, obj);
		}
		/** Default config the page shows before the first load lands. */
		const DEFAULTS = {
			enabled: true,
			channels: {
				system: {
					enabled: true,
					sound: true,
					soundName: ""
				},
				webhook: {
					enabled: false,
					url: ""
				},
				wecom: {
					enabled: false,
					webhookUrl: "",
					msgType: "markdown"
				},
				wecomAibot: {
					enabled: false,
					botId: "",
					secret: "",
					toChatIds: [],
					interactive: true
				},
				wechat: {
					enabled: false,
					toUserIds: []
				},
				telegram: {
					enabled: false,
					botToken: "",
					chatId: "",
					parseMode: "HTML"
				}
			},
			events: {
				conversationCompleted: true,
				conversationPaused: true,
				conversationFailed: true,
				authorizationRequired: true,
				confirmationRequired: true,
				todoProgress: true
			},
			titlePrefix: "",
			mainAgentOnly: true
		};
		/** One labelled toggle row. */
		function ToggleRow(props) {
			const { t } = props;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: NotifySettings_module_css_default.field,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: NotifySettings_module_css_default.fieldHead,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
						className: NotifySettings_module_css_default.label,
						htmlFor: `notify-${props.labelKey}`,
						children: t(props.labelKey)
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: NotifySettings_module_css_default.toggle,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								id: `notify-${props.labelKey}`,
								className: NotifySettings_module_css_default.toggleInput,
								type: "checkbox",
								checked: props.checked,
								disabled: props.disabled === true,
								onChange: (event) => {
									props.onChange(event.target.checked);
								}
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: NotifySettings_module_css_default.toggleTrack }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: NotifySettings_module_css_default.toggleThumb })
						]
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: NotifySettings_module_css_default.hint,
					children: t(props.hintKey)
				})]
			});
		}
		/** One text input row. */
		function TextRow(props) {
			const { t } = props;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: NotifySettings_module_css_default.field,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
						className: NotifySettings_module_css_default.label,
						htmlFor: `notify-${props.labelKey}`,
						children: t(props.labelKey)
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						id: `notify-${props.labelKey}`,
						className: NotifySettings_module_css_default.input,
						type: "text",
						value: props.value,
						placeholder: props.placeholder ?? "",
						disabled: props.disabled === true,
						spellCheck: false,
						onChange: (event) => {
							props.onChange(event.target.value);
						}
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: NotifySettings_module_css_default.hint,
						children: t(props.hintKey)
					})
				]
			});
		}
		/** A segmented enum select (markdown/text, HTML/MarkdownV2/text). */
		function SelectRow(props) {
			const { t } = props;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: NotifySettings_module_css_default.field,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
					className: NotifySettings_module_css_default.label,
					children: t(props.labelKey)
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: NotifySettings_module_css_default.select,
					role: "radiogroup",
					"aria-label": t(props.labelKey),
					children: props.options.map((option) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: NotifySettings_module_css_default.selectOption,
						"data-active": props.value === option ? "" : void 0,
						disabled: props.disabled === true,
						role: "radio",
						"aria-checked": props.value === option,
						onClick: () => {
							props.onChange(option);
						},
						children: option
					}, option))
				})]
			});
		}
		/**
		* WeChat ClawBot login / status panel. Polls the host for the adapter status
		* while the channel is enabled and renders the login QR code (encoded locally
		* from the iLink QR payload) when the host is waiting for a scan.
		*/
		function WeChatPanel(props) {
			const { t } = props;
			const [status, setStatus] = (0, react.useState)(null);
			const [qrUrl, setQrUrl] = (0, react.useState)(null);
			const [relogging, setRelogging] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				if (!props.enabled) {
					setStatus(null);
					return;
				}
				let cancelled = false;
				const refresh = async () => {
					const res = await props.rpcCall(NOTIFY_RPC_CHANNEL, NOTIFY_ENDPOINTS.wechatStatus, {});
					if (!cancelled && res.ok && res.value && typeof res.value === "object") setStatus(res.value);
				};
				refresh();
				const timer = setInterval(() => {
					refresh();
				}, 5e3);
				return () => {
					cancelled = true;
					clearInterval(timer);
				};
			}, [props.enabled]);
			const qrContent = status?.state === "login" ? status.qrContent : void 0;
			(0, react.useEffect)(() => {
				let cancelled = false;
				if (!qrContent) {
					setQrUrl(null);
					return;
				}
				import_browser.toDataURL(qrContent, {
					width: 220,
					margin: 1
				}).then((url) => {
					if (!cancelled) setQrUrl(url);
				}).catch(() => {
					if (!cancelled) setQrUrl(null);
				});
				return () => {
					cancelled = true;
				};
			}, [qrContent]);
			const relogin = async () => {
				setRelogging(true);
				const res = await props.rpcCall(NOTIFY_RPC_CHANNEL, NOTIFY_ENDPOINTS.wechatRelogin, {});
				if (res.ok && res.value && typeof res.value === "object") setStatus(res.value);
				setRelogging(false);
			};
			if (!props.enabled) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: NotifySettings_module_css_default.field,
				children: [
					status?.state === "ready" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						className: NotifySettings_module_css_default.hint,
						children: [
							t("wechatStatusReady"),
							status.accountId ? ` (${status.accountId})` : "",
							" · ",
							t("wechatKnownUsers"),
							": ",
							status.knownUsers.length
						]
					}) : null,
					status?.state === "ready" && status.knownUsers.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: NotifySettings_module_css_default.hint,
						children: t("wechatNoUsers")
					}) : null,
					status?.state === "login" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: NotifySettings_module_css_default.qrBox,
						children: [qrUrl ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
							className: NotifySettings_module_css_default.qrImg,
							src: qrUrl,
							alt: t("wechatScanHint")
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: NotifySettings_module_css_default.hint,
							children: t("wechatQrLoading")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: NotifySettings_module_css_default.hint,
							children: t("wechatScanHint")
						})]
					}) : null,
					status?.state === "error" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						className: NotifySettings_module_css_default.failed,
						role: "alert",
						children: [
							t("wechatStatusError"),
							": ",
							status.error ?? ""
						]
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: NotifySettings_module_css_default.discard,
						disabled: relogging,
						onClick: () => void relogin(),
						children: relogging ? t("wechatRelogging") : t("wechatRelogin")
					}) })
				]
			});
		}
		/**
		* WeCom AI Bot (智能机器人) association / status panel. The "扫码关联" button
		* starts the host-side QR flow; while an attempt is pending the panel renders
		* the QR code (encoded locally from the auth URL) and polls the adapter
		* status. A successful association fills BotId/Secret into the host config —
		* the parent merges just those fields without discarding other staged edits.
		*/
		function WeComAiBotPanel(props) {
			const { t } = props;
			const [status, setStatus] = (0, react.useState)(null);
			const [qrUrl, setQrUrl] = (0, react.useState)(null);
			const [starting, setStarting] = (0, react.useState)(false);
			const [startError, setStartError] = (0, react.useState)(null);
			const wasPending = (0, react.useRef)(false);
			const latest = (0, react.useRef)(props);
			latest.current = props;
			(0, react.useEffect)(() => {
				if (!props.enabled) {
					setStatus(null);
					return;
				}
				let cancelled = false;
				const refresh = async () => {
					const res = await latest.current.rpcCall(NOTIFY_RPC_CHANNEL, NOTIFY_ENDPOINTS.wecomAibotStatus, {});
					if (cancelled || !res.ok || !res.value || typeof res.value !== "object") return;
					const next = res.value;
					if (wasPending.current && next.qr.phase === "idle") latest.current.onAssociated();
					wasPending.current = next.qr.phase === "pending";
					setStatus(next);
				};
				refresh();
				const timer = setInterval(() => {
					refresh();
				}, 3e3);
				return () => {
					cancelled = true;
					clearInterval(timer);
				};
			}, [props.enabled]);
			const authUrl = status?.qr.phase === "pending" ? status.qr.authUrl : void 0;
			(0, react.useEffect)(() => {
				let cancelled = false;
				if (!authUrl) {
					setQrUrl(null);
					return;
				}
				import_browser.toDataURL(authUrl, {
					width: 220,
					margin: 1
				}).then((url) => {
					if (!cancelled) setQrUrl(url);
				}).catch(() => {
					if (!cancelled) setQrUrl(null);
				});
				return () => {
					cancelled = true;
				};
			}, [authUrl]);
			const startQr = async () => {
				setStarting(true);
				setStartError(null);
				try {
					const res = await props.rpcCall(NOTIFY_RPC_CHANNEL, NOTIFY_ENDPOINTS.wecomAibotQrStart, {});
					if (!res.ok) throw new Error(res.error?.message ?? "QR start failed");
					const authUrl = res.value?.authUrl;
					if (typeof authUrl !== "string" || !authUrl) throw new Error("QR URL not available");
					wasPending.current = true;
					setStatus((s) => ({
						state: s?.state ?? "disabled",
						knownChats: s?.knownChats ?? [],
						qr: {
							phase: "pending",
							authUrl
						}
					}));
				} catch (error) {
					setStartError(error instanceof Error ? error.message : String(error));
				} finally {
					setStarting(false);
				}
			};
			if (!props.enabled) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: NotifySettings_module_css_default.field,
				children: [
					status?.state === "ready" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						className: NotifySettings_module_css_default.hint,
						children: [
							t("wecomAibotStatusReady"),
							" · ",
							t("wecomAibotKnownChats"),
							": ",
							status.knownChats.length
						]
					}) : null,
					status?.state === "ready" && status.knownChats.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: NotifySettings_module_css_default.hint,
						children: t("wecomAibotNoChats")
					}) : null,
					status?.state === "connecting" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: NotifySettings_module_css_default.hint,
						children: t("wecomAibotStatusConnecting")
					}) : null,
					status?.state === "error" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						className: NotifySettings_module_css_default.failed,
						role: "alert",
						children: [
							t("wecomAibotStatusError"),
							": ",
							status.error ?? ""
						]
					}) : null,
					status?.qr.phase === "pending" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: NotifySettings_module_css_default.qrBox,
						children: [qrUrl ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
							className: NotifySettings_module_css_default.qrImg,
							src: qrUrl,
							alt: t("wecomAibotScanHint")
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: NotifySettings_module_css_default.hint,
							children: t("wecomAibotQrLoading")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: NotifySettings_module_css_default.hint,
							children: t("wecomAibotScanHint")
						})]
					}) : null,
					startError ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: NotifySettings_module_css_default.failed,
						role: "alert",
						children: startError
					}) : null,
					status?.qr.phase === "error" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: NotifySettings_module_css_default.failed,
						role: "alert",
						children: status.qr.error ?? ""
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: NotifySettings_module_css_default.discard,
						disabled: starting,
						onClick: () => void startQr(),
						children: starting ? t("wecomAibotQrStarting") : t("wecomAibotQrStart")
					}) })
				]
			});
		}
		/** The full notify configuration page. */
		function NotifySettings(props) {
			const { t } = props;
			const [load, setLoad] = (0, react.useState)({ status: "loading" });
			const [config, setConfig] = (0, react.useState)(DEFAULTS);
			const [draft, setDraft] = (0, react.useState)(DEFAULTS);
			const [saving, setSaving] = (0, react.useState)(false);
			const [saveError, setSaveError] = (0, react.useState)(null);
			const dirty = (0, react.useMemo)(() => JSON.stringify(config) !== JSON.stringify(draft), [config, draft]);
			const refreshAssociation = async () => {
				const res = await props.rpcCall(NOTIFY_RPC_CHANNEL, NOTIFY_ENDPOINTS.configGet, {});
				if (!res.ok || !res.value || typeof res.value !== "object") return;
				const bot = res.value.channels?.wecomAibot;
				if (!bot) return;
				const merge = (current) => ({
					...current,
					channels: {
						...current.channels,
						wecomAibot: {
							...current.channels?.wecomAibot,
							enabled: bot.enabled,
							botId: bot.botId,
							secret: bot.secret
						}
					}
				});
				setConfig(merge);
				setDraft(merge);
			};
			const fetchConfig = async () => {
				try {
					const res = await props.rpcCall(NOTIFY_RPC_CHANNEL, NOTIFY_ENDPOINTS.configGet, {});
					if (res.ok && res.value && typeof res.value === "object") {
						setConfig(res.value);
						setDraft(res.value);
						setLoad({ status: "ready" });
					} else if (!res.ok) setLoad({
						status: "error",
						message: res.error?.message ?? "failed to load config"
					});
					else setLoad({
						status: "error",
						message: "config not available"
					});
				} catch (error) {
					setLoad({
						status: "error",
						message: error instanceof Error ? error.message : String(error)
					});
				}
			};
			(0, react.useEffect)(() => {
				fetchConfig();
			}, []);
			const setField = (path, value) => {
				setDraft((d) => setAt({ ...d }, path, value));
				setSaveError(null);
			};
			const save = async () => {
				setSaving(true);
				setSaveError(null);
				const res = await props.rpcCall(NOTIFY_RPC_CHANNEL, NOTIFY_ENDPOINTS.configSet, draft);
				if (res.ok) {
					const next = res.value ?? draft;
					setConfig(next);
					setDraft(next);
				} else setSaveError(res.error?.message ?? "save failed");
				setSaving(false);
			};
			const startOver = () => {
				setDraft(config);
				setSaveError(null);
			};
			const c = (path) => getAt(draft, path);
			const cd = (path, fallback) => {
				const v = c(path);
				return typeof v === "boolean" ? v : fallback;
			};
			const cs = (path, fallback = "") => {
				const v = c(path);
				return typeof v === "string" ? v : typeof v === "number" ? String(v) : fallback;
			};
			const enabled = () => cd("enabled", true);
			if (load.status === "loading") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: NotifySettings_module_css_default.page,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: NotifySettings_module_css_default.status,
					children: t("loading")
				})
			});
			if (load.status === "error") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: NotifySettings_module_css_default.page,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
					className: NotifySettings_module_css_default.status,
					role: "alert",
					children: [
						t("loadError"),
						": ",
						load.message
					]
				})
			});
			const sysOn = cd("channels.system.enabled", true);
			const webhookOn = cd("channels.webhook.enabled", false);
			const wecomOn = cd("channels.wecom.enabled", false);
			const aibotOn = cd("channels.wecomAibot.enabled", false);
			const wechatOn = cd("channels.wechat.enabled", false);
			const telegramOn = cd("channels.telegram.enabled", false);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: NotifySettings_module_css_default.page,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: NotifySettings_module_css_default.pageHint,
						children: t("pageHint")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: NotifySettings_module_css_default.section,
						"aria-label": t("notify"),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
							className: NotifySettings_module_css_default.sectionTitle,
							children: t("notifyTitle")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleRow, {
							t,
							labelKey: "enabled",
							hintKey: "enabledHint",
							checked: enabled(),
							onChange: (v) => setField("enabled", v)
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: NotifySettings_module_css_default.section,
						"aria-label": t("channelsSystem"),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: NotifySettings_module_css_default.sectionTitle,
								children: t("channelsSystem")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleRow, {
								t,
								labelKey: "systemEnabled",
								hintKey: "systemEnabledHint",
								checked: sysOn,
								disabled: !enabled(),
								onChange: (v) => setField("channels.system.enabled", v)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleRow, {
								t,
								labelKey: "systemSound",
								hintKey: "systemSoundHint",
								checked: cd("channels.system.sound", true),
								disabled: !enabled() || !sysOn,
								onChange: (v) => setField("channels.system.sound", v)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextRow, {
								t,
								labelKey: "systemSoundName",
								hintKey: "systemSoundNameHint",
								placeholder: "Glass",
								value: cs("channels.system.soundName"),
								disabled: !enabled(),
								onChange: (v) => setField("channels.system.soundName", v)
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: NotifySettings_module_css_default.section,
						"aria-label": t("channelsWebhook"),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: NotifySettings_module_css_default.sectionTitle,
								children: t("channelsWebhook")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleRow, {
								t,
								labelKey: "webhookEnabled",
								hintKey: "webhookEnabledHint",
								checked: webhookOn,
								disabled: !enabled(),
								onChange: (v) => setField("channels.webhook.enabled", v)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextRow, {
								t,
								labelKey: "webhookUrl",
								hintKey: "webhookUrlHint",
								placeholder: "https://example.com/notify",
								value: cs("channels.webhook.url"),
								disabled: !enabled(),
								onChange: (v) => setField("channels.webhook.url", v)
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: NotifySettings_module_css_default.section,
						"aria-label": t("channelsWecom"),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: NotifySettings_module_css_default.sectionTitle,
								children: t("channelsWecom")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleRow, {
								t,
								labelKey: "wecomEnabled",
								hintKey: "wecomEnabledHint",
								checked: wecomOn,
								disabled: !enabled(),
								onChange: (v) => setField("channels.wecom.enabled", v)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextRow, {
								t,
								labelKey: "wecomWebhookUrl",
								hintKey: "wecomWebhookUrlHint",
								placeholder: "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=…",
								value: cs("channels.wecom.webhookUrl"),
								disabled: !enabled(),
								onChange: (v) => setField("channels.wecom.webhookUrl", v)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SelectRow, {
								t,
								labelKey: "wecomMsgType",
								options: ["markdown", "text"],
								value: cs("channels.wecom.msgType", "markdown"),
								disabled: !enabled() || !wecomOn,
								onChange: (v) => setField("channels.wecom.msgType", v)
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: NotifySettings_module_css_default.section,
						"aria-label": t("channelsWecomAibot"),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: NotifySettings_module_css_default.sectionTitle,
								children: t("channelsWecomAibot")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleRow, {
								t,
								labelKey: "wecomAibotEnabled",
								hintKey: "wecomAibotEnabledHint",
								checked: aibotOn,
								disabled: !enabled(),
								onChange: (v) => setField("channels.wecomAibot.enabled", v)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextRow, {
								t,
								labelKey: "wecomAibotBotId",
								hintKey: "wecomAibotBotIdHint",
								placeholder: "aib…",
								value: cs("channels.wecomAibot.botId"),
								disabled: !enabled(),
								onChange: (v) => setField("channels.wecomAibot.botId", v)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextRow, {
								t,
								labelKey: "wecomAibotSecret",
								hintKey: "wecomAibotSecretHint",
								placeholder: "…",
								value: cs("channels.wecomAibot.secret"),
								disabled: !enabled(),
								onChange: (v) => setField("channels.wecomAibot.secret", v)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextRow, {
								t,
								labelKey: "wecomAibotChatIds",
								hintKey: "wecomAibotChatIdsHint",
								placeholder: "zhangsan, wrk…",
								value: (() => {
									const v = c("channels.wecomAibot.toChatIds");
									return Array.isArray(v) ? v.join(", ") : "";
								})(),
								disabled: !enabled() || !aibotOn,
								onChange: (v) => setField("channels.wecomAibot.toChatIds", v.split(/[,\s]+/).map((s) => s.trim()).filter(Boolean))
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleRow, {
								t,
								labelKey: "wecomAibotInteractive",
								hintKey: "wecomAibotInteractiveHint",
								checked: cd("channels.wecomAibot.interactive", true),
								disabled: !enabled() || !aibotOn,
								onChange: (v) => setField("channels.wecomAibot.interactive", v)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(WeComAiBotPanel, {
								rpcCall: props.rpcCall,
								t,
								enabled: enabled(),
								onAssociated: () => void refreshAssociation()
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: NotifySettings_module_css_default.section,
						"aria-label": t("channelsWechat"),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: NotifySettings_module_css_default.sectionTitle,
								children: t("channelsWechat")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleRow, {
								t,
								labelKey: "wechatEnabled",
								hintKey: "wechatEnabledHint",
								checked: wechatOn,
								disabled: !enabled(),
								onChange: (v) => setField("channels.wechat.enabled", v)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextRow, {
								t,
								labelKey: "wechatUserIds",
								hintKey: "wechatUserIdsHint",
								placeholder: "o9cq8…@im.wechat, o9cq8…@im.wechat",
								value: (() => {
									const v = c("channels.wechat.toUserIds");
									return Array.isArray(v) ? v.join(", ") : "";
								})(),
								disabled: !enabled() || !wechatOn,
								onChange: (v) => setField("channels.wechat.toUserIds", v.split(/[,\s]+/).map((s) => s.trim()).filter(Boolean))
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleRow, {
								t,
								labelKey: "wechatInteractive",
								hintKey: "wechatInteractiveHint",
								checked: cd("channels.wechat.interactive", true),
								disabled: !enabled() || !wechatOn,
								onChange: (v) => setField("channels.wechat.interactive", v)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(WeChatPanel, {
								rpcCall: props.rpcCall,
								t,
								enabled: enabled() && wechatOn
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: NotifySettings_module_css_default.section,
						"aria-label": t("channelsTelegram"),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: NotifySettings_module_css_default.sectionTitle,
								children: t("channelsTelegram")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleRow, {
								t,
								labelKey: "telegramEnabled",
								hintKey: "telegramEnabledHint",
								checked: telegramOn,
								disabled: !enabled(),
								onChange: (v) => setField("channels.telegram.enabled", v)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextRow, {
								t,
								labelKey: "telegramToken",
								hintKey: "telegramTokenHint",
								placeholder: "123456:ABC-DEF…",
								value: cs("channels.telegram.botToken"),
								disabled: !enabled() || !telegramOn,
								onChange: (v) => setField("channels.telegram.botToken", v)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextRow, {
								t,
								labelKey: "telegramChatId",
								hintKey: "telegramChatIdHint",
								placeholder: "123456789",
								value: cs("channels.telegram.chatId"),
								disabled: !enabled() || !telegramOn,
								onChange: (v) => setField("channels.telegram.chatId", v)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SelectRow, {
								t,
								labelKey: "telegramParseMode",
								options: [
									"HTML",
									"MarkdownV2",
									"text"
								],
								value: cs("channels.telegram.parseMode", "HTML"),
								disabled: !enabled() || !telegramOn,
								onChange: (v) => setField("channels.telegram.parseMode", v)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleRow, {
								t,
								labelKey: "telegramInteractive",
								hintKey: "telegramInteractiveHint",
								checked: cd("channels.telegram.interactive", true),
								disabled: !enabled() || !telegramOn,
								onChange: (v) => setField("channels.telegram.interactive", v)
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: NotifySettings_module_css_default.section,
						"aria-label": t("eventsTitle"),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: NotifySettings_module_css_default.sectionTitle,
								children: t("eventsTitle")
							}),
							[
								"conversationCompleted",
								"conversationPaused",
								"conversationFailed",
								"authorizationRequired",
								"confirmationRequired",
								"todoProgress"
							].map((key) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleRow, {
								t,
								labelKey: key,
								hintKey: `${key}Hint`,
								checked: cd(`events.${key}`, true),
								disabled: !enabled(),
								onChange: (v) => setField(`events.${key}`, v)
							}, key)),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleRow, {
								t,
								labelKey: "mainAgentOnly",
								hintKey: "mainAgentOnlyHint",
								checked: cd("mainAgentOnly", true),
								disabled: !enabled(),
								onChange: (v) => setField("mainAgentOnly", v)
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: NotifySettings_module_css_default.section,
						"aria-label": t("titlePrefix"),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
							className: NotifySettings_module_css_default.sectionTitle,
							children: t("titlePrefix")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextRow, {
							t,
							labelKey: "titlePrefix",
							hintKey: "titlePrefixHint",
							placeholder: "[MyApp]",
							value: cs("titlePrefix"),
							disabled: !enabled(),
							onChange: (v) => setField("titlePrefix", v)
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: NotifySettings_module_css_default.footer,
						children: [
							saveError ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: NotifySettings_module_css_default.failed,
								role: "alert",
								children: [
									t("saveFailed"),
									": ",
									saveError
								]
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: NotifySettings_module_css_default.discard,
								disabled: !dirty || saving,
								onClick: startOver,
								children: t("discard")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: NotifySettings_module_css_default.save,
								disabled: !dirty || saving,
								onClick: () => void save(),
								children: saving ? t("saving") : t("save")
							})
						]
					})
				]
			});
		}
		//#endregion
		//#region src/client/locales.ts
		/**
		* zh/en dictionaries for the notify settings page (settings.section, nav
		* label "通知"/"Notify"). Keys are shared between the nav label and the page
		* controls; `nav` is the sidebar entry label.
		*/
		const zh = {
			nav: "通知",
			loading: "加载中…",
			loadError: "无法加载通知配置",
			save: "保存",
			saving: "保存中…",
			discard: "放弃修改",
			saveFailed: "保存失败",
			pageHint: "在这里配置通知渠道与触发事件。修改后点击「保存」，配置会持久化并在下次启动时生效。",
			notifyTitle: "通知",
			enabled: "启用通知",
			enabledHint: "开关全局（关闭后不发任何通知）",
			channelsSystem: "系统通知",
			systemEnabled: "系统通知",
			systemEnabledHint: "发送桌面原生通知",
			systemSound: "提示音",
			systemSoundHint: "通知时播放提示音",
			systemSoundName: "提示音名称",
			systemSoundNameHint: "macOS 声音名：Glass、Ping、Sosumi、Basso 等（仅 macOS；Windows/Linux 用系统默认提示音）",
			channelsWebhook: "Webhook",
			webhookEnabled: "Webhook 通知",
			webhookEnabledHint: "向自定义 URL 发送 POST 请求",
			webhookUrl: "Webhook URL",
			webhookUrlHint: "接收通知的 HTTP endpoint",
			channelsWecom: "企业微信",
			wecomEnabled: "企业微信机器人",
			wecomEnabledHint: "企业微信群机器人通知",
			wecomWebhookUrl: "企业微信 Webhook URL",
			wecomWebhookUrlHint: "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=…",
			wecomMsgType: "消息类型",
			channelsWecomAibot: "企业微信智能机器人",
			wecomAibotEnabled: "智能机器人",
			wecomAibotEnabledHint: "企业微信智能机器人通知（WebSocket 长连接，支持主动推送与双向交互，无需公网回调）",
			wecomAibotBotId: "Bot ID",
			wecomAibotBotIdHint: "智能机器人的 BotId，点击「扫码关联」自动填入，也可在企业管理后台手动获取",
			wecomAibotSecret: "Bot Secret",
			wecomAibotSecretHint: "智能机器人的 Secret，扫码关联后自动填入",
			wecomAibotChatIds: "推送目标会话",
			wecomAibotChatIdsHint: "会话 ID（单聊为 userid，群聊为 chatid），逗号分隔；留空推送给所有给机器人发过消息的会话",
			wecomAibotInteractive: "双向交互",
			wecomAibotInteractiveHint: "授权审批发「✅批准/❌拒绝」按钮卡片，提问发选项按钮卡片，点击即答；也可回复 Y/N、选项序号或自由文字续接会话；与 Web 端先到先得",
			wecomAibotQrStart: "扫码关联",
			wecomAibotQrStarting: "关联中…",
			wecomAibotScanHint: "请用企业微信扫描二维码，选择要关联的智能机器人，BotId/Secret 将自动填入",
			wecomAibotQrLoading: "正在获取二维码…",
			wecomAibotStatusReady: "已连接",
			wecomAibotStatusConnecting: "正在连接企业微信…",
			wecomAibotStatusError: "连接失败",
			wecomAibotKnownChats: "可推送会话",
			wecomAibotNoChats: "暂无可推送会话：请先在企业微信里给智能机器人发一条消息，或填写推送目标会话",
			channelsWechat: "微信 (ClawBot)",
			wechatEnabled: "微信 ClawBot",
			wechatEnabledHint: "通过腾讯 iLink 协议推送到个人微信（官方 ClawBot 通道）",
			wechatUserIds: "推送目标用户",
			wechatUserIdsHint: "iLink 用户 ID（xxx@im.wechat），逗号分隔；留空推送给所有给 Bot 发过消息的用户",
			wechatStatusReady: "已登录",
			wechatStatusError: "登录失败",
			wechatKnownUsers: "可推送用户",
			wechatNoUsers: "暂无可推送用户：请先在微信里给 ClawBot 发一条消息",
			wechatScanHint: "请用微信扫描二维码登录，登录后给 Bot 发一条消息即可接收通知",
			wechatQrLoading: "正在获取二维码…",
			wechatRelogin: "重新登录",
			wechatRelogging: "登录中…",
			wechatInteractive: "双向交互",
			wechatInteractiveHint: "在微信里回复即可批准授权（Y/N）、回答问题（选项序号）、或续接最近通知的会话；与 Web 端先到先得",
			channelsTelegram: "Telegram",
			telegramEnabled: "Telegram 机器人",
			telegramEnabledHint: "Telegram 通知",
			telegramToken: "Bot Token",
			telegramTokenHint: "从 @BotFather 获取的机器人 token",
			telegramChatId: "Chat ID",
			telegramChatIdHint: "接收通知的用户或群组 ID",
			telegramParseMode: "解析模式",
			telegramInteractive: "双向交互",
			telegramInteractiveHint: "授权审批发「✅批准/❌拒绝」按钮，提问发选项按钮；也可回复 Y/N、选项序号或自由文字续接会话；与 Web 端先到先得",
			eventsTitle: "触发事件",
			conversationCompleted: "对话完成",
			conversationCompletedHint: "任务成功完成时提醒",
			conversationPaused: "对话暂停",
			conversationPausedHint: "被中断或等待输入时提醒",
			conversationFailed: "对话失败",
			conversationFailedHint: "遇到错误时提醒",
			authorizationRequired: "需要授权",
			authorizationRequiredHint: "请求沙箱权限提升时提醒",
			confirmationRequired: "需要回答",
			confirmationRequiredHint: "Agent 向你提问时提醒",
			todoProgress: "TODO 进度",
			todoProgressHint: "对话中出现 TODO 列表或任务进度推进时提醒（仅进度变化时推送）",
			mainAgentOnly: "仅主 Agent 通知",
			mainAgentOnlyHint: "开启后，子 Agent（subagent）的完成/暂停/失败和 TODO 进度不再推送，只有主 Agent 完成时才通知；授权和提问提醒不受此开关影响",
			titlePrefix: "标题前缀",
			titlePrefixHint: "所有通知标题统一加的前缀，留空不加"
		};
		const en = {
			nav: "Notification",
			loading: "Loading…",
			loadError: "Failed to load notification config",
			save: "Save",
			saving: "Saving…",
			discard: "Discard",
			saveFailed: "Save failed",
			pageHint: "Configure notification channels and trigger events. Changes take effect on Save and persist across restarts.",
			notifyTitle: "Notifications",
			enabled: "Enable notifications",
			enabledHint: "Global switch (off disables every notification)",
			channelsSystem: "System",
			systemEnabled: "System notifications",
			systemEnabledHint: "Send native desktop notifications",
			systemSound: "Play sound",
			systemSoundHint: "Play an alert sound with the notification",
			systemSoundName: "Sound name",
			systemSoundNameHint: "macOS sound: Glass, Ping, Sosumi, Basso, etc. (macOS only; Windows/Linux use the OS default alert sound)",
			channelsWebhook: "Webhook",
			webhookEnabled: "Webhook",
			webhookEnabledHint: "POST to a custom endpoint",
			webhookUrl: "Webhook URL",
			webhookUrlHint: "HTTP endpoint that receives notifications",
			channelsWecom: "WeCom",
			wecomEnabled: "WeCom bot",
			wecomEnabledHint: "Enterprise WeChat group-bot notifications",
			wecomWebhookUrl: "WeCom webhook URL",
			wecomWebhookUrlHint: "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=…",
			wecomMsgType: "Message type",
			channelsWecomAibot: "WeCom AI Bot",
			wecomAibotEnabled: "AI Bot (智能机器人)",
			wecomAibotEnabledHint: "WeCom AI Bot notifications (WebSocket long connection; proactive push + two-way interaction, no public endpoint needed)",
			wecomAibotBotId: "Bot ID",
			wecomAibotBotIdHint: "Bot ID of the AI Bot — filled automatically by \"Scan to associate\", or copied from the WeCom admin console",
			wecomAibotSecret: "Bot Secret",
			wecomAibotSecretHint: "Bot Secret of the AI Bot — filled automatically after association",
			wecomAibotChatIds: "Push targets",
			wecomAibotChatIdsHint: "Chat IDs (userid for DMs, chatid for groups), comma-separated; empty pushes to every chat that messaged the bot",
			wecomAibotInteractive: "Two-way interaction",
			wecomAibotInteractiveHint: "Approvals arrive with ✅/❌ button cards, questions with option button cards — tap to answer; Y/N text, option numbers and free text (continue session) also work; first answer wins vs the Web UI",
			wecomAibotQrStart: "Scan to associate",
			wecomAibotQrStarting: "Associating…",
			wecomAibotScanHint: "Scan with WeCom (企业微信) and pick the AI Bot to associate — BotId/Secret are filled in automatically",
			wecomAibotQrLoading: "Fetching QR code…",
			wecomAibotStatusReady: "Connected",
			wecomAibotStatusConnecting: "Connecting to WeCom…",
			wecomAibotStatusError: "Connection failed",
			wecomAibotKnownChats: "reachable chats",
			wecomAibotNoChats: "No reachable chats yet: message the bot once in WeCom, or fill in push targets above",
			channelsWechat: "WeChat (ClawBot)",
			wechatEnabled: "WeChat ClawBot",
			wechatEnabledHint: "Push to personal WeChat via Tencent iLink (official ClawBot channel)",
			wechatUserIds: "Push targets",
			wechatUserIdsHint: "iLink user IDs (xxx@im.wechat), comma-separated; empty pushes to every user who messaged the bot",
			wechatStatusReady: "Logged in",
			wechatStatusError: "Login failed",
			wechatKnownUsers: "reachable users",
			wechatNoUsers: "No reachable users yet: message the ClawBot once in WeChat first",
			wechatScanHint: "Scan with WeChat to log in, then send the bot one message to receive notifications",
			wechatQrLoading: "Fetching QR code…",
			wechatRelogin: "Re-login",
			wechatRelogging: "Logging in…",
			wechatInteractive: "Two-way interaction",
			wechatInteractiveHint: "Reply in WeChat to approve authorizations (Y/N), answer questions (option number), or continue the last notified conversation; first answer wins vs the Web UI",
			channelsTelegram: "Telegram",
			telegramEnabled: "Telegram bot",
			telegramEnabledHint: "Telegram notifications",
			telegramToken: "Bot token",
			telegramTokenHint: "Bot token from @BotFather",
			telegramChatId: "Chat ID",
			telegramChatIdHint: "User or group ID that receives notifications",
			telegramParseMode: "Parse mode",
			telegramInteractive: "Two-way interaction",
			telegramInteractiveHint: "Approvals arrive with ✅/❌ buttons, questions with option buttons; Y/N text, option numbers and free text (continue session) also work; first answer wins vs the Web UI",
			eventsTitle: "Triggers",
			conversationCompleted: "Conversation completed",
			conversationCompletedHint: "Notify when a task succeeds",
			conversationPaused: "Conversation paused",
			conversationPausedHint: "Notify when interrupted or awaiting input",
			conversationFailed: "Conversation failed",
			conversationFailedHint: "Notify on errors",
			authorizationRequired: "Authorization required",
			authorizationRequiredHint: "Notify when sandbox permission escalation is requested",
			confirmationRequired: "Question to answer",
			confirmationRequiredHint: "Notify when the agent asks you something",
			todoProgress: "TODO progress",
			todoProgressHint: "Notify when a TODO list appears in the conversation or its progress advances (only on progress changes)",
			mainAgentOnly: "Main agent only",
			mainAgentOnlyHint: "When on, subagent completion/pause/failure and TODO progress stay silent — only the main agent's events notify; authorization and question prompts are unaffected",
			titlePrefix: "Title prefix",
			titlePrefixHint: "Prefix added to every notification title; empty for none"
		};
		//#endregion
		//#region src/client/index.ts
		/**
		* dsh-notify-plugin browser half: registers a top-level "通知" settings page
		* (settings.section) — the same entry style dsh-pocket uses — through which the
		* user views and edits the notify configuration.
		*
		* The page talks to the host over the loopback-only /dsh-notify RPC channel
		* (ctx.connection.rpc.call) rather than the settings scope, so it needs no
		* `@deepseek-ai/dsh-client-*` runtime dependency beyond what the DSH host
		* injects. See src/notify-rpc.ts for the host side.
		*
		* Built by tsdown into the DSH window.__ModuleLoader__.load closure-factory
		* bundle at client/client.js.
		*/
		/** Dictionary namespace owned by this settings page. */
		const NS = "settings.notify";
		/** Outline bell for the settings nav. The shell supplies size and color. */
		function NotifyNavIcon({ size = 16 }) {
			return (0, react.createElement)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 24 24",
				fill: "none",
				"aria-hidden": true
			}, (0, react.createElement)("path", {
				d: "M12 4.25v1.1M6.4 11.2a5.6 5.6 0 0 1 11.2 0V15l1.3 2.2a1 1 0 0 1-.85 1.5H5a1 1 0 0 1-.85-1.5L5.4 15v-3.8M9.4 18.8a2.6 2.6 0 0 0 5.2 0",
				stroke: "currentColor",
				strokeWidth: 1.6,
				strokeLinecap: "round",
				strokeLinejoin: "round"
			}));
		}
		const name = "dsh-notify-plugin";
		/** Required services this page injects (host-provided cordis services). */
		const inject = [
			"slots",
			"connection",
			"locale"
		];
		/** Mount the notify settings page into the Settings sidebar. */
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "notify: settings dictionaries");
			const t = ctx.locale.bind(NS);
			const rpcCall = (channel, endpoint, payload, signal) => {
				return ctx.connection.rpc.call(channel, endpoint, payload, signal).then((result) => ({
					ok: Boolean(result?.ok),
					value: result && result.ok ? result.value : void 0,
					error: result && !result.ok ? result?.error : void 0
				}));
			};
			ctx.slots.inject("settings.section", () => ctx.slots.register({
				name: "settings.section",
				id: "notify",
				order: 60,
				label: () => t("nav"),
				locale: NS,
				inject: () => ({ rpcCall })
			}, NotifySettings));
			ctx.slots.inject("settings.section.icon", () => ctx.slots.register({
				name: "settings.section.icon",
				id: "notify",
				order: 60
			}, NotifyNavIcon));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		exports.name = name;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map