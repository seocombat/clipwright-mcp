# The workshop: when you can run commands

Read this when you run commands on the user's computer, as Claude Code and
other coding agents do.
Clipwright makes the video on its servers, so there is nothing to install:
`curl` and a checksum tool are enough; on a Mac or Linux both come with the
system.

## Send the user's own picture

Only a PNG or JPEG the user owns or may use, up to 10 MB. Ask before you read
a file the user didn't name, and ask the user to confirm the picture is theirs
to use before you pass `rights_confirmed: true`.

1. Measure it: the size in bytes (`wc -c < file`) and the sha256
   (`sha256sum file`, or `shasum -a 256 file` on a Mac).
2. Call `create_asset` with `role` (`prop` for a product, `location` for a
   place, `character` for a person, `other` otherwise), a short `name`, `rights_confirmed: true`, and
   `source: { put: { media_type, bytes, sha256 } }`.
3. Within 15 minutes run the upload it answers with:

   ```
   curl -X PUT -H 'content-type: <put_headers content-type>' --data-binary @<file> '<put_url>'
   ```

4. Call `get_asset` a few seconds apart until its state is `ready`.
   Its `url` is the `image_url` for `scene_images`. The `url` lasts an hour:
   if more time has passed before the quote or the render, call `get_asset`
   again for a fresh one.

A vertical picture (9:16) fills the frame best. A picture under about 1024
px on its long side comes out soft: ask the user for a larger one. Saved
assets stay on the
account until deleted, so the same product photo serves the next video too:
`list_assets` finds it.

## A picture you draw yourself

If your app can draw pictures, you may draw one for a beat the user wants to
look exact, such as a product on a table. Draw it vertical, 9:16, with no
words inside the picture. Show it to the user, and send it as above only after
a yes.

## Save the finished video

After hand-over, and after the user agrees, save the video into the user's
project:

```
content-factory/
  learnings.md
  2026-12-04-watering-myth/
    video.mp4
    script.md
    caption.txt
    brief.md
```

Download with `curl -L -o video.mp4 '<video_url>'`, before the link expires
after 7 days. `script.md` holds the approved beats; `caption.txt` holds the
caption and hashtags; `<video>/brief.md` holds who watches, their doubt, the call to
action and how it shows on screen. `content-factory/learnings.md` gets a few lines per video:
the hook, the look and the length, what the user changed and what they liked.
For a week of videos, keep one folder per video, named by date as above.
