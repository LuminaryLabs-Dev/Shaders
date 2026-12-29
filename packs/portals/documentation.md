# Portal Transitions

Transitions / Portal Transitions · 0.1.14

349 shaders in 4 families. 1 legacy entries are preserved for compatibility.

- Gateways — 31 shaders, starting with #1013
- Apertures — 284 shaders, starting with #2211
- Swirling tunnels — 33 shaders, starting with #1018
- Wipes — 1 shaders, starting with #501

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs portals ./portals 0.1.14

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
