# Browser port status

This is the first front-end scaffold, not a completed VCR processor.

## Included
- Browser video file selection and native preview/playback.
- VCR-deck-style responsive interface.
- Preset names and parameter controls grounded in `engine/vcr_core.h`.
- Original C++ engine source files copied from the supplied Android repository.

## Not connected yet
- The sliders and preset selector do not modify video yet.
- The C++ engine has not been compiled to WebAssembly.
- Audio processing and processed-video export are not implemented.

## Why
The Android project wraps its C++ engine through JNI. A browser build needs a new browser-facing bridge, an Emscripten toolchain, and a browser-compatible frame/audio input path. The Android JNI bridge is not a browser bridge.

## Next engineering milestone
Create an Emscripten build for `vcr_core.cpp` and `vcr_audio.cpp`, replace Android-only JNI code with a WebAssembly interface, and feed decoded video frames into the engine. The source currently uses some POSIX/Linux thread-priority APIs that need conditional handling for WebAssembly.
