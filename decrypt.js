#!/usr/bin/env node

const fs = require("fs");
const {
    decryptBlackbox,
    parseCliArgs,
    parseFields,
} = require("./utils");

function printHelp() {
    console.log(`
TransUnion IGLOO / MPSnare Blackbox Decryptor

Usage:
  node decrypt.js --blackbox '<blackbox>'       Decrypt a blackbox string
  node decrypt.js --file <file>                 Decrypt blackbox input from a file
  node decrypt.js --json --blackbox '<value>'   Print parsed fields as JSON
  node decrypt.js --raw --blackbox '<value>'    Include the raw decrypted payload
  node decrypt.js --help                        Show this help

Input files may contain a raw blackbox, a JSON string, or an object with a
"blackbox" field. Semicolon-separated blackboxes are processed one by one.
`);
}

function parseBlackboxInput(input) {
    const trimmed = input.trim();

    if (!trimmed) {
        throw new Error("Blackbox input is empty");
    }

    if (trimmed.startsWith("{")) {
        const parsed = JSON.parse(trimmed);

        if (!parsed.blackbox || typeof parsed.blackbox !== "string") {
            throw new Error('JSON input must include a string "blackbox" field');
        }

        return parsed.blackbox;
    }

    if (trimmed.startsWith('"')) {
        return JSON.parse(trimmed);
    }

    return trimmed;
}

function readInput(options, positionals) {
    const hasFile = Boolean(options.file);
    const hasBlackbox = Boolean(options.blackbox);
    const hasPositional = positionals.length > 0;
    const selectedInputs = Number(hasFile) + Number(hasBlackbox) + Number(hasPositional);

    if (selectedInputs > 1) {
        throw new Error("Choose only one input source: --blackbox, --file, or a positional blackbox");
    }

    if (hasFile) {
        return parseBlackboxInput(fs.readFileSync(options.file, "utf8"));
    }

    if (hasBlackbox) {
        return parseBlackboxInput(options.blackbox);
    }

    if (hasPositional) {
        return parseBlackboxInput(positionals.join(" "));
    }

    return null;
}

function splitBlackboxes(input) {
    return input
        .split(";")
        .map((blackbox) => blackbox.trim())
        .filter(Boolean);
}

function toJsonResult(result, includeRaw) {
    const output = {
        fieldCount: result.fieldCount,
        parsed: result.parsed,
    };

    if (includeRaw) {
        output.raw = result.raw;
    }

    return output;
}

function printHumanResult(blackbox, result, index, total, includeRaw) {
    if (total > 1) {
        console.log(`\n========== Blackbox ${index + 1} ==========\n`);
    }

    console.log("Input (first 100 chars):", `${blackbox.substring(0, 100)}${blackbox.length > 100 ? "..." : ""}`);
    console.log("Length:", blackbox.length);
    console.log("\nField Count:", result.fieldCount);
    console.log("\n=== Parsed Fields ===\n");

    for (const field of result.fieldList) {
        const displayValue = field.value.length > 200
            ? `${field.value.substring(0, 200)}...`
            : field.value;
        console.log(`${field.name}: ${displayValue}`);
    }

    if (includeRaw) {
        console.log("\n=== Raw Decrypted Payload ===\n");
        console.log(result.raw);
    }

    console.log("\n=== JSON Output ===\n");
    console.log(JSON.stringify(result.parsed, null, 2));
}

function main(argv = process.argv.slice(2)) {
    const { options, positionals } = parseCliArgs(argv, {
        boolean: ["help", "json", "raw"],
        string: ["blackbox", "file"],
        aliases: {
            h: "help",
        },
    });

    if (options.help) {
        printHelp();
        return 0;
    }

    const input = readInput(options, positionals);

    if (!input) {
        printHelp();
        return 1;
    }

    const blackboxes = splitBlackboxes(input);
    const results = blackboxes.map((blackbox) => ({
        blackbox,
        result: decryptBlackbox(blackbox),
    }));

    if (options.json) {
        const output = results.map(({ result }) => toJsonResult(result, options.raw));
        console.log(JSON.stringify(output.length === 1 ? output[0] : output, null, 2));
        return 0;
    }

    for (let i = 0; i < results.length; i++) {
        printHumanResult(results[i].blackbox, results[i].result, i, results.length, options.raw);
    }

    return 0;
}

if (require.main === module) {
    try {
        process.exitCode = main();
    } catch (error) {
        console.error("Error:", error.message);
        process.exitCode = 1;
    }
}

module.exports = {
    decryptBlackbox,
    main,
    parseFields,
};
