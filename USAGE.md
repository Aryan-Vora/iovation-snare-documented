# Usage

The simplest path is to use files. Inline JSON works too, but shell quoting can
be annoying, especially on Windows.

## Encrypt From A File

Create a JSON file with string values:

```json
{
  "JBRNM": "Chrome",
  "JBRVR": "120.0.0.0",
  "JRES": "1920x1080"
}
```

Then encrypt it:

```sh
node encrypt.js --file fields.json
```

Write the blackbox to a file:

```sh
node encrypt.js --file fields.json --output blackbox.txt
```

Accepted encrypt inputs are JSON objects whose keys are blackbox field names and
whose values are strings. Field names are uppercased before encoding.

## Encrypt Inline JSON

macOS/Linux shells:

```sh
node encrypt.js --json '{"JBRNM":"Chrome","JBRVR":"120.0.0.0","JRES":"1920x1080"}'
```

PowerShell:

```powershell
node encrypt.js --json '{\"JBRNM\":\"Chrome\",\"JBRVR\":\"120.0.0.0\",\"JRES\":\"1920x1080\"}'
```

PowerShell-stripped flat objects also work for simple string fields:

```powershell
node encrypt.js --json '{JBRNM:Chrome,JBRVR:120.0.0.0,JRES:1920x1080}'
```

Windows Command Prompt:

```bat
node encrypt.js --json "{\"JBRNM\":\"Chrome\",\"JBRVR\":\"120.0.0.0\",\"JRES\":\"1920x1080\"}"
```

Print only the blackbox:

```sh
node encrypt.js --quiet --json '{"JBRNM":"Chrome"}'
```

Show encrypt help:

```sh
node encrypt.js --help
```

## Decrypt

Decrypt from a file:

```sh
node decrypt.js --file blackbox.txt
```

Decrypt a raw blackbox string:

```sh
node decrypt.js --blackbox '0400...'
node decrypt.js '0400...'
```

Print parsed fields as JSON:

```sh
node decrypt.js --json --blackbox '0400...'
```

Include the raw decrypted payload:

```sh
node decrypt.js --raw --blackbox '0400...'
```

Show decrypt help:

```sh
node decrypt.js --help
```

Decrypt input can be a raw blackbox string, a JSON string, or a JSON object with
a `blackbox` field. Semicolon-separated blackboxes are decrypted one by one.

## Library API

```js
const {
  decryptBlackbox,
  encryptBlackbox,
} = require("./utils");

const fields = {
  JBRNM: "Chrome",
  JBRVR: "120.0.0.0",
  JRES: "1920x1080",
};

const blackbox = encryptBlackbox(fields);
const decrypted = decryptBlackbox(blackbox);

console.log(decrypted.parsed);
```
