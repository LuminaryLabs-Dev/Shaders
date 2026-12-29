# Targeting and Detection

Gameplay Feedback / Targeting and Detection · 0.1.9

857 shaders in 3 families. 0 legacy entries are preserved for compatibility.

- Aim guides — 252 shaders, starting with #382
- Target locks — 301 shaders, starting with #3742
- Scanner sweeps — 304 shaders, starting with #3748

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs targeting ./targeting 0.1.9

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
