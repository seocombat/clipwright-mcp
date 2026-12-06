# Checking the video before hand-over

Read this at step 8. Both looks are free; only a fix costs credits, and only
after its own quote and a yes.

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

Small things a viewer won't notice in two seconds don't fail a shot.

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
