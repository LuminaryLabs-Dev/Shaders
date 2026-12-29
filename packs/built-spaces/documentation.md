# Architectural Forms

Procedural Geometry / Architectural Forms · 0.1.16

4375 shaders in 8 families. 1 legacy entries are preserved for compatibility.

- Structures — 49 shaders, starting with #13
- Stairs — 433 shaders, starting with #2734
- Doorways — 397 shaders, starting with #3778
- Temple halls — 965 shaders, starting with #2714
- Ruins — 938 shaders, starting with #2774
- Industrial halls — 972 shaders, starting with #2699
- Spire silhouettes — 295 shaders, starting with #2199
- Mechanical forms — 326 shaders, starting with #102

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs built-spaces ./built-spaces 0.1.16

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
