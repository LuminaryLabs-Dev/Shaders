# Print and Illustration

Stylization / Print and Illustration · 0.1.10

316 shaders in 6 families. 2 legacy entries are preserved for compatibility.

- Ink drawing — 278 shaders, starting with #2692
- Engraving — 3 shaders, starting with #76
- Screenprint — 5 shaders, starting with #90
- Paper craft — 10 shaders, starting with #63
- Graphic composition — 9 shaders, starting with #56
- Brushwork — 11 shaders, starting with #47

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs print-studio ./print-studio 0.1.10

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
