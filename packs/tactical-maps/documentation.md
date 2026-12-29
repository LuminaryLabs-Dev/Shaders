# Tactical Maps

UI and HUD / Tactical Maps · 0.1.18

774 shaders in 2 families. 0 legacy entries are preserved for compatibility.

- Map overlays — 490 shaders, starting with #2206
- Orbital maps — 284 shaders, starting with #3777

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs tactical-maps ./tactical-maps 0.1.18

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
