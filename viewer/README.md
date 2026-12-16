# Luminary Shader Viewer

One Web Component owns the canvas, renderer, filters, playback, settings, downloads and styles. The UI runs in Shadow DOM. The host supplies space for the component. The surface picker selects the screen or mesh program. Sphere, Cube and Plane are native geometry. Skybox uses a spherical projection of the screen program. The download button follows the current program.

## Embed

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/LuminaryLabs-Dev/Shaders@main/viewer/shader-viewer.js"></script>
<shader-viewer shader-id="810" surface="sphere" style="display:block;width:100%;height:480px"></shader-viewer>
```

Use the local bootstrap copy for a host that needs outage recovery. Provide a height or an aspect ratio. The defaults are the existing dark controls and Screen. Supported surfaces are screen, sphere, cube, plane and skybox. Set controls="none" to hide buttons. The autoplay attribute starts the same auto-advance slideshow as the Play button. Material animation respects reduced motion independently.

For a dedicated gallery page set the gallery attribute on one instance and omit shader-id. This enables URL history, the saved selection, title, home link and document keyboard shortcuts. The existing /shaders/?shader-id=810 link continues to work. An ordinary embed leaves host title and history alone. Specify the initial ID in shader-id, then call select(810) or assign shaderId. Listen for shaderchange with detail.id and detail.name, surfacechange for picker changes and viewererror for startup errors. Update the surface attribute to change the preview. Removing the component stops its work.

## Build and release

Use Node 24. From the directory containing the Shaders checkout, rebuild after changes to the viewer or the bundled SDK.

```sh
npx --yes esbuild@0.25.6 Shaders/viewer/gallery.js --bundle --format=esm --target=es2022 --loader:.html=text --loader:.css=text --outfile=Shaders/viewer/viewer.js
cd Shaders
node --test tests/*.test.js
node viewer/check.mjs
```

The browser check needs Playwright and its Chromium build or CHROME pointing to Chromium. It exercises the component with requests routed to the local checkout. Check the real CDN separately after publication. For catalog-only updates the existing bundle can be reused.

1. Commit the tested content and viewer.js in Shaders. The bundle has no top-level registration or UI side effects. It exposes open and mount to the stable loader.
2. From the clean checkout run `node viewer/release.mjs`. It verifies catalog pages, source digests, dependencies and unique IDs, then writes viewer/release.json for the exact HEAD commit. Ensure that revision is available over jsDelivr before publishing the pointer.
3. Commit the pointer in a second Shaders commit. A new page load resolves the latest valid release after upstream caches refresh. Existing sessions stay on one revision. Roll back by reverting the pointer commit.
4. Verify a deep link, playback, filters and downloads. Test a cold load with both remote origins unavailable.

The bootstrap fetches the small release pointer from GitHub raw with jsDelivr fallback. Bundle imports are restricted to a full commit under the LuminaryLabs-Dev/Shaders jsDelivr namespace. Catalog and source data use that commit, SHA-256 checks and raw GitHub fallback. A local backup is optional. Provide a same-origin directory in backup and its fixed catalog digest in backup-hash. It must contain viewer-backup.js (a copy of viewer.js), catalog/ and library/. Recovery can be older than the active release. The backup is independent of ordinary library publication. Update the host only to change the bootstrap protocol or deliberately refresh its offline snapshot.

The prior Website recovery snapshot covers 810 shaders and runs its own compatible viewer. New entries require online release discovery.
