# Luminary Shaders

Standalone ES modules for 810 gallery works. Serve this directory over HTTPS or localhost. The SDK needs WebGL 2, secure-context Web Crypto and modern fetch cancellation. Multipass assets need EXT_color_buffer_float.

```js
import {Shaders, createProjector} from './index.js';
const library = await Shaders.create();
const asset = await library.load(1);
const gl = document.querySelector('canvas').getContext('webgl2', {alpha:false,antialias:false});
const effect = asset.create(gl);
const projection = createProjector(gl);
function render(t) {
  effect.draw(gl.drawingBufferWidth,gl.drawingBufferHeight,t/1000,1);
  projection.draw({surface:'sphere',yaw:t/3000});
  requestAnimationFrame(render);
}
requestAnimationFrame(render);
```

Stop the animation before calling effect.dispose() and projection.dispose(). Recreate both on context restoration. Screen is native. Sphere, cube, plane and skybox are camera-controlled projections of the finished frame. Use library.catalog() for browsing or library.load(id,{signal}) to request one page and its dependencies. The optional base and fallback URLs must end in a slash. Pin an immutable commit and supply indexHash for the catalog index. The SDK checks SHA-256 for every referenced page and source. Shared helpers are flat and may not include another module.

## Distribution and rights

Source lineage is LuminaryLabs-Dev/Website at e0417bb4110e29a4a0c33fe09851d7dc3df857ac under shader/. Existing gallery provenance is preserved. Redistribution and reuse terms are unresolved. This repository grants no additional license. Check authorization before reuse or third-party distribution.

## Tidal Iridescence

Load ID 810 (LL-SH-00810) for an animated object-space material. The mesh profile uses the SDK sphere. For a custom mesh, use the tidalSurface function in library/810.glsl with object-space position, normal and view direction. It returns linear base color, object-space normal, roughness, metallic and emission. The studio lighting and sphere adapter are separate from the material function.

## Output support

webglBundle(asset) produces the shader stages, including the simulation pass where applicable. The runtime supplies uniforms and buffers. unityArchive(asset,speed) is an experimental unlit UV export for the pinned Ion Vortex source and version 1 portable recipes. Import into Unity URP and use the generated editor menu to build a demo asset set. No Unity editor certification. converter/portable.js emits GLSL, HLSL and experimental Godot spatial shader text from validated operations. Arbitrary gallery GLSL has no automatic conversion guarantee.

## Verification

Run node --test tests/*.test.js with Node 24. Rebuild the original migration in a clean checkout using node tools/migrate.js /path/to/original/shader. This replaces generated catalog pages. Keep the original source tree available for comparison.

For tests/parity.py, serve the original gallery under /baseline/ and SDK under /Shaders/ at localhost port 8123 on 127.0.0.1. Set CHROME to a Chromium executable and install Python Playwright. The comparison reads RGBA8 at 96×54 at 0 and 0.14 seconds. See tests/baseline.json for the measured differences. The first pass found invalid expressions in 131 and 142, repaired during migration. The six non-exact results use byte-identical shader sources and wrapper. This sample does not establish device performance or full-motion parity.
