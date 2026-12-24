# Checking the video before hand-over

Read this at step 8. Both looks are free; only a fix costs credits, and only
after its own quote and a yes. "Look" and "Fix" are for still pictures
(`make_faceless`); a film you rendered, a cut from clips and an ad cut have
their own parts at the end, since `quote_revision` answers only for still
pictures.

## Look

1. `get_run_shots` with the `run_id`: each shot's id, the words it covers,
   its description, a link to its picture and its span in frames. Divide the
   frames by the frame rate it gives (`timebase.fps`) to get seconds. If it
   says paid edits are off, you can look but not fix.
2. `take_frames` with the same `run_id`: contact sheets, each frame labelled
   with its second. One call returns at most 96 frames, counting the first
   frame and the last, so seconds × `fps` stays under 96, and an account
   makes up to 60 calls an hour.
   - The whole video: `fps: 2` covers up to 47 seconds. For a longer one, two
     calls with `from` and `to`, each half of it.
   - A shot you doubt: that shot's span in seconds as `from` and `to` with
     `fps: 12` (up to 7 seconds), or a `crop` on the part you doubt (a hand, a
     label, a face).
3. The start is read in the `warnings[]` of `get_run`, not on the frames: the line "The
   narration starts N s into the video." means the voice waits up to N seconds (N is
   rounded up to a tenth).
   With no such line, the voice starts within 0.3 seconds.

If `take_frames` answers with a `poll` instead of sheets, the frames aren't
ready yet: call the tool it names (`get_film_run`) with the `arguments` the
`poll` gives, not the video's `run_id`, until it succeeds, then look.

If that ends `failed`, or `take_frames` isn't among your tools, look at the
shot pictures `get_run_shots` links and tell the user the captions went
unchecked.

Look at every frame, not only the first.

## What fails a shot

| Check | Fails when |
|---|---|
| Words and picture | the picture shows something its words don't name, or the opposite |
| Text in the picture | letters are broken, made up or misspelled; a sign or label reads as nonsense |
| People | a face is warped, a hand has the wrong number of fingers, a body bends wrong |
| Captions | they cover the object the shot is about |
| The hook | the first shot doesn't show what the first sentence names |
| Own pictures | a picture of the user's is missing or sits over the wrong words |

Small things a viewer won't notice in two seconds don't fail a shot. A quiet
start isn't a shot fix: tell the user the second the warning names and offer
to report it with `send_feedback`.

## Fix

For each failed shot, tell the user which one, at which second, and why.
Then:

1. `quote_revision` with the `run_id` and `changes`, one entry for each failed
   shot: its `shot_id` and an operation.
   - `new_picture` with a `description` of what the picture should show, when
     the picture is wrong, or when the captions cover the subject (describe
     the subject clear of the captions);
   - `retake` when the idea is right and only the drawing failed.
2. Show the credits from the quote and wait for a yes.
3. `revise_run` with the same arguments. It starts a new run: call `get_run`
   with its `run_id` until it is `succeeded` or `failed`. A revision that
   fails costs nothing.
4. Check the new video the same way, and use its `run_id` from here on.

At most two fixes per video. If the second one still fails, hand over the
better of the two with the problem named.

## A film you rendered (`render_film`)

1. `take_frames` with the `run_id` of `render_film`, in the windows above,
   and the table above, shot by shot. `get_run_shots` answers `not_found` for
   a film: the video is not lost.
2. `warnings[]` in the render's `get_film_run` answer, word for word.
3. The start: the film plays the voice from its first frame, so the voice
   starts at its first word's start in the `make_voice` take (`get_film_run`
   with the voice's `run_id`). A film's warnings never carry the line about
   when the narration starts. After 0.3 seconds, the film guide's fix: a
   sound on the first frame.

Fix: change the film's code (`put_film_files`), look again with
`check_film` and `preview_stills`, then `quote_render`, a yes and
`render_film`. Check the new run the same way.

## A cut from clips (`render_cut`)

1. `take_frames` with the `run_id` of `render_cut`, in the windows above,
   and the table above, beat by beat; then the guide's bar, as its last
   steps say. `get_run_shots` answers `not_found` for a cut.
2. `warnings[]` in the cut's `get_film_run` answer, word for word. A cut's
   warnings never carry the line about when the narration starts.
3. The start, as the bar's first rule says: the voice's first word on
   `get_film_run`, plus any cold open, lands by 0.3 seconds.

Fix: change the cut sheet, check it with `check_cut`, then `quote_cut`, a
yes and `render_cut`. A new take is quoted on its own and waits for a yes.
Check the new cut the same way.

## An ad cut (`render_edit`)

A phone clip: repeat the check in the guide's `phone_clip` section on the
finished cut with `take_frames`, read the captions against the script, and
quote `warnings[]` word for word. The steps below are for a multi-shot ad.

1. The ad guide's final check (`get_ad_guide`, `section: "final_check"`):
   `take_frames` with the `run_id` of `render_edit`, the first 3 seconds at
   12 frames a second, and every line ticked with the seconds read.
2. The start, timed as the guide's "Sound starts by 0.3 s" step in section
   `edit` says: a narrator by the voice's `at` and its first word, a spoken
   line or a product sound on the frames. An edit's warnings never carry the
   line about when the narration starts.
3. `warnings[]` in the cut's `get_film_run` answer, word for word.

Fix: cut again. Change the windows, the captions or the voice pieces,
`quote_edit`, then `render_edit` inside the plan's cap or after a new yes.
A new take is quoted on its own and waits for a yes.
