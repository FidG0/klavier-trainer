#!/bin/sh
# Baut ktohr.wasm (alle Geräte) und ktohr-schnell.wasm (mit verschmolzenem Malnehmen und Addieren, neuere Browser). Braucht clang mit wasm-ld.
cd "$(dirname "$0")" || exit 1
B="clang --target=wasm32 -O3 -ffast-math -nostdlib -msimd128 -mbulk-memory -fno-builtin-memset -fno-builtin-memcpy -Wl,--no-entry -Wl,--export-memory -Wl,--strip-all -Wl,--max-memory=1073741824 -Wl,-z,stack-size=65536"
$B -o ../../ktohr.wasm ohr.c && $B -mrelaxed-simd -o ../../ktohr-schnell.wasm ohr.c && ls -l ../../ktohr*.wasm
