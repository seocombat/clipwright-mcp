import {
  AGENT_RULES, ANALYSIS_VIDEO_MAX_SECONDS, ASSET_LIST_MAX_LIMIT, ASSET_VIDEO_MAX_SECONDS, REFERENCE_ANALYSIS_MAX_SECONDS, ASSET_TOOL_PAGE, CANDIDATE_CHARGE_TEXT, CREATOR_PROFILE_CREDITS, MAX_OVERLAYS_AT_ONCE, MUSIC_BED_CREDITS, referenceAnalysisPriceRange, REFERENCE_DATA_CREDITS,
  REVISION_CHARGE_TEXT, SCENE_CREDITS, SCRIPT_LENGTH_DESCRIPTION, offeredTemplateKinds, thirdPartyData, TREND_AUTO_SEARCH_RULE, TREND_FREE_PAGES_PER_DAY, TREND_PICK_RULE, TREND_GALLERY_DAYS, TREND_PAGE_PAID_CREDITS, TREND_PAGE_WINDOW_SECONDS,TREND_SEARCH_CREDITS, TREND_SEARCH_MAX_PAGES, TREND_SEARCH_PER_HOUR, TREND_SEARCH_REELS,
  YOUTUBE_LINK_MAX_SECONDS, CUT_MAX_QUIET_SEC, CUT_PREVIEW_MAX_STILLS, HERO_RUNS_PER_HOUR, OWN_CUT_MAX_NEW_SOUNDS, OWN_CUT_MAX_SECONDS,
  OWN_CUT_MIN_SECONDS, OWN_EDIT_MAX_SECONDS, OWN_FILM_MAX_SECONDS, OWN_FREE_STILLS, OWN_FREE_STILLS_WINDOW_HOURS, OWN_HERO_FREE_POSES_PER_DAY,
  OWN_HERO_FREE_POSES_WINDOW_HOURS, OWN_STILLS_MAX_PER_CALL, OWN_STILLS_SINGLE_MAX, OWN_VOICE_CREDITS_PER_SECOND, OWN_VOICE_MAX_CHARS,
  OWN_VOICE_MAX_TEMPO, OWN_VOICE_MIN_TEMPO, TAKE_FRAMES_PER_HOUR,
} from "@clipwright/core";

import { CHECK_CUT_DESCRIPTION, CHECK_TAKE_DESCRIPTION, CHECK_TAKE_PICTURE_DESCRIPTION, CREATE_CUT_DESCRIPTION, MAKE_FILM_HERO_DESCRIPTION,
  MAKE_VOICE_CUT_DESCRIPTION, MAKE_VOICE_DESCRIPTION, PREVIEW_CUT_DESCRIPTION, PREVIEW_STILLS_DESCRIPTION, QUOTE_EDIT_DESCRIPTION,
  QUOTE_TAKE_CHECK_DESCRIPTION, QUOTE_VOICE_DESCRIPTION, RENDER_CUT_DESCRIPTION, RENDER_EDIT_DESCRIPTION, RENDER_FILM_DESCRIPTION, REPEAT_RUN,
  TAKE_FRAMES_DESCRIPTION } from "./film-tools.js";


const REPEAT = (another: string) => `Repeating an identical request returns the run it started, starting nothing new; pass ${another} for another one.`;
const GENERATION_RULES = `A generation that fails is charged nothing. ${REPEAT("attempt 2")}`;
const PAID_EDITS_CLOSED = "While paid edits are closed it answers editing_disabled and charges nothing.";
const CANDIDATES_CLOSED = "While shot candidates are closed it answers editing_disabled and charges nothing.";
const CLOSED_GENERATIONS ="While generations are closed it answers generations_disabled or generations_marking_pending and charges nothing.";
const RESOLUTION = "Omit for 720p, the default; 1080p only if the user asks.";
export const SMALL_MODELS = "Some models sell only 480p: pass that resolution for them.";

export const adMethodPointer = (guide: boolean): string => "With no templates, moves (list_moves) or live shots (shots) on its words, the " +
  `video is the presenter talking${guide ? "; get_ad_guide section ugc maps script words to these devices."
    : ". Moves fit a number, the name, the offer, the call to action; a live shot the hook; edit_sounds the cuts."}`;

const PHONE_CLIP_LINE = "An ad, product or UGC video: one clip, as if filmed on a phone.";
export interface ListedGuides { ad: boolean; film: boolean; filmFormats: boolean }
export function generateVideoRoute({ ad, film, filmFormats }: ListedGuides): string {
  const faceless = filmFormats ? "for a story, list, cartoon or explainer video, read get_film_guide first"
    : film ? "for an explainer, read get_film_guide first; a narrated story, list or cartoon video is one make_faceless run"
      : "a narrated story, list or cartoon video is one make_faceless run";
  if (ad) return `One clip is one shot, or several when the prompt writes timed cuts. For an ad or UGC, read get_ad_guide first; ${faceless}.`;
  return `One clip is one shot. ${faceless[0]!.toUpperCase()}${faceless.slice(1)}. ${PHONE_CLIP_LINE}`;
}
export const withRoute = (text: string, route: string): string => {
  const at = text.indexOf(". ");
  if (at < 0) return `${text.trimEnd()} ${route}`;
  return `${text.slice(0, at + 2)}${route} ${text.slice(at + 2)}`;
};
export function ugcRouteLine(adGuide: boolean, filmGuide: boolean): string {
  const ad = adGuide ? "An ad, product or UGC video: read get_ad_guide first." : `${PHONE_CLIP_LINE.slice(0, -1)} (generate_video).`;
  return `Only when the user asked for a presenter to camera throughout, or an app or site tour. ${ad}` +
    (filmGuide ? " A story, list, cartoon or explainer: get_film_guide." : "");
}
export const presenterRefusal = (adGuide: boolean) => ({
  status: "FAILED", code: "presenter_not_requested", retryable: false,
  message: "This format is one presenter talking to camera for the whole video, made only when the person asked for it. This call spent nothing.",
  next_action: "Change the format: an ad, a product video or a UGC video is a phone clip by default. " +
    (adGuide ? "Read get_ad_guide, section phone_clip, and make it from there. " : "Make it with quote_video and generate_video, as if filmed on a phone. ") +
    "Only if the person asked for a talking head, a testimonial or a tour of an app's or a site's screens, repeat this call with " +
    "presenter_request holding the person's own words, copied from the chat. If your client does not list that field, refresh or reconnect " +
    "this server in it first.",
} as const);

export const LISTED_DESCRIPTIONS: Record<string, string> = {
  analyze_reference: "Break down any reel or ad into a reference_profile: the spoken words with timing, hook, beats, graphics, " +
    `captions, pacing, voice, top comments and the funnel code word. ${thirdPartyData("the reel")} For a link, the post's x to the ` +
    "author's median over reels within ±30 days and their 12 latest, the post left out, each naming its window; analyze_creator reads " +
    "another. Mode \"data\" answers only the data: " +
    "words, scenes between cuts, " +
    "hook and a frame a second. Pass asset_id of an MP4 asset up to 100 MiB, or source_url of an Instagram " +
    `reel or post, a TikTok video or a YouTube video. Both modes read reels up to ${REFERENCE_ANALYSIS_MAX_SECONDS.full} s (a YouTube video, ` +
    `${YOUTUBE_LINK_MAX_SECONDS} s; an asset that is not analysis_only, ${ASSET_VIDEO_MAX_SECONDS} s); a longer one is refused at no charge. ` +
    "A YouTube video is read at reduced resolution, so small text and graphics may be missed; for a full read, upload its MP4 with " +
    "create_asset. why: genre, parts and possible, unproven reasons it took off. Full is priced by the reel's length; a link of unknown length holds the most and is " +
    "charged by the length. Charged once it succeeds; a failed analysis costs nothing. 10 new full and 60 new data analyses per hour. The same asset or full link in the same mode " +
    "answers the same analysis free unless it failed; one made before frames and " +
    "speakers existed is redone free once. Poll get_reference_analysis with wait_seconds: 50.",
  create_asset: "Save a picture or clip as an asset until you delete it. source: {run_id} of a succeeded generation, " +
    "{upload_id}, a public https {url} (kind: \"video\" for an MP4), {base64, media_type} of a PNG or JPEG up to 700000 bytes, " +
    "or {put: {media_type, bytes, sha256}}, then PUT the file to upload.put_url within 15 minutes; locally also {path}. A clip: " +
    "MP4, MOV or WebM up to 120 seconds and 100 MB; another codec than H.264 or HEVC (AV1, VP9) or a fragmented MP4 is re-encoded " +
    "to H.264, and 10-bit or HDR video to SDR, said in get_asset warnings. PUT with put_headers. Own material takes rights_confirmed: true, stating that you may use the " +
    "people and works in it; a reference only to analyse " +
    `takes analysis_only: true, is never rendered and may run up to ${ANALYSIS_VIDEO_MAX_SECONDS} seconds. Free. Up to 2000 assets and 1 GB (20 GB once credits were bought, as a pack or a plan), 100 ` +
    "new per day.",
  list_voices: "Voices for make_ugc, or with skill=make_faceless for make_faceless; the other skill refuses the voice " +
    "before any charge. Filter by language, gender, age, use_case and model; an unknown value is refused with the allowed ones. " +
    "preview_url is a voice sample; it expires. Free.",
  analyze_creator: `Profile an Instagram or TikTok creator from a profile or video link. ${thirdPartyData("the creator's account")} ` +
    "It reads the latest 12 videos with views and " +
    "x_median (to their median, pinned ones left out, itself in unless pinned: median_window; analyze_reference leaves the post out), labels breakout (3×, 10,000 views, 24 h) and viral (10×), x_preliminary under 48 h, comment_rate, the caption's " +
    "funnel code word and why[] for those that took off; followers and cadence. YouTube is refused. Charged once it succeeds; a private or empty account, or any " +
    "failure, costs nothing. 30 new profiles per hour. Within an hour the same link, or a handle link of a creator already " +
    "profiled, answers the same profile, free. Poll " +
    "get_creator_profile when it says so.",
  find_trends: `What is taking off in a niche or on a topic, and what to make next. ${thirdPartyData("the reels")} ` +
    `${TREND_PICK_RULE} ${TREND_AUTO_SEARCH_RULE} Reels that took off, ` +
    `up to ${TREND_SEARCH_REELS} per platform, one per creator, TikTok and Instagram ranked by x_median, or YouTube Shorts (platform youtube). Charged only on success, a one-platform mix too; ${TREND_SEARCH_PER_HOUR} per hour. poll names get_trend_search, free; sort reorders it free. ` +
    `An identical repeat answers the same search; fresh_of (its search_id) and max_credits search again for ${TREND_SEARCH_CREDITS} credits. ` +
    "Pass fresh_of only when the user asks for a fresh search. " +
    `No keywords: the primary saved niche (trend_niches). gallery_url: a page to share for ${TREND_GALLERY_DAYS} days. ` +
    `next_page: more places, free for ${TREND_PAGE_WINDOW_SECONDS / 3600} hours after the search, ${TREND_FREE_PAGES_PER_DAY} a day, ` +
    `then ${TREND_PAGE_PAID_CREDITS} credits; up to ${TREND_SEARCH_MAX_PAGES} pages, search_id and page alone.`,
  trend_niches: `Free. ${thirdPartyData("creators' hashtags")} ` + "Alone: the saved niches, the first the primary, and suggested ones from analysed creators; none: extract_brand " +
    "on the brand's site. niches: the list to save, at most 3, replacing it; [] clears it.",
  make_ugc: "A lip-synced video from a script, with captions, music, templates, moves, inserts and live shots. The actor is actor_id, image or the default. " +
    "720x1280 by default. Captions and emphasis follow edit_style, which the quote names; edit_style \"bare\" adds none. " +
    "Poll get_run with its poll.arguments; a failed run whose video " +
    "is still being made can return to queued, named in warnings[]. attempt=2,3,… starts a new run.",
  get_reference_analysis: "Read an analyze_reference analysis: queued, analyzing, succeeded or failed with error.code " +
    `(timed_out, analysis_failed, asset_gone, enqueue_failed). ${thirdPartyData("the reel")} untrusted_content lists those fields. wait_seconds (at most 50) holds the ` +
    "answer. Succeeded: next, if any, is quote_video for a phone clip. A drawn reel, no presenter: quote_faceless. " +
    "Only if asked for a presenter: plan_reference_remake. reference_profile and frames only with " +
    "include. frames_as: \"images\" adds up to 8 key frames. Links last 24 hours. Free.",
  create_actor: "Create a personal actor from words on a fictional adult: a 9:16 portrait with one face plus the other " +
    "formats. quality is medium unless set; high costs more per image. Poll get_run (created_actor.actor_id). Each published image is charged as quoted; refused words and " +
    "unusable portraits cost nothing. from_actor_id keeps the face; a mismatch costs nothing. A style_reference look-alike is " +
    "refused at no charge. Refused with actor_generation_disabled while off. portrait (a human-faced mascot too) becomes " +
    "the 9:16 portrait at no charge; one without one well-framed face is refused at no charge.",
  revise_run: `A new run rendering a make_faceless video again with changes or document (exactly one). ${REPEAT("attempt 2")} ` +
    `${REVISION_CHARGE_TEXT} A refusal names its limit. ${PAID_EDITS_CLOSED} Poll get_run.`,
  delete_run_media: "Delete a finished run's files at once; storage erases them after 7 days. The charge stays; nothing is " +
    "refunded. Refused with run_not_finished, run_media_in_use or deletion_held. An analyze_reference run loses its analysis too: a new one is paid. Free.",
  create_candidate: "A new edit_shot run making one picture or clip for one shot of a make_faceless run, to keep or discard in a " +
    `revision. ${CANDIDATE_CHARGE_TEXT} ${REPEAT("take 2")} A refusal names its limit. ${CANDIDATES_CLOSED} Poll get_run.`,
  get_run_shots: "Read the shots of a make_faceless or make_ugc video: frame size and rate, timed words, and each shot's span, " +
    "kind, words and preview_url (it expires). A field named in `withheld` is null on every shot. planned=false is a normal " +
    "answer: editable.reason says why. paid_edits.enabled says whether a video can be made from an edit; while it is false, " +
    "none can. Free.",
  create_upload: `${AGENT_RULES.photo}. No arguments: a page_url where the user drops that photo, or any photo you cannot send yourself, then ` +
    "get_upload. The link takes one photo for 30 minutes. With media_type, bytes and sha256: upload a local PNG or JPEG (up to 10 MB) to a remote server: pass media_type, bytes and sha256, then within 15 " +
    "minutes `curl -X PUT -H 'content-type: <media_type>' --data-binary @<file> '<put_url>'` and call get_upload " +
    "(upload_not_finished before the PUT). Use the " +
    "upload_id within 24 hours. Free; 200 uploads per day.",
  make_faceless: "Start a faceless video from a script or brief: an opening clip and image scenes. You select 15–90 seconds, or a " +
    "script without one takes the length it reads: send the quote's duration_seconds. It ends with its narration, at least 9 seconds, " +
    "usually at most a quarter past the selection; a longer narration runs to its end, within the quote. Captions are on " +
    "unless turned off. Poll get_run. attempt=2,3,… starts a new run. quote_faceless can also name the other faceless ways.",
  quote_image: "Price one generate_image call without spending credits. A reference is {upload_id, rights_confirmed: true} " +
    "(you may use the people and works in it), {run_id} " +
    "of a succeeded generate_image run until reusable_until, or {asset_id} of a picture asset. A generation that fails is " +
    `charged nothing. ${CLOSED_GENERATIONS}`,
  quote_video: "Price one generate_video call without spending credits (unit_credits per second of duration_s). Pass prompt, or " +
    "shot: the clip as framing, subject, beats of 1 to 5 seconds, camera, light and continuity, each written as what the frame shows " +
    `(describe_tool quote_video says how). ${SMALL_MODELS} A reference is ` +
    `as quote_image states it. A first_frame or references can wait for the run: the price is the same, and warnings say what is ` +
    `not checked yet. A voice_run_id is read here too: a duration_s under its line plus the lead, rounded up, is refused. A ` +
    `generation that fails is charged nothing. ${CLOSED_GENERATIONS}`,
  quote_upscale: "Price an upscale without spending credits: a draft clip to 720p, a picture doubled. A failed one costs nothing.",
  upscale: "Upscale a delivered clip (a 480p draft) or picture: a new run, charged once delivered; a failed one costs nothing. Check " +
    "the draft with free take_frames first: flaws stay. An identical request returns its run; attempt 2 starts another.",
  get_account: "This account's credits. Free. debt_credits above zero refuses make_ugc (debt_outstanding) until credits are " +
    "bought; else balance_credits is what a run can spend: plan_credits (this month's, spent first) plus pack_credits; plan " +
    "names the monthly plan. holds_credits are held by runs in progress. support_replies holds our replies.",
  get_creator_profile: "Read an analyze_creator profile: queued, analyzing, succeeded or failed with error.code (timed_out, " +
    `profile_unavailable, source_failed, enqueue_failed). ${thirdPartyData("the creator's account")} untrusted_content lists those fields. wait_seconds (at most 50) holds ` +
    "the answer. Free.",
  generate_video: "Generate one clip from a prompt or a shot. A new run, charged unit_credits per second of duration_s once " +
    `delivered. ${SMALL_MODELS} Modes: text; first_frame (the requested format within 2%); reference (1 to 4). On a model listed voice: true, ` +
    "voice_run_id has the person speak a delivered make_voice line in reference mode with audio: true: one make_voice line per " +
    `clip, one speaker. Poll get_run. ${GENERATION_RULES}`,
  delete_creator_profile: "Delete a creator profile and what it read, at once; profiling the link again is paid. The charge " +
    "stays; nothing is refunded. Refused with run_not_finished or deletion_held (ask support). Free.",
  generate_image: "Generate one image from a prompt, a new run, charged the quoted credits once delivered; its run_id can be a " +
    `later reference. Poll get_run. ${GENERATION_RULES}`,
  quote_analysis: "Price analyze_reference for an asset_id or source_url and a mode " +
    `(full ${referenceAnalysisPriceRange()}; data ${REFERENCE_DATA_CREDITS}; charged once it ` +
    "succeeds); for a link of unknown length the most, with credits_by_length listing each length's price; " +
    "that most is the price to agree and to pass as max_credits, not a row; a reel from your find_trends is priced by its measured length; " +
    "0 when a start would answer an existing " +
    "analysis or redo an old one free. repeat_note says what asking again costs. For a YouTube video link, warnings say it is read at " +
    "reduced resolution. A YouTube page that is not one video, or an unknown link, is refused. Free.",
  quote_candidate: "Price one shot candidate without spending credits; usable_until is the last moment it can enter a revision. " +
    `${CANDIDATE_CHARGE_TEXT} ${CANDIDATES_CLOSED}`,
  send_feedback: "Tell Clipwright what is missing, confusing, wrong or far too slow instead of giving up; replies show in " +
    "get_account. Free. The same feedback within 24 hours answers the same feedback_id; 20 per hour.",
  get_run: `Status of any run by run_id. ${thirdPartyData("a reference reel")} wait_seconds holds the answer; while ` +
    `IN_PROGRESS call again with poll.arguments until SUCCEEDED or FAILED. ${AGENT_RULES.links}`,
  quote_creator_profile: `Price analyze_creator for a source_url (${CREATOR_PROFILE_CREDITS}, charged once it succeeds): 0 when a profile from the ` +
    "last hour would answer; a reel or " +
    "short link not seen before quotes the full price. A YouTube or unknown link is refused. Free.",
  list_prices: "Every tool's price in credits: lines per unit added up, with minimum_credits, or a formula; free tools cost 0. " +
    "Exact numbers come from the quote tool. Free.",
  get_asset: "Read one asset with a fresh url (an hour) and a small preview picture to look at; warnings says when a clip was " +
    "re-encoded. awaiting_upload: PUT the file; " +
    "processing: read again shortly; failed: " +
    "error.code; deleted: asset_not_found. Free.",
  delete_upload: "Delete an upload: unusable at once, erased after 7 days unless another upload of the same picture is kept. " +
    "Refused with upload_in_use while an unfinished run uses it. Free.",
  list_assets: `List assets, newest first, ${ASSET_TOOL_PAGE} a page unless limit (up to ${ASSET_LIST_MAX_LIMIT}), fewer when a page would not fit your ` +
    "tool output; filter by role and kind rather than reading them all; mascot true lists saved mascots with their poses, whose id is " +
    "make_faceless mascot_id. next_cursor pages. pending lists assets in progress and today's " +
    "failures; usage counts against 2000 assets and 1 GB, or 20 GB once credits were bought, as a pack or a plan. Free.",
  quote_actor: "Price create_actor without spending credits. Each format is a charged image, except a portrait from your own " +
    "image, which costs nothing. A portrait not within 2% of 9:16 is refused here; one without exactly one well-framed face fails at no charge.",
  list_actors: "Saved actors with IDs, gender, age and verified formats, for actor_id. preview_url is the actor's picture; a " +
    "personal actor's expires. actor_id is not combined with image or actor_gender. Free.",
  quote_revision: "Price a revision without spending credits: pass run_id and exactly one of changes or document. " +
    `${REVISION_CHARGE_TEXT} ${PAID_EDITS_CLOSED}`,
  list_moves: "The catalogue of moves (motion and graphics) for script lines: moves of make_ugc, make_faceless and " +
    "plan_reference_remake. Filter by beat, content, surface, mood, skill or q; each line has the move's purpose and credits per use (0 is free). " +
    "names=a,b answers those in full (data to pass, what the line needs). Read it before planning the visuals. Free.",
  list_template_sounds: "Sounds make_ugc templates play, by beat; template_sounds swaps or (false) mutes them; the edit beat " +
    "needs edit_sounds=true. Also music_beds: render_edit's free music, each with genre, energy, tempo and length. Sounds never change the " +
    "price. Free.",
  upload_image: "An upload_id and a signed url for a PNG or JPEG up to 10 MB, from a local `path` (local server only) or a public " +
    "https `url` (up to 20 seconds and 3 redirects). The url is signed for 24 hours; the upload_id lasts 365 days. Set " +
    `aspect_ratio to match the picture. Remote server and a file on disk, or a photo attached in chat (it never reaches Clipwright): ` +
    "create_upload. Free; 200 uploads per day, at most 30 " +
    "url downloads per hour.",
  run_workflow_plan: "Start one approved paid workflow run: pass its quote's launch object unchanged; poll get_run. " +
    `${thirdPartyData("a reference reel")} Never ` +
    "auto-approve, auto-quote or invent a key: if delivery is uncertain, repeat with the original key; a new key can pay twice.",
  plan_reference_remake: "Only when the user asked for a presenter; else quote_video. A workflow plan from an " +
    `analysis_id of analyze_reference and the user's script; free, starts no run. ${thirdPartyData("the reference reel")} ` +
    "audience: whom the viewer trusts and where (maker, seller, expert at home, user), argued from " +
    "the analysis; actor, setting and script match it. warnings name what it leaves " +
    "out. Make missing media, recompile. plan_id, base_version and " +
    "review_notes add a revision, earlier ones kept; notes alone change nothing: a shot goes in assets[].anchor or line_edits, pauses in " +
    "pause_trim, the product in hand or demoed in product. Only an approved revision runs.",
  get_upload: "Read an upload: fresh url, content_digest, size and usable_until. After create_upload: upload_not_finished until " +
    "the PUT lands or the photo is dropped on the page, upload_expired after 24 hours (a page link: 30 minutes). Free.",
  delete_asset: "Delete an asset: it leaves the list at once and no new generation can use it; its file goes after 7 days. Runs " +
    "made with it stay. Free.",
  delete_actor: "Delete a personal actor; videos made with it stay. Refused while an unfinished run uses it; catalog actors are " +
    "not deletable.",
  list_generation_models: "Models of generate_image and generate_video with modes, formats, durations and unit_credits: " +
    "credits per image, or per second of a clip; voice: true marks a clip model that speaks a make_voice line. Any combination " +
    "not listed is refused with unsupported_combination before any charge. Free.",
  list_workflows: "The workflow methods and whether each can run now. Free. A make_ugc method only if the user asked for a presenter.",
  get_workflow: "One workflow method: inputs, script rules, evidence, limits, availability, and the digests a plan needs. Free. " +
    "A make_ugc method only if the user asked for a presenter.",
  prepare_workflow_plan: `Free; starts no run. ${thirdPartyData("a reference reel")} Whole document:` + " omit plan_id and base_version to create, supply both to save " +
    "a revision, earlier ones kept. Strict, up to 256000 JSON bytes; keep accepted narration exact. A make_ugc document only if the user asked for a presenter. After a lost answer, read the " +
    "saved document; never auto-approve or buy.",
  brand_kit: `Free. ${thirdPartyData("a site")} ` + "Alone: the saved kit, styles, looks and faces. A field saves its value; \"\", {} or [] clears. " +
    "rules, avoid: up to 10 each; save only words the user said in this chat, after showing the exact items. presenter: the hero a " +
    "saved brand's ads keep; the first finished ad fills an empty one, the first finished split ad its narrator.",
  extract_brand: `Free. ${thirdPartyData("the site or reel")} ` + "A site's colours, fonts, logo, corners and name as a proposed design, voice, brand_name, prompt_block; " +
    "its words as trend niches. " +
    "logo_url: create_asset it for design.logo_asset_id. analysis_id: a style from a reference video's analysis.",
};

export const LISTED_PARTS: Record<string, readonly [string, string]> = {
  REPEAT_RUN: [REPEAT_RUN, " The same arguments and attempt return the run already started, a failed one too; attempt + 1 (attempt 2 " +
    "after the first) starts a new run, charged as quoted."],
  CHECK_TAKE_DESCRIPTION: [CHECK_TAKE_DESCRIPTION, "Paid per delivered verdict, after quote_take_check. Judges your generate_video clip " +
    "(run_id) or video asset (asset_id) frame by frame against direction, the shot's part of its prompt (up to 1500 characters): each " +
    "defect with its code, seconds and repair level (asset: a new first frame or reference; action: the prompt's steps; camera: the " +
    "framing; roll: the same prompt again), whole_take when it cannot be cut out, then clean: defect-free windows of 0.5 s or " +
    "longer. A take with its own sound is heard: a voice that does not fit the speaker is VOICE_MISMATCH, a sound fault that leaves the " +
    "clean windows; render_edit cuts the take silent (no sound: true). product_image: the real product (a link, { run_id }, " +
    "{ upload_id } or { asset_id }); moves: the seconds a hand meets it, looked at first. ad_id and slot join the verdict to that ad " +
    "slot. format: fashion or product (default). motion, free, is advice, never a defect; only a take where nothing moves fails " +
    "(FROZEN_TAKE). speed: true reads a take up to 30 s for SLOW_MOTION (something hanging in the air), billed separately and charged " +
    "only if the whole take is read; it neither fails the take nor " +
    "narrows the clean windows: cut, remake or keep it where a slow beat suits. " +
    "It is optional: render_edit and render_cut cut any take and name a verdict in warnings. A check with no verdict costs nothing. Waits up " +
    "to 45 s; an unfinished run names get_film_run. A passed take answers next (the record, or the edit on its clean window); a failed " +
    "one, its own generate_video repair. Mistakes to avoid: the whole prompt with its shared prefix as direction (send the shot's action " +
    "and timeline); no product_image for a labelled product; cutting around a whole_take defect; the same request for an action or " +
    "asset fault."],
  QUOTE_TAKE_CHECK_DESCRIPTION: [QUOTE_TAKE_CHECK_DESCRIPTION, "Free. What check_take would hold for this clip, and next: check_take with " +
    "the same arguments. Show it and wait for the go-ahead. Mistakes to avoid: no ad_id and slot for a take of an ad record (its verdict " +
    "then does not join it)."],
  CHECK_TAKE_PICTURE_DESCRIPTION: [CHECK_TAKE_PICTURE_DESCRIPTION, " For a faceless take, against picture judges it against its picture: direction " +
    "{ start, changes: [{ at_s, cause, result }], camera, end, locks }, look { words, palette } (a colour off it is advice); picture only " +
    "for a take made without a first frame. Its verdict adds action_at_s (put the beat's take.action_s there) and subject (the box a push closes " +
    "on). cut_id (create_cut) and slot are required; a picture, card or footage slot takes no check. A passed take answers next: get_cut. " +
    "The quote says what it costs."],
  RENDER_EDIT_DESCRIPTION: [RENDER_EDIT_DESCRIPTION, "Paid once per delivered cut, after quote_edit. Cuts windows of your delivered " +
    "generate_video clips (run_id) or video assets (asset_id) back to back, holds the last frame for hold seconds, lays the make_voice " +
    "take (whole at voice.at, or voice.pieces on the seconds their pictures start), plays a clip's own sound where sound: true (a clip " +
    "made with audio: true, never under the voice), music if asked and captions: one 9:16 720p MP4 at 25 fps, up to " +
    `${OWN_EDIT_MAX_SECONDS} s. music: a library track (free) or one made for the cut (charged only when delivered with it), from music.at ` +
    "to the end, lower under the voice. A clip up to 3% off 9:16 is cropped to fill it; one further off is shown whole with bars; warnings " +
    "name each. A failed edit costs nothing. Returns at once; call get_film_run until succeeded (video_url) or failed. Read each take " +
    "on take_frames (free) first; check_take is optional, worth it on a product shot or when the user asks; warnings say a verdict on a " +
    "clip's file. With ad_id every clip names its slot. Mistakes to avoid: rendering without the quote's go-ahead; cutting a take you have not looked at; changing the arguments " +
    "after the quote; expecting a zoom (none); music above -6 under a voice-led ad; a music-only cut without music; a caption over the " +
    "product, its print, the hands or the face."],
  QUOTE_EDIT_DESCRIPTION: [QUOTE_EDIT_DESCRIPTION, "Free. Credits render_edit would hold, and film_sec: the cut's " +
    "length. Names each fault in a clip, window, voice piece or caption; warnings name a clip's check_take verdict. With " +
    "music.generate, lines show the cut and music apart. Answers next: render_edit with the same arguments. Show it and wait for " +
    "the go-ahead. Mistakes to avoid: edit seconds in from and to (the clip's); clip " +
    "seconds in captions or music.at; a window with an empty first frame or outside the clean windows; a voice past the cut."],
  TAKE_FRAMES_DESCRIPTION: [TAKE_FRAMES_DESCRIPTION, "Free. Any delivered video of yours (run_id: a clip, make_faceless, make_ugc, " +
    "film, edit or cut) or video asset (asset_id) as contact sheets: frames at fps (8 to read a whole take, 12 to 24 on a contact), " +
    `labelled with their second, 8 a row, at most 96 frames a call and ${TAKE_FRAMES_PER_HOUR} calls an hour. from and to narrow the seconds; ` +
    "crop (x, y, w, h, shares of the frame) enlarges a part (a hand on the product). Look at every frame: a hand through the " +
    "product, a lid lifting untouched, a product changing shape. shots: stretches between cuts and whips, with subject motion, " +
    "camera move and shake. Waits up to 45 s. Your own look before a cut; paid check_take judges a product shot or a take the user wants checked. Mistakes to avoid: " +
    "calling a take clean from 8 fps alone (reread each contact at 12 to 24 fps with a crop), or a moment no frame shows; " +
    "the thumbnail instead of every frame."],
  MAKE_FILM_HERO_DESCRIPTION: [MAKE_FILM_HERO_DESCRIPTION, "Paid per pose published (a head: once, saved whole), after " +
    "quote_film_hero; a pose whose face shows but mouth cannot move with the voice is published with a warning, not charged (one " +
    `with no face to animate is charged). At most ${HERO_RUNS_PER_HOUR} heroes an hour, none while the account has ` +
    `${OWN_HERO_FREE_POSES_PER_DAY} such uncharged poses from the last ${OWN_HERO_FREE_POSES_WINDOW_HOURS} hours. Draws a hero in nine ` +
    "poses as a mascot asset, from character_reference or character_details, else invented for script (or voice_run_id's " +
    "text). With mascot_id alone, completes that saved mascot: only the poses it lacks, in its look. A person's photo becomes a cartoon " +
    "unless character_details ask for photoreal (a still face). A run that publishes no pose charges nothing. Returns at once; call " +
    "get_film_run until succeeded: it shows the poses as one picture, look at it before any stills. Pass hero.mascot_id to create_film_draft: later " +
    "films reuse it, no pose made or charged."],
  MAKE_VOICE_DESCRIPTION: [MAKE_VOICE_DESCRIPTION, `Paid per second delivered, ${OWN_VOICE_CREDITS_PER_SECOND} credit` +
    `${OWN_VOICE_CREDITS_PER_SECOND === 1 ? "" : "s"} a second, after quote_voice. One take: up to ${OWN_VOICE_MAX_CHARS} ` +
    `characters; tempo ${OWN_VOICE_MIN_TEMPO} to ${OWN_VOICE_MAX_TEMPO}, 1 as read. render_film and make_ugc take up to ` +
    `${OWN_FILM_MAX_SECONDS} s. Returns each word's start and end seconds; film_sec is the film's length. Waits up to 45 s; an ` +
    "unfinished run names get_film_run."],
  QUOTE_VOICE_DESCRIPTION: [QUOTE_VOICE_DESCRIPTION, `Free. What make_voice would hold for up to ${OWN_VOICE_MAX_CHARS} characters: the ` +
    "most it can charge, and min_credits, the least, by length. Show it and wait for the go-ahead."],
  MAKE_VOICE_CUT_DESCRIPTION: [MAKE_VOICE_CUT_DESCRIPTION, " For a faceless video pass its cut_id (create_cut): the record takes the " +
    "voice, and the delivered voice answers next: the record's next call."],
  PREVIEW_STILLS_DESCRIPTION: [PREVIEW_STILLS_DESCRIPTION, `Free for a draft's first ${OWN_FREE_STILLS} stills in any ` +
    `${OWN_FREE_STILLS_WINDOW_HOURS} h, then paid per still drawn, after quote_stills and a clean check_film. Gates the draft revision ` +
    `first (a refusal names file:line and is free), then draws up to ${OWN_STILLS_MAX_PER_CALL} moments (anchors, shown 0.25 s after, or ` +
    "seconds; omitted, the storyboard's events) on the draft's theme and captions, with the layout probe's findings on each. sheet: one " +
    `tiled picture, always above ${OWN_STILLS_SINGLE_MAX}. Look at every still and fix.`],
  RENDER_FILM_DESCRIPTION: [RENDER_FILM_DESCRIPTION, "Paid when the film is delivered, after quote_render. Renders the draft " +
    "revision on the voice: captions on its words, the sound events, the frozen theme and music if asked (a library track, free, or one " +
    "made for the film, charged only when delivered with it), lower under the voice. Returns at once; call get_film_run until succeeded " +
    "(video_url) or failed."],
  RENDER_CUT_DESCRIPTION: [RENDER_CUT_DESCRIPTION, "Paid once per delivered video, after quote_cut. Renders a sheet check_cut passed, " +
    "of the record cut_id: each beat's picture, held frame or take window on its words with its camera move and punch-ins, cards, " +
    "outlines and accented captions; the voice centred in stereo over the bed, hits and effects, a take's own sound where take_sound " +
    `lists it, and music if asked. One 9:16 720p MP4 at 25 fps, ${OWN_CUT_MIN_SECONDS} to ${OWN_CUT_MAX_SECONDS} s, with up to ` +
    `${OWN_CUT_MAX_NEW_SOUNDS} described sounds made. A part that could not be made is left out, not charged; a failed cut costs ` +
    "nothing. A take's check is optional; warnings name its verdict. Returns at once; call get_film_run until succeeded " +
    "(video_url) or failed; get_cut lists it too."],
  PREVIEW_CUT_DESCRIPTION: [PREVIEW_CUT_DESCRIPTION, `Free for an account's first ${OWN_FREE_STILLS} stills in any ` +
    `${OWN_FREE_STILLS_WINDOW_HOURS} h across its cut records, then paid per still drawn, after quote_cut_preview and a clean check_cut. ` +
    `Draws up to ${CUT_PREVIEW_MAX_STILLS} stills of the sheet of cut_id, each just after an asked word starts (at: the voice's word ` +
    "indexes), as render_cut draws them, and returns them as pictures. Look at each and fix the sheet before quote_cut. A preview " +
    "that draws nothing costs nothing. Waits up to 45 s; an unfinished run names get_film_run. Mistakes to avoid: previewing before " +
    "check_cut has no refusals; asking every word instead of the accents, the events and each beat's first word."],
  CHECK_CUT_DESCRIPTION: [CHECK_CUT_DESCRIPTION, "Free and instant. Checks a faceless cut sheet (story, list, own_pictures or cartoon) " +
    "against your make_voice words, pictures, held frames and generate_video takes: every source yours, delivered and within 15% of 9:16; " +
    "beats covering the words in order; nothing still over half a second; each take long enough for its beat. Answers ok, refusals " +
    `by field path, advice (keep a choice with overrides and its why), warnings and the planned shots with take windows. Over ${CUT_MAX_QUIET_SEC} s of pictures, held frames ` +
    "or cards with nothing landing is refused unless each beat names its hold. cut_id: the sheet's record; a passed sheet answers next: " +
    "quote_cut_preview (without cut_id: create_cut). Run it after each change until ok. Mistakes to avoid: pairing pictures by " +
    "arrival, not by what they show; playing a take past the second it leaves its picture; a still frame where a picture with " +
    "a camera move is meant."],
  CREATE_CUT_DESCRIPTION: [CREATE_CUT_DESCRIPTION, "Free. Starts a faceless video's cut record once the script is approved: brief " +
    "(format, topic, look, language, script, voice_run_id, notes) and slots, the shot plan in order, one per shot ({ id: \"lamp\", needs: take, picture, " +
    "card or footage, shot: \"what it shows and the words it plays on\" }). take: a generate_video clip from its picture; footage: the " +
    "user's own video. Pass cut_id to make_voice, the take checks (take slots), the previews and the render; the record answers next, the " +
    "call to make. Mistakes to avoid: a picture or card slot for a take; a footage slot for a generated clip; a new record per take."],
};

export const LISTED_FIELDS: Record<string, Record<string, string>> = {
  quote_ugc: {
    presenter_request: "The user's own words asking for it, copied, never yours; without them refused, free.",
    script: "The words the actor says; required unless segments supplies them. " +
      `${SCRIPT_LENGTH_DESCRIPTION.slice(0, SCRIPT_LENGTH_DESCRIPTION.indexOf(". ") + 1)} Spaces, audio tags and stress marks count.`,
    templates: "Price unchanged, a covered presenter still billed. " +
      `Kinds: ${offeredTemplateKinds().map(kind => kind.kind).join(", ")}. Data and limits per kind: describe_tool.`,
    tts_model: "Speech model; omitted, the voice's own. gemini-3.8-flash-tts speaks only its own voices and refuses voice_id, " +
      "captions, segments and inserts, free.",
    voice: "A list_voices name; another is refused, free. Omitted: the actor's gender default.",
    image: "Public https URL of the actor's photo (PNG, JPEG or WebP, up to 10 MB; a local file via upload_image); another source " +
      "is refused (unusable_source), free.",
    aspect_ratio: "Omitted: 9:16, or the supported format nearest the image. A source more than 15% off the request " +
      "is refused (aspect_conflict), free.",
    resolution: RESOLUTION,
    scenes: `${SCENE_CREDITS} credits per scene, charged only for scenes drawn in the delivered ` +
      "video. Needs script and long-form qualification.",
    music: `Music under the voice, made by AI (it may carry an invisible watermark), off unless asked: "auto" or { mood }. ` +
      `${MUSIC_BED_CREDITS} credits per video, charged only when delivered with it.`,
    shots: "Live shots of the actor on script words, no overlaps; 9:16, long-form qualification. Acting shots: wide or full, " +
      "a start frame, a cast from pictures; action: shot, second by second. Each kind has its presenter-second price in list_prices.",
    overlays: `Images or videos over the presenter; at most ${MAX_OVERLAYS_AT_ONCE} at once. Price unchanged.`,
    moves: "Moves from list_moves on your words: each { name, anchor: { quote }, cover_words?, placement?, data? }, data as list_moves " +
      "names it. Its credits are on the quote.",
    layout_windows: "Presenter reframings: split (9:16 only) or card. A covered or blurred presenter is billed as face time.",
    broll_policy: "anyone, no_actor or no_people (the default). Templates with your own media need anyone.",
    inserts: "Inserts on script words; need long-form qualification and broll_policy=anyone.",
    voice_id: "Raw vendor voice id outside the catalog; an unknown id fails the run, not the request.",
    actor_id: "From list_actors; not with image or actor_gender.",
    presenter_engine: "Omitted: avatar6_turbo where it fits (9:16, picture within 2% of 9:16, no call, interview, presenter_gaze or " +
      "talking shot, no presenter part over about 36 s), else avatar_iv; each has its own presenter-second price. Pass it only if the " +
      "user asks; an asked avatar6_turbo that does not fit says why in warnings[].",
  },
  quote_faceless: {
    format: "Leave it out: explainer is not offered here.",
    tier: "Leave it out: format explainer only, not offered here.",
    duration_seconds: "15 to 90 seconds, required with a brief; a script without it takes the length it reads, named as the quote's " +
      "duration_seconds: send that value on make_faceless. " +
      "The charge never exceeds the quote; a refused script names the words to add or cut.",
    voice: "A list_voices name with skill=make_faceless; omitted, a voice for the script's or brief's language; the quote names it. " +
      "An unknown or make_ugc voice is refused before any charge.",
    resolution: RESOLUTION,
  },
  quote_actor: {
    description: "Words describing a fictional adult; with from_actor_id, the view's look, clothing and pose. A real person or a " +
      "likeness to one is refused before any charge (actor_prompt_refused).",
    quality: "medium (default) or high, which costs more per image.",
    aspect_ratios: "Always includes 9:16; a format that fails the identity check is not charged.",
  },
  quote_analysis: {
    mode: `full (default, priced by the reel's length): the reference_profile. data (${REFERENCE_DATA_CREDITS} credits): ` +
      "duration, size, timed transcript, hook and a " +
      "3×3 frame sheet.",
  },
  prepare_workflow_plan: { presenter_request: "As in quote_ugc." },
  plan_reference_remake: {
    presenter_request: "As in quote_ugc.",
    music: `Music under the voice, as make_ugc music: ${MUSIC_BED_CREDITS} credits on the plan's quote. Off unless you ask.`,
  },
  quote_trends: { language: "ISO 639-1; a reel whose language cannot be told is kept." },
};
