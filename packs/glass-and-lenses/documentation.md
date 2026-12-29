# Glass and Lenses

Reflections and Optics / Glass and Lenses · 0.1.11

271 shaders in 5 families. 6 legacy entries are preserved for compatibility.

- Stained glass — 212 shaders, starting with #3802
- Refraction — 13 shaders, starting with #31
- Reflection — 11 shaders, starting with #100
- Lensing — 13 shaders, starting with #107
- Spectral glass — 22 shaders, starting with #67

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs glass-and-lenses ./glass-and-lenses 0.1.11

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
