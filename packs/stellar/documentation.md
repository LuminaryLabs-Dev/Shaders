# Stars and Nebulae

Space / Stars and Nebulae · 0.1.11

215 shaders in 5 families. 5 legacy entries are preserved for compatibility.

- Stellar surfaces — 169 shaders, starting with #227
- Deep space — 28 shaders, starting with #1009
- Star fields — 4 shaders, starting with #41
- Nebulae — 1 shaders, starting with #21
- Solar flares — 13 shaders, starting with #23

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs stellar ./stellar 0.1.11

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
