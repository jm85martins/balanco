# Balanço

A phone app for counting stock during a year-end inventory in a small shop. Scan a barcode, say or type the quantity, move on to the next product. The entries are saved on the phone and exported as a CSV file with two columns: barcode and quantity.

**Live app:** https://jm85martins.github.io/balanco/

The interface is in Portuguese (pt-PT).

## Features

- **Barcode input** from a USB barcode scanner (works as a keyboard), the phone's **camera**, or typed on the on-screen keypad. An **ABC** button opens the phone keyboard for codes with letters.
- **Quantity input** in three modes:
  - **Voz** (voice): the microphone starts on its own after each scan. Say the quantity and it is saved.
  - **Teclado** (keypad): large on-screen keys. The phone keyboard never pops up and covers the screen.
  - **1 por leitura** (one per scan): every scan counts as one unit.
- **Spoken and typed arithmetic**: "três caixas de doze" (36), "três vezes doze mais cinco" (41), "duas dúzias" (24), "dois vírgula cinco" (2.5). On the keypad, `3×12+5` gives 41.
- **Camera scanning**: the camera view takes the keypad's place while a code is expected. Each code must be seen in two frames in a row, and the product still in front of the camera is not counted again until it leaves the view. A torch button helps in dark storage areas, and a button switches between the phone's cameras.
- **Repeat warning**: scanning a product that was already counted shows the running total.
- **Corrigir** (fix): removes the last entry and asks for the quantity again, for when the voice recognition mishears.
- **Wrong-field recovery**: a barcode scanned while a quantity is expected becomes the next product, with a warning.
- **List view**: search, totals per product, edit or delete any entry.
- **Feedback**: a beep and a vibration on every save. The screen stays on while counting.
- **Works offline** once installed, and can be added to the home screen as an app (PWA).

## CSV export

One row per entry, for example:

```
5601234567890;36
7891000100103;6
5000112637922;2,5
```

Options in the export screen:

- **Separator**: `;` (the default, which Portuguese Excel expects, with `,` as the decimal mark), `,` (with `.` as the decimal mark) or tab.
- **Sum repeated codes**: one row per product instead of one per entry.
- **Header row**: `codigo;quantidade` as the first line.

The file can be shared (WhatsApp, e-mail, Drive…), downloaded or copied as text. A badge on the export button shows how many entries have not been exported yet.

## Using it on a phone

1. Open https://jm85martins.github.io/balanco/ in **Chrome**.
2. In the ⋮ menu, tap **Add to home screen** (or **Install app**).
3. Open it once while online. After that it also works without internet.

### USB barcode scanner

- Connect the scanner with an OTG adapter (USB-C or micro-USB).
- The scanner must be in **keyboard (HID) mode** and send **Enter** after each code. This is the factory setting of most scanners.

### Camera

Tap the scan button in the barcode field to open the camera, and **Teclado** to close it. The app remembers the choice.

Camera scanning uses the browser's built-in barcode reader (`BarcodeDetector`), available in **Chrome on Android**. On browsers without it, such as Safari on iPhone, the scan button does not appear. Supported formats: EAN-13, EAN-8, UPC-A, UPC-E, Code 128, Code 39, Code 93, ITF and Codabar, as far as the phone supports them.

### Voice examples

| Say | Quantity |
|---|---|
| doze / 12 | 12 |
| cento e vinte | 120 |
| três caixas de doze | 36 |
| três vezes doze mais cinco | 41 |
| duas dúzias / meia dúzia | 24 / 6 |
| dois vírgula cinco | 2,5 |
| cancelar | cancels the current code |

## Privacy

- This repository and GitHub Pages hold **only the app's code**, never any count data.
- Entries are stored only in the phone's browser storage (`localStorage`). The app does not send them anywhere. The only network requests are for the app's own files and the Google Fonts typefaces.
- The CSV file exists only when you export it, and goes wherever you send it.
- Camera images are read on the phone by the browser's built-in barcode reader and are never sent anywhere.
- Voice input uses the browser's speech recognition, which may send the audio to Google to be transcribed. Only the spoken quantities are involved, never the barcodes. Use the keypad mode to keep everything on the phone.
- Clearing Chrome's data deletes the entries. Export the CSV regularly during the count as a backup.

## Files

| File | Purpose |
|---|---|
| `index.html` | The app: screen, keypad, voice, list, export |
| `numeros.js` | Parses Portuguese quantities ("doze", "três caixas de doze", "2,5"…) |
| `sw.js` | Service worker: caches the app for offline use |
| `manifest.webmanifest`, `icon*` | Home-screen installation and icons |

There is no build step and there are no dependencies: plain HTML, CSS and JavaScript.

## Development

Run a local server and open http://localhost:8765:

```bash
python3 -m http.server 8765
```

Speech recognition, the camera and service workers need HTTPS or `localhost`.

To release a new version, push to `main`: GitHub Pages republishes in about a minute. Also change the `CACHE` name in `sw.js` (for example `balanco-v1` to `balanco-v2`) so that installed phones pick up the new files.
