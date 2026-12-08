# Sai Tanveesh — Engineering Portfolio

Extract the entire ZIP and double-click START.bat on Windows. It uses Node.js if installed, otherwise Python 3 through the py launcher. Open http://localhost:8080 and keep the server window open. Alternatively run `node server.js` or `py -m http.server 8080 --bind 127.0.0.1` in this folder. You can also open index.html directly. No CDN, npm install or GitHub Pages dependency.

Local artwork is illustrative, not actual flight photos, CAD, satellite data or software screenshots. Replace assets with approved original project media and update the asset and note fields in app.js. Kingsley contains an abstract display rather than a functional aircraft model. Development statuses reflect previously reported work, not independent hardware verification. No third-party website media is included.

## V3

Run from the repository root: `node local/server.js`. The seven original project routes and homepage remain. No new npm dependencies or runtime external requests. V3 adds local project exhibits, a WebGL studio artwork viewer, measured SRAM-PUF results and optional local reference photographs. Run `node local/prepare-media.js` to cache licensed reference images, or place your own approved photos in `local/media/`. See the media README for filenames and credits. Kingsley is not an exact model and the source CAD is not included. WebGL support depends on the browser; static artwork is the fallback.

## Design credits

Kingsley is a project based on the purchased reference design by Dave_C_FPV, High-Speed FPV Quadcopter v1.0. The underlying design is not claimed as original. Portfolio illustrations are not engineering CAD or flight evidence. Source design files are not redistributed.
