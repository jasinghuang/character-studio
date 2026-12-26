# Character Studio handoff

## AI video test presentation

The presentation accompanying the AI video test media is maintained at:
`/Users/jasing/Documents/Work/信息流短视频/AI视频对比测试/`.

Read its `HANDOFF.md` before editing. The current HTML focuses on quality, personnel, time, compute and difficulties, with in-page reference/result playback. It also compares human vs AI known per-video costs and shows both workflows ending at an external editing vendor. Human hours cover onsite filming; AI hours cover script through video generation, including waiting and revision reserve. Vendor editing and staff salaries remain unpriced. Monthly production targets and annual procurement estimates were removed from this test presentation.

Keep the source media in `素材/原始图片与视频` of that project unchanged. The 1:1 reference uses HEVC; use a separate H.264 copy for browser playback. Supplied file dimensions vary, so do not label all outputs as 720P.

2026-11-17: Presentation files and raw AI video media were organized under the project above; source file contents remain unchanged.
2026-11-24: Removed this project's `AI-videos` compatibility symlink (it pointed to that project's `素材/原始图片与视频`). Use the project above directly for future edits.

## UI visual thumbnail art direction (2026-12-26)

All 78 option thumbnails across the 3 tabs use sliced WebP assets (`240×210` for standard cards, `240×180` for compact 4:3 cards) generated from 12 standardized studio contact sheets (`#EDEDED` neutral pale-grey backdrop, soft key light from camera-left, zero text/labels/watermarks):

- **Subject baseline**: A youthful, poised East Asian woman with the fresh, well-cared-for look of a 25–28-year-old urban East Asian woman (firm radiant skin, bright clear eyes, delicate smooth complexion, understated natural makeup). **Prompt pitfall**: avoid writing `"mature features"` or emphasizing `"28-year-old"` with heavy texture words, which biases image models toward a 35+ Western-aged look; prompt with `"youthful East Asian woman in her mid-20s, well-cared-for luminous smooth skin, refined delicate features"` instead.
- **Visual Style (`视觉风格`, 5) & Facial Expressions (`面部情绪`, 16)**: Same 28-year-old East Asian woman wearing a refined editorial outfit (e.g., tailored ivory silk blouse or fine ribbed knit with subtle minimalist gold jewelry — never a plain grey T-shirt).
- **Body Type (`体型`, 6)**: Headless studio photography cropped strictly below the neck/chin down to upper-mid thigh, authentic Chinese female models with **long loose dark-espresso hair** flowing naturally past the shoulders (not tied up), wearing a sleek **black women's sports bra / athletic cropped tank** on top and **deep burgundy / wine-red high-waisted yoga leggings** on the bottom.
- **Skin Tone (`肤色`, 5) vs Skin State (`皮肤状态`, 4)**: Must use **different framing/angles** so the two rows look visually distinct — `肤色` uses a graceful lower-jaw, slender neck & collarbone three-quarter crop strictly ending at the collarbone line (no chest/cleavage, no full face); `皮肤状态` uses a tighter macro cheek & cheekbone angle highlighting surface finish (semi-matte, fine sweat beads, post-rain water droplets, sheer satin makeup).
- **Hairstyle (`发型`, 10)**: Strictly back-of-head studio view of a 28-year-old East Asian woman wearing an elevated minimalist black/cream boat-neck knit or silk top (not a plain grey T-shirt).
- **Hair Color (`头发颜色`, 6)**: Silky combed hair swatch macro against `#EDEDED`.
- **Outfit (`外衣`, 10)**: Ghost-mannequin (invisible support) full outfit product photography, zero heads or hands.
- **Eye Color (`眼睛颜色`, 7) & Gaze (`视线`, 6)**: Symmetrical dual-eye horizontal macro crops of the same 28-year-old East Asian woman.
- **Bust Angle (`胸像角度`, 3)**: Faceless matte sculptural head-and-shoulders bust in 3/4 left, front, and 3/4 right orientations.

2026-12-26: All 78 photographic WebP thumbnails (`assets/thumbs/*.webp`, ~350 KB total) sliced from finalized studio contact sheets and wired across all 3 tabs; legacy placeholder SVGs removed from `assets/app.js`. Note for future Seedream sheet runs: write structured Chinese editorial descriptions with positive facial bone structure cues instead of English negative lists (`NO Western...`), which Seedream can reverse-activate.

## Prompt compilation pitfalls (2026-12-26)

- **Non-photographic visual styles (`3D 渲染` / `动画电影` / `游戏角色` / custom non-photo styles)**: When a real-person photo is attached as reference, locking `PORTRAIT IDENTITY` to `"same face, same facial structure ... natural facial asymmetry"` or leaking camera terms (`front-view photograph`, `candid portrait`) overrides the `STYLE:` block and pulls image-to-image models back into photorealism. Always branch `SUBJECT MAP`, `STYLE`, `LIGHTING`, `LEFT VIEW`, `PORTRAIT IDENTITY`, and `CROSS-VIEW CONSISTENCY` on `isPhotoStyle`, instructing the model to translate the reference person into the target medium across all three views while keeping recognizable likeness, and avoid putting positive camera/skin tokens like `real photograph` or `pores` inside non-photo style prompts.
