# android/voicelibs

`build_apk.py` bundles the on-device speech runtime (sherpa-onnx 2.0.4) into `lib/arm64-v8a/`
of the APK and compiles the voice host (`android/VoiceHost.java`) against its Java wrapper.
The six third-party files below are **not committed** to this repository (about 37.5 MB in
total, unmodified). Put them in `android/voicelibs/` with these exact names before running
`build_apk.py`; the script checks each file size and sha256 against `VOICE_SOS` / `VOICE_JARS`
and fails if anything is missing.

| file in `android/voicelibs/` | shipped as | bytes | sha256 |
|---|---|---:|---|
| `libonnxruntime.so` | `lib/arm64-v8a/libonnxruntime.so` | 22249560 | `33847ad43bffe204699fd4a27f7f3603452a8cdaf2f9a44983a0bc31ffcf2da1` |
| `libsherpa-onnx-c-api.so` | `lib/arm64-v8a/libsherpa-onnx-c-api.so` | 6535656 | `bec2eeb657c96ed3bc50c309f7b3b7056d388d3cdc657f9404905f9069553751` |
| `libsherpa-onnx-cxx-api.so` | `lib/arm64-v8a/libsherpa-onnx-cxx-api.so` | 1490296 | `365a6af356ab2932dbaaa1712a759f507ef75788248c2ddc5b6b82d2c02affab` |
| `libsherpa-onnx-jni.so` | `lib/arm64-v8a/libsherpa-onnx-jni.so` | 6957408 | `1df70a2f964d0a5d0ecc91c68fb989c2d3e65a012da20d64e7118994dac49853` |
| `sherpa-classes.jar` | (compiled into classes.dex) | 263418 | `9a265f3a7f9e3c28aaa2f7922f4725d33b4b0b7e72f565851b841e0333dfd4b3` |
| `kotlin-stdlib.jar` | (compiled into classes.dex) | 1718956 | `858b902696da9cf585ab9d98ffc1c2712269828354dfe9107e3711b084a36468` |

Sources (unmodified): the four arm64-v8a `.so` files and `sherpa-classes.jar` (the
AAR's `classes.jar`) come from the official `sherpa-onnx-2.0.4.aar` release asset
(https://github.com/k2-fsa/sherpa-onnx/releases/download/v2.0.4/sherpa-onnx-2.0.4.aar,
58,117,176 bytes, sha256 `1a0408dd0b315e20c2f7a340476c56e5581e923f44e0dc38e9f7750640905efc`);
`kotlin-stdlib.jar` is `org.jetbrains.kotlin:kotlin-stdlib:1.9.24` from Maven Central
(https://repo1.maven.org/maven2/org/jetbrains/kotlin/kotlin-stdlib/1.9.24/kotlin-stdlib-1.9.24.jar).
The Java wrapper classes are written in Kotlin and need kotlin-stdlib at run time.
Licences: Apache-2.0 (sherpa-onnx, kotlin-stdlib), MIT (onnxruntime) — see NOTICE.
