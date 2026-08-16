# Hero film — `South Florida Elevated.dc.html`

The hero is fully built and wired. It needs one thing: the optimised video.

## Wiring it up

In the `<script type="text/x-dc">` block, set:

```js
const HERO_VIDEO_SRC      = "assets/hero-south-florida.mp4";
const HERO_VIDEO_SRC_WEBM = "assets/hero-south-florida.webm";  // optional
```

Both are empty by default, which is why the hero currently renders from the
`hero-bg` image-slot alone and the console stays clean. Setting `HERO_VIDEO_SRC`
is the only change required — the media layer, scroll choreography, poster
fallback, reduced-motion path and mobile tuning are already in place.

The `<video>` reveals itself on `canplay` and stays hidden on `error`, so a
missing or slow asset degrades to the still rather than to a black rectangle.

## Producing the asset

Source: `South Florida motion.mov`.

It is a screen recording, so it carries UI that must not ship — playback
controls, timeline, skip buttons, rotation controls, browser/player chrome.
Crop to the Miami footage itself before doing anything else.

```bash
# 1. Inspect — note real dimensions and any rotation matrix
ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height,duration,r_frame_rate:stream_side_data=rotation \
  "South Florida motion.mov"

# 2. Crop the recording chrome away (w:h:x:y — read the numbers off step 1)
#    and bake in rotation so no client-side transform is needed.
ffmpeg -i "South Florida motion.mov" \
  -vf "crop=W:H:X:Y,transpose=1,scale=1920:-2:flags=lanczos" \
  -an -t 12 hero-crop.mov

# 3. Encode for web. faststart puts the moov atom first so it streams.
ffmpeg -i hero-crop.mov -an -movflags +faststart \
  -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 23 -preset slow \
  assets/hero-south-florida.mp4

# 4. Optional WebM — usually 25–35% smaller
ffmpeg -i hero-crop.mov -an -c:v libvpx-vp9 -crf 34 -b:v 0 -row-mt 1 \
  assets/hero-south-florida.webm

# 5. Poster frame — drop this into the hero-bg image-slot in the editor
ffmpeg -i hero-crop.mov -vf "select=eq(n\,0)" -vframes 1 -q:v 2 \
  assets/hero-poster.jpg
```

Targets: silent, 8–12s seamless loop, long edge 1920, **under ~4 MB**, upright,
no recording UI in frame. Audio is stripped with `-an` — the element is `muted`
for autoplay policy, and shipping an unused audio track only costs bytes.

## Scroll-scrubbing

The brief asked to prefer scrubbing playback to scroll progress, falling back to
autoplay if it stutters. This ships with the **fallback**: muted autoplay loop
plus transform/opacity driven by scroll.

That is the deliberate choice, not an oversight. Scrubbing requires seeking on
every frame, which needs a densely-keyframed re-encode (`-g 1`, roughly 5–10×
the file size) and still stutters badly on iOS Safari, where seeking is
asynchronous. The brief's own rule — *do not sacrifice performance just to force
video scrubbing* — points at the fallback for a full-bleed 1920px hero.

To revisit once the real asset exists: re-encode with `-g 1 -keyint_min 1`,
drive `video.currentTime = progress * video.duration` from `driveHero()`, and
profile on a mid-tier phone before committing to it.
