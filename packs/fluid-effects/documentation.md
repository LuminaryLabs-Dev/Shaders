# Fluid Effects

Water / Fluid Effects · 0.1.10

460 shaders in 5 families. 2 legacy entries are preserved for compatibility.

- Droplets — 183 shaders, starting with #350
- Fountain streams — 246 shaders, starting with #3760
- Vortices — 4 shaders, starting with #1
- Fluid flow — 18 shaders, starting with #191
- Surface tension — 9 shaders, starting with #105

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs fluid-effects ./fluid-effects 0.1.10

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
