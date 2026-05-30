#!/usr/bin/env node

const fs = require("fs");
const {
    buildFieldData,
    encryptBlackbox,
    parseCliArgs,
    utf8Encode,
} = require("./utils");

function printHelp() {
    console.log(`
TransUnion IGLOO / MPSnare Blackbox Encryptor

Usage:
  node encrypt.js --json '<json>'             Encrypt JSON fields
  node encrypt.js --file <file.json>          Encrypt fields from a JSON file
  node encrypt.js --output <file>             Write the blackbox to a file
  node encrypt.js --quiet --json '<json>'     Print only the blackbox
  node encrypt.js --help                      Show this help

Examples:
  node encrypt.js --json '{"JBRNM":"Chrome","JBRVR":"120.0.0.0","JRES":"1920x1080"}'
  node encrypt.js --json '{\\"JBRNM\\":\\"Chrome\\",\\"JBRVR\\":\\"120.0.0.0\\",\\"JRES\\":\\"1920x1080\\"}'
  node encrypt.js --json "{\\"JBRNM\\":\\"Chrome\\",\\"JBRVR\\":\\"120.0.0.0\\",\\"JRES\\":\\"1920x1080\\"}"
  node encrypt.js --file fields.json --output blackbox.txt
`);
}

function countSelectedInputs(options) {
    return Number(Boolean(options.json)) + Number(Boolean(options.file));
}

function parseLooseFlatObject(json) {
    const trimmed = json.trim();

    if (!trimmed.startsWith("{") || !trimmed.endsWith("}")) {
        return null;
    }

    const fields = {};
    const body = trimmed.slice(1, -1).trim();

    if (!body) {
        return fields;
    }

    for (const pair of body.split(",")) {
        const separator = pair.indexOf(":");

        if (separator === -1) {
            return null;
        }

        const key = pair.slice(0, separator).trim();
        const value = pair.slice(separator + 1).trim();

        if (!/^[A-Za-z0-9_]+$/.test(key)) {
            return null;
        }

        fields[key] = value.replace(/^\\+|\\+$/g, "");
    }

    return fields;
}

function readJsonFields(json) {
    let fields;

    try {
        fields = JSON.parse(json);
    } catch (error) {
        fields = parseLooseFlatObject(json);

        if (!fields) {
            throw new Error(`Invalid JSON input: ${error.message}. If this was inline JSON, check your shell quoting or use --file.`);
        }
    }

    if (!fields || typeof fields !== "object" || Array.isArray(fields)) {
        throw new Error("JSON input must be an object of blackbox fields");
    }

    return fields;
}

function readFields(options) {
    const selectedInputs = countSelectedInputs(options);

    if (selectedInputs > 1) {
        throw new Error("Choose only one input source: --json or --file");
    }

    if (selectedInputs === 0) {
        throw new Error("Missing input. Use --json or --file");
    }

    if (options.json) {
        return readJsonFields(options.json);
    }

    return readJsonFields(fs.readFileSync(options.file, "utf8"));
}

function writeOutputFile(outputPath, blackbox) {
    if (!outputPath) {
        return;
    }

    fs.writeFileSync(outputPath, `${blackbox}\n`, "utf8");
}

function printResult(fields, blackbox, options) {
    if (options.output) {
        if (!options.quiet) {
            console.log(`Wrote blackbox to ${options.output}`);
        }

        return;
    }

    if (options.quiet) {
        console.log(blackbox);
        return;
    }

    console.log("\n=== Input Fields ===\n");
    console.log(JSON.stringify(fields, null, 2));
    console.log("\n=== Encrypted Blackbox ===\n");
    console.log(blackbox);
    console.log("\nLength:", blackbox.length);
}

function main(argv = process.argv.slice(2)) {
    const { options, positionals } = parseCliArgs(argv, {
        boolean: ["help", "quiet"],
        string: ["file", "json", "output"],
        aliases: {
            h: "help",
            o: "output",
            out: "output",
            q: "quiet",
        },
    });

    if (options.help) {
        printHelp();
        return 0;
    }

    if (options.json && positionals.length > 0) {
        options.json = [options.json, ...positionals].join("");
        positionals.length = 0;
    }

    if (positionals.length > 0) {
        throw new Error(`Unexpected positional argument: ${positionals[0]}`);
    }

    const fields = readFields(options);
    const blackbox = encryptBlackbox(fields);

    writeOutputFile(options.output, blackbox);
    printResult(fields, blackbox, options);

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
    buildFieldData,
    encryptBlackbox,
    main,
    utf8Encode,
};
