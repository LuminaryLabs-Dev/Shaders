# Motion Trails

Particles / Motion Trails · 0.1.16

1407 shaders in 4 families. 0 legacy entries are preserved for compatibility.

- Movement wakes — 376 shaders, starting with #2696
- Energy trails — 22 shaders, starting with #1017
- Speed lanes — 1006 shaders, starting with #1026
- Ribbon trails — 3 shaders, starting with #92

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs motion-trails ./motion-trails 0.1.16

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
