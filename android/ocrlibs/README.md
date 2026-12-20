# android/ocrlibs

`build_apk.py` bundles the on-device OCR pack into `assets/ocr/` of the APK.
The seven third-party files below are **not committed** to this repository (they are
unmodified npm package files, about 28.8 MB in total). Put them in `android/ocrlibs/`
with these exact source names before running `build_apk.py`; the script checks each
file size and sha256 against `OCR_FILES` and fails if anything is missing.

| source file in `android/ocrlibs/` | name inside APK `assets/ocr/` | bytes | sha256 |
|---|---|---:|---|
| `pdf.min.js` | `pdf.min.js` | 377116 | `978fd1b2d134a98e98966186a97777bebf87d8e770dadab1ece3687e21a5aa6c` |
| `pdf.worker.min.js` | `pdf.worker.min.js` | 1133660 | `38cde5311957b86bc3669f93e7d2566de333a90055ed6635bef60d9bf00e96f2` |
| `tesseract.min.js` | `tesseract.min.js` | 66695 | `a8e29918d098b2b06e1012bdaeffb4aec0445c5d5654709023e0bd1f442a80e8` |
| `worker.min.js` | `worker.min.js` | 123724 | `aca1229639fc9907d86f96e825955a2b7c5716d17f3bc3acd71f9c7ab66181fc` |
| `tesseract-core-simd-lstm.wasm.js` | `core.js` | 3938657 | `ce20eda9533cbed1e6c2b4276fbae1e0adc61b6754b5513084be601787b457cf` |
| `chi_sim_std.traineddata.gz` | `chi_sim.traineddata.gz` | 20159757 | `59388039851e4d1293d729c183fd8c1fa9bbbb959eed996e945024671e68c1d6` |
| `eng.traineddata.gz` | `eng.traineddata.gz` | 2952873 | `45b4cb346724ac1774f1c36f42f182b887bcdb28ebe63e6fff90ac41f3fcff91` |

Sources (unmodified): `pdfjs-dist` 3.11.174 (legacy build: `pdf.min.js`, `pdf.worker.min.js`),
`tesseract.js` 5.1.1 (`tesseract.min.js`, `worker.min.js`), `tesseract.js-core` 5.1.1
(`tesseract-core-simd-lstm.wasm.js`), Tesseract `tessdata` 4.0 standard-accuracy Simplified Chinese
(`chi_sim_std.traineddata.gz`) and English (`eng.traineddata.gz`). Licences: Apache-2.0, see NOTICE.
