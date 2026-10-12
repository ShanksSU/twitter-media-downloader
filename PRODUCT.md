# Product

## Users and purpose

Twitter/X users saving media through a Tampermonkey userscript. The GIF editor
helps choose a short segment visually before local conversion.

## Interaction principles

- Show retained and removed regions using both color and pattern.
- Use one filmstrip timeline with a draggable playhead; avoid an extra preview bar.
- Match the latest 0.3.14 behavior: preview the whole source to mark In/Out, while
  enforcing a maximum retained duration of 15 seconds.
- Keep playback, frame stepping, In/Out marking and looping accessible by pointer
  and keyboard, with precise time inputs and an always-available cancel action.
- Keep trim movement separate from preview seeking and preserve length when moving
  the selected segment.
- Explain output dimensions, frame rate and optional dithering/tolerant differencing
  in the editor. Persist editor options only when the user confirms.
- Follow the selected English, Japanese, Simplified Chinese or Traditional Chinese
  language throughout GIF controls, errors and file-size choices.
- Preserve GIF duration when merging repeated frames, and show actual output size
  before downloading an oversized unreviewed result.
