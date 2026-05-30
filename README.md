# Iovation Snare documented & solved

This repo "solves" and recreates Iovation
`snare.js` / MPSnare blackbox payloads. It includes a decoder for existing
blackboxes, an encoder for JSON field data, and a reference of observed fields
from version 5.11.0, which was still seen working in late 2025.

Credit to [@gravilk](https://github.com/gravilk) and
[gravilk/iovation-snare-documented](https://github.com/gravilk/iovation-snare-documented)
for the original solver work this project builds on.

## How snare.js Works

`snare.js` (not in this repo you'll have to find it on your own) is a lightly obfuscated, 
and in some cases effectively unobfuscated, client-side fraud-protection script. 
Most of the file is the encoding algorithm for the data sent back to the server. 
The browser data itself is fairly small: field names, field counts, and field 
values are packed into a custom payload, encrypted with the copied DES-style 
routine, and base64-encoded behind the `0400` blackbox prefix.

Most of the "protection" comes from the obscure encoding format rather than a
large amount of browser-side logic.

The repository includes:

- `decrypt.js`, decodes blackbox strings into readable JSON
  pairs.
- `encrypt.js`, turns JSON into a blackbox string
- `utils.js`, contains the shared DES codec, field parser/builder, and a small CLI
  argument parser.

## Usage

Use file input for the least annoying cross-shell behavior.

```sh
node encrypt.js --file fields.json
node encrypt.js --file fields.json --output blackbox.txt
node decrypt.js --file blackbox.txt
```

See [USAGE.md](USAGE.md) for more options and library
usage.

## All Collected Fields

Complete reference for observed fields collected by the IGLOO fingerprinting system
(v5.11.0).

## Tokens & Session Identifiers

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `JSTOKEN` | Primary device token issued by server | Dynamic script from server | `SZt8Jl92L2VAyUmX/cDw8DbKMp6OryM5Qdl4HpthZCU=` |
| `CTOKEN` | Cookie token (usually same as JSTOKEN) | Server cookie | Same as JSTOKEN |
| `LSTOKEN` | LocalStorage token (persisted JSTOKEN) | `localStorage.getItem('fp_<uuid>')` | Same as JSTOKEN |
| `SKEY` | Session key | Dynamic script from server | `5FExse+oA1134BhiwCF2EeQ1TfisPJGha4CpVG2nd7E=` |
| `DID` | Device ID | Dynamic script from server | `kQWlaUckap2qnEfz5BaMJQ` |
| `LID` | Loader ID | Dynamic script from server | `0cxtpzRxl/p+DRILKzAaIg` |
| `FLRTD` | Flagged/Rejected token | When token validation fails | Token value |

## Timing & Timestamps

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `JSTIME` | Client-side JavaScript timestamp | `new Date()` | `2025/12/12 20:05:30` |
| `SVRTIME` | Server timestamp when dynamic script generated | Server response | `2025/12/12 20:05:30` |
| `JIFFY` | Milliseconds since page load when blackbox captured | `Date.now() - pageLoadTime` | `212` |

## Version Information

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `STVER` | Static script version | Hardcoded in crazy.js | `5.11.0` |
| `LDVER` | Loader script version | Loader configuration | `5.2.2` |
| `JSVER` | JavaScript/dynamic script version | Dynamic script | `5.11.0` |
| `SVRVR` | Server version | Dynamic script | `2.6.0.1` |
| `BBNS` | Blackbox namespace | `FP` (fingerprint) or `IO` (iovation) | `FP` |

## Browser Detection

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `UAGT` | Full User-Agent string (first 400 chars) | `navigator.userAgent` | `Mozilla/5.0 (Windows NT 10.0; Win64; x64)...` |
| `SUAGT` | Server-side User-Agent (from HTTP headers) | Dynamic script (server captured) | Same as UAGT if consistent |
| `JBRNM` | Detected browser name | Parsed from UA | `Chrome`, `Firefox`, `Safari` |
| `JBRVR` | Browser version | Parsed from UA | `120.0.0.0` |
| `JBROS` | Detected operating system | Parsed from UA/oscpu | `Windows 10`, `Android 4.1` |
| `JBRCM` | Browser comments from UA | Parsed from UA parentheses | `Win64; x64` |
| `APVER` | App version (if different from UA) | `navigator.appVersion` | Only if differs from UA |
| `JDIFF` | UA mismatch flag | Comparison of UAGT vs SUAGT | `1` if mismatch detected |

## Chrome Client Hints (High Entropy)

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `CHJMOB` | Is mobile device | `navigator.userAgentData.mobile` | `true` / `false` |
| `CHJUA` | UA brands (high entropy) | `getHighEntropyValues()` | `"Chrome";V="120"` |
| `CHUA` | UA brands (low entropy, server-side) | `Sec-CH-UA` header | `"Chrome";V="120"` |
| `CHJPLAT` | Platform | `getHighEntropyValues().platform` | `Windows`, `Android` |
| `CHJPLATV` | Platform version | `getHighEntropyValues().platformVersion` | `15.0.0`, `4.1` |
| `CHJARCH` | CPU architecture | `getHighEntropyValues().architecture` | `x86`, `arm` |
| `CHJMODEL` | Device model | `getHighEntropyValues().model` | `Pixel 6`, `GT-N7100` |
| `CHJBIT` | CPU bitness | `getHighEntropyValues().bitness` | `64`, `32` |
| `CHJVRLIST` | Full version list | `getHighEntropyValues().fullVersionList` | Full browser versions |
| `CHJWOW64` | WoW64 (32-bit on 64-bit Windows) | `getHighEntropyValues().wow64` | `true` / `false` |
| `CHPLAT` | Platform (low entropy, server-side) | `Sec-CH-UA-Platform` header | `Windows` |
| `CHMOB` | Mobile (server-side) | `Sec-CH-UA-Mobile` header | `?1` / `?0` |
| `CHJERR` | Client Hints error | If getHighEntropyValues fails | Error message |

## Hardware & Display

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `JRES` | Screen resolution | `screen.height + "x" + screen.width` | `1920x1080` |
| `JCLDPT` | Color depth | `screen.colorDepth` | `24` |
| `NPLAT` | Navigator platform | `navigator.platform` | `Win32`, `MacIntel`, `Linux x86_64` |
| `OSCPU` | OS/CPU string | `navigator.oscpu` (Firefox only) | `Windows NT 10.0; Win64; x64` |
| `CCUR` | CPU core count | `navigator.hardwareConcurrency` | `8` |
| `BATL` | Battery level | `navigator.getBattery().level` | `0.8` (80%) |

## WebGL Fingerprinting

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `GLUV` | WebGL unmasked vendor | `WEBGL_debug_renderer_info` extension | `Google Inc. (NVIDIA)` |
| `GLUR` | WebGL unmasked renderer | `WEBGL_debug_renderer_info` extension | `ANGLE (NVIDIA GeForce RTX 3080...)` |
| `GLEL` | WebGL extensions list (hashed) | `gl.getSupportedExtensions()` | `e0d63356ca99a2d7...` |
| `GLOPS` | WebGL parameters | Various `gl.getParameter()` calls | `1,511;16384,16384;30;32;...` |
| `GLERR` | WebGL error | If WebGL fails | Error message |

## Canvas Fingerprinting

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `CVGRAD` | Canvas gradient fingerprint | Renders shapes, calls `toDataURL()`, SHA1 hash | `072f1204668d553253508f...` |
| `CVFM` | Canvas font metrics fingerprint | Measures text rendering across fonts | `0f5a01837ce90824b1bf...` |
| `CVERR` | Canvas error | If canvas fingerprinting fails | Error message |
| `CVFERR` | Canvas font metrics error | If font fingerprinting fails | Error message |

## Audio Fingerprinting

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `AUD` | Audio context fingerprint | `OfflineAudioContext` oscillator output sum | `406995.575267467` |
| `AUDERR` | Audio error | If audio fingerprinting fails | Error message |

## Plugins & Features

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `JPLGNS` | Plugin filenames | `navigator.plugins[].filename` | `internal-pdf-viewer;...` |
| `JENBL` | JavaScript enabled | Always `1` if script runs | `1` |
| `JCOX` | Cookies disabled flag | `!navigator.cookieEnabled` | `1` if disabled |

## Language & Locale

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `JLANG` | Primary browser language | `navigator.language` | `en-US` |
| `JLANGS` | All browser languages | `navigator.languages.toString()` | `en-US,en` |
| `HACCLNG` | Accept-Language header (server-captured) | HTTP header via dynamic script | `en-US,en;q=0.9` |

## Timezone

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `TZON` | Timezone offset in minutes | `new Date().getTimezoneOffset()` max | `300` (UTC-5), `480` (UTC-8) |

## Location & Context

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `INTLOC` | Page URL (without query params) | `document.URL.split("?")[0]` | `https://be.justbet.co/en/login` |
| `JREFRR` | Referrer URL | `document.referrer` | `https://www.justbet.co/` |

## Private Browsing Detection

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `PBR` | Private browsing result | Various detection methods | `T` (true), `F` (false), `?` (unknown) |
| `PBRD` | Private browsing detection details | Method used and results | `1;40;C;2` |
| `PBRERR` | Private browsing detection error | If detection fails | Error message |

## WebRTC Fingerprinting

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `RTCT` | RTC type used | `RTCPeerConnection` or `RTCIceGatherer` | `RTCPeerConnection` |
| `RTCSDP` | SDP data from local description | ICE candidate gathering | Base64 encoded SDP |
| `RTCH` | RTC server hash | Server configuration hash | Hash value |
| `ORTCC` | ORTC ICE candidates | Edge browser ORTC API | JSON candidates |
| `RTCERR` | RTC error | If WebRTC fails | Error message |

## WebSocket

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `WSTRIP` | WebSocket response from server | `wss://mpsnare.iesnare.com/star` | Server-issued identifier |
| `WSERR` | WebSocket error code | If WebSocket fails | `1006` (abnormal closure) |

## Device Sensors (Mobile)

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `ORPY` | Device orientation | `deviceorientation` event (gamma;beta;alpha) | `45.2;-12.5;180.0` |
| `CMPAS` | Compass heading & accuracy | `webkitCompassHeading` | `heading;accuracy` |
| `AXEL` | Accelerometer data | `devicemotion` event (x;y;z) | `0.5;9.8;0.2` |
| `AXINT` | Accelerometer interval | `DeviceMotionEvent.interval` | `16` (ms) |

## Behavioral Biometrics - Keyboard

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `KEY` | Keyboard event statistics | `keydown`/`keyup` events | `timestamp;isTrusted;count;stats...` |
| `KDOWN` | Key hold duration stats | Time between keydown and keyup | `mean;median;stddev;count;skew;kurt` |
| `KBTWN` | Time between keystrokes | Inter-key timing | `mean;median;stddev;count;skew;kurt` |
| `KDEL` | Key delay patterns | First repeat delay | Median value |
| `KREP` | Key repeat timing | Subsequent repeat delay | Median value |

## Behavioral Biometrics - Mouse

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `CLICK` | Mouse click statistics | `mousedown`/`mouseup` events | `timestamp;isTrusted;count;stats...` |
| `MDOWN` | Mouse hold duration stats | Time between mousedown and mouseup | `mean;median;stddev;count;skew;kurt` |
| `MBTWN` | Time between clicks | Inter-click timing | `mean;median;stddev;count;skew;kurt` |
| `MMOV` | Mouse movement stats | `mousemove` events | Position statistics |

## Behavioral Biometrics - Touch

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `TOUCH` | Touch event statistics | `touchstart`/`touchend` events | `timestamp;isTrusted;count;stats...` |
| `TDOWN` | Touch hold duration stats | Time between touchstart and touchend | Statistics |
| `TBTWN` | Time between touches | Inter-touch timing | Statistics |

## Behavioral Biometrics - Scroll/Wheel

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `SCROLL` | Scroll event statistics | `scroll` events | Event statistics |
| `WHEEL` | Wheel event statistics | `wheel` events | Event statistics |

## Pointer Events

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `PTYP` | Pointer type | `PointerEvent.pointerType` | `mouse`, `pen`, `touch` |

## Remote Debugging Detection

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `RDDT` | Remote debugging detection timing | Localhost port probing | `port:timing,timing,...` |
| `RDDERR` | RDD error | If detection fails | Error message |

## Server-Captured HTTP Headers

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `HCCTRL` | Cache-Control header | Server-captured | `no-cache` |
| `HPRGMA` | Pragma header | Server-captured | `no-cache` |
| `HXCCLIP` | X-Client-IP header (hashed) | Server-captured | Hashed IP |
| `REMAD` | Remote address (hashed) | Server-captured | Hashed IP |
| `HXFWDFR` | X-Forwarded-For (hashed) | Server-captured | Hashed proxy chain |

## Integration & Output

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `JINT` | Integration type | How blackbox was retrieved | `callback`, `form`, `function` |
| `BBOUT` | Blackbox output element ID | Configuration | Form field ID |
| `TRACE` | Trace enabled flag | If trace_handler configured | `1` |
| `JSSRC` | Script source identifier | Dynamic script | `ue1pw305` |
| `ALIAS` | Configuration alias | Dynamic script | `general5` |

## Error & Status Fields

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `EMSG` | Error message | Any collection error | Error description |
| `LSERROR` | LocalStorage error | If localStorage fails | Error message |
| `LTERR` / `JTERR` / `CTERR` | Token errors | Invalid token format | `invalid token: <token>` |
| `MIST` | Mismatched scripts | Script integrity check | Script paths |
| `FULOC` | Unexpected script location | Script loaded from wrong origin | Script URL |
| `LOST` | Lost/truncated data | If blackbox exceeds max length | `count;bytes_lost` |
| `OFFLN` | Offline event detected | `offline` event fired | `true` / `false` |

## Behavioral Analytics Integration

| Field | Description | Source | Example |
|-------|-------------|--------|---------|
| `BAID` | Behavioral Analytics user ID | `window.nid.getUserId()` | User ID string |
| `BAVER` | BA library version | `window.nid.getVersion()` | Version string |
| `BADGER` | Time to get BA ID | Milliseconds since page load | `1500` |
| `BAERR` | BA error | If BA fails | Error message |

## Notes

### Field Count by Category
- **Tokens/Session**: ~7 fields
- **Timing**: ~3 fields
- **Version**: ~5 fields
- **Browser Detection**: ~8 fields
- **Client Hints**: ~13 fields
- **Hardware/Display**: ~6 fields
- **WebGL**: ~5 fields
- **Canvas**: ~4 fields
- **Audio**: ~2 fields
- **Plugins/Features**: ~3 fields
- **Language**: ~3 fields
- **Location**: ~3 fields
- **Private Browsing**: ~3 fields
- **WebRTC**: ~5 fields
- **WebSocket**: ~2 fields
- **Sensors**: ~4 fields
- **Behavioral (Keyboard)**: ~5 fields
- **Behavioral (Mouse)**: ~4 fields
- **Behavioral (Touch)**: ~3 fields
- **Behavioral (Scroll)**: ~2 fields
- **RDD**: ~2 fields
- **Server Headers**: ~5 fields
- **Integration**: ~5 fields
- **Errors**: ~10+ fields
- **BA Integration**: ~4 fields

**Total: ~100+ possible fields** (not all present in every blackbox they're usually blank. In the sites I looked at they didn't have the keylogging parts saved.)

### Typical Blackbox Size
- Minimum (early capture): ~30-40 fields, ~1500 chars and probably blocked
- Full (with interaction): ~60 fields, ~2500-3500 chars
- Maximum allowed: 4000 chars (configurable via `bb_max_len`)
