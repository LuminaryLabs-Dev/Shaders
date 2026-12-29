# Optical Patterns

Reflections and Optics / Optical Patterns · 0.1.0

36 shaders in 5 families. 3 legacy entries are preserved for compatibility.

- Interference — 11 shaders, starting with #34
- Iridescence — 5 shaders, starting with #79
- Diffraction — 8 shaders, starting with #128
- Polarization — 4 shaders, starting with #54
- Optical illusions — 8 shaders, starting with #145

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs optical-patterns ./optical-patterns 0.1.0

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
