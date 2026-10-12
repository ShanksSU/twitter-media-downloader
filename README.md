# Twitter/X Media Downloader

Current version: **0.3.14**. A single-file Tampermonkey userscript for saving
Twitter/X images, videos and real GIFs, with filenames and download history.

## Install or update

Replace the complete contents of the existing Tampermonkey script with
`script.js`, save, and refresh existing Twitter/X tabs. Hover the GIF button
to confirm the running version is v0.3.14. Keep only one copy enabled.

The 0.3.14 source was imported from the latest local Claude iteration. Older
exports are historical artifacts; the repository's `script.js` is the source
for subsequent changes.

## Downloads and file sizes

- The normal download button saves photos and ordinary videos as MP4; animated
  GIF posts are saved as real GIFs. The separate GIF button converts ordinary videos.
- Native GIF sources are preserved byte for byte. MP4-backed animations are
  decoded and encoded locally; a conversion failure never silently saves an MP4.
- Ordinary video conversions retain up to 15 seconds. Longer videos open the
  trim editor using the actual decoded duration, even when API metadata is wrong.
- Animated-GIF sources retain their separate 120-second limit. Source and
  output limits remain 100 MiB.
- Above 10 MiB, MP4/GIF downloads offer up to three size choices, defaulting to
  the largest profile. This is a picker threshold, not a guaranteed output cap.
- MP4 uses available X renditions; HEAD sizes are preferred, with bitrate
  estimates as a fallback. Unknown sizes show a dash. MP4 is not transcoded.
- GIF profiles use maximum long edges and frame rates of 640 px / 15 fps,
  480 px / 12 fps, and 320 px / 10 fps. Small inputs are never upscaled.
  Estimates depend on scene content and may differ from the final file.
- An independent check of the actual GIF output prevents an underestimated file
  over 10 MiB from bypassing size selection. Choosing the existing output reuses it.
- Cancelling trim or size selection prevents downloading and success history.

Photo/MP4 sources use GM_xmlhttpRequest and local Blob links. GIF source fetching
can fall back to the userscript request API when browser fetch fails with a
network/CORS TypeError. Download retries reuse prepared bytes, report only the
final failure, and retain the selected filename and size. Successful Blob URLs
remain alive briefly for the browser to consume them.

## Trim editor

The editor includes a filmstrip, time ruler, draggable playhead, highlighted
retained region, and hatched removed regions. Drag the endpoints to resize or
the center to move the selected segment without changing its length.

In 0.3.14, the playhead can preview the whole source so that In/Out can be marked
at the desired frame. This follows the latest local implementation; preview is
not restricted to the retained region. The retained segment still cannot exceed
15 seconds. Moving an In/Out mark past the other mark moves the opposite boundary
as needed to keep a valid selection.

| Control | Action |
| --- | --- |
| Space | Play or pause the selected segment |
| Left / Right | Preview one output frame backward / forward |
| Shift + Left / Right | Preview one second backward / forward |
| I / O | Mark In / Out at the playhead |
| Home / End | Jump to the selection start / end |
| L | Toggle selection looping (initially enabled) |
| Escape / Cancel | Close without converting |

Precise In/Out time inputs, playback buttons and output dimensions/frame-rate
information are also available. Editor shortcuts do not trigger the global
download shortcut. GIF output contains no sound.

## GIF encoding and quality options

Version 0.3.14 uses sampled shared palettes, with local palettes where needed.
Unchanged pixels become transparent; changed frames are cropped to their changed
rectangle. Fully repeated frames are merged while preserving display duration.
As a result, the encoded frame count can be lower than the sampled frame count.

Up to four bundled Workers handle palette operations and LZW compression, while
frame differences are calculated in order. Sequential video-frame capture is
used when supported; hidden pages, missed frames or unsupported APIs fall back
to seeking. Worker failures fall back to the same local encoding core.

Two options are available in Settings and the trim editor, both off by default:

- **Dither:** position-stable ordered dithering for smoother gradients, potentially
  increasing file size.
- **Tolerant diff:** treat sufficiently similar colors as unchanged, reducing
  noisy frame differences with a small visual tradeoff. Comparisons use the
  actually displayed color to avoid accumulating drift across frames.

Confirming the editor remembers its options for subsequent conversions.
The English, Japanese, Simplified Chinese and Traditional Chinese interfaces
include GIF actions, errors, size selection and editor controls.

The bundled gifenc code retains its MIT license and copyright notice. No runtime
CDN, conversion service or external executable is required.

## Development and validation

Node.js 20 or newer is needed for checks; there are no npm dependencies.

```sh
npm run check
npm test
git diff --check
```

Tests cover media routing, native GIF preservation, actual GIF blocks and timing,
trim offsets and limits, merged duplicate frames, difference rectangles and
tolerance drift, frame planning, Worker output equivalence/fallback, size choices,
the final actual-size guard, retries, resource cleanup and shortcut isolation.

Browser validation uses a real 20.22-second video to check the editor, seeking,
In/Out controls, cancellation and encoded output with the new GIF options.
With dithering and tolerant differencing enabled, a 12–14.5-second selection
produced a fully decoded 640 × 360 GIF: 19 merged frames totaling 2.50 seconds.
The MP4 size picker also retained its default largest option and cancel behavior.
Local fixtures mock the X API and userscript storage/download boundary; they do
not establish signed-in Twitter/X compatibility. Installation checks should
also cover feed posts, newly loaded posts, tweet details and media pages.

See `AGENTS.md` for project workflow and `PRODUCT.md` for interaction principles.
The local `.codegraph/` index is excluded from Git.

## 中文说明

当前版本 **0.3.14** 以本地 Claude 最新迭代文件为准。完整替换油猴脚本并保存，
刷新 X 后核对 GIF 按钮提示中的版本，避免重复启用旧脚本。

普通下载和转 GIF 保持独立，超过 15 秒的视频可在剪辑器中选择片段。新版提供
缩略胶片带、时间标尺、播放头拖动、入点/出点、逐帧预览和循环播放。
播放头可查看整个源视频，实际转换范围仍受 15 秒限制。

编码加入共享调色板、透明差分、变化区域裁剪、重复帧合并和多 Worker 处理。
可选“抖动”和“容差差分”，默认关闭；编辑器确认后记住选项。
超过 10 MiB 的 MP4/GIF 提供档位选择，并保留 GIF 实际成品大小的最终检查。
