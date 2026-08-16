# Hero film — `South Florida Elevated.dc.html`

The hero is built, wired and live.

## Wiring

In the `<script type="text/x-dc">` block:

```js
const HERO_VIDEO_SRC      = "assets/hero-south-florida.mp4";
const HERO_VIDEO_SRC_WEBM = "assets/hero-south-florida.webm";
```

Set either to `""` to fall back to the `hero-bg` image-slot alone. The
`<video>` reveals itself on `canplay` and stays hidden on `error`, so a
missing or slow asset degrades to the still rather than to a black
rectangle.

## Shipped

`hero-south-florida.mp4` (2.7 MB, H.264) + `hero-south-florida.webm`
(2.0 MB, VP9) + `hero-poster.jpg`, wired via `HERO_VIDEO_SRC` /
`HERO_VIDEO_SRC_WEBM`. Encoded from the undistorted 720x1280 original — not
the 800x1200 ezgif resize, which changed the aspect from 9:16 to 2:3 and
stretched the picture 1.19x horizontally while adding no detail.

Verified in headless Chromium: canplay fires, readyState 4, 720x1280,
playback advancing, opacity reveal firing. Note that Chromium ships without
an H.264 decoder, so the WebM is what made that verification possible — it
is also ~27% smaller and is listed first in the source order.

Known limitation: the source is 720px wide, so a full-bleed desktop hero
upscales it ~2.4-2.7x under object-fit: cover and keeps only ~35% of the
frame. It is a near-perfect fit on mobile (portrait to portrait, no
upscale). If a higher-resolution master turns up, re-run the pipeline below
and nothing else needs to change.

Provenance is the owner's to confirm; it carries no attribution mark.

## Earlier clips: not licensed, not used

`south_florida_motion_final.mov` (Aug 2026) is aerial drone footage of South
Beach, Biscayne Bay and the marina, carrying a burned-in `@YonnBurgos`
attribution mark in the lower-right corner across every frame. It was taken
from social media, with no licence.

**It has not been committed, and the watermark has not been removed.** Removing
a creator's attribution is not the same act as cropping recording chrome: under
17 U.S.C. §1202(b) knowingly stripping copyright management information is a
separate claim from the underlying infringement, with its own statutory damages
of $2,500–$25,000 per violation. On a commercial brokerage site that is a bad
trade for a background loop.

Three ways to clear it:

1. **Licence it from the creator.** The handle is right there — `@YonnBurgos`.
   A direct web-use licence for one clip is usually inexpensive, and it comes
   with permission to drop the mark.
2. **Buy equivalent stock.** Artgrid, Filmsupply, Adobe Stock and Pond5 all
   carry Miami aerial sunset material with commercial web rights included.
   Search terms that match this composition: *Miami Beach aerial sunset*,
   *Biscayne Bay drone golden hour*, *South Beach skyline aerial*.
3. **Commission it.** A local drone operator shooting to brief gives Miguel
   footage he owns outright and can reuse across the whole brand.

## Producing the asset

The pipeline below was validated end-to-end against the supplied clip
(ffmpeg 7.0.2): **12 MB source → 2.7 MB output**, well inside budget. Point it
at the licensed file when one exists.

```bash
# 1. Inspect — dimensions, duration, and any rotation matrix
ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height,duration,r_frame_rate:stream_side_data=rotation \
  source.mov

# 2. Only if the source carries chrome or needs straightening.
#    crop=w:h:x:y from step 1; transpose bakes rotation in so the client
#    needs no transform. Skip entirely for clean, upright footage.
ffmpeg -i source.mov -vf "crop=W:H:X:Y,transpose=1" -an -t 12 hero-crop.mov

# 3. Encode for web. faststart puts the moov atom first so it streams.
#    30fps is plenty for a background loop and roughly halves the file
#    against 54fps source.
ffmpeg -i hero-crop.mov -an -movflags +faststart \
  -vf "scale=1920:-2:flags=lanczos,fps=30" \
  -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 23 -preset slow \
  assets/hero-south-florida.mp4

# 4. Optional WebM — usually 25–35% smaller again
ffmpeg -i hero-crop.mov -an -c:v libvpx-vp9 -crf 34 -b:v 0 -row-mt 1 \
  assets/hero-south-florida.webm

# 5. Poster frame — drop this into the hero-bg image-slot in the editor
ffmpeg -i hero-crop.mov -vf "select=eq(n\,0)" -vframes 1 -q:v 2 \
  assets/hero-poster.jpg
```

Targets: silent, 8–12s seamless loop, long edge 1920, **under ~4 MB**, upright,
nothing in frame but the footage. Audio is stripped with `-an` — the element is
`muted` for autoplay policy, so an audio track is pure weight.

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
