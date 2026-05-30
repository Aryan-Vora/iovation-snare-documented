const BLACKBOX_PREFIX = "0400";
const BLACKBOX_KEY = String.fromCharCode(124, 76, 69, 0, 99, 2, 200, 163);
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

const SP1 = [16843776, 0, 65536, 16843780, 16842756, 66564, 4, 65536, 1024, 16843776, 16843780, 1024, 16778244, 16842756, 16777216, 4, 1028, 16778240, 16778240, 66560, 66560, 16842752, 16842752, 16778244, 65540, 16777220, 16777220, 65540, 0, 1028, 66564, 16777216, 65536, 16843780, 4, 16842752, 16843776, 16777216, 16777216, 1024, 16842756, 65536, 66560, 16777220, 1024, 4, 16778244, 66564, 16843780, 65540, 16842752, 16778244, 16777220, 1028, 66564, 16843776, 1028, 16778240, 16778240, 0, 65540, 66560, 0, 16842756];
const SP2 = [-2146402272, -2147450880, 32768, 1081376, 1048576, 32, -2146435040, -2147450848, -2147483616, -2146402272, -2146402304, -2147483648, -2147450880, 1048576, 32, -2146435040, 1081344, 1048608, -2147450848, 0, -2147483648, 32768, 1081376, -2146435072, 1048608, -2147483616, 0, 1081344, 32800, -2146402304, -2146435072, 32800, 0, 1081376, -2146435040, 1048576, -2147450848, -2146435072, -2146402304, 32768, -2146435072, -2147450880, 32, -2146402272, 1081376, 32, 32768, -2147483648, 32800, -2146402304, 1048576, -2147483616, 1048608, -2147450848, -2147483616, 1048608, 1081344, 0, -2147450880, 32800, -2147483648, -2146435040, -2146402272, 1081344];
const SP3 = [520, 134349312, 0, 134348808, 134218240, 0, 131592, 134218240, 131080, 134217736, 134217736, 131072, 134349320, 131080, 134348800, 520, 134217728, 8, 134349312, 512, 131584, 134348800, 134348808, 131592, 134218248, 131584, 131072, 134218248, 8, 134349320, 512, 134217728, 134349312, 134217728, 131080, 520, 131072, 134349312, 134218240, 0, 512, 131080, 134349320, 134218240, 134217736, 512, 0, 134348808, 134218248, 131072, 134217728, 134349320, 8, 131592, 131584, 134217736, 134348800, 134218248, 520, 134348800, 131592, 8, 134348808, 131584];
const SP4 = [8396801, 8321, 8321, 128, 8396928, 8388737, 8388609, 8193, 0, 8396800, 8396800, 8396929, 129, 0, 8388736, 8388609, 1, 8192, 8388608, 8396801, 128, 8388608, 8193, 8320, 8388737, 1, 8320, 8388736, 8192, 8396928, 8396929, 129, 8388736, 8388609, 8396800, 8396929, 129, 0, 0, 8396800, 8320, 8388736, 8388737, 1, 8396801, 8321, 8321, 128, 8396929, 129, 1, 8192, 8388609, 8193, 8396928, 8388737, 8193, 8320, 8388608, 8396801, 128, 8388608, 8192, 8396928];
const SP5 = [256, 34078976, 34078720, 1107296512, 524288, 256, 1073741824, 34078720, 1074266368, 524288, 33554688, 1074266368, 1107296512, 1107820544, 524544, 1073741824, 33554432, 1074266112, 1074266112, 0, 1073742080, 1107820800, 1107820800, 33554688, 1107820544, 1073742080, 0, 1107296256, 34078976, 33554432, 1107296256, 524544, 524288, 1107296512, 256, 33554432, 1073741824, 34078720, 1107296512, 1074266368, 33554688, 1073741824, 1107820544, 34078976, 1074266368, 256, 33554432, 1107820544, 1107820800, 524544, 1107296256, 1107820800, 34078720, 0, 1074266112, 1107296256, 524544, 33554688, 1073742080, 524288, 0, 1074266112, 34078976, 1073742080];
const SP6 = [536870928, 541065216, 16384, 541081616, 541065216, 16, 541081616, 4194304, 536887296, 4210704, 4194304, 536870928, 4194320, 536887296, 536870912, 16400, 0, 4194320, 536887312, 16384, 4210688, 536887312, 16, 541065232, 541065232, 0, 4210704, 541081600, 16400, 4210688, 541081600, 536870912, 536887296, 16, 541065232, 4210688, 541081616, 4194304, 16400, 536870928, 4194304, 536887296, 536870912, 16400, 536870928, 541081616, 4210688, 541065216, 4210704, 541081600, 0, 541065232, 16, 16384, 541065216, 4210704, 16384, 4194320, 536887312, 0, 541081600, 536870912, 4194320, 536887312];
const SP7 = [2097152, 69206018, 67110914, 0, 2048, 67110914, 2099202, 69208064, 69208066, 2097152, 0, 67108866, 2, 67108864, 69206018, 2050, 67110912, 2099202, 2097154, 67110912, 67108866, 69206016, 69208064, 2097154, 69206016, 2048, 2050, 69208066, 2099200, 2, 67108864, 2099200, 67108864, 2099200, 2097152, 67110914, 67110914, 69206018, 69206018, 2, 2097154, 67108864, 67110912, 2097152, 69208064, 2050, 2099202, 69208064, 2050, 67108866, 69208066, 69206016, 2099200, 0, 2, 69208066, 0, 2099202, 69206016, 2048, 67108866, 67110912, 2048, 2097154];
const SP8 = [268439616, 4096, 262144, 268701760, 268435456, 268439616, 64, 268435456, 262208, 268697600, 268701760, 266240, 268701696, 266304, 4096, 64, 268697600, 268435520, 268439552, 4160, 266240, 262208, 268697664, 268701696, 4160, 0, 0, 268697664, 268435520, 268439552, 266304, 262144, 266304, 262144, 268701696, 4096, 64, 268697664, 4096, 266304, 268439552, 64, 268435520, 268697600, 268697664, 268435456, 262144, 268439616, 0, 268701760, 262208, 268435520, 268697600, 268439552, 268439616, 0, 268701760, 266240, 266240, 4160, 4160, 262208, 268435456, 268701696];

const PC2_BYTES_0 = [0, 4, 536870912, 536870916, 65536, 65540, 536936448, 536936452, 512, 516, 536871424, 536871428, 66048, 66052, 536936960, 536936964];
const PC2_BYTES_1 = [0, 1, 1048576, 1048577, 67108864, 67108865, 68157440, 68157441, 256, 257, 1048832, 1048833, 67109120, 67109121, 68157696, 68157697];
const PC2_BYTES_2 = [0, 8, 2048, 2056, 16777216, 16777224, 16779264, 16779272, 0, 8, 2048, 2056, 16777216, 16777224, 16779264, 16779272];
const PC2_BYTES_3 = [0, 2097152, 134217728, 136314880, 8192, 2105344, 134225920, 136323072, 131072, 2228224, 134348800, 136445952, 139264, 2236416, 134356992, 136454144];
const PC2_BYTES_4 = [0, 262144, 16, 262160, 0, 262144, 16, 262160, 4096, 266240, 4112, 266256, 4096, 266240, 4112, 266256];
const PC2_BYTES_5 = [0, 1024, 32, 1056, 0, 1024, 32, 1056, 33554432, 33555456, 33554464, 33555488, 33554432, 33555456, 33554464, 33555488];
const PC2_BYTES_6 = [0, 268435456, 524288, 268959744, 2, 268435458, 524290, 268959746, 0, 268435456, 524288, 268959744, 2, 268435458, 524290, 268959746];
const PC2_BYTES_7 = [0, 65536, 2048, 67584, 536870912, 536936448, 536872960, 536938496, 131072, 196608, 133120, 198656, 537001984, 537067520, 537004032, 537069568];
const PC2_BYTES_8 = [0, 262144, 0, 262144, 2, 262146, 2, 262146, 33554432, 33816576, 33554432, 33816576, 33554434, 33816578, 33554434, 33816578];
const PC2_BYTES_9 = [0, 268435456, 8, 268435464, 0, 268435456, 8, 268435464, 1024, 268436480, 1032, 268436488, 1024, 268436480, 1032, 268436488];
const PC2_BYTES_10 = [0, 32, 0, 32, 1048576, 1048608, 1048576, 1048608, 8192, 8224, 8192, 8224, 1056768, 1056800, 1056768, 1056800];
const PC2_BYTES_11 = [0, 16777216, 512, 16777728, 2097152, 18874368, 2097664, 18874880, 67108864, 83886080, 67109376, 83886592, 69206016, 85983232, 69206528, 85983744];
const PC2_BYTES_12 = [0, 4096, 134217728, 134221824, 524288, 528384, 134742016, 134746112, 16, 4112, 134217744, 134221840, 524304, 528400, 134742032, 134746128];
const PC2_BYTES_13 = [0, 4, 256, 260, 0, 4, 256, 260, 1, 5, 257, 261, 1, 5, 257, 261];
const KEY_SHIFTS = [0, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0];

function bytesToBinaryString(bytes) {
    let result = "";

    for (let i = 0; i < bytes.length; i++) {
        result += String.fromCharCode(bytes[i]);
    }

    return result;
}

function createKeys(key = BLACKBOX_KEY) {
    if (typeof key !== "string" || key.length < 8) {
        throw new TypeError("DES key must be an 8-byte binary string");
    }

    const keys = new Array(32);
    let i = 0;
    let j = 0;
    let left = key.charCodeAt(i++) << 24 | key.charCodeAt(i++) << 16 | key.charCodeAt(i++) << 8 | key.charCodeAt(i++);
    let right = key.charCodeAt(i++) << 24 | key.charCodeAt(i++) << 16 | key.charCodeAt(i++) << 8 | key.charCodeAt(i++);

    let temp = ((left >>> 4) ^ right) & 0x0f0f0f0f;
    right ^= temp;
    left ^= temp << 4;
    temp = ((right >>> 16) ^ left) & 0x0000ffff;
    left ^= temp;
    right ^= temp << 16;
    temp = ((left >>> 2) ^ right) & 0x33333333;
    right ^= temp;
    left ^= temp << 2;
    temp = ((right >>> 16) ^ left) & 0x0000ffff;
    left ^= temp;
    right ^= temp << 16;
    temp = ((left >>> 1) ^ right) & 0x55555555;
    right ^= temp;
    left ^= temp << 1;
    temp = ((right >>> 8) ^ left) & 0x00ff00ff;
    left ^= temp;
    right ^= temp << 8;
    temp = ((left >>> 1) ^ right) & 0x55555555;
    right ^= temp;
    temp = ((left ^ (temp << 1)) << 8) | ((right >>> 20) & 0x000000f0);
    left = (right << 24) | ((right << 8) & 0xff0000) | ((right >>> 8) & 0xff00) | ((right >>> 24) & 0xf0);
    right = temp;

    for (let n = 0; n < KEY_SHIFTS.length; n++) {
        if (KEY_SHIFTS[n]) {
            left = (left << 2) | (left >>> 26);
            right = (right << 2) | (right >>> 26);
        } else {
            left = (left << 1) | (left >>> 27);
            right = (right << 1) | (right >>> 27);
        }

        left &= -15;
        right &= -15;

        const lefttemp = PC2_BYTES_0[left >>> 28] | PC2_BYTES_1[(left >>> 24) & 0xf] |
            PC2_BYTES_2[(left >>> 20) & 0xf] | PC2_BYTES_3[(left >>> 16) & 0xf] |
            PC2_BYTES_4[(left >>> 12) & 0xf] | PC2_BYTES_5[(left >>> 8) & 0xf] |
            PC2_BYTES_6[(left >>> 4) & 0xf];
        const righttemp = PC2_BYTES_7[right >>> 28] | PC2_BYTES_8[(right >>> 24) & 0xf] |
            PC2_BYTES_9[(right >>> 20) & 0xf] | PC2_BYTES_10[(right >>> 16) & 0xf] |
            PC2_BYTES_11[(right >>> 12) & 0xf] | PC2_BYTES_12[(right >>> 8) & 0xf] |
            PC2_BYTES_13[(right >>> 4) & 0xf];

        temp = ((righttemp >>> 16) ^ lefttemp) & 0x0000ffff;
        keys[j++] = lefttemp ^ temp;
        keys[j++] = righttemp ^ (temp << 16);
    }

    return keys;
}

function runDes(keys, message, decrypt = false) {
    const start = decrypt ? 30 : 0;
    const end = decrypt ? -2 : 32;
    const step = decrypt ? -2 : 2;
    let result = "";
    let temp;
    let left;
    let right;
    const len = message.length;

    message += "\0\0\0\0\0\0\0\0";

    for (let m = 0; m < len;) {
        left = message.charCodeAt(m++) << 24 ^ message.charCodeAt(m++) << 16 ^ message.charCodeAt(m++) << 8 ^ message.charCodeAt(m++);
        right = message.charCodeAt(m++) << 24 ^ message.charCodeAt(m++) << 16 ^ message.charCodeAt(m++) << 8 ^ message.charCodeAt(m++);

        temp = ((left >>> 4) ^ right) & 0x0f0f0f0f;
        right ^= temp;
        left ^= temp << 4;
        temp = ((left >>> 16) ^ right) & 0x0000ffff;
        right ^= temp;
        left ^= temp << 16;
        temp = ((right >>> 2) ^ left) & 0x33333333;
        left ^= temp;
        right ^= temp << 2;
        temp = ((right >>> 8) ^ left) & 0x00ff00ff;
        left ^= temp;
        right ^= temp << 8;
        temp = ((left >>> 1) ^ right) & 0x55555555;
        right ^= temp;
        left ^= temp << 1;

        left = ((left << 1) | (left >>> 31));
        right = ((right << 1) | (right >>> 31));

        for (let i = start; i !== end; i += step) {
            const right1 = right ^ keys[i];
            const right2 = ((right >>> 4) | (right << 28)) ^ keys[i + 1];
            temp = left;
            left = right;
            right = temp ^ (SP2[(right1 >>> 24) & 0x3f] | SP4[(right1 >>> 16) & 0x3f] |
                SP6[(right1 >>> 8) & 0x3f] | SP8[right1 & 0x3f] |
                SP1[(right2 >>> 24) & 0x3f] | SP3[(right2 >>> 16) & 0x3f] |
                SP5[(right2 >>> 8) & 0x3f] | SP7[right2 & 0x3f]);
        }

        temp = left;
        left = right;
        right = temp;

        left = ((left >>> 1) | (left << 31));
        right = ((right >>> 1) | (right << 31));

        temp = ((left >>> 1) ^ right) & 0x55555555;
        right ^= temp;
        left ^= temp << 1;
        temp = ((right >>> 8) ^ left) & 0x00ff00ff;
        left ^= temp;
        right ^= temp << 8;
        temp = ((right >>> 2) ^ left) & 0x33333333;
        left ^= temp;
        right ^= temp << 2;
        temp = ((left >>> 16) ^ right) & 0x0000ffff;
        right ^= temp;
        left ^= temp << 16;
        temp = ((left >>> 4) ^ right) & 0x0f0f0f0f;
        right ^= temp;
        left ^= temp << 4;

        result += String.fromCharCode((left >>> 24), ((left >>> 16) & 0xff), ((left >>> 8) & 0xff), (left & 0xff),
            (right >>> 24), ((right >>> 16) & 0xff), ((right >>> 8) & 0xff), (right & 0xff));
    }

    return result;
}

function desEncrypt(keys, message) {
    return runDes(keys, message, false);
}

function desDecrypt(keys, message) {
    return runDes(keys, message, true);
}

function base64Encode(str) {
    if (typeof Buffer !== "undefined") {
        return Buffer.from(str, "binary").toString("base64");
    }

    if (typeof btoa === "function") {
        return btoa(str);
    }

    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
    let result = "";

    for (let i = 0; i < str.length; i += 3) {
        const c1 = str.charCodeAt(i);
        const c2 = str.charCodeAt(i + 1);
        const c3 = str.charCodeAt(i + 2);
        const e1 = c1 >> 2;
        const e2 = ((c1 & 3) << 4) | (c2 >> 4);
        let e3 = ((c2 & 15) << 2) | (c3 >> 6);
        let e4 = c3 & 63;

        if (Number.isNaN(c2)) {
            e3 = 64;
            e4 = 64;
        } else if (Number.isNaN(c3)) {
            e4 = 64;
        }

        result += chars.charAt(e1) + chars.charAt(e2) + chars.charAt(e3) + chars.charAt(e4);
    }

    return result;
}

function base64Decode(str) {
    if (typeof Buffer !== "undefined") {
        return Buffer.from(str, "base64").toString("binary");
    }

    if (typeof atob === "function") {
        return atob(str);
    }

    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
    let result = "";

    for (let i = 0; i < str.length;) {
        const e1 = chars.indexOf(str.charAt(i++));
        const e2 = chars.indexOf(str.charAt(i++));
        const e3 = chars.indexOf(str.charAt(i++));
        const e4 = chars.indexOf(str.charAt(i++));
        const c1 = (e1 << 2) | (e2 >> 4);
        const c2 = ((e2 & 15) << 4) | (e3 >> 2);
        const c3 = ((e3 & 3) << 6) | e4;

        result += String.fromCharCode(c1);
        if (e3 !== 64) result += String.fromCharCode(c2);
        if (e4 !== 64) result += String.fromCharCode(c3);
    }

    return result;
}

function utf8Encode(value) {
    const str = String(value ?? "");

    if (!str) return "";

    if (typeof Buffer !== "undefined") {
        return Buffer.from(str, "utf8").toString("binary");
    }

    if (typeof TextEncoder !== "undefined") {
        return bytesToBinaryString(new TextEncoder().encode(str));
    }

    return unescape(encodeURIComponent(str));
}

function utf8Decode(value) {
    const str = String(value ?? "");

    if (!str) return "";

    if (typeof Buffer !== "undefined") {
        return Buffer.from(str, "binary").toString("utf8");
    }

    if (typeof TextDecoder !== "undefined") {
        const bytes = new Uint8Array(str.length);

        for (let i = 0; i < str.length; i++) {
            bytes[i] = str.charCodeAt(i);
        }

        return new TextDecoder().decode(bytes);
    }

    return decodeURIComponent(escape(str));
}

function toHex(num, len) {
    return num.toString(16).padStart(len, "0");
}

function assertFieldsObject(fields) {
    if (!fields || typeof fields !== "object" || Array.isArray(fields)) {
        throw new TypeError("fields must be an object of string keys and string values");
    }
}

function buildFieldData(fields) {
    assertFieldsObject(fields);

    let data = "";
    let count = 0;

    for (const [name, value] of Object.entries(fields)) {
        if (typeof name !== "string" || typeof value !== "string") {
            continue;
        }

        const encodedValue = utf8Encode(value.replace(CONTROL_CHARS, ""));
        const upperName = name.toUpperCase();

        data += toHex(upperName.length, 4) + upperName + toHex(encodedValue.length, 4) + encodedValue;
        count++;
    }

    return toHex(count, 4) + data;
}

function readHexLength(payload, pos, label) {
    if (pos + 4 > payload.length) {
        throw new Error(`Invalid blackbox payload: missing ${label}`);
    }

    const raw = payload.substring(pos, pos + 4);

    if (!/^[0-9a-fA-F]{4}$/.test(raw)) {
        throw new Error(`Invalid blackbox payload: ${label} is not hex`);
    }

    return parseInt(raw, 16);
}

function readChunk(payload, pos, length, label) {
    if (pos + length > payload.length) {
        throw new Error(`Invalid blackbox payload: truncated ${label}`);
    }

    return payload.substring(pos, pos + length);
}

function parseFields(payload) {
    const fields = {};
    const fieldList = [];
    let pos = 0;
    const fieldCount = readHexLength(payload, pos, "field count");
    pos += 4;

    for (let i = 0; i < fieldCount; i++) {
        const nameLen = readHexLength(payload, pos, "field name length");
        pos += 4;

        const name = readChunk(payload, pos, nameLen, "field name");
        pos += nameLen;

        const valueLen = readHexLength(payload, pos, "field value length");
        pos += 4;

        const value = utf8Decode(readChunk(payload, pos, valueLen, "field value"));
        pos += valueLen;

        fields[name] = value;
        fieldList.push({ name, value });
    }

    return { fields, fieldList, fieldCount };
}

function normalizeBlackbox(blackbox) {
    if (typeof blackbox !== "string") {
        throw new TypeError("blackbox must be a string");
    }

    const trimmed = blackbox.trim();
    return trimmed.startsWith(BLACKBOX_PREFIX) ? trimmed.substring(BLACKBOX_PREFIX.length) : trimmed;
}

const BLACKBOX_KEYS = createKeys(BLACKBOX_KEY);

function encryptBlackbox(fields) {
    const fieldData = buildFieldData(fields);
    const encrypted = desEncrypt(BLACKBOX_KEYS, fieldData);

    return BLACKBOX_PREFIX + base64Encode(encrypted);
}

function decryptBlackbox(blackbox) {
    const encrypted = base64Decode(normalizeBlackbox(blackbox));
    const decrypted = desDecrypt(BLACKBOX_KEYS, encrypted);
    const parsed = parseFields(decrypted);

    return {
        raw: decrypted,
        parsed: parsed.fields,
        fieldList: parsed.fieldList,
        fieldCount: parsed.fieldCount,
    };
}

function parseCliArgs(argv, config = {}) {
    const booleanOptions = new Set(config.boolean || []);
    const stringOptions = new Set(config.string || []);
    const aliases = config.aliases || {};
    const options = {};
    const positionals = [];

    function normalizeName(name) {
        return aliases[name] || name;
    }

    function setBooleanOption(name, value) {
        if (value === undefined) {
            options[name] = true;
            return;
        }

        if (value === "true" || value === "1") {
            options[name] = true;
            return;
        }

        if (value === "false" || value === "0") {
            options[name] = false;
            return;
        }

        throw new Error(`Option --${name} expects a boolean value`);
    }

    for (let i = 0; i < argv.length; i++) {
        const arg = argv[i];

        if (arg === "--") {
            positionals.push(...argv.slice(i + 1));
            break;
        }

        if (!arg.startsWith("-") || arg === "-") {
            positionals.push(arg);
            continue;
        }

        const isLongOption = arg.startsWith("--");
        const optionText = isLongOption ? arg.substring(2) : arg.substring(1);
        const equalsIndex = optionText.indexOf("=");
        const rawName = equalsIndex === -1 ? optionText : optionText.substring(0, equalsIndex);
        const name = normalizeName(rawName);
        const inlineValue = equalsIndex === -1 ? undefined : optionText.substring(equalsIndex + 1);

        if (booleanOptions.has(name)) {
            setBooleanOption(name, inlineValue);
            continue;
        }

        if (stringOptions.has(name)) {
            const value = inlineValue === undefined ? argv[++i] : inlineValue;

            if (value === undefined) {
                throw new Error(`Option --${name} requires a value`);
            }

            options[name] = value;
            continue;
        }

        throw new Error(`Unknown option ${isLongOption ? "--" : "-"}${rawName}`);
    }

    return { options, positionals };
}

module.exports = {
    BLACKBOX_PREFIX,
    base64Decode,
    base64Encode,
    buildFieldData,
    createKeys,
    decryptBlackbox,
    desDecrypt,
    desEncrypt,
    encryptBlackbox,
    parseCliArgs,
    parseFields,
    utf8Decode,
    utf8Encode,
};
