---
name: clipwright
description: Use when the user asks for a UGC ad or a product video that looks filmed on a phone, TikTok, Reels or Shorts hooks, a faceless explainer, a single AI image or clip, a remake of an ad they liked, or a person talking to camera, made through Clipwright. Covers signing in, picking the format, a quote before every paid step, and the closing report with the bill.
---

# Clipwright

Clipwright renders video and images on its servers and returns the file. It
does not publish anywhere. Its tools come from the hosted Clipwright MCP
server.

## Pick the right skill

When the user starts from one of these, load its skill instead of this one:

| The user has | Skill |
|---|---|
| an article, a blog post, a newsletter or a PDF | `article-to-video` |
| a topic and wants today's news on it | `news-to-video` |
| a product page or pasted product details | `product-page-to-ad` |
| a post or a thread from X, Threads or LinkedIn | `post-to-video` |
| a topic, an idea or their own script, no product | `topic-to-video` |
| a reel they want to remake | `reel-remake` |
| a niche and no idea yet | `content-factory` |

## Sign in

The server needs a Clipwright sign-in before its tools work. In Claude Code run
`/mcp`, choose `clipwright` and approve in the browser. A new account starts with trial
credits; more are sold on the Clipwright pricing page.

## The rule: quote first

Every paid tool has a free quote. Call the quote before every paid step, show
the user the credits, and start the paid call only after they agree to that
price. "Up to you" or a picked option is not a yes to it: make the choice, name
its credits and ask. Each tool's description names the arguments it takes. Take
prices from the quote or from `list_prices`, never from memory: they change.

| What | Free quote | Paid call |
|---|---|---|
| An ad, a product or a UGC video, by default: one clip that looks filmed on a phone, or a skit, a street interview or a podcast clip (read `get_ad_guide` first) | `quote_image`, `quote_video`, `quote_edit` | `generate_image`, `generate_video`, `render_edit` |
| A multi-shot ad from generated clips (read `get_ad_guide` first) | `quote_image`, `quote_video`, `quote_voice`, `quote_edit` | `generate_image`, `generate_video`, `make_voice`, `render_edit` |
| Faceless video (narration over still pictures) | `quote_faceless` | `make_faceless` |
| One image | `quote_image` | `generate_image` |
| One clip | `quote_video` | `generate_video` |
| One presenter talking to camera throughout, only when the user asked for it | `quote_ugc` | `make_ugc` |
| A custom presenter | `quote_actor` | `create_actor` |
| A reading of a reference ad | `quote_analysis` | `analyze_reference` |
| A creator's latest 12 videos with x to their median | `quote_creator_profile` | `analyze_creator` |
| Reels that took off on a topic | `quote_trends` | `find_trends` |
| A revision of a faceless video | `quote_revision` | `revise_run` |
| A new picture or clip for one shot | `quote_candidate` | `create_candidate` |
| A plan from a workflow method | `quote_workflow_plan` | `run_workflow_plan` |

Before choosing a model for an image or a clip, call `list_generation_models`:
it names the formats, lengths and credits each model takes. `list_voices`,
`list_actors`, `list_prices` and `get_account` are free too.

## A faceless video

A faceless story, list, how-to or cartoon, or a topic with no product, has
three ways: still pictures made for the user (`make_faceless`), a cartoon you
cut yourself, or an explainer film you write yourself. Call `quote_faceless`
first and show the ways it names with their prices; the user picks one. A way's
estimate is not a go-ahead: each part is quoted before it is made. For a
cartoon or an explainer, follow the `get_film_guide` workflow of that format and
keep the look the user picked.

## A presenter video, only on request

Make one presenter talking to camera throughout only when the user asked for
it (a talking head, a testimonial), or for a tour of an app's or a site's
screens. Never propose it: an ad, a product or a UGC video is a phone clip. Pass
the user's own words, copied from the chat, as `presenter_request` in
`quote_ugc` and `make_ugc`; without them both refuse, free.

Before the paid call, stop three times and let the user choose. Offer
a few options, mark the one you recommend, and do not pick for them. Skip a stop
only when the brief already answers it.

1. **Presenter.** Show two or three actors from `list_actors` with their
   previews. A new presenter comes from `create_actor`, which draws a fictional
   adult from a description; it takes no photo of a real person. A photo the
   user owns can serve one video as `image` in `make_ugc`: pass a public https
   url, or the url `upload_image` returns.
2. **Voice.** Play the `preview_url` of two or three voices from `list_voices`
   instead of describing them. Keep any voice the user names.
3. **Hook.** Write several opening lines that fit the brief, each of a
   different hook shape, and let the user pick one to three. Quote each picked script with `quote_ugc`.

## A product link in the brief

Clipwright takes no product URL. Read the page with your own web tools, write
the script from the claims the page makes, and quote it. An ad for a product
follows `get_ad_guide`: the product photo goes straight into the clip. Only
for a presenter video the user asked for, put the product in the presenter's
hands: save its picture as an image asset with `create_asset`
(the user must hold the rights), then derive a presenter holding it with
`create_actor` and `from_actor_id`.

## A reference ad

`analyze_reference` reads an ad the user liked into a profile of its beats,
graphics, captions and pacing. Pass an Instagram, TikTok or YouTube video link
as `source_url`. A YouTube video is read at reduced resolution, so small
on-screen text and graphics may be missed; for a full read, save its MP4 as an asset with
`create_asset` and `kind: "video"` and pass its `asset_id`. It costs credits,
so quote it with `quote_analysis` first, and poll `get_reference_analysis`.

Then make a clip that looks filmed on a phone, on the reel's mechanic, pace
and order of parts, never its words: read `get_ad_guide` with
`section: "phone_clip"`, then quote it with `quote_video`. A drawn reel with
no presenter goes to `quote_faceless`. Only when the user asked for a
presenter, `plan_reference_remake`, with their own words as
`presenter_request`, lays the accepted script on the reference beats as a
workflow plan, free; its warnings name what the plan does not reproduce.

## Captions

`make_ugc` draws word-timed captions only with `captions: true`. Ask the user
whether they want them before the quote. If they do, offer three or four styles
that fit the video, one line each from the `caption_style` description, and link
https://clipwright.io/captions, where every style plays on the same clip. When
the user gave a reference video, take the style closest to its captions.
`caption_emphasis` marks key words from the script.

## After the paid call

A paid call returns a `run_id` at once. Poll `get_run` until `state` is
`succeeded` or `failed` (for `make_voice`, `render_edit` and the other tools
that name it, poll `get_film_run`); the file link is in the result. Read `warnings[]` and
pass anything there on to the user: Clipwright reports what it could not honor
instead of dropping it silently.

Keep the `run_id` of an image: `generate_video` can start from it as the first
frame.

Some answers are wrong without an error: an omitted `aspect_ratio` follows the
photo's shape, `person` chooses no face, and `make_faceless` without `voice`
narrates in English. https://clipwright.io/skill.md lists each such trap; read
it before the first paid call.

Any account can order an explainer film. `standard` (the default) is 700 credits
for a film up to 60 seconds plus 12 a second over, `pro` is 1200 plus 20; the
quote names both, so show them and let the user pick. A film takes about half an
hour, one at a time per account. A busy service answers `explainer_busy` with
`Retry-After`: wait that long and try again.

## The closing report

End every job with a short report:

- the link to each file, and its `run_id` for a later revision;
- `warnings[]` from each run, word for word;
- the bill: one line per paid call with its quote and its `credits_charged`
  (`get_run` for a run, `get_film_run` for a run that names it,
  `get_reference_analysis` for an analysis), and the total;
- what you could not verify yourself. Lip-sync, voice likeness and
  pronunciation are judged by ear and eye, so ask the user to watch the video
  before using it.
