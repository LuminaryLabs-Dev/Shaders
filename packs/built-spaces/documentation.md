# Architectural Forms

Procedural Geometry / Architectural Forms · 0.1.15

3318 shaders in 8 families. 1 legacy entries are preserved for compatibility.

- Structures — 49 shaders, starting with #13
- Stairs — 360 shaders, starting with #2734
- Doorways — 328 shaders, starting with #3778
- Temple halls — 675 shaders, starting with #2714
- Ruins — 655 shaders, starting with #2774
- Industrial halls — 681 shaders, starting with #2699
- Spire silhouettes — 278 shaders, starting with #2199
- Mechanical forms — 292 shaders, starting with #102

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs built-spaces ./built-spaces 0.1.15

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
