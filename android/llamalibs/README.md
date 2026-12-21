# android/llamalibs

`build_apk.py` bundles the half-built-in offline companion runtime (llama.cpp b13565,
arm64-v8a, debug sections stripped) into `lib/arm64-v8a/` of the APK. No model is
bundled; the user downloads one of three Qwen GGUF files inside the app and it runs
on 127.0.0.1 through the in-app proxy.
The 14 third-party shared libraries below are **not committed** to this repository
(about 32.0 MB in total, unmodified except for stripped debug sections). Put them in
`android/llamalibs/` with these exact names before running `build_apk.py`; the script
checks each file size and sha256 against `LLAMA_SOS` and fails if anything is missing.

| file in `android/llamalibs/` | bytes | sha256 |
|---|---:|---|
| `libllama-server.so` | 5800 | `18224e69bddcf3c373acd836d261fb513fba78ad549a5a34381271ad053dc572` |
| `libllama-server-impl.so` | 8480736 | `1ca6018e39da802dcaec58fbfcf60b8ce03cc9406189a246c6d005ea365a9105` |
| `libllama-common.so` | 6502368 | `19be52f7c0c865845f682995e64c1ab8f1083bb370b4fcbe27939b46f6f04c73` |
| `libllama.so` | 4823008 | `5bf697d49b9f6d29d21dd8eed75f3c5a0421fe7b9b69fc724e59fe3cca8760cd` |
| `libmtmd.so` | 2619360 | `dc6c14994a977dd03ae414130381221e3c9a787f36967e1f425c27fd5d1d9750` |
| `libggml.so` | 669664 | `70a9fdaff85f6f01e8c0fe9e6431c7eb4afd7f742809212d5dfe24b5fbe150dd` |
| `libggml-base.so` | 1116208 | `a3234669d7a4ac8a314fc8502936923d5e8c38769289dda5bdc178e0af6651ca` |
| `libggml-cpu-android_armv8.0_1.so` | 1075168 | `0b67c4f8da7ccb7e6d0e465b100512b9095f11e028448e74c6727a62860aa2f7` |
| `libggml-cpu-android_armv8.2_1.so` | 1107856 | `8a30f12dfa37667c273be5aa3c21128c9cede53d44d76cf5bd4415aeb2bd7b99` |
| `libggml-cpu-android_armv8.2_2.so` | 1111952 | `dc550453bdd5b349d035316e37e155155df86a940be785266a04bea219deb3dd` |
| `libggml-cpu-android_armv8.6_1.so` | 1124240 | `7ea7c82528fc96d92e59fd656e1916718728112e3c3755145670cbbb00304509` |
| `libggml-cpu-android_armv9.0_1.so` | 1136528 | `46e7d5537ff61f5e808fcae7767f03f1008819078353bb18f9985a8673e4bc04` |
| `libggml-cpu-android_armv9.2_1.so` | 1136528 | `4c1e363731b8f802d1b7c98769f62877e139f1d1cdf2e071246fcd4742e830c1` |
| `libggml-cpu-android_armv9.2_2.so` | 1136528 | `10d5ccc782722f907377d6a1dde722edba549d446d3a5a5ea27eb3a0acff065d` |

llama.cpp is published under the MIT License (see `LICENSE` and `NOTICE` at the repository root).
