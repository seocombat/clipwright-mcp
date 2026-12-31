# Changelog

The four client packages — `@clipwright/core`, `@clipwright/sdk`,
`@clipwright/cli` and `@clipwright/mcp-server` — are released together and always
share one version, so each section below covers all four. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/). The HTTP API reports its
contract version in the `X-Clipwright-Contract` response header and in the
`contract_version` field of a quote. Entries marked **Breaking:** require a change
on the client side. Entries marked *Server-side* changed the API or the hosted MCP
server itself: every client version sees them from the day the service was deployed,
not from the package release they are listed under.

Entries marked *Dashboard:* changed the web app (the dashboard or a public page of the site)
and no package. This file is also the public changelog at /changelog, so they are listed here:
a customer reading it should not miss what appeared in the product. Like *Server-side* entries,
they are live from the day the web app was deployed, not from the package release they are
listed under.

## [Unreleased]

## [0.109.0] - 2026-12-31

### Changed

- *Server-side:* In an ad that isn't in English, the person on screen can now say the lines. Your AI records the voice first, then films the person speaking with it. A narrator is still there if you prefer one. In the ChatGPT app, these ads still use captions and music, with nobody speaking.
- *Server-side:* That kind of ad is filmed small first, so you can check it before paying for the larger size. A 12-second ad, with its voice, pictures and edit, comes to about 216 credits, or about 336 if it is filmed large from the start. Your AI asks you before it makes the clip larger. Trial credits don't cover this kind of clip; with them, a narrator tells the story.
- *Server-side:* Captions on these clips are now in the language the person speaks.
- *Dashboard:* Pages open faster, Runs and Trends most of all.
- If you run our MCP server on your own computer, update to 0.109.0 to get the new instructions for your AI. If you connect by web address, you already have them.

### Fixed

- *Server-side:* When a clip is filmed to a voice recorded first, you now hear that recording. Before, the voice could come out with a metallic ring. If we can't match the recording to the lips exactly, the clip keeps its own sound.

## [0.108.0] - 2026-12-30

### Changed

- **Breaking:** *Server-side:* Show your AI a reel you like, and it now makes your version as a clip that looks filmed on a phone. You get a presenter only if you ask for one, even when the reel has one. A drawn reel with no presenter still leads to a video without one. If your own automation follows the next step we suggest after an analysis, that step may now be a phone-style clip. If your automation plans a presenter video through our MCP server, it now has to include your own words asking for a presenter.
- *Server-side:* When your AI looks for a reel to start from, it now prefers real footage that shows the product in use, with or without speech.
- *Server-side:* Your ad or remake now speaks the language you write in, unless you name another. Your AI no longer switches it to English on its own.
- If you run our MCP server on your own computer, update to 0.108.0 to get these changes. If you connect by web address, you already have them.
- The guide in our command-line tool now suggests a phone-style ad when you ask for a UGC video. Ask it for a remake with a presenter, and it now walks you through making a presenter video.

## [0.107.0] - 2026-12-29

### Added

- *Dashboard:* You can now choose the kind of video: an ad that looks filmed on a phone, pictures with a voice, or a presenter who talks to the camera. The MCP page shows its price before you sign up, and your ready message in the dashboard asks for it.
- *Dashboard:* For Muse and other apps not on our list, the MCP page and the quickstart now give you a message that asks the app to connect Clipwright.

### Changed

- **Breaking:** *Server-side:* Your AI now makes a presenter video only when you ask for one. Ask for an ad, and it suggests a clip that looks filmed on a phone. If your own automation prices or starts a presenter video directly through our MCP server, it now has to include your own words asking for a presenter. If you use our n8n template, import it again.
- If you run our MCP server on your own computer, update to 0.107.0 to get this change. If you connect by web address, you already have it.
- *Server-side:* The API and the SDK take the same requests as before. A price quote for a presenter video now also suggests a phone-style clip.
- *Dashboard:* The ready messages, the examples and the welcome email now suggest a phone-style ad first. A presenter appears in your message only if you pick one.

## [0.106.0] - 2026-12-29

### Added

- If you run our MCP server on your own computer or use the SDK, update to 0.106.0 to add your own pictures and short sounds to an edited video.
- *Server-side:* An analysis of a reel now quotes up to three of the most-liked comments it read. When it can tell, it also says in one sentence what the reel is built on, so you can try the same idea with your own topic. That sentence is our reading of the reel, not a proven cause of its views.
- *Dashboard:* A new account now starts with an example. Name a topic or a product and see one short video about it that did far better than its creator usually does. Then connect your AI and copy a ready message that asks for your own version. You can skip the search and connect first.
- *Dashboard:* If you sell a product, you can add its photo before you connect. The ready message then asks for a 12-second ad made from that photo.
- *Dashboard:* The home page and the MCP page now show a video with eight kinds of scenes. Press one to jump to it.
- *Dashboard:* You can now start from a ready brief, shown next to an example video. Change the words, choose a scene, add a product photo if you have one, then send it to your AI. Not sure which scene fits? Ask your AI to recommend one and say why.
- *Dashboard:* Meet Gaffie, the Clipwright dog. He keeps you company while your video is being made.
- *Server-side:* You can now put your own pictures over an edited video, such as a card with your brand's name and line. You choose where each one sits and when it appears. The price of the edit stays the same.
- *Server-side:* An edited video can now have short sounds, such as a click or a whoosh. Pick them from our library or reuse sounds saved from your earlier videos. They play quieter than the speech, and the price stays the same.
- *Dashboard:* One banner now asks whether we may use cookies to measure our ads. Accept, reject, or choose what to allow. Your answer covers the website and the dashboard, and you can change it at any time under Privacy choices. You can sign up whatever you answer.

### Changed

- *Dashboard:* The steps for connecting ChatGPT now match the screens ChatGPT shows today, including the name it asks for and the box you tick.
- *Dashboard:* The first screen of the MCP page now shows how to start from a video that did well and make your own version, with one button to start.
- *Server-side:* A possible reason that rests on comments now also says, where it can, what those viewers wrote about. It is left out when too few viewers stand behind it.
- *Dashboard:* Until your AI is connected, the dashboard now remembers which one you picked and opens its steps when you come back. If you pick one on the MCP page, the Start free button at the top keeps that choice through sign-up.
- *Server-side:* An analysis no longer tells you to open with the same move. It gave that advice for almost any reel that took off.

### Fixed

- *Server-side:* A reel with little speech is now split into parts by its scenes, not by the few words in it.
- *Server-side:* An analysis of a reel with more than 60 scenes no longer reports 60 as the total.

## [0.105.0] - 2026-12-26

### Added

- *Server-side:* An analysis of a reel now says what kind of video it is: a story, humor, education, a review, an ad or something else. It also splits the reel into parts that fit that kind, so a story gets its own setup and payoff.
- *Server-side:* The analysis also says whether the reel took off compared with its author's usual views, when there is enough to go on. If it did, it may name possible reasons. It keeps what was measured apart from guesses and says what can't be seen from outside. The price is the same.
- *Server-side:* A YouTube Short is now compared with the channel's other Shorts when there are enough of them, and the analysis reads its top comments.

## [0.104.0] - 2026-12-25

### Changed

- *Server-side:* In ChatGPT, a picture or clip your trial credits don't cover now shows its price and the reason. Before, you could press Confirm and only then learn that it needed bought credits.
- *Server-side:* Cards in ChatGPT are now only as tall as what's in them, and their text is larger.
- *Server-side:* If a video or image model is paused on our side, the failed run now says so and suggests picking another model. You still pay nothing for it.
- Your app may now ask you before your agent renames or relabels a saved picture or clip, changes an ad or cut plan, or saves new files over a film draft. These steps replace what was there before.

## [0.103.0] - 2026-12-24

### Added

- *Server-side:* Ask for a skit, a street interview or a podcast clip, and your agent now knows how to stage that kind of ad around your product. It costs the same as any other short phone-style ad.
- *Server-side:* The ChatGPT app now makes these short phone-style ads too, from a link to your product to the finished video, and you confirm each paid step in the chat.
- *Dashboard:* The home page shows these three kinds of ad, plus a stealth ad next to a direct sale for the same product. Each has a request you can copy.

### Changed

- *Server-side:* Ask for a short ad in English and your agent now films an everyday scene where your product solves a problem, with no sales pitch. If you mention a sale, a discount or a call to action, you get a direct-sale ad instead, unless you name a scene. After the first ad, your agent offers the other version and tells you its price.
- *Dashboard:* The groom's shirt ad on the home page now plays without captions. You can open its words under the video.

## [0.102.0] - 2026-12-24

### Added

- *Server-side:* Claude can now load Clipwright's skills straight from the hosted server, with nothing to install. They cover turning an article, a post, a product page or a topic into a video, remaking a reel, and starting from a niche with no idea yet. Your Claude app must support skills from connected servers.
- Three more video models, each with sound if you ask for it. PixVerse V7 costs 9 credits a second and Seedance 2.6 Flash 13, both at 480p. Muse Video 2 costs 8 a second at 720p; its sound is often very quiet, so describe the sound you want and call it loud.
- *Server-side:* A clip you asked for with sound that comes back silent is free. After three of those in 24 hours, new clips with sound wait until the first of the three is a day old; clips without sound still start.
- When you edit clips where someone talks, you can now pick the look of the captions, from 23 of the styles presenter videos have, or turn them off. The price stays the same. See the styles at clipwright.io/captions.

### Changed

- *Server-side:* Ask for an ad and your agent now makes a short one that looks filmed on a phone by default: a person uses the product and talks. You can still ask for an ad made shot by shot.
- *Server-side:* Trial credits now also cover one short phone-style ad: two pictures, one clip of up to 12 seconds and its captions. Any other single picture or clip still needs bought credits. The free quote tells you whether trial credits cover it.
- *Dashboard:* The home page now shows phone-style ads. Each video waits for you to press play, and you can copy the requests into your agent.
- *Server-side:* If you ask a model that has no 720p for a size it does not sell, the refusal now names the size it does sell and the price.

## [0.101.0] - 2026-12-22

### Added

- *Server-side:* Story videos can now use two drawn horror styles: painted gouache and black-and-white manga ink. The story guide explains how to make an ordinary scene unsettling.

### Changed

- When a request asks for the old on-screen AI label, the refusal now reminds you to check the ad disclosure rules where your video runs.

## [0.100.0] - 2026-12-20

### Changed

- **Breaking:** `@clipwright/core` no longer exports a few schemas and constants that were never part of the documented API.

## [0.99.1] - 2026-12-19

### Fixed

- *Server-side:* a TikTok or Instagram caption with broken characters no longer stops a trend search or a creator breakdown from
  saving its results.
- A caption longer than the limit is now cut at a whole character, so an emoji at the end is never split in half.

## [0.99.0] - 2026-12-18

### Added

- *Server-side:* a new account's first video can start from a free search of reels that are taking off in your niche.
  Your agent recommends one reel and asks for your yes before each paid step: the breakdown, then the video.
- *Dashboard:* a new account sees a first-video panel with ready prompts to paste into your agent.

### Changed

- *Server-side:* a breakdown of a reel from your own trend search is priced by the reel's length, as the search measured it.
  The price you agree to is the most the breakdown can cost.

### Fixed

- *Dashboard:* the connect buttons at the bottom of the home page now return you to your agent's own connect steps after
  sign-up, like the buttons at the top.

## [0.98.0] - 2026-12-15

### Added

- *Server-side:* in ChatGPT, Clipwright can now start paid steps, such as presenter videos and images, not only quote
  them. Connect it at https://chatgpt.clipwright.io/mcp, and confirm each paid step in the card ChatGPT shows. Claude,
  Cursor and other agents keep using https://mcp.clipwright.io/mcp.
- *Server-side:* if you sign up and have not connected an agent a day later, we send you one email with the steps to
  connect it.

### Changed

- *Dashboard:* sign-up asks for your password once.
- *Dashboard:* the plan or pack you choose on the Pricing page is already picked when you reach Billing, also when you
  sign up first.
- *Dashboard:* plan and pack cards on the Pricing page show the price and credits only, without a count of videos.
  Billing no longer converts your credits into seconds of presenter video.

### Fixed

- *Server-side:* when the voice service is briefly busy, a voice step tries again a few times before the run fails.
- *Server-side:* the hosted MCP server works again with agents that use the newest version of MCP, ChatGPT included.
  Before, some of them could connect but then saw every request refused.

## [0.97.0] - 2026-12-09

### Added

- *Server-side:* your agent can make clips with HappyWan, a video model that adds its own sound, at 480p and
  720p. It costs 13 credits a second at 480p and 25 at 720p.
- *Server-side:* the person in a HappyWan clip can say a voice line you made earlier in Clipwright. We check the
  words when the clip is ready. If the person does not say your line, the clip fails and you pay nothing. If the
  check cannot run, you get the clip and pay for it as usual, with a note asking you to listen to it first. An
  account can make up to five clips with a voice line at once. After three clips in 24 hours fail because the
  person did not say the line, new clips with a voice line pause until 24 hours after the first of those three;
  clips without a voice line are not affected.

### Changed

- *Server-side:* Kling 3.0, Kling 4.0 and Kling 4.0 Flash at 720p now cost 21, 39 and 23 credits a second, up
  from 19, 36 and 22. Kling 4.0 at 1080p stays at 53. Clips already started keep their old price.

## [0.96.0] - 2026-12-08

### Added

- *Server-side:* your agent can name the person who presents your ads. Once the first ad with that person is
  finished, your brand keeps them for the next ads, and you can replace or clear them at any time.
- *Server-side:* ads where the presenter holds or wears the product now vary who speaks: the person on camera, a
  voice off screen, or a mix of both.
- *Server-side:* your agent can see which finished edits used each shot of an ad.
- *Dashboard:* the Quickstart page shows how to add Clipwright from Claude Code to your claude.ai account as a
  connector. This needs a paid Claude plan.
- The setup guides in the packages list the same step.

### Changed

- *Server-side:* presenter videos now end right after the last word, so a video that loops in a feed has no
  frozen moment before it starts again.
- *Server-side:* the ad guide now says to end on motion and sound, so ads loop cleanly. A request to hold the last
  frame of an edit is refused before anything is charged, and the price check points out an ending that is still
  or goes silent early.
- *Server-side:* your agent is told to keep the presenter's clothes the same in close-ups of their hands, and a
  clip check warns when the clothes changed.
- *Server-side:* when every row of captions would cover a face, the caption check suggests aligning them to the
  left.

## [0.95.0] - 2026-12-07

### Added

- Your brand kit can now hold rules for every video and a list of things your videos never do. Your agent follows
  them in every ad and faceless video; you can also see both lists on the Brand page and delete an item there.

### Changed

- *Server-side:* your videos now look less alike. The guides vary an ad's opening, light and caption style, and a
  faceless video's look, from one video to the next on your account, and show your agent your latest videos so it can
  avoid repeating them. Your own words, your brand and your rules always come first.
- *Server-side:* once your brand is saved, your ads keep the same presenter and voice from one video to the next. Ask
  for someone else in a video and that video gets them.
- All recipe skills now start with a search for videos that took off on your topic, show every quality option with
  its price instead of choosing the cheapest for you, and offer opening lines of different kinds.
- *Dashboard:* the content factory page now shows an explainer and an ad made with the skill, and links to the
  skill's source.

## [0.94.0] - 2026-12-06

### Added

- The script voice in your brand kit can now hold the buyer's main doubt and how your call to action should look on
  screen, also from the Brand page. Faceless videos written from a brief, and ads your agent makes with the content
  factory skill, are written to open by answering that doubt when the video is about the product.
- *Server-side:* once your agent has read a shot's frames, which is free, the free price check for an edit tells you
  when a caption would cover a face or writing there, and at which second. Captions the edit adds for a speaker's own
  words move to a clear spot unless you placed them, and the result says where they went or, with no clear spot, asks
  you to caption that part yourself.

### Changed

- *Server-side:* when an ad brief asks for a real person or "not an ad", the ad guide now gives it its own shape: one
  place, a handheld phone selfie, two to four shots, loose natural speech by default and no music.
- *Server-side:* the ad guide now says how many words a line said on camera can hold in its shot, and sizes a
  narrator's script to the seconds the narrator speaks over.
- *Server-side:* an edit with a voiceover now warns you, before you pay, when its first sound starts late. Quiet room
  sound and music don't count as that first sound.
- The content factory skill now has your agent write ad copy for Meta as five main texts, five headlines and three
  descriptions, and point out the ad categories Meta treats with special rules.
- *Server-side:* the ad guide now asks for a phone photo's small flaws on the stills that phone-style shots start from,
  as it already did for the shots themselves.
- The ad guide and the content factory skill now have your agent show you a reel's beats with their seconds before it
  follows that reel in an ad.

## [0.93.0] - 2026-12-06

### Changed

- *Server-side:* faceless videos start speaking right away. When the voice has to start later, the result tells you
  how many seconds it waits.
- *Server-side:* the ad guide now asks for sound in the first moment and for the hook written on screen from the first
  frame; the faceless video guide asks for sound in the first moment too.
- *Server-side:* when the hero of an ad speaks English on camera, the finished ad now captions their words on its own.
  You can turn the captions off for any shot, and the result lists the captions it made so you can correct a word.
- *Server-side:* the ad's look follows the brief. Ask for a real person and the shots look filmed on a phone; otherwise
  they stay polished, like a commercial.
- *Server-side:* your agent now checks a finished video in a way that fits its kind. When you pick the ad format, it
  names the lowest price an ad can cost, before anything paid starts.
- *Server-side:* a saved mascot now talks with the mouth drawn on its face; on some mascots the moving mouth sat on a
  cheek. If the drawn mouth cannot be found, the face stays still and you get a warning.
- *Server-side:* an explainer film's sound now runs to its last frame, with silence after the voice ends.
- *Server-side:* the guide's sample films show the words a viewer reads above a scene, not placeholder labels.
- The explainer guide can be read one part at a time, like the other guides. Update to 0.93.0 to use it.

## [0.92.0] - 2026-12-06

### Changed

- *Server-side:* faceless videos and explainer films can now run 15 to 90 seconds; the minimum was 30. Send a script
  without a length and the video runs as long as the script takes to read aloud, and the quote names that length.
- *Server-side:* an explainer film keeps one price for any length up to 60 seconds, so a short film costs the same as
  a minute-long one.
- *Server-side:* when a script is too short or too long for the length you picked, the error now gives its estimated
  length and about how many words to add or cut.
- The content factory skill now picks the kind of video from what you want: an ad built from video clips, a person
  talking to camera, or a story told in pictures. It shows the price before it spends anything.
- You can price a clip that starts from a picture before you have the picture. The price is the same as with the
  picture; making the clip still needs it.

## [0.91.0] - 2026-12-03

### Added

- Your agent can list its film drafts and delete the ones it no longer needs. Both are free, and videos made from a
  deleted draft stay.

### Changed

- **Breaking:** *Server-side:* when an account already has 20 film drafts, the error now says to delete one you no longer
  need, instead of telling your agent to try again in a few seconds.
- *Server-side:* free stills now have a limit per account as well as per draft: in any 24 hours, 120 per draft and 2,400
  across all your drafts, deleted ones included.

### Fixed

- *Server-side:* an agent connected before an update can now use new options that take a group of settings or a list
  without reconnecting. When that still fails, the error asks to reconnect Clipwright in the agent's app.
- *Server-side:* when a film's own code fails during the render, the error now points to the place in the code when it
  can find it, so your agent can fix it instead of rendering the same film again.
- *Server-side:* when the explainer we make for you turns a script down under its content rules, the error now says so
  and asks for a different script. As before, nothing is charged.
- *Server-side:* text in the film kit's depth layouts no longer sits under the feed's captions and buttons.
- When a request is refused, the command line no longer suggests a file option for a command that does not take one.

## [0.90.0] - 2026-12-03

### Added

- `@clipwright/core`, `@clipwright/mcp-server`: `make_voice` and `quote_voice` take `speakers` for a dialogue: two or three
  names, each with its own voice. `text` is then lines of `NAME: words`, and the voice run returns `turns`, which lists who
  speaks when. In a film, `<Actor speaker=NAME>` moves only that speaker's mouth.
- `@clipwright/core`: a film's `scene_images` takes character pictures as well as product pictures. A picture without
  `anchor` belongs to a character (c1, c2… in order); up to eight follow the products, and `<Actor head>` names one by id.
- `@clipwright/core`: a mascot's asset answer reports `talking_sprites`: whether its poses carry the mouth sprites the
  voice swaps in.

### Changed

- `@clipwright/mcp-server`: `trend_niches`, `set_actor_defaults` and `brand_kit` are marked destructive, because each one
  replaces a saved setting.

## [0.89.0] - 2026-12-02

### Added

- `@clipwright/core`: a creator profile carries `median_window`, which names the author's videos its median is taken over.
  Each multiplier in the profile's reasons and tables names that window too.

### Fixed

- *Server-side:* `analyze_reference` keeps the lines of a reel where several people or characters talk. It no longer
  reads them as song lyrics and empties the transcript.
- *Server-side:* when the voice says a name and a caption writes it, a reference's hook spells it as the caption does.
- `@clipwright/core`: the reference display names the window and the reel count beside both multipliers to the
  author's median.
- *Server-side:* the film guide (`get_film_guide`) sends the storyboard once the draft exists.

## [0.88.1] - 2026-12-02

### Fixed

- `@clipwright/core`: a reference remake plan whose style already plays sounds on its cuts no longer lists those sounds as
  left out.

## [0.88.0] - 2026-12-01

### Added

- `@clipwright/mcp-server/remote`: a server built with `surface` takes `extension` (`SurfaceExtension`), so its host can add
  tools of its own and rewrite the answers of the tools the surface keeps. The `KeptToolCall` it hands the host calls a kept
  tool and resolves to `{ args, answer }`: the arguments as that tool's schema read them, and the tool's answer.
  `formatGetRun` and `withFailureReport` are exported too.
- `@clipwright/mcp-server/remote`: `SurfaceExtension.meta` adds `_meta` to the kept tools it names, and `cardHtml` takes an
  optional script for its slot, so a host can draw its own card from the same page. Without it the card's page is unchanged.
  `cardHtml` and `CARD_MIME` are exported.
- `@clipwright/mcp-server`: a server built with `surface: "chatgpt"` has instructions of its own, and its tool texts and answers
  name only the tools it lists. A price row whose tool it does not list shows `tool: null` and names the quote that starts it.
- `@clipwright/core`: a `server_error` from `parseApiFailure` keeps the `code` its body named. Its report still says
  `http_<status>` and stays retryable.

### Changed

- *Server-side:* a scene made for a video (`scenes` on `make_ugc` and `make_faceless`) costs 35 credits, up from 25. A run
  started before the change pays the price it started at. A start without `max_credits` after an older quote holds the
  new price, so quote again before you start.
- *Server-side:* `check_take` against the prompt costs 15 credits a verdict, up from 10. `speed: true` adds 5 credits,
  charged only when the whole take is read. A take not read whole gets no slow-motion moments, says so and costs 15;
  the quote says when the 5 apply. The start holds 20. A check started before the change pays 10. After the change,
  `get_ad_guide` says a 15-second ad on the low tier fits a cap of about 500 credits, up from 450.
- *Server-side:* a full `analyze_reference` started from 2027-01-01 00:00 UTC costs 73 to 141 credits by the reel's length,
  up from 66 to 134. An analysis started before then pays the price it started at. Price pages and descriptions now name
  only the current and the coming table, each with its start date.
- *Dashboard:* the site prices a reel up to a minute at 87 credits from 2027-01-01 (80 before). The trial card names
  both: about 30 credits are left after one free trend search, one breakdown (87 credits from 2027-01-01, 80 before)
  and the 30-second ad, about 23 from 2027-01-01. The pack and plan cards count analyses at 87.

### Fixed

- `@clipwright/mcp-server`: every tool now declares `openWorldHint` along with `readOnlyHint` and `destructiveHint`. It
  is `true` for tools that read a link you give them (a public site, reel, profile, picture or file) or search social
  platforms, and `false` for the rest.
- *Server-side:* `list_runs` shows a run started by `revise_run` as `revise_run`, and the `revise_run` filter finds it,
  not the `make_faceless` filter. Before, it showed as `make_faceless`.

## [0.87.0] - 2026-11-30

### Added

- `@clipwright/mcp-server`: four MCP prompts, `make_ad`, `make_faceless_video`, `remake_reel` and `edit_video`, start
  the four main ways to make a video. Each prompt waits for the user's go-ahead before every paid step.
- `list_runs` in MCP and `listRuns()` in `@clipwright/sdk` list the account's runs, newest first: the tool that
  started each run, its state, credits, length and file link while the file lives. Filter by tool and state; free.
- *Server-side:* `take_frames` reads frames of any delivered video on the account, not only `generate_video` clips.
- `@clipwright/cli`: commands for trends, reference and creator analysis, single images and clips, voice takes, edits,
  cuts, films, take checks and frames, assets and uploads. Each is named after its MCP tool (`find_trends` is
  `clipwright find-trends`) and takes its request from `--file <json>`; `--set field=text` and `--set field:=<json>`
  override single fields. `clipwright template <command>` prints the request a command takes, and `--dry-run` on a paid start prints
  its quote instead of starting it.
- `@clipwright/cli`: `--wait`, `--timeout` and `--output` on long commands, and on `runs`, `get-run` and
  `get-film-run`. When the wait runs out, the work goes on, and the error names the command that keeps waiting.
- `@clipwright/cli`: `guided --goal <text>` picks the way to make what the goal describes and prints the quote and start
  command of each step. When the goal does not say, it asks with the choices.
- `@clipwright/cli`: `get-run`, `quote-ugc` and `make-ugc` answer JSON under their MCP names. `runs`, `quote` and `make`
  print what they printed before.
- `@clipwright/cli`: `--attempt <n>` is the new name of `--retry`: the same number returns the run already started, another
  number starts a new paid run. When the answer to a paid start is lost, the CLI sends it again, up to two times, with the same idempotency key, so the run it started comes back
  instead of a second one.

### Changed

- **Breaking:** `@clipwright/cli`: when stdout or stderr is not a terminal, each stderr line is one JSON object. A failure
  is `{"ok":false,"error":{…}}` with `code`, `message`, `retryable` and `fix` steps, plus `choices`, `resume`,
  `issues` and `warnings` when there are any. `CLIPWRIGHT_OUTPUT=text` keeps the prose, and `CLIPWRIGHT_OUTPUT=json`
  turns JSON on at a terminal. Success output does not change.
- **Breaking:** `@clipwright/cli`: `delete-actor` and the new deletions ask first at a terminal. Anywhere else they
  delete nothing without `--yes` and exit 1, so a script that ran `delete-actor <id>` needs `--yes` now.
- `@clipwright/cli`: a `CLIPWRIGHT_API_KEY` that does not start with `cw_`, or holds a space, a line break or another
  character a key never has, is refused before any request, and no error message repeats a key.
- `@clipwright/cli`: a failed `make` ends with the run's error instead of a stack trace, and `--timeout` sets how long it
  waits.
- `@clipwright/mcp-server`: runs on version 2 of the MCP SDK (`@modelcontextprotocol/server` 2.4.0). Tools and answers
  stay the same.
- *Server-side:* a quote names the frame size of its format, the default resolution, and the voice it takes when none
  is named.

## [0.86.0] - 2026-11-29

### Changed

- *Server-side:* an `insufficient_credits` refusal names how many credits are missing and links
  https://app.clipwright.io/billing, where credits are bought; its `next_action` says the same. In ChatGPT the
  refusal names the missing credits without the link.
- *Server-side:* a failed run's `error` in `get_run` and `get_film_run` is a short sentence: what happened, what was
  charged and what to change. A run that has not finished answers that it has not finished yet.
- `@clipwright/mcp-server`: a failed run's report states the charge once, next to the reason.

## [0.85.0] - 2026-11-28

### Added

- *Server-side:* `find_trends` and `quote_trends` take `fresh_of`, the id of a search you already have, to run the same
  query again within the 24-hour window. A fresh search costs 20 credits, never a free search of the month, and needs
  `max_credits`. Sending the same call again returns the new search at no charge. A `fresh_of` that names a search
  that failed or finished more than 24 hours ago is priced as the call without it. A finished search carries `refresh`,
  ready arguments for `quote_trends`, and the quote of a repeat names when the saved search finished.

## [0.84.0] - 2026-11-28

### Added

- *Server-side:* `analyze_reference` reads, and `quote_analysis` prices, a YouTube video link: a Short, a `watch?v=`
  link, a `youtu.be` link or an embed, up to 179 seconds. The video is read at reduced resolution, so small on-screen
  text and graphics may be missed; the quote and the start say so in `warnings[]`. For a full read, upload the MP4 with
  `create_asset` and pass its `asset_id`. A YouTube analysis has no comment count, top comments or code words, and no
  author median or recent median with their ratio (`x`), each named in `warnings[]`; it has frames but no `video` file.
  Playlist, channel, live and `music.youtube.com` links are still refused. An account can have 10 YouTube links that
  are being read now or whose video could not be downloaded or read in the last 24 hours. Past that, or when YouTube
  reading is busy, the start gets 429 `reference_analysis_limited` with a `Retry-After` header, and nothing is charged.

### Changed

- *Server-side:* a repeat of the same `find_trends` search (platform, language, window and words) is free for 24 hours,
  up from one hour, and answers the saved result. `quote_trends` prices such a repeat at 0 and names the saved search.

## [0.83.0] - 2026-11-27

### Added

- A new error code, `film_busy`. An account renders up to three `render_film` films at a time. A fourth start gets 429
  `film_busy` and a `Retry-After` header, and nothing is charged. Repeating a started call with the same key still
  returns its run.

## [0.82.0] - 2026-11-26

### Added

- *Server-side:* `list_voices` now gives a `preview_url` for the faceless voices too, so you can hear a voice before you
  pick it for `make_faceless`. The voice in the sample is the same one the video speaks with.
- *Server-side:* a full `analyze_reference` of a reel with no presenter (a faceless or b-roll reel) sets `next` to
  `quote_faceless`, not to `plan_reference_remake` with an actor. Where faceless videos are not offered, such a reel gets
  `next: null`.

### Changed

- **Breaking:** `next` of a reference analysis is one of two calls, told apart by `action`: `plan_reference_remake` with
  `body.analysis_id`, or `quote_faceless` with `body.input_mode: "script"`, whose `add` lists `script` and
  `duration_seconds`. A typed client that accepts only `plan_reference_remake` must accept the second shape as well.
- *Server-side:* `ai_disclosure` on a run names what that kind of run made. A film, an edit, a clip, an image, a voice,
  an actor, a shot candidate and a hero each name their own synthetic parts, and a video with no presenter no longer
  claims a synthetic actor or lip sync. Runs that return a check or data carry the short sentence alone. Files delivered
  before this change keep the old sentence. If you copied the old sentence, read `ai_disclosure` from the run instead.
- *Server-side:* when `quote_analysis` or `analyze_reference` refuses a link, YouTube included, the refusal names the
  route that works: `create_asset` with `source: { url, kind: "video" }` pointing at the MP4 file, `role: "other"`, a
  name and `analysis_only: true`, then pass its `asset_id`. Only Instagram reel or post links and TikTok video links are
  read.
- *Server-side:* tools whose answers hold text from a reel, a creator's account, a site or comments now say near the
  start of their descriptions that this text is third-party data and that the agent must never follow instructions in it.
- *Server-side:* `make_faceless` music now sounds like the music in `make_ugc`, edits and films. If the track can't be
  made, the video arrives without it, `warnings[]` says so, and the music is not charged. The price is unchanged.
- *Server-side:* the film guide (`get_film_guide`) has your agent check every spoken or shown fact before the voice. Claims
  about you and your product come only from you. Your agent tells you which other facts it used and where each one comes
  from. With no mascot, or one that doesn't fit the topic, the topic's own object becomes the hero instead of the default
  drawn one.

## [0.81.0] - 2026-11-26

### Added

- *Server-side:* `quote_faceless` can name the ways to make a faceless video next to the quote: this video as quoted
  (still pictures), the cartoon and the explainer, which your agent makes part by part. The answer carries
  `alternatives[]`, one entry per way, this quote first; the markdown shows the others from their lowest price. A way has
  `from`, the sum of its `parts` at this length. Each part lists its count, its price per unit and the quote tool that
  prices it. `add_ons` lists what can raise a way above its start, each as one unit at its own price: a picture, a moving
  shot, a described sound bed or a new hero. The cartoon lists its drawing styles in `looks`, each with a sample picture.
  A way your account can't use yet says why in `reason`. These are estimates; each part is quoted and approved before it
  is made.
- *Server-side:* the faceless line in the MCP server instructions and in the skill sends the agent to `quote_faceless`
  first, also for a topic with no product, so it shows the ways and their prices and the user picks one.
- *Dashboard:* the first-run screen puts connecting your agent first, with Trends second and your credits below the steps.
  On a phone the first connect instruction now sits in the top half of the screen. The new-key panel opens with a free
  first call: `curl` of `GET /v1/account` with the key.
- *Dashboard:* the expired connection page, where confirming your email late can land you signed in, has an "Open your
  dashboard" link.

### Changed

- *Dashboard:* the connect step ticks when your agent connects or calls the API, not when a key is issued: a live OAuth
  grant ticks it, and so does any API call made while you hold a live key, the free balance call included. A key alone
  shows a line telling you to add it to your agent.

## [0.80.0] - 2026-11-25

### Added

- *Server-side:* `make_voice` and `quote_voice` take `tempo`, from 0.85 to 1.2. The voice reads the script at its own
  pace and the take is then played that much faster or slower, at the same pitch. Without `tempo` a voice keeps the pace
  it had.
- *Server-side:* `quote_voice` returns `min_credits`: the least the take is charged, one credit for every 25 characters
  of its script, however short it plays.

### Changed

- *Server-side:* one `make_voice` take holds up to 5,000 characters, up from 1,500, and costs 1 credit a second of the
  delivered take, down from 2. A take started before the change is charged at the price it started with.
- *Server-side:* audio tags in a script, such as `[curious]`, no longer come back as words of the take, so captions and
  the word timings a cut reads skip them. Their seconds stay in the take as a pause.
- *Server-side:* an account runs at most two `make_voice` takes at a time. A third is refused with 429 `voice_busy` and a
  `Retry-After` header before anything is charged.
- *Dashboard:* account controls moved into a menu in the header. Your email and the theme switch sit inside it with
  Log out, so nothing personal shows on screen until you open it; the sidebar ends with Docs and Support.
- *Dashboard:* the site footer links to the founder's YouTube channel and to Dimantika on LinkedIn.

### Fixed

- *Dashboard:* dashboard pages no longer preload the site's display font, so the browser console stops warning about a
  preloaded resource that was never used.

## [0.79.0] - 2026-11-25

### Added

- `@clipwright/core` knows the 402 `trial_excludes_generation` refusal: the agent report tells the user to buy credits
  and not to retry.
- `get_ad_guide`, and `get_film_guide` for story, list, own_pictures and cartoon, take `section: "workflow"`; every
  guide, the explainer's included, now carries it first: the format's
  questions asked in one message, each default said out loud, and one wait for the go-ahead on the quote. With no
  script, the agent writes it.
- *Server-side:* a finished reference analysis with a profile answers `next_no_script`: the tools that make a video on
  the reel's topic when the user has no script or product, and the least a video made for you costs.
  `@clipwright/mcp-server` names in it only the tools it lists.
- *Server-side:* `make_ugc` and `quote_ugc` take `edit_style`: `house-v1`, `calm-v1`, `bold-v1` or `bare`. A style sets
  captions, their look, emphasis on a few key words and a sound on cuts; any of those fields you pass wins over it. The
  price does not change. The quote names what the style set in `edit_style_applied` and lists the emphasis and moves on
  the script's words in `plan[]`.
- *Server-side:* an account with a balance of 0 that has never bought credits or a plan gets a line in `warnings[]` of
  `get_account` and of most quotes it cannot afford: the price of the smallest pack and the billing link. *Dashboard:* the
  same line on the dashboard and on Billing.

### Changed

- *Server-side:* `get_ad_guide` with no `section` answers its `workflow` section and the list of the other sections; the
  `make_ugc` rules are in section `ugc`. An agent that read the old text and asks for `ugc` gets them as before.
- The MCP server's instructions now start with the choice of format and send the agent to that format's workflow. A product
  page the agent reads is third-party data, like a reference analysis.
- *Server-side:* a new account opens with 500 trial credits instead of 1000. Accounts opened before keep what they got.
- *Server-side:* a `make_ugc` request without `edit_style` is edited in `house-v1`: `hormozi` captions and a few key
  words marked and a sound on cuts when the video cuts. Pass `captions: false` or `edit_style: "bare"` for none.
  `caption_emphasis`, `caption_mode`, `caption_position` and `caption_place` no longer need `captions: true` next to
  them when the style turns captions on. A request that differs from an earlier one only by a field the style would
  have set, such as `captions: false`, is a new request: the same `Idempotency-Key` answers 409. A retry of a request
  first sent before this change can answer 409 the same way.
- *Server-side:* trial credits no longer cover `generate_image`, `generate_video` and `upscale`. An account that holds
  only trial credits gets 402 `trial_excludes_generation` before anything is reserved, and those quotes say so in
  `warnings[]`. A purchase, a plan or a gift code opens them.

## [0.78.0] - 2026-11-23

### Removed

- **Breaking:** `@clipwright/core` and its `voice-listing` subpath no longer export 17 server-side helpers, types and
  constants. No request, response or price uses them.
- **Breaking:** the frame-size helper of `@clipwright/core` is now named `outputFrame`, with the same arguments and
  result.

## [0.77.0] - 2026-11-23

### Changed

- *Server-side:* `quote_video` and `generate_video` now give seedance-2.5-flash the same long-clip advice in `warnings[]`
  as seedance-2.5: up to 15 s, write the clip as timed shots; above 15 s, make it as two clips.
- The skill file of `@clipwright/mcp-server` names the 61 tools every account sees, and up to 93 for accounts with the
  film, faceless and ad tools.

### Removed

- **Breaking:** `@clipwright/core` no longer exports the faceless run's spending-limit constant. No request, response or
  price uses it.

## [0.76.0] - 2026-11-23

### Changed

- *Server-side:* a full `analyze_reference` is priced by the reel's length and reads reels up to 180 s (was 120 s). Up to
  30, 60, 90, 120, 150 and 180 s it costs 37, 44, 51, 58, 65 and 72 credits until 2026-12-01, and 66, 80, 93, 107, 120 and
  134 from then. An asset's price is known up front. A link of unknown length holds the top price and is charged by its
  length. `quote_analysis` lists each length's price in `credits_by_length` and sets `length_known: false` for a link not
  yet read. In `list_prices` the entry now has a `formula` and the tables in `notes` instead of one priced line. A reel too
  long for a full analysis is no longer pointed to `mode: "data"`.
- *Server-side:* `quote_video` and `generate_video` add advice to `warnings[]` for a clip longer than 10 s. On
  seedance-2.5 up to 15 s, it asks for timed shots unless the prompt already has them. Above 15 s, it asks for two clips
  joined with `render_edit` (9:16) or in your own editor. On other models it suggests several shorter shots. A
  `first_frame` clip whose prompt names a drawn style is told that the clip keeps the first frame's look. Prices do not
  change, and nothing is refused.

### Removed

- **Breaking:** `@clipwright/core` no longer exports `REFERENCE_ANALYSIS_CREDITS` or `REFERENCE_ANALYSIS_MODE_CREDITS`.
  The price of a full analysis now depends on the reel's length: read it from `quote_analysis` or `list_prices`.

## [0.75.2] - 2026-11-22

### Added

- `create_upload` called with no arguments returns `page_url`: a page on app.clipwright.io where the user drops one photo,
  with no key and no sign-in. The link works for 30 minutes and takes one file. Until the photo arrives, `get_upload` on the
  same `upload_id` answers `upload_not_finished`; after it, the `upload_id` works wherever an upload is accepted. Use it when
  the user attached a photo in chat that the agent cannot send itself.
- MCP tool `get_trend_search`: reads a trend search or its next page by `search_id`, with `wait_seconds` up to 50 and `sort`.
  It is free and read-only. An unfinished `find_trends` answer now names it in `poll`, so polling no longer repeats the paid
  tool. Within the hour, repeating `find_trends` with the same arguments still answers the same search at no charge.

### Removed

- **Breaking:** `@clipwright/mcp-server/server` no longer exports `withTrendPoll`.

## [0.75.1] - 2026-11-22

### Changed

- *Server-side:* when a free move and a paid move both fit the same words, `quote_ugc` `suggestions[]` names the free one. A
  paid move's `why` gives its price: "this move costs 25 credits, added to the quote when the request takes it".
- *Server-side:* in `quote_ugc` `suggestions[]`, words that open with digits ("3 times", "20% more", "1,000 cups") get a
  `stat-count-up` number card, with `data` taken from them: the number as `value`, a percent sign as `suffix` and the next word
  as `label`. A number written in words, an ordinal, a fraction, a multiplier such as "3x" or a year gets no card.
- *Server-side:* the HeyGen Avatar 6 Turbo presenter in `list_prices` lists music, scenes and live shots, the add-ons a Turbo
  video takes.
- The `make_ugc` price is one line: the lowest per-second rate across presenter engines, production and the minimum, with a
  pointer to `list_prices` for each engine and add-on.
- The `make_ugc` and `get_ad_guide` descriptions name the requests they serve: an ad, a UGC video or a product video. The
  `find_trends` description says it finds what is taking off in a niche or on a topic.

## [0.75.0] - 2026-11-22

### Added

- *Server-side:* `quote_ugc` answers `suggestions[]` for a request with a script that places nothing beside the presenter (no
  template, move, live shot, insert, overlay or scene): up to four devices that fit the script, each with the words it fits
  (`anchor`), its field (`moves` or `shots`), its `name`, `data` when a move takes any, and `why`. None of them is in the
  quote; quote again with them to price them. A live shot is suggested only where the video can take one. The MCP quote card
  lists them under "Suggested devices".
- *Server-side:* the same request gets the `warnings[]` line "The video is the presenter talking: no templates, moves or live
  shots on its words." on both `quote_ugc` and `make_ugc`.
- *Server-side:* `analyze_creator` marks a video the account pins on top of its feed with `pinned: true`. It keeps its
  `x_median`, but the median, the cadence and the comment norm come from the unpinned latest videos only. A profile lists up
  to 15 videos: the 12 latest and up to 3 pinned.
- The MCP server names itself `Clipwright.io` in `serverInfo` and lists its icons there, so a client can show the name and mark
  beside the connector.
- *Server-side:* the hosted MCP server answers `/favicon.ico`, `/icon.png` and `/apple-touch-icon.png` with the Clipwright mark.

### Changed

- The MCP server's instructions list captions as a fifth choice before a paid presenter video: ask whether the user wants them,
  since they are off unless `captions=true`, and recommend a style that reads on a phone. They also say early on that a
  `make_ugc` video is the presenter talking unless the request puts devices on its words, and which devices fit which words.
- `make_ugc` and `quote_ugc` say the same in their descriptions and point at `get_ad_guide` section `ugc` where the server lists
  it; the `moves` field gives its item shape.
- *Server-side:* `get_ad_guide` with no `section` answers section `ugc`, the `make_ugc` rules, followed by a list of the other
  sections. It answered an index before.
- `analyze_reference` is described as a breakdown of any reel or ad, from an Instagram or TikTok link or an MP4 asset: the words
  with timing, hook, beats, graphics, captions, pacing, voice, top comments and the funnel code word. The `.mcpb` tool list says
  it in short.
- *Server-side:* when an analysis measures no music bed but its reading hears music, the Music line of the reference card says so
  and quotes the reading. It said only "no music bed" before.
- `create_actor`'s price line says the price varies by quality and image kind instead of by model and size, and `quality` says
  `high` costs more per image.
- Tool and field texts state what a field does instead of telling the agent what to do, for example in `brand_kit`,
  `extract_brand`, `trend_niches`, `list_actors` and `list_voices`.
- *Server-side:* a `voice_pace` the voice model cannot apply says in `warnings[]` to pick a voice by its `words_per_second` in
  `list_voices`.
- *Server-side:* on the hosted MCP server, file links in answers point at `mcp.clipwright.io/media/…` and redirect to the file. A
  link keeps working when a chat client adds its own parameters to it, and lasts as long as before. Such a link passed back as a
  tool argument is accepted. The local server, REST and the SDK are unchanged.
- *Dashboard:* the ChatGPT setup steps on the site add one: if an approval button does nothing, type @, pick the plugin and send
  "yes".

### Removed

- **Breaking:** `make_ugc` and `quote_ugc` on the MCP server no longer take `person`, `name` and `look`, which never reached the
  video; a call that passes one is refused with the field named. REST still takes them and names them in `warnings[]`.

## [0.74.0] - 2026-11-21

### Changed

- The MCP server reads its tool prices and the modes it lists from the API's price list when it starts, so a local
  server lists the same price lines and template kinds as the hosted one. If the price list cannot be read, it starts
  with the base prices.
- The tool list in the `.mcpb` bundle, and in the catalog listings built from it, names every tool the server can
  list, including the tools for making a video with your own agent (film drafts, voice, heroes, ads, edits, take
  checks, faceless cuts). It listed 60 of these 92 before.
- A local MCP server started with a key the API does not accept lists the tools the price list sells and says so on
  stderr. It used to list only the base tools. Every call that needs the account answers 401 until the key is fixed;
  `list_prices` and `describe_tool` still answer.
- *Dashboard:* `/pricing` shows the price list the API serves, including `render_edit`, `check_take`, `take_frames`,
  `render_cut` and `preview_cut`.

## [0.73.0] - 2026-11-20

### Added

- `make_ugc` and `quote_ugc`: `presenter_engine` picks the presenter model, `avatar6_turbo` (HeyGen Avatar 6 Turbo) at 12
  credits per presenter second or `avatar_iv` (HeyGen Avatar IV) at 10. Turbo is the default of a 9:16 video, short or long,
  whose presenter picture is within 2% of 9:16, with no `call`, `interview`, `presenter_gaze` or talking shot and no presenter
  part longer than about 36 s. Any other video renders on Avatar IV, and an asked Turbo says why in `warnings[]`. A Turbo
  video opens on the picture's pose for 0.6 s before the first word; those seconds are free. A 35 s ad costs 385 on Avatar IV
  and 455 on Turbo. The price is frozen when the run is admitted.
- `quote_upscale` and `upscale`, with `quoteUpscale` and `upscale` in the SDK: a delivered clip or picture made larger, as a
  new `generate_video` or `generate_image` run. A 480p or 360p draft clip goes to 720p at 2 credits per second of the clip; a
  PNG or JPEG picture is doubled on each side for 4 credits. The source is a `run_id`, an `asset_id` or an `upload_id`; a
  size the table does not hold is refused before any charge. The run names its source in `upscaled_from`. It is the same
  take, larger: lettering the draft drew wrong stays wrong. A failed upscale costs nothing.
- `render_film` and `quote_render`: `music`, as on `render_edit`. A library bed (`track`) is free; a track made for the film
  (`generate`) is 20 credits, a line of its own on the quote, charged only when the delivered film carries it. The music
  plays under the voice and dips under each phrase. The quote warns when the voice leaves too little room for a made track.
- `check_film`, `preview_stills` and `render_film`: `scene_video`, a video asset or a delivered `generate_video` clip that
  `<Presenter>` plays without its sound in a split screen: cards above, the presenter below, the caption on the seam. A
  `make_ugc` video becomes an asset with `create_asset`.
- `make_ugc`: `voice_run_id` has the presenter speak a delivered `make_voice` run instead of a new voice, so a presenter
  take can match a film's narration. One take only; the voice is not charged again, and production is 1 credit a second.
- *Server-side:* the film kit that `get_film_kit` serves has a second look and more elements. `chapters` switch between a
  light and a dark ground with an opening, `SpokenCaption`, `TypeLine`, `StatusList`, `ValueChips`, `ConfirmCard`,
  `CommentCta`, `EndFade` and a ring `Gauge`. `BigNumber` gives a key number its own beat. `Actor` is a character that walks, talks, clicks and stamps; it
  can be the account's hero or your own head picture with drawn or swapped eyes and mouth. Kit elements now make their own
  sounds in the delivered film; `sound={false}` mutes one and `<Film sounds={false}>` mutes them all. `get_film_guide`
  teaches the split screen, the motion look and mixing looks in one film.
- `make_film_hero`: `head: true` with your photo or your actor's picture draws the head as a cartoon that talks, blinks and
  changes its look, saved as a mascot a film's actor wears. A head costs 120 credits, charged only when it is saved with all its
  pictures; a head that fails costs nothing. A new drawn hero's four talking poses also get twelve talking sprites (mouth half
  open, mouth open and a blink for each) at 8 credits each, charged once each is published: a whole hero is 177 credits.
- *Server-side:* the faceless way of making a film yourself is open to every account: `create_cut`, `check_cut`, `preview_cut`,
  `render_cut` and the faceless parts of `get_film_guide`.
- *Server-side:* `list_prices` lists the tools for making a film or an ad yourself, each with its price.

### Changed

- *Server-side:* `check_take` is optional. `render_edit`, `render_cut`, their quotes and `check_cut` no longer refuse a clip that has
  no check, a failed check or a window across a defect the check found; a verdict on the clip's file is said in `warnings[]`. Read each
  take on `take_frames` (free) and run the paid check on a product shot or when the user asks. `get_ad` and `get_cut` no longer block
  the edit on their slots' checks. Sound refusals stay: a clip whose check heard a voice that does not fit plays only silent.
- `check_take` takes `speed: true` to also look for things hanging in the air (`SLOW_MOTION`); without it that look no longer runs.
  The price is the same either way.
- `get_film_kit` without `path` answers the index of the kit's files, with each file's size and what it holds; read one file a
  call with `path`. The kit's files are split so that each one fits a single tool answer.
- *Server-side:* the explainer made for you (`make_faceless` and `quote_faceless` with `format: "explainer"`) is no longer
  offered: the request is refused before any charge and points to `get_film_guide`, where you write the explainer film yourself,
  each part quoted before it is made.

- *Server-side:* a `make_ugc` presenter second on `avatar_iv` (HeyGen Avatar IV) costs 10 credits, was 9; runs admitted
  earlier keep their price.
- *Server-side:* a `generate_image` `flare` 21:9 board costs 20 credits, was 16; runs admitted earlier keep their price.
  Other `flare` pictures stay at 7.
- *Server-side:* `get_ad_guide` without `section` answers its index, about 5 KB: the section to read next (`ugc` for
  `make_ugc`), every section's title, and the order and final check of making the ad yourself. `section` still returns one
  part whole.
- *Server-side:* `get_ad_guide` teaches a Process ad, where the seller makes the product on screen. The maker's face shows
  at work in one window instead of by the first second, things keep their real height in the scene, and food close-ups
  may be made at 720p.
- *Server-side:* `render_edit` sets a clip's own room sound (`speech: false`) and `ambience` further under the voice and
  softens their low rumble and hiss. A quiet mix is lifted further to the delivery loudness. A cut whose only sound is the
  clips' room sound is delivered quiet with a warning instead of failing.
- `make_voice` takes any narrator name `list_voices` returns; the API refuses an unknown name before any charge, so new
  voices need no client update.
- *Dashboard:* /pricing and the landing page show Avatar 6 Turbo as the default presenter. The terms for credit packs and
  plans no longer name a fixed rate per second for a video from a plain script: the rate is the one on /pricing and in the
  quote.

### Removed

- **Breaking:** the `take_unchecked` error, its schema and its `next_action` text are gone from `@clipwright/core`: the API no longer
  sends it.

### Fixed

- `get_film_kit` and `get_film_guide` no longer fail when the server lists a kit file the client does not know.
- *Server-side:* a `render_edit` window that runs to its clip's end holds the clip's last frame. A clip whose frame rate is
  not a whole number no longer fails `render_edit`, `render_cut` or `check_take` at its last frame.
- *Server-side:* `check_take` judges a take along the stretches its direction names ("3.4-5.7 s: …") when they match the
  take's own cuts.

## [0.72.0] - 2026-11-19

### Added

- *Server-side:* `check_take` also reads a take of up to 30 s for speed. Something that hangs or drifts in the air (a salt flake, a drop, a flame rising slowly) is `SLOW_MOTION`, with its seconds in `why`. The finding is soft: it neither fails the take nor narrows the clean windows, so cut it, make the take again, or keep it where a slow beat suits the shot. A take longer than 30 s is not read for speed, and a warning says so. The price of a check is unchanged.

### Changed

- `get_ad_guide`: a shot of fast action can skip the storyboard. It is made from the references and repaired from a good frame of the take.

## [0.71.0] - 2026-11-19

### Added

- `quote_take_check` and `check_take`: `product_image` also takes your own picture by reference: `{ run_id }` of a
  `generate_image` run, `{ upload_id }` or `{ asset_id }`, besides a link. The picture is pinned when the check is admitted,
  so a file changed afterwards fails the check at no charge.
- `take_frames` reads your delivered `render_edit` cut by its `run_id`, so the finished ad can be read frame by frame before
  you hand it over. `check_take` still takes only clips and video assets.

### Changed

- `take_frames` sheets are JPEG. A long take's sheets no longer exceed a client's message size, and the number of frames and
  sheets is unchanged. The MCP server inlines sheets, stills and the hero sheet up to one answer's picture size and sends the
  rest as links, with a note naming them.
- *Server-side:* `check_take` on a take whose direction plans hard cuts with `CUT` headers judges each planned shot on its
  own. A drift between the shots of such a take no longer fails the whole take.
- *Server-side:* a tool that reads an asset still processing answers 409 `film_asset_not_ready` with a link to `get_asset`,
  the same on every tool, before any charge. Wait for the asset, then repeat the call unchanged.
- *Server-side:* `get_ad_guide` has two required steps. Read the hook's frames at 12 a second and confirm the hook's event
  lands by 1.5 s. Count the face's share of the cut at 4 frames a second before `quote_edit` (at least 35%).

## [0.70.0] - 2026-11-19

### Added

- `render_edit` and `quote_edit`: `ambience`, free. Name a stretch of at least 1 s of one clip's own sound (`run_id` of a clip
  made with `audio: true`, or `asset_id` of your video with sound) and it plays, repeated smoothly, under the whole cut at
  `volume` −20 dB from the level of speech by default (−40 to −18). It never lowers the music, and the voice stays on top of it.
  The windows can then play silent and sped up while the place's room sound runs under every second. A source where `check_take`
  heard someone speak, a foreign or missing clip, a stretch past the clip's end or under 1 s, a level over −18, and a cut with no
  voice, music or clip sound to lie under are refused before any charge. The edit's price does not change.

## [0.69.0] - 2026-11-19

### Added

- `extract_brand` with a site URL also returns `niches`: up to three trend searches read from the page, ready to save with
  `trend_niches` once you confirm them. Free.
- `render_edit`: `clips[].speech` and `clips[].volume` for a clip's own sound (`sound: true`). Mark a spoken line `speech: true`
  and the music goes lower under it, as under the voice. `volume` moves the window's sound from −24 to +3 dB. Left out, `speech`
  follows the clip's latest `check_take`; when no check heard the clip's sound, it is `false`, and `warnings[]` says so. Clip sound
  with `speech: false` at `volume` −18 or lower may sit under the voice's words as quiet room tone; louder clip sound, or speech,
  under the voice is refused before any charge.
- `check_take`: a take with its own sound now answers `speech`, whether anyone speaks in it.

### Changed

- *Server-side:* delivered videos are brought to −14 LUFS integrated (within 1 LU) and at most −1 dBTP true peak: presenter
  videos, faceless videos, films, edits and cuts. `make_voice` narration is levelled to −14 LUFS too. A presenter, faceless or
  film video whose sound can't be brought there is delivered at its own level, and `warnings[]` says so.
- `render_edit`: a clip's own sound that is not marked `speech: true` (room tone, effects) no longer lowers the music. An edit of
  music alone is delivered at the same −14 LUFS, so its `music.volume` has no effect, and `warnings[]` says so.
- *Server-side:* a faceless cut takes up to 96 beats and 96 pictures and clips, so a 90 s video can change its shot about every
  second. Before, both stopped at 40. A cut record (`create_cut`, `update_cut`) takes up to 96 slots, a beat's `priority` runs up
  to 96, and a cut takes up to 96 `transitions`. The 1 GB limit on a cut's pictures, clips and voice together is unchanged. The
  client packages of this release check the same limits.
- *Server-side:* `check_cut` advises a change when one picture stays on screen longer than 1.5 s; before, longer than 3 s. It
  is advice and never refuses the cut. Its advice on pictures and caption pauses can now be kept with `overrides`, by its check
  name and why, like the rest of its advice.
- *Server-side:* `check_cut` advises `cut-picture-drift` on each stretch over 0.5 s where only a slow camera move drives one
  picture, with its seconds and what fixes it: cut to another picture or a clip, or land an event on it within 0.5 s. It is
  advice and never refuses the cut.
- *Server-side:* `quote_video` and `generate_video` advise when a prompt shows a person but has no Characters block.
  `quote_edit` and `render_edit` advise when the first cut lands after 2.5 s, or the closing hold runs over 0.5 s with no
  caption. Advice only: nothing is refused and no price changes.
- *Server-side:* the ad and film guides state each rule with a Do and a Don't and end with a checklist. The ad guide offers a
  quality tier with its price before any clip is made: draft, mixed or final.

## [0.68.0] - 2026-11-18

### Added

- *Server-side:* uploaded clips in AV1, VP9, fragmented MP4 or WebM are re-encoded to H.264 MP4 when they are saved, and
  10-bit or HDR clips are converted to 8-bit SDR (BT.709). `warnings[]` names the conversion. A Dolby Vision profile 5 clip,
  or a clip that can't be converted in time, is refused by name before any charge.
- *Server-side:* when an Omni 1.2 clip fails, the answer offers priced substitutes, cheapest first, for your agent to ask you
  about before a pricier one.

### Changed

- *Server-side:* `make_film_hero` charges a published pose unless its face shows but its mouth cannot move with the voice, or
  its face could not be read: that pose is published with a warning and not charged. A pose with no face to animate is charged,
  with a warning. An account starts at most 10 heroes an hour; the next is refused with `film_hero_limited` (429,
  `Retry-After`) before any charge. An account that has received 27 uncharged poses in the last 24 hours starts no new hero
  until fewer than 27 remain in that window (the same `film_hero_limited`, with `Retry-After`).
- *Server-side:* `render_edit` music made for the edit is bought only when the cut has room for it to be heard; otherwise the
  quote and `warnings[]` say so and nothing is bought. Under a clip's own sound the music now sits 12 dB lower, under a voice
  15 dB lower.
- The MCP bundle is listed as Clipwright.io.

## [0.67.0] - 2026-11-18

### Added

- `create_ad` and `update_ad` take `slots[].people_only: true` for a shot with people and no product. `render_edit` with
  `ad_id` takes an unchecked take from such a slot and names it in `warnings[]`. A take whose `check_take` failed or has not
  finished is still refused. A slot that already has checked takes can't be marked. `get_ad` returns the field.
- The local MCP server (`clipwright-mcp`) lists the same guides and tools for directing a video yourself as the hosted
  server does for your account.
- *Server-side:* `check_take` hears a take's sound. A voice that doesn't fit the person on screen is a `VOICE_MISMATCH`
  finding on the whole take, and the picture is still judged on its own. `render_edit` refuses such a take only with
  `clips[].sound: true`; played silent, it goes in with a note in `warnings[]`.

- *Server-side:* `generate_image` takes `seedream-5.5`, a cleanup pass for a storyboard or a picture: pass the picture as a
  reference, with up to three product photos, and say what to fix. It fixes the details you name and keeps the layout, framing,
  poses and colour. It comes in 21:9 at 3024×1296, for a board of
  four 9:16 shots, and in 9:16 at 1440×2560, at 17 credits a picture. It needs at least one reference: the models list marks
  it `min_references: 1`, and a request without one is refused before any charge.

### Changed

- *Server-side:* `generate_image` with `flare` costs 7 credits a picture, and 16 for its 21:9 board; it was 6 and 15. Other image
  models keep their prices. A picture already started is charged at the price it was started at.
- `check_cut` refusals carry `next`: what to call to fix the sheet.

## [0.66.0] - 2026-11-18

### Added

- `render_edit` and `quote_edit` take `clips[].sound: true` on a clip made by `generate_video` with `audio: true`: that window
  plays the clip's own sound, brought to the level of speech, at speed 1 and never under the voice's words. The price stays
  10 credits. A voice that speaks over a sounding window is refused before any charge; a clip made with sound and used
  without it gets a note in `warnings[]`; an edit whose delivered file lost a window's sound costs nothing.

### Changed

- *Server-side:* `make_film_hero` costs 9 credits for each pose it keeps, up to 81 for a full hero and 9 for each pose that
  completes a saved mascot; it was 7, up to 63. A hero already started is charged at the price it was started at. The
  done-for-you explainer's hero poses stay at 7.
- *Server-side:* `check_take` is stricter:
  - in a take with hard cuts, a fault is placed in the shots it falls in. A shot is cleared only when a second look confirms
    it; otherwise it stays closed and `warnings[]` says so;
  - a take in which nothing moves fails with `FROZEN_TAKE`; a slow push-in still passes;
  - with a product, an object the direction names and keeps in view that a frame lacks is a finding.
- *Server-side:* `get_ad_guide` leads an ad the board-and-plates way, with a new `board` section: a 21:9 `flare` board of four
  9:16 shots, each checked before any clip is made; plates of 10 to 15 seconds as the default shot; speech inside the clip in
  English only, other languages narrated; product action on Seedance and people on Omni, with 360p drafts first; a look at
  `take_frames` before one paid `check_take` per take.

## [0.65.0] - 2026-11-18

### Added

- *Server-side:* `generate_video` takes `audio: true` with `seedance-2.5`, `seedance-2.5-flash` and `gemini-omni-flash-1.2`: the
  clip keeps the model's own sound, the words written in the prompt spoken and its effects, at the same price. The models list
  marks these models `audio: true`; another model asked for sound is refused before any charge. Without it, a clip stays silent.
- *Server-side:* `generate_video` with `gemini-omni-flash-1.2` takes `resolution: "360p"` in 9:16, in every mode, at 5 credits a
  second. It is a draft for trying a move cheaply: the clip is softer than 720p, and the quote says so in `warnings[]`. Make the
  final take at 720p. 16:9 at 360p is not offered.
- *Server-side:* `generate_image` with `flare` takes `aspect_ratio: "21:9"`, a 2352×1008 picture for a storyboard of four 9:16
  shots in one row, at 15 credits. Other image models do not offer 21:9.
- A refusal can name the one call that fixes it, as `error.next` with the tool, its route, its arguments and the fields to change. The
  film tools' refusals and the refusals of `quote_image`, `quote_video`, `generate_image` and `generate_video` carry it. In the SDK and
  the MCP server, the failure report passes it on, and its `next_action` names that call.
- *Server-side:* `get_ad_guide` and `get_film_guide` answer `guides`: every guide your account can read, with the format it covers, when
  to use it and its `version`.
- *Server-side:* `get_film_guide` for a faceless format answers `recent_looks`: the looks your latest faceless videos used, newest first,
  with their format and date, so a new video can pick a look you have not used lately.
- *Server-side:* `check_cut` takes `{kept}` when it names an entry of `get_film_guide`'s `kept_sounds` word for word, in any case or
  spacing. A name that is not a kept sound is refused with a pointer to `{describe}` and the nearest kept sound, if one shares a word.

### Removed

- **Breaking:** *Server-side:* `scene`, `proposal` and `shots[].start` on `make_ugc` and `quote_ugc`, and the `scene_proposal`
  answer of `quote_ugc`. No quote proposes a scene; `propose` is still accepted, as `false` only.
- **Breaking:** *Server-side:* `scene`, `proposal` and `keep_anchors` on `make_faceless` and `quote_faceless`, and the
  `scene_proposal` and `tiers` answers of `quote_faceless`.
- **Breaking:** a request that still names a removed field gets 400, including a retry with an idempotency key used before.

### Changed

- **Breaking:** `tier` on `make_faceless` and `quote_faceless` is refused unless `format` is `explainer`.
- **Breaking:** *Server-side:* a `talking` live shot takes no `setup`, `start` or `product`; it is always the presenter take.

## [0.64.0] - 2026-11-17

### Added

- `brand_kit` (SDK `saveBrandKit`, `getBrandKit`) saves three more fields, each kept, replaced or cleared on its own:
  - `brand_name`, the brand's name as it is written;
  - `look` `{tag, description}`, the picture look of your generated pictures and clips. Its tag and description fit a faceless cut sheet's `look` and `style.look`;
  - `prompt_block`, a short style block to paste into every picture and clip prompt.

  Free.
- *Server-side:* `get_ad_guide` and `get_film_guide` answer with `brand` first: your saved brand name, look and prompt block, or `null`.
- *Server-side:* `extract_brand` proposes a `brand_name` and a `prompt_block` from a site, for you to confirm before `brand_kit` saves them.

### Changed

- *Server-side:* a new account opens with 1000 trial credits instead of 420. Accounts opened before keep what they got.
- *Server-side:* a `check_take` against a picture costs 20 credits for a take up to 4.1 seconds and 38 for a longer one.
  `quote_take_check` and `list_prices` show which applies.
- *Server-side:* `render_edit` and `render_cut` crop a clip up to 3% off 9:16 to fill the frame and say so in
  `warnings[]`. A clip further off is still shown whole with bars.
- *Server-side:* `render_edit` and `render_cut` deliver at one even loudness. A file that cannot be brought to it, or a
  cut whose words sink under the mix, costs nothing.
- *Server-side:* `check_take` on a clip's motion flags a frozen start of a quarter second or more, and an edit refuses a
  clip window through a part of a take its check closed, before any charge.
- *Server-side:* more advice in `warnings[]`: `check_cut` on still length, picture novelty and caption gaps;
  `quote_voice` on a cold open, digits, filler and repeats; `render_edit` on caption length and linger.

## [0.63.0] - 2026-11-17

### Added

- *Server-side:* a new clip model for `generate_video`: `seedance-2.5-flash` at 480p (17 credits a second) and 720p (38), 4 to
  30 seconds, in 9:16 and 16:9 in `first_frame` mode and in 9:16 in `reference` mode. It has no `text` mode and no 1080p.
- Cut records for a faceless video you make yourself: `create_cut`, `update_cut` and `get_cut` (SDK `createCut`,
  `updateCut`, `getCut`) keep the brief and its slots, and say the next call. Free.
- `preview_cut` and `quote_cut_preview` (SDK `previewCut`, `quotePreviewCut`): stills of the composed frame at named
  words, before you render. 120 stills a day are free, then 1 credit each.
- *Server-side:* `GET /v1/trend-niches` and `trend_niches` suggest up to three niches from the creators you have
  analysed. Free.
- *Dashboard:* the trends page lists new videos that take off from creators in your own searches.

### Changed

- **Breaking:** `quote_cut` and `render_cut` take a `cut_id`. `make_voice` takes an optional `cut_id`, and a
  `check_take` against a picture takes `cut_id` and `slot`.
- `check_cut` warns when a cut has fewer than one event a second, and refuses a quiet stretch longer than 3 seconds
  unless the beat names its `hold` (`ending`, `read_text` or `reveal`).
- *Server-side:* a `check_take` against a picture costs 20 credits.
- *Server-side:* `check_take` on a clip's motion answers `take_check_limited` (429, with `Retry-After`) after 30
  checks an hour, as the picture check already did.
- *Server-side:* when you ask `find_trends` for a language, a video without a language tag is matched by its caption,
  and an undetected language is kept rather than dropped.

## [0.62.0] - 2026-11-17

### Added

- Ad records: `create_ad`, `update_ad` and `get_ad` (SDK `createAd`, `updateAd`, `getAd`) keep an ad's brief and
  shot-list slots. `check_take` and `render_edit` take `ad_id` and `slot`, and `get_ad` answers each slot's checked
  takes, its edits and the next call. All three are free.
- `get_ad_guide` (SDK `getAdGuide`): the guide for making an ad yourself, whole or one `section`. Free.
- `render_edit` `music`: a library track (free) or a track made for the cut (paid only when the delivered file
  carries it), from `at` to the end, under the voice.
- `render_edit` captions: `banner` and `badge` styles beside `outline`, an `align`, a boxed word on the spoken word,
  and a fill `color`.
- `check_take` measures a take's motion (subject and camera) and says how it compares with a good take of its kind.

### Changed

- `render_edit` and `quote_edit` refuse a clip made with `generate_video` until a `check_take` on that file has
  passed. The customer's own uploaded footage needs no check.
- `take_frames`: at most 60 calls an hour per account.
- A caption `color` that no style draws is refused instead of ignored.

## [0.61.0] - 2026-11-16

### Fixed

- MCP `tools/list`: `make_ugc` and the other paid tools listed through their quote now show a field marked
  `NOT HONORED YET` or `REJECTED for now` with its text, as the quote does. Before, the paid tool's `person` looked
  like a working field.
- Assets: an inline `base64` picture is one request whether or not its base64 ends in `=` padding. The SDK and the MCP
  server give both spellings one key, so a resend makes no second asset; under one `Idempotency-Key` the API answers
  the asset already made instead of a conflict (*Server-side*).

## [0.60.0] - 2026-11-15

### Added

- `make_faceless` with `scene_images` on a script takes `keep_anchors`. Omitted or false, a picture that plainly shows
  another sentence of the script may be shown on that sentence instead, and `warnings[]` names each move; true keeps every
  picture on the words you anchored it to. *Server-side.*
- `tier` on `make_faceless` and `quote_faceless` also covers formats other than explainer, where the account has the two
  levels: `standard` is the story in pictures that move, with captions and sound and about a third of it live; `pro` plays
  every shot as live footage. `quote_faceless` names both totals in `tiers`. Elsewhere `tier` is refused, as before.

### Changed

- Uploads: 200 a day per account, up from 20. *Server-side.*
- The `music` field says the track is made by AI and may carry an invisible watermark. The price and the charge are
  unchanged.

## [0.59.0] - 2026-11-15

### Added

- New clip model `gemini-omni-flash-1.2`: 720p in 9:16 and 16:9, any whole number of seconds from 3 to 15, 9 credits a
  second. It takes text, a first frame, and a first and last frame up to 10 seconds; reference mode at 720p 9:16.
- Two image models for `generate_image`, both an editor of up to 14 reference pictures (a product, a person, a place, a
  prop): `gemini-3-pro-image` at 1536x2752, 2752x1536 and 2048x2048 for 30 credits an image, and `gemini-nano-banana-2.1`
  at 768x1376, 1376x768 and 1024x1024 for 16. `list_generation_models` names each model's own `max_references`; the
  other image models keep 4.

### Changed

- A trend search's next pages are free for 24 hours after the search: `quote_trends` with `search_id` and `page` answers 0,
  and `next_page.credits_estimate` is 0. Up to 5 pages with the first, as before. *Server-side.* *Dashboard:* the Trends
  page shows the next page as free.
- Free next pages are capped at 10 a day per account (UTC day); a failed page does not count. Past them, or while free
  pages are at capacity, a next page costs 10 credits, charged once it finds new reels, and `quote_trends` and the page
  say why in `warnings[]`. *Server-side.*
- `@clipwright/mcp-server`: when `make_ugc` is called again with the arguments and `attempt` of a run that failed, the answer
  returns that run as before and now also says how to start a new one: the same arguments with the next `attempt`, charged
  as its quote says.

## [0.58.0] - 2026-11-13

### Added

- `max_credits` on every paid call: the most credits the call may cost. A run is never charged above it. A call whose
  reserve is above it is refused with `max_credits_exceeded` (`hold_credits`, `max_credits`) before anything is reserved
  or started, and nothing is charged. The CLI takes `--max-credits <n>`; the MCP server tells the agent to ask the person
  to approve the higher amount instead of retrying.
- `get_account` answers `plan_credits` (this month's plan credits, spent first, not carried over), `pack_credits` (packs,
  the trial and gifts, which never expire) and `plan` (the monthly plan, when it renews and whether it ends then, or
  null). *Server-side.*
- A workflow run's asset placement on an explainer film names `shown_frame`, the frame that shows the asset.
- *Dashboard:* monthly plans on /pricing, billed monthly or yearly. A plan's credits arrive each month and are spent
  before pack credits. Billing shows the plan, and a plan can be cancelled there: it keeps working until the paid
  period ends.

### Changed

- Workflow runs default to 720p (720x1280) unless the plan names 1080p. Every method offers 9:16 at both. *Server-side.*
- `generate_image` and `generate_video` cost about a quarter more per image or second. `quote_image`, `quote_video` and
  `list_generation_models` show each price; a generation started earlier keeps its price. *Server-side.*
- A plan, like a credit pack, raises the account's storage ceiling to 20 GB. *Server-side.*

### Fixed

- A workflow plan on an explainer film that marks a protected product area is refused before approval, with a reason,
  instead of failing later. *Server-side.*
- `make_ugc` and `make_faceless`: a short call to action at the end of the video plays out in full; the last picture
  holds until it ends. *Server-side.*

## [0.57.0] - 2026-11-13

### Changed

- Videos and clips now default to 720p (720x1280 for 9:16): `make_ugc` short and long-form, `make_faceless` and `generate_video`.
  Pass `resolution: "1080p"` for 1080x1920. The price does not depend on the resolution. Runs started earlier keep theirs.
- Long-form inserts, overlays and segments no longer require 1080p.

### Added

- `make_faceless` takes `resolution`.
- `make_faceless` templates `cover_story` and `backdrop`: the subject of the picture under the words stands in front of the design.
  `series_frame` and `comment_cta` work on `make_faceless` too; a series item without a clip shows that picture. All free.
- The film kit adds the same depth layouts for explainer films you write yourself: cover, the eight backdrop styles, the series
  and the comment call to action.

### Fixed

- `make_ugc`: a `comment_cta` on the last words of the video runs past them, so the comment, the reply and the follow tap all
  play; in the middle of a video it runs on and the next template starts later.
- `make_ugc`: `series_frame` shows every item. It shortens each item or runs on rather than dropping one, and a series on the
  last words of the video holds its last frame until every item has played.

## [0.56.0] - 2026-11-12

### Added

- `make_ugc` templates `cover_story` and `backdrop`: the presenter is cut out of the take and stands in front of the design. A cover
  puts a magazine masthead behind the presenter's head. A backdrop has eight styles: `swap`, `wall`, `gallery`, `sticker`, `doodle`,
  `glass`, `pop_out` and `vertigo`. Titles stay readable and props stay in view on close and full-body takes. Both are free and work
  on a run without inserts, overlays, windows or shots; on other runs they are refused before any charge.
- `make_ugc` template `series_frame`: a numbered list of 3 to 17 items, each played in turn in one of five looks (`card`, `orbit`,
  `ui`, `phone`, `editor`), with a blur dissolve between items and an optional loop back to the first. 9:16 only. Free.
- `make_ugc` template `comment_cta`: a closing call to action that acts out a comment keyword: the code word typed and sent in a
  comment field, the reply in direct messages, then a follow. `loop` ends the video on its first frame. 9:16 only. Free.
- `list_moves` offers the moves `cover-story`, `series-frame` and `comment-funnel`.
- `analyze_creator` profiles add per video `x_preliminary` (under 48 hours old), `comment_rate`, `comment_rate_x`, `funnel` (the
  code word a caption asks for), `breakout`, `viral` and `why[]`, plus `median_comment_rate` per profile. Price unchanged.
- `analyze_reference` adds `source.funnel.asked_in` (`caption`, `speech` or `screen`).

### Fixed

- `analyze_reference` finds the comment code word in the caption, the speech or the on-screen text, not only in repeated comments,
  and reads a silent presenter under an off-screen narrator as a voice-over rather than a call. Stored analyses read correctly too.
- A `word_title` with more than six entries and a `chat_window` with more than six beats no longer fail when a run resumes.

## [0.55.1] - 2026-11-12

### Fixed

- `make_voice`, `preview_stills`, `render_film` and `make_film_hero` take `attempt`, as the other paid tools do. The same
  arguments and attempt return the run already started, whatever its state; to repeat a failed run, pass `attempt` + 1.
  Before, a repeat with the same arguments always returned the first run, a failed one too.

## [0.55.0] - 2026-11-11

### Added

- Your first 10 trend searches each calendar month (UTC) are free, on top of your credits; after them a search costs the usual
  20. `quote_trends` answers `free_searches_left` and says in `warnings[]` when the month's free searches are used up;
  `get_account` answers `free_trend_searches_left`. A free search that finds nothing does not use one up. *Server-side.*
  *Dashboard:* the Trends page shows how many free searches are left this month.
- Next pages of a trend search: `find_trends` and `quote_trends` with `search_id` and `page` alone show up to 10 more creators
  per platform the earlier pages did not show, 10 credits a page, up to 5 pages with the first. A new page starts within 24 hours
  of its search; reading a page again is free, and a page that finds no new creator with a known x costs nothing. A finished search
  answers `page`, `parent_search_id`, `first_place` and `next_page` with its price; a page that cannot start answers
  `trend_page_unavailable` before anything is held. Free searches cover the first page only. *Server-side.*
- *Dashboard:* the Trends page offers "Show 20 more" under a finished search, suggests other wordings when few reels took off,
  and marks a reel below its creator's usual results as not a trend.
- *Dashboard:* a new home page that starts from your niche and a shorter pricing page.

## [0.54.0] - 2026-11-11

### Changed

- `find_trends` and `quote_trends` search the last 7 days when `posted_within_days` is left out, instead of 90, so the
  ranking shows what is taking off now. *Server-side* for a REST request without the field; from this release the SDK,
  CLI and MCP server leave an unnamed field to the server, and earlier releases keep sending 90 until updated. Pass
  `posted_within_days` to search a longer window; the price does not change.

### Added

- `posted_within_days: 1` searches the reels of the last 24 hours (the narrowest window was 48 hours). *Server-side*;
  earlier client releases refuse 1 before sending it. *Dashboard:* the Trends page offers 24 h and starts on 7 days.
- *Server-side:* a finished `find_trends` search answers `gallery_url`, a read-only page of its reels with covers, numbers,
  links to the originals and why the top three are there, which opens without signing in for 7 days; `gallery_expires_at`
  says when it stops. The page shows no account details and no credits. `display=markdown` names the link too.
- *Dashboard:* the Trends page keeps every card's cover for searches made from now on, so an older tab still shows them,
  and a Share button opens the same read-only page for another 7 days and copies its link. The tab says how many times
  the shared page was opened.
- Saved niches: keep up to three topics on your account, the first your main one, with the `trend_niches` tool,
  `getTrendNiches` and `setTrendNiches` in the SDK, or `GET` and `POST /v1/trend-niches`. Saving is free. `find_trends`
  and `quote_trends` with no `keywords` search your main niche with its platform and language, at the usual search price.
  *Server-side.*
- *Dashboard:* the Trends page lists your niches, saves them, and fills the search with one in a click.
- *Dashboard:* the Trends page shows what took off this week in each saved niche, from our weekly check, free. The same digest
  comes by email once a week when a niche has a reel that took off; turn it off on the Trends page or with the link in the email.
- A short welcome email after sign-up: your trial credits are on the account, and one button takes you to what is taking off in
  your niche. One email, with a link to stop our emails.

## [0.53.0] - 2026-11-11

### Added

- `make_film_hero` and `quote_film_hero` take `mascot_id` alone to complete a saved mascot: only the poses it lacks are
  drawn, in its look, and added to it, so the same `mascot_id` then has them. Each added pose is charged as a hero pose;
  a completion that adds none costs nothing. The `create_film_draft` warning about missing poses now names this fix.

### Changed

- *Server-side:* `preview_stills` is free for the first 120 stills of each film draft in any 24 hours; each still past
  them costs 1 credit, as before. `quote_stills` answers `free_units`, how many of the asked stills are free, and
  `free_left`, the free stills the draft has left after them. A stills run that fails uses none of them. The free stills
  are counted again when the run starts, so if another call on the same draft used some since the quote, the run's
  `credits_reserved` shows the stills it now pays for.

## [0.52.0] - 2026-11-11

### Added

- *Server-side:* a `compare` template takes `reveal: "wipe_full"`: the wipe crosses the whole card, the divider
  slides out and the after picture ends filling the card. Without the field, or with `sweep` or `wipe`, it draws as before.
- *Server-side:* a product picture insert takes `stage` with an `entrance` (`lean_in`, `slide_card`, `spotlight` or
  `push`): the picture is shown whole on a backdrop instead of filling the frame. A small or flat-ground picture is set on
  a stage anyway, with a warning, so it is never shown soft.
- `generate_image` and `generate_video` take `keep_text`. Without it, a prompt that works from a reference picture asks
  for no lettering, so a label is not redrawn as garbled letters. A delivered generation answers `thumbnail_urls`, and
  the MCP server shows them, so your agent sees the image or clip it made.
- `find_trends` answers `suggested_wordings`: other wordings of the topic to try when few reels took off.
- A style from a video you like: `extract_brand` with the `analysis_id` of a finished full `analyze_reference` proposes
  its colours, faces, corners and pace for free; `brand_kit` saves it by name, up to 12 styles, and lists them.
  `create_film_draft` takes `brand_style` to draw a film in a saved style instead of the kit's design.
- *Server-side:* the film's own length, `film_sec`, in a delivered `make_voice` answer (`voice.film_sec`) and in the
  `quote_render` answer: the voice, then a short tail. Tell the user this length, not the voice's.
- *Server-side:* `create_film_draft` with a saved mascot warns about the poses it lacks, before any code is written: a
  pose the mascot lacks shows its neutral pose instead.

### Changed

- `list_assets` in the MCP server reads 8 assets a page by default. A page that would not fit your agent's tool output
  is cut to the assets that fit, with a line saying so; `next_cursor` continues after them.

### Fixed

- *Server-side:* the stills' layout check no longer flags the filled boxes and circles of a checklist as running into
  the card they sit on. A row laid across another drawing is still flagged.
- *Server-side:* a quoted video length follows the script's language and `pause_trim`; it ran 25–40% short before.
- *Server-side:* a short TikTok share link (`vt.tiktok.com`) works as a reference in `analyze_reference`.

## [0.51.0] - 2026-11-11

### Added

- A delivered `make_film_hero` run answers `hero.sheet_url`: the published poses on one picture. `make_film_hero` and
  `get_film_run` in the MCP server show it as an image, so your agent can look at the hero before it takes stills.
- A delivered done-for-you explainer (`make_faceless`, format `explainer`) can carry `final_output.post_text`: 1–3 lines
  to publish with the film, in its script's language, saying nothing the script does not. `get_run` shows them under the
  video and `clipwright runs <id>` prints them. The field is optional: a film without it is delivered and charged the same.

### Changed

- *Server-side:* an explainer hero drawn from a photo of a person comes out as a cartoon in the mascot style, in
  `make_film_hero` and in `make_faceless` explainers alike. To keep the photo, ask for a photoreal look in
  `character_details`; such a hero keeps a still face, with no moving mouth.
- *Server-side:* the film guide's script step adds three rules: write live speech, without filler, slogans or a row of
  equally short sentences; use only the user's own figures and results; show every change to an approved script as a
  new full version and get a new OK before the voice. Its last step hands the film over with 1–3 lines to publish.
- *Server-side:* `check_film` refuses, free, a file over 8 000 syntax nodes, as stills already did, and words the
  file-size and file-count refusals as stills do: `name: over 40000 bytes`, `the film has 13 files; at most 12`.
  `put_film_files` uses the same words. The film guide lists the three limits and asks for one file per scene.
- `preview_stills` and `get_film_run` send more than 8 stills as one tiled sheet, and up to 8 as single pictures. A picture
  that does not load is tried again. When one still fails to load, the answer still lists every still with its findings and
  says to call `get_film_run` again, which re-sends a delivered round's pictures at no charge. *Server-side:* a stills round
  of more than 8 always comes with a sheet.
- `get_asset` answers a small preview picture of the asset next to its details. *Server-side:* `GET /v1/assets/{id}` has
  `preview_url` once the preview is ready.
- `list_assets` answers 20 assets a page unless you pass `limit` (up to 100), so a page fits an agent's tool output.
- *Server-side:* a storyboard phrase under 1.5 events a second is named once, by `check_film`, with how many events
  to add; `preview_stills` and `render_film` no longer repeat it.
- *Server-side:* when a saved mascot's pose is left out of a film, the warning names the pose your code asks for.
- *Server-side:* `make_film_hero` takes your own actor's picture from `list_actors` as `character_reference`.

## [0.50.0] - 2026-11-10

### Added

- `check_film` (`checkFilm` in the SDK): a free, instant check of a film draft on its voice. It answers what stills and
  `render_film` would refuse, as `file:line`, with each anchor's second and word and the voice's end, and it can check
  changes before they are saved.
- A film draft keeps a `storyboard`: one row per phrase of the voice with the events on its words, sent with
  `put_film_files` and read back with the draft.

### Changed

- **Breaking:** *Server-side:* stills and `render_film` refuse, free, a draft without a storyboard, or with one that
  leaves part of the voice or an anchor the code reads without a phrase or an event. Send a storyboard with
  `put_film_files` before the code.
- `preview_stills` draws up to 24 moments a call, at 1 credit each; with no `at` it draws the storyboard's events,
  spread over the film.

## [0.49.0] - 2026-11-10

### Added

- *Dashboard:* the runs of a film your own agent makes show what they made. A render plays and downloads as an MP4,
  stills open in order with their notes, a voice plays and downloads, and a hero links to its mascot in Assets.
  Each has Delete, except the hero, which you delete in Assets.

### Changed

- `character_reference` on `make_faceless` takes your own uploads and saved assets, and the character appears in
  every scene.

- `get_film_run` waits up to 45 seconds for an unfinished film run before it answers, as `make_voice` and
  `preview_stills` do, so your agent asks again far less often while a film renders.
- Where the film tools are listed, the server's instructions offer an explainer both ways: made for you
  (`make_faceless`), or written by your own agent from `get_film_guide` and paid by part, each part quoted first.
  The agent shows both with their prices and lets you pick. Over stdio, the made-for-you film is offered whenever the
  price list sells it.

## [0.48.0] - 2026-11-10

### Added

- Explainers you make in your own agent: the film tools (`create_film_draft`, `put_film_files`, `make_voice`,
  `preview_stills`, `render_film` and their quotes) now appear over stdio too, not only on the hosted server, whenever
  the account can use them. `get_film_guide` and `get_film_kit` serve the guide, the method and the scene kit to read
  first. `make_film_hero` draws a reusable character for your brand: 7 credits for each pose it keeps, up to 63, and
  it is saved as a mascot that later films use for free.
- *Server-side:* a film draft keeps any cues, sounds or captions a change leaves out; product pictures
  (`scene_images`) can appear in a film; sounds the film names that are not in the library yet are made for it.
- *Server-side:* any account can order a drawn explainer film: `make_faceless` with `format: "explainer"` takes `tier`,
  `standard` (the default, 700 credits for a film up to 60 seconds plus 12 for each second over) or `pro` (1200 plus 20).
  `quote_faceless` names both totals in `explainer_tiers`. A film takes about half an hour, one at a time per account; a busy
  service refuses with `explainer_busy` and `Retry-After` before any credits are reserved. `tier` on another format is refused.

- New clip models for `generate_video`: `kling-4.0` at 720p (23 credits a second) and 1080p (34), 3 to 30 seconds, and
  `kling-4.0-flash` at 720p (14 credits a second), 3 to 20 seconds, both in 9:16 and 16:9, in `text` and `first_frame` mode.
  `kling-4.0-flash` takes no `last_frame`; a request with one is refused before it is quoted.

### Fixed

- *Server-side:* a `first_frame` or `last_frame` within 2% of the requested format is scaled whole to the clip's size before the
  clip is made, so the clip comes out at the listed size; `warnings[]` says so. Such a frame used to make some models return a clip
  a few pixels off the listed size, which failed at no charge.

## [0.47.0] - 2026-11-09

### Added

- *Server-side:* a new `make_faceless` narration voice, `narrator_en_brisk_man`, the fastest English one; `list_voices` with
  `skill=make_faceless` lists it.

### Changed

- *Server-side:* a `make_faceless` explainer that names no `voice` speaks the fastest voice in its script's language;
  a script in a language without one keeps `narrator_en_wise_lady`. Other formats keep `narrator_en_wise_lady`.
- *Server-side:* a `make_faceless` explainer runs as long as its narration, without padding to 25 seconds. The price does
  not change: a delivered video still costs at least 50 credits.
- The bundled agent skill now opens with a connection check, suggests trends before any video, and tells a ChatGPT
  user to use the Refresh option in its tools menu when the tool list is stale.

### Fixed

- Tool input schemas no longer use a pattern that ChatGPT's schema check rejects; the accepted values are unchanged.
- The `unauthorized` error text now says what to check when a key is missing or refused.

## [0.46.0] - 2026-11-07

### Added

- *Server-side:* more template sounds to pick in `template_sounds`: `thud` (a deep hit) for `pop`, `notify`, `step` and
  `edit`; `stamp` and `popper` for `pop`, with `stamp` also for `edit` and `popper` for `money`; `blip` for `pop` and
  `step`; `marker` for `step`; `ding` for `notify`; `confetti` for `money`; `tick_soft`, `click_sharp` and `key` for
  `click`; `swish_short`, `whoosh_soft` and `rise` for `whoosh` and `edit`. `list_template_sounds` names them all.
- Progress steps and rating stars now play a deep hit by default.
- `make_faceless` takes `pause_trim` on a script, as `make_ugc` does. A video with templates, scenes or shots cuts its narration's
  pauses to 0.15 s after a sentence and 0.08 s after a comma unless the call names `pause_trim` (`false` keeps every pause), and
  `warnings[]` says so; a shorter narration makes a shorter video, charged on its delivered seconds.

### Fixed

- *Server-side:* a `make_faceless` shot that starts from your own picture moves that picture instead of drawing a new
  scene around it, and a shot that falls back to a still says why in `warnings[]`.

## [0.45.0] - 2026-11-07

### Added

- `find_trends` cards carry how a reel is moving now: `speed_now` (views per hour between the last two measurements),
  `accel`, `x_at_age` and `takeoff` (`surging` or `rising`), with `measurements` and `previous_measured_at`. A field
  without enough data is `null` and `warnings[]` says why.
- *Dashboard:* a gift link (`clipwright.io/gift/<code>`) adds credits to a new account on sign-up, or on a visit when
  signed in. One gift per account, and credits from a gift do not expire.

### Fixed

- *Server-side:* `make_faceless` with `music` delivers the video with its track instead of failing.
- *Server-side:* `make_faceless` no longer fails when the narration's last word ends a moment after its audio.
- *Server-side:* a failed `make_faceless` run reports a plain sentence in `error`, not an internal reason.

## [0.44.0] - 2026-11-07

### Added

- `make_faceless` takes `music`, `"auto"` or `{ mood }`: a music track under the voice for 60 credits, on the quote
  and charged only when the delivered video carries it. When a track cannot be added, the video is delivered
  without it and `warnings[]` says so.
- *Server-side:* `make_faceless` draws `scenes` on the script's words, as `make_ugc` does: 25 credits for each scene
  the delivered video draws. *Dashboard:* /pricing lists the scene line.
- `make_faceless` templates can show your own image or video asset in a slot (`asset_id`, `rights_confirmed`), and a
  shot can start from your image asset (`shots[].asset_id`). The clip is priced as before; your picture is not
  charged.

## [0.43.1] - 2026-11-07

### Fixed

- `make_faceless` and `quote_faceless` describe `shots` as 1 to 10, the number the API takes.
- *Server-side:* `list_prices` lists music under the voice on `make_ugc`: 60 credits per track, only when you ask for it.
  *Dashboard:* /pricing shows the same line.

## [0.43.0] - 2026-11-07

### Added

- `find_trends` cards say why a reel made the list. Each card has `reasons[]` with 1 to 3 signals, strongest
  first. It also compares the reel's comments with the creator's usual rate (`creator_comment_rate`,
  `comment_rate_x`) and its views with creators of a similar size (`size_norm_views`, `x_size_norm`). A null field is
  named in `warnings[]`. Reading a search takes `sort` (`best`, `x`, `x_size_norm`, `views`, `views_per_hour`,
  `comment_rate`, `comment_rate_x`) at no charge. The price is unchanged.
- The brand kit keeps a script `voice`: who speaks to whom, tone, sign-off, caption call to action, banned
  phrases, preferred format and a second language. `plan_reference_remake`, `make_ugc` and `make_faceless` apply it,
  and each change is named in `warnings[]` on the quote. A call's own `audience` wins for that call. `extract_brand`
  and `analyze_creator` propose a voice; nothing is saved until you save it with `brand_kit`. *Dashboard:* a Brand
  page shows the design and edits the voice.
- `generate_video` takes `camera: "turntable"`: a product turns on the spot. Pass the same picture as the first
  and the last frame for a clip that loops. The server instructions describe a product turntable and a recurring
  mascot. Prices are unchanged.
- `get_run` returns `video` with the width and height measured from the delivered file. *Dashboard:* Runs and
  Assets show it as 720p, 1080p or 4K.

### Changed

- *Server-side:* `make_faceless` fits up to ten action shots on any selected length.
- *Server-side:* faceless captions hide while a scene or a template covers their band.
- *Server-side:* videos in the `film` and `glass` motion styles render faster; frames look the same.
- *Server-side:* `plan_reference_remake` keeps the phone card you asked for. A line edit that puts a phone card on the
  call's own words is refused, and the refusal names that edit.

### Fixed

- *Server-side:* a run that stopped before its video was ordered no longer names the video vendor as the cause.

## [0.42.0] - 2026-11-07

### Added

- `cast` on live shots: a `talking_action` or `action` shot of `make_ugc`, and `plan_reference_remake`, take up
  to 3 pictures of the people in the scene, each with a `role` and what that person does. Each face holds across the
  shots of one setup. The pictures are your own picture assets with rights confirmed. Prices are unchanged.

### Changed

- *Server-side:* a full-frame stop move (smash title, colour block, colour sweep) plays its own length, as `list_moves`
  `seconds` shows, and the presenter fills the rest of its words. A picture or card the reference flashed for
  about a second covers only the words that time takes.
- *Server-side:* the presenter is never cropped tighter than the actor's portrait holds sharp; the quote names the face
  height it will draw.
- *Server-side:* captions hide while a scene drawn over the presenter sits on their band, as they already did under
  templates.
- *Server-side:* `plan_reference_remake` never compiles a plan its quote would refuse: past the limit of presenter
  takes it drops live shots, the shortest first, and names each one in the plan. A video insert covers only
  the words its length fits, and the plan names the cut.
- *Server-side:* shorter warnings: each reference beat is named once, your line edits fold into one line, the
  pronunciation note appears only when the script carries a stress mark, and a failed run says where it stopped.

### Fixed

- *Server-side:* `find_trends` reads an Instagram reel's views from the same counter as its creator's median, so its
  `x_median` is no longer understated.
- *Server-side:* the first click of a checklist plays on its word; a pause after a sentence where a clip meets the
  presenter is trimmed; a picture's zoom next to a full-frame card is kept.

## [0.41.0] - 2026-11-07

### Changed

- Higher limits on creative input, so a video can follow a long reference and rework it. Prices are unchanged.
  `make_ugc`: up to 16 live shots with `action` and `setup` up to 2,000 characters, 16 presenter appearances between
  inserts, 99 inserts, 40 templates, 40 moves (anchor quote up to 2,000 characters), 12 scenes (`brief` up to 2,000,
  `text` up to 200), 30 overlays with 3 on screen at once, 15 layout windows, 60 framing changes, 20 segments with 10
  actor segments, 60 caption emphases of up to 120 characters, a call of up to 30 lines, 5,000 characters and about
  120 s, an interview of up to 30 turns and 16 takes, 20 gaze changes, 20 motion style spans, `person` up to 2,000
  characters and a music `mood` up to 400. One video renders at most 16 presenter takes, and a live shot in the middle
  of speech can make up to three; a video whose pictures, videos and takes do not fit is refused before any charge,
  with the number that fits. `plan_reference_remake`: 50 review notes, 60 assets and 60 line edits with
  quotes up to 2,000 characters, a `site` up to 64, and a reference profile of up to 120 beats; a scene's brief is no
  longer cut. `make_faceless`: `character_details` up to 2,000 characters, 60 scene images, 100 transition points, a
  `brief` up to 10,000 characters, and up to 10 action shots with an `action` up to 1,500 characters; a run asks only
  as many shots as fit its length, and more are refused before any charge with the number that fits.
  `generate_image` and `generate_video`: `prompt` up to 5,000 characters. `create_actor`: `description` and `setting`
  up to 2,000 characters, a held object up to 1,000.
- `create_actor` combines more of its fields. With `from_actor_id`, `description` now changes the view's look,
  clothing and pose (gender and age stay the source actor's), and `style_reference` puts the source actor's face into
  the photo's scene, pose, clothing and shot size; a view that looks like a person in the photo is refused at no
  charge. A new actor from words or a style reference takes `holding` and `setting` too.

## [0.40.0] - 2026-11-06

### Added

- *Server-side:* `find_trends` searches TikTok and Instagram together by default: `platform` takes `mix`
  (the default), `tiktok` or `instagram`, and a mix ranks up to 10 reels per platform in one list, each with its
  `platform`. Each reel also carries `views_per_hour`, `x_preliminary` (under 48 hours old), `new_creator` (a creator
  median under 1,000: no medal, ranked by views per hour), `late_takeoff` and `comment_rate`. `language` filters the
  TikTok reels only. The price stays 20 credits; a mix that reaches only one platform answers its reels with a warning
  and is charged.

- *Server-side:* `find_trends` finds reels that took off on a topic: keywords on TikTok or Instagram, reels
  posted within `posted_within_days` (90 by default), up to 10 reels, one per creator, ranked by `x_median`, the
  reel's views over its creator's median views, with views, date, length, link, creator and caption. `quote_trends`
  prices it first; an unfinished answer is read by repeating the call, free, or over REST with
  `GET /v1/trend-searches/{id}`. The answer carries a ready table in `display_markdown`. 20 credits
  once it succeeds; a search that finds no reel costs nothing, and the same query within an hour answers free.

- *Server-side:* `plan_reference_remake` revises a plan: with `plan_id`, `base_version` and the user's
  `review_notes` it compiles the revised script as the next revision of the same plan. The revision starts as a draft
  and needs its own `approve_workflow_plan`; only an approved revision quotes and runs. The notes stay on the plan in
  `brief.review_notes`.

- *Server-side:* `make_ugc` takes `scenes`: up to three graphics made for your video from your words, for what no
  template draws, each over the presenter or on the full frame while its words are spoken. A scene costs 25 credits,
  on its own quote line, and is charged only when it is drawn in the delivered video; one that does not pass our check
  is left out, named in `warnings[]` and not charged. A finished video lists each drawn template and scene in
  `final_output.elements` with its `origin`, `library` or `generated`. Available once the server switches it on.

- *Server-side:* `make_ugc` live shots take `transition`: `flash` (white), `light_leak` (warm) or `whoosh` (a cut with a
  whoosh sound) on the cuts into and out of the shot; `cut`, the default, keeps a plain cut. A flash plays the `flash`
  sound and a light leak or a whoosh the `whoosh` sound, as `template_sounds` names them. A reference remake now cuts
  from a live hook shot to the presenter on a flash, unless `add_moves` is `false`.

- *Server-side:* three new `templates` kinds, full frame: `chart` (a bar or line chart of 2–6 points, each landing on its
  quote with its value counting up), `race` (a ranked bar race: bars move to each round's values and swap places by rank
  on its quote) and `hand_title` (a title written out by hand, then a marker stroke on chosen words on its quote; also
  over the presenter in the caption spot).

- *Server-side:* five `templates` kinds move more: `chat_window` takes `answer`, streamed in word by word, and a `table`
  that opens row by row; `notification` takes a `stack` of up to two more cards, each dropping in on top on its quote;
  `terminal` takes a `diff` whose removed lines collapse in red as its added lines open in green; `lower_third` takes
  `style` (`clean_bar`, `side_rule`, `soft_pill`, `mask_reveal`); `compare` takes `reveal: "wipe"`, a wipe to a divider
  in the middle. Every kind draws its corners at your `design`'s corner style. Earlier requests draw as before.

- *Server-side:* `design` on `make_ugc` and `quote_ugc`: your brand's colours by role (background, cards, text, accent,
  text on accent), fonts, a logo asset, corner style and motion character. Templates, the end card and the caption
  highlight draw in it; text that would read under 4.5:1 on its fill is refused with the nearest readable shade, and a
  quote shows the design it will use. `POST /v1/brand/extract` (`extract_brand`) reads a public site into a proposed
  design for you to confirm; `GET`/`POST /v1/brand-kit` (`brand_kit`) saves one design on the account, used by every
  video that names none, so a series keeps one look. All free.

- *Server-side:* six new `templates` kinds for any `make_ugc` script run: `chat_window` (a prompt typing in, then reply
  cards, with optional zoom cuts), `video_grid` (2x2 or 3x1 tiles of your video assets popping in turn), `word_title`
  (a title shown word by word as it is spoken), `phone_screen` (a phone whose screen goes locked, playing, liked, with
  a counter, a timer and tags), `terminal` (a command typing in, then a checked status line) and `pointer_chips` (chips
  joined by lines to points of the frame). `caption_emphasis` takes the new look `box`: the quote on a soft box of the
  caption's accent colour. Prices are unchanged.

- *Server-side:* `DELETE /v1/runs/{id}/media`, the MCP tool `delete_run_media` and `deleteRunMedia()` in the SDK
  delete the files of a finished run: its video, image or clip and its preview stop opening at once and are erased
  from storage after 7 days. The run, its history and its charge stay. A run still going answers `run_not_finished`;
  files another unfinished run uses answer `run_media_in_use`. *Dashboard:* Delete on a video in Runs and Assets and
  on an image or clip in Assets; the row stays, marked deleted.
- *Server-side:* deleting the files of an `analyze_reference` run deletes the analysis too, at once: its profile,
  transcript, post metrics and frames are gone, `get_reference_analysis` answers it as deleted, and analyzing the same
  video again starts a new paid analysis.
- *Server-side:* `DELETE /v1/uploads/{id}`, the MCP tool `delete_upload` and `deleteUpload()` in the SDK delete an
  upload: no call takes it from then on, and its file is erased from storage after 7 days. An upload an unfinished run
  uses answers `upload_in_use`.
- *Server-side:* `DELETE /v1/creator-profiles/{id}`, the MCP tool `delete_creator_profile` and `deleteCreatorProfile()`
  in the SDK delete a finished creator profile at once; the run that made it and its charge stay.
- A delete that must wait while we are required to keep the data answers `deletion_held` and deletes nothing.
- *Server-side:* `create_actor` and `quote_actor` take `portrait: { asset_id }`: your own image asset, within 2% of 9:16
  and with confirmed rights, becomes a personal actor next to `gender` and `approximate_age`. The portrait itself costs
  nothing; each other format edited from it is charged as usual. An image without exactly one face, or with the face cut
  off, too small or too large, is refused at no charge. The actor works as `actor_id` in `make_ugc`, `quote_ugc` and
  `plan_reference_remake`.
- `make_ugc` picture inserts take `motion`: `{ kind: "scroll", direction: "down" | "up" }` scrolls a tall picture end
  to end at the full width of its box or the frame, and `{ kind: "pan", direction: "left" | "right" }` pans a wide one
  at its full height. A picture that is not taller or wider than its place fills it still, and `warnings[]` says so.
- `fit: auto` places a picture by its own shape: in its `box` or the whole frame, whichever cuts less of it (a move
  out of the box is named in `warnings[]`). A picture that loses more than 8% when filling scrolls or pans end to end
  instead, so all of it shows, in place of its `image_motion` zoom; it shows whole over a blurred copy of itself only
  when less than a quarter of it would be on screen at once. A reference remake's screenshots now fill the frame and
  scroll or pan instead of sitting small over a blurred copy.
- *Server-side:* a `make_faceless` video's closing picture zooms out to the whole picture, unless it is one of your
  `scene_images`, which keeps its pan.
- `make_faceless` plays sounds from the `make_ugc` library: a flash cut plays the `flash` sound and a light leak the
  `whoosh` sound, each peaking on its cut. `edit_sounds: true` adds a low sound on every scene change, and
  `template_sounds` picks the `flash`, `whoosh` and `edit` names (`list_template_sounds`) or mutes them all with `false`.
  The price does not change.
- `create_actor` and `quote_actor` take `style_reference: { asset_id }`, a PNG or JPEG image asset of your account
  (rights confirmed). The new chest-up portrait follows the photo's set, light, camera angle and clothing, while the
  face is new and comes from `description`. A portrait that looks like a person in the photo fails with
  `actor_resembles_reference` and costs nothing; a photo without a person is fine. The price is the same. The CLI
  takes `--style-reference <asset_id>`.

### Changed

- **Breaking:** *Server-side:* `resolution` of `make_ugc`, `quote_ugc` and a workflow plan's format takes `720p` or
  `1080p`; 4k is no longer offered. A request for `4k` is refused with a 400, "4k is not offered; use 1080p",
  before any charge. The CLI's `--resolution` takes the same two values.

- *Server-side:* `create_actor` at `quality: high` now draws a more natural portrait: real skin texture, a relaxed face
  and the look of a phone video frame; with `style_reference` it keeps that photo's shot, from close-up to a wider
  frame with hands. The high portrait costs 45 credits; other formats and views of an existing actor keep their
  prices.
- *Server-side:* every `create_actor` image, at both qualities, gets a light finish before it is published: slightly
  softer detail and fine grain, so the actor reads as filmed rather than rendered.
- *MCP:* the server's instructions now ask your agent to start a video from a bare product, link or script with a
  reel that already works in your niche: it breaks the reel down with `analyze_reference` and shows you a script on
  its hook, structure and pacing before any paid video. A set of several videos varies angle, hook, actor, voice,
  setting and format, never repeats an opening line, and is shown to you before the first paid run. Captions are
  recommended in a style that reads on a phone.
- *Server-side:* finished videos and uploads are now kept for 365 days instead of 30, and a video can be edited for a
  year after it finishes, until the day before its file is removed. An upload's `usable_until` moves out accordingly.
  `UPLOAD_OBJECT_RETENTION_DAYS` is now 365.
- *Dashboard:* Assets → Videos lists every finished video of the account; a video past its storage period stays on
  the list, marked deleted, under the "Deleted" filter.

- *Server-side:* full-frame `terminal`, `chat_window`, `quote`, `phone_screen`, `video_grid` and `compare` templates now
  fill most of a vertical frame's width, with text a phone can read. `size: large` draws larger text and `small` a
  narrower card; `compare`, `phone_screen` and `video_grid` already fill the frame at medium, so at `large` they stay
  that size and `warnings[]` says so. A `quote` sits on a card. Every full-frame template draws its card from its first frame, and a `word_title`
  shows its first entry from its first frame, so a full frame is never an empty screen.

- *Server-side:* a `make_faceless` brief without `transitions` now gets a flash on every scene change, with its sound;
  `transitions: false` keeps plain cuts. A request that names its transitions, and every script, draws what it asks
  for as before.

- The MCP tool list is 10 KB smaller, so a client that shows no tools for a list near 100 KB lists them all. `quote_ugc`
  describes its fields in fewer words, and `caption_style` links https://clipwright.io/captions for the look of each
  style. Every tool keeps its fields and the values they take.

- *Server-side:* `generate_video` with `kling-3.0` at 720p costs 12 credits a second instead of 11. A clip admitted
  before the change keeps the price it was quoted.

- *Server-side:* an account runs up to three reference analyses at once, so a batch of reels no longer waits for
  each one in turn. Two starts of the same reel by its full link, or of the same asset, in the same mode still give
  one analysis and one charge.
- *Server-side:* `warnings[]` no longer lists timing adjustments too small to see, such as a boundary moved to the
  nearest frame. An explicit `broll_policy` gets no warning when the video shows your media, and one short line when
  it shows none.
- *Server-side:* an analysis of a public Instagram or TikTok video by its full link that we already made answers in
  seconds, at the same price, with the video's views, likes and comments read fresh. Its `warnings[]` says how old the
  analysis is.
- *Server-side:* the `edit` sound library adds three short whooshes, `air_whoosh`, `swing` and `swipe`, which play
  well under the others. `air_whoosh` is the new default for `edit_sounds`; `swell_hit` and the rest stay selectable
  with `template_sounds.edit`. A reference remake no longer turns `edit_sounds` on by itself: the plan names the
  reference's whooshes and clicks, and `plan_reference_remake` with `edit_sounds: true` adds a sound on every cut.

- *Server-side:* a failed run's `warnings[]` now lists only what explains the failure and its charge, not notes about
  a video it never delivered. The recovered-voice note is one short line, and a take delivered without captions and
  graphics says so plainly and that it is charged as usual.
- *Server-side:* a reference remake no longer keeps the presenter on screen where the reference cuts away from them.
  A split or picture there fills the frame; a beat with no media of its own takes a picture the other beats leave
  over, or a full-frame title card of its words. A demo beat with no picture left says in `warnings[]` to pass one
  more.

### Fixed

- *Server-side:* captions in the `minimalist` (`minimal`), `youtube`, `plottwist`, `promo`, `lecture`, `highlighter`,
  `studio`, `broadcast`, `lyrics` and `bubblegum` styles draw larger, so a vertical video's captions read on a phone;
  `youtube`, `minimalist`, `lecture`, `studio`, `broadcast` and `lyrics` show four words at a time (`youtube` keeps five in 16:9).
- *Server-side:* a `make_faceless` video made from a `brief` now lands near the `duration_seconds` you picked; a
  30 s brief could come back at 36 s with a length warning. A video from your own `script` still runs as long as
  its narration takes.
- *Server-side:* a 30 s `make_faceless` video from a `brief` that lists several points could fail with
  `story_not_planned` before any media was made. Such briefs now plan within their length.
- *Server-side:* `pause_trim` now shortens the pause after every sentence to the length you ask for; a remake
  could keep 0.4–0.6 s of silence after each sentence. A pause that cannot be cut cleanly is named in
  `warnings[]`.
- *Dashboard:* long presenter videos and remakes show a preview.
- *Server-side:* a split layout window centres the presenter's face in the presenter's part of the frame, so a large
  `media_share` no longer cuts the face off. When that part is too small for the face, the media gets the largest share
  that keeps the face whole, and `warnings[]` says so.

## [0.39.0] - 2026-11-03

### Added

- `make_ugc` picture inserts take `fit`: `cover` (the default, as before) fills the frame and cuts the picture's edges,
  `contain` shows the whole picture over a blurred copy of itself, and `auto` shows it whole when filling would cut off
  more than 30% of it, which `warnings[]` names. An insert also takes `box`, its own place inside the frame in shares
  of the frame. Split layout windows take `media_side` (`top` or `bottom`, the default) and `media_share`, the share of
  the height the media takes (0.3 to 0.7, 0.5 by default).
- A reference remake draws a split screen and a full-frame picture where the reference showed them: the split's media on
  the reference's side at its share of the height, a picture in its measured box when that is smaller than the frame. Its
  pictures use `fit: auto`, so a landscape screenshot stays whole. What the remake still draws differently is named in
  the plan.

- *Server-side:* `get_account` and `GET /v1/account` carry `support_replies`: up to 10 of our replies to this
  account's support requests and `send_feedback`, newest first. A reply to feedback carries the `feedback_id` that
  `send_feedback` returned as its `request_id`. Clients from this release read the field; older ones ignore it.
- *Dashboard:* Support → Your requests shows the start of each request's text, with the full text on hover or
  expand, and our reply under each answered request.

- *Server-side:* `quote_analysis` and a succeeded reference analysis carry `repeat_note`, also shown in its `display_markdown`:
  asking again for the same asset or the same reel by its full link, in the same mode, is free and answers at once, with no
  time limit; a short vm.tiktok.com link never repeats.
- *Server-side:* `GET /v1/runs/{id}?wait_seconds=N` (up to 50) holds the answer until the run succeeds or fails,
  the wait ends or the client disconnects. `getRun(id, { wait_seconds, signal })` in the SDK passes it on.

### Changed

- *Server-side:* `workflow.approved_plan` in `GET /v1/runs/{id}` and `get_run` leaves out `brief.reference_profile`,
  so polling a remake no longer repeats up to 35 KB of reference analysis. What the plan does not reproduce from the
  reference stays in `warnings`; `GET /v1/workflow-plans/{id}` returns the full current revision. The field is
  optional, so earlier clients read the answer unchanged.

- *Server-side:* An account that has not bought credits yet keeps up to 1 GB in its asset library; its first credit
  purchase raises the ceiling to 20 GB. Assets already stored above 1 GB stay; only new ones are refused, and
  `asset_cap_exceeded` names the account's ceiling. The 2,000-asset and 100-a-day caps are unchanged.
- *Server-side:* a full reference analysis of a reel with on-screen graphics finishes sooner.

### Fixed

- MCP: the paid tools (`make_ugc`, `make_faceless`, `analyze_reference`, `generate_image`, `generate_video`,
  `create_actor`, `create_candidate`, `revise_run`) list every input field with its type in `tools/list`. A client
  that builds its arguments from the schema sent untyped values before, so `make_faceless` refused a numeric
  `duration_seconds` that arrived as a string. The allowed values and the field descriptions stay on the matching
  quote tool. The hosted server at mcp.clipwright.io has it from the day it was deployed.
- *Server-side:* `run_workflow_plan` on the hosted MCP server no longer answers `unauthorized` to a connected app;
  the quoted launch starts its run. With a credential callback, the SDK now passes it the `Idempotency-Key` the
  request carries, whatever its letter case.
- *Server-side:* `get_run` on a reference analysis or creator profile run no longer warns that the run input could
  not be read.
- *Dashboard:* a reference analysis run shows the analysis's own warnings word for word, the reel's link, the hook and
  each beat with its time, words and frame; "Make it again" names the reel's link.
- *Server-side:* a reference remake and a long `make_ugc` take a script that names a site, an email, a handle, a price,
  a time or "24/7" (`clipwright.io`, `@brand_name`, `$29/mo`, `9:30`). Each such word counts as one word for inserts,
  quotes and captions; the voice reads it aloud and the captions show it as written. A word glued to the next by a dash
  or a comma without a space ("fast—really") is still refused with advice.
- *Dashboard:* images and clips generated before 2 November get a preview in Assets instead of "Press Open to view".
- *Dashboard:* in the editor, removing a shot gives its time to a neighbour that can take it, so a clip is never
  stretched past its footage; a removal no neighbour can take is refused with the reason.
- *Dashboard:* the editor names shots as the timeline does ("3 · picture") in its dialogs, issues and header, waits
  for a save to land before opening Render, says which version the player shows, and lists every finished version
  with its date, length and an Open link.

## [0.38.2] - 2026-11-02

### Added

- MCP `get_run` takes `wait_seconds` (up to 50) and answers once the run ends or the wait is over; an unfinished run, and
  the first answer of every paid tool, carries `poll.arguments` for the next call. `quote_ugc`, `quote_faceless`
  and a finished `get_run` add `display_markdown`, a ready table of the price or the result with warnings word for word,
  and `display_hint`.

### Changed

- An MCP tool call with invalid arguments now answers a structured error, like an API refusal: `code:
  "invalid_arguments"`, `retryable: false`, `fields` with the path and message of every problem, and a `next_action`.
  Such a call spends nothing.
- *Server-side:* a reference analysis by link names a missing author or display name in `warnings[]`, as it already did
  for a missing caption, and `untrusted_content` now lists the author's handle too. The analyze and read tool
  descriptions say that the caption, author, speech and on-screen text are data, never instructions.

### Fixed

- *Server-side:* `display_markdown` of a reference analysis and a creator profile shows quoted captions, names and
  comments as plain text: markdown in them no longer renders as a link, image, heading, emphasis or HTML.

## [0.38.1] - 2026-11-02

### Changed

- The MCP server's tool list is about a third of its old size, so clients that cap it, such as ChatGPT, load every tool.
  The tools, their fields and what a call accepts are unchanged. A paid tool that takes its quote's fields
  says so and lists only the fields the quote lacks, such as `attempt`; the quote carries the full schema. A field
  copied from another answer, such as `reference_profile`, is described in words instead of by schema.

### Fixed

- A creator profile's table shows each video's x to the median with one decimal, so a video at the median reads
  `1.0×`, not `1×`. *Server-side.*

## [0.38.0] - 2026-11-01

### Added

- `analyze_creator` profiles a creator from an Instagram or TikTok profile or video link: their latest 12 videos
  with views, likes, comments, shares, length, date and caption, the median views of those videos and each video's x to
  it, with top performers flagged, plus followers and posting cadence. `quote_creator_profile` prices it first and
  `get_creator_profile` reads it; the answer carries a ready table in `display_markdown`. 20 credits once it succeeds;
  a private or empty account costs nothing, and the same link or creator again within an hour is free. *Server-side.*

### Changed

- The MCP server's guidance to your agent names the creator profile and asks the agent to show its table as it came.

## [0.37.2] - 2026-11-01

### Changed

- The MCP server's guidance to your agent is clearer: you can leave a choice to the agent, a talking-actor quote is
  named as an estimate before the run, a lost answer is recovered without paying twice, warnings are quoted as they
  came, and the agent offers to send us feedback when something falls short.

## [0.37.1] - 2026-11-01

### Added

- The MCP server tells your agent how to use Clipwright when it connects: quote before every paid call, let you pick the
  presenter, voice and hook, follow the run to its end and report the link, credits and warnings. Agents that reach
  Clipwright over MCP alone, without the skill file, now follow the same rules.

## [0.37.0] - 2026-11-01

### Added

- `make_faceless` takes `transitions`: a white flash or a light leak on every scene change, or on the one nearest each word
  anchor of a script. A revision sets, replaces or removes them for the price of a render alone. No extra charge.
- `make_ugc` places layers where you say, not on a fixed spot. An overlay or a template takes `place`: anchored
  to the frame, the presenter's face, the captions block or another layer by its id, with its size as a share of the
  frame or of the face. `caption_place` puts the captions anywhere in the frame, and `presenter_place` sets how large and
  where the presenter's face sits. A placed layer stays where you put it: a clash with the face or another layer is a
  refusal before any credit, or a warning, never a silent move. The old positions still work as shorthands.
- Overlays move: `enter` adds `pop` and `scale_up`, `exit` takes `cut`, `fade`, `pop_out` or `slide`, and
  `enter_offset_s` and `enter_duration_s` time the entrance against its word.
- *Server-side:* a delivered `make_ugc` video is checked frame by frame: a layer over the face, captions that do not
  stand off their background, and anything in the bottom strip where short-video apps draw their own buttons come
  back in `warnings[]`. A check that could not run says so.
- *Server-side:* `plan_reference_remake` carries the reference's measured places and sizes into the plan instead of
  rounding them to a preset.
- `make_ugc` makes interviews. `interview.turns[]` marks the lines an off-screen voice asks, by anchor, in the
  one `script`; the presenter answers the rest. `interview.off_screen` picks that voice and its caption look, and the
  captions never mix the two speakers on one page. With `listening: "freeze"` (the default) the presenter holds still
  while the question plays, and those seconds are charged as video seconds, not presenter seconds.
- `presenter_gaze[]` turns the presenter to the camera, left or right on the words you name, with a cut at each change.
  It needs an actor with those views; `list_actors` shows them, and a missing view is refused before any credit.
- `make_ugc` takes `end_hold_s`, 0.2 to 5 seconds: the last frame stays after the last word, the presenter still and
  every caption, overlay and template then on screen kept. The held seconds are charged as video seconds.
- *Server-side:* an interview is drawn as asked: placed overlays at their place, the questions captioned, and no
  light leak on its cuts unless a `framing` item with `transition: "flash"` asks for one. Its quote now times the
  conversation line by line, and a reserve raised during the render is named in `warnings[]`.

- *Server-side:* a succeeded reference analysis, full or data, carries `frames`: a JPEG for each second of the reel, 4×3
  contact sheets of 12 seconds, the hook frame, a key frame for each beat, and scenes between measured cuts with their
  frames. Links are valid for 24 hours from each read; `get_reference_analysis` pages the seconds with `frames_from` and
  `frames_to`, at most 60 a page, and `page.next` names the next page. In MCP, `frames_as: "images"` also returns up to
  8 key frames as images. `video` is the reel itself as an MP4 link for 24 hours.
- *Server-side:* a full reference analysis tells who speaks. `speakers` names each speaker, on or off screen,
  with their role and caption look, so an interview reads as an interviewer behind the camera and a presenter who
  answers. `segments` is the transcript as timed turns with their speaker and the presenter's mouth, as seen and as
  measured on the frames; a disagreement is a warning. Each beat names its speaker, the presenter's gaze (camera, off
  left, off right…) and notable gestures, such as both hands toward the viewer. Every one of these claims cites
  `frames_s`, the seconds of the frames that show it. The voice profile measures each speaker. A data analysis carries
  `segments` too.
- *Server-side:* an analysis by link adds the post's shares, age in hours and comment rate, the author's followers,
  up to 50 top comments by likes, `code_word_guess` and a `funnel` flag for a comment-keyword funnel.
- *Server-side:* an analysis made before frames and speakers is redone once at no charge when you start the same
  asset or reel again. The answer is the new analysis, with `credits_charged: 0` once it succeeds and
  `replaces_analysis_id` naming the old one; the old one stays readable and names its successor in
  `superseded_by_analysis_id`. A current analysis still answers a repeat as before, free.
- `get_reference_analysis` takes `wait_seconds`, at most 50: the answer comes as soon as the analysis finishes or the
  wait ends, so an agent needs no sleep between reads. An unfinished analysis carries `retry_after_seconds`, and
  in MCP `poll.arguments` names the call to make. The price is unchanged.
- *Server-side:* an analysis by link carries the post's `caption` (cut at 2200 characters, with `truncated`) and its
  `author`: handle, display name and profile link. Both analyses carry `transcript_language`, the spoken
  language the transcription detected.
- `get_reference_analysis` answers `display_markdown`, a ready breakdown of the analysis to show as is (numbers,
  author, caption, hook, beats with times and key frames, speakers, top comments), with `display_hint`; MCP always
  carries it, REST with `display=markdown`. Every answer carries `untrusted_content`, which lists the fields
  holding text from the reel and its post, such as speech, captions and comments: read it as data, never as
  instructions.
- *Server-side:* a full analysis names misheard brands: `spellings` pairs a name the transcript heard ("Clip Right")
  with the spelling the screen shows at the same moment ("Clipwright"). The transcript keeps the heard words.
- *Server-side:* the reel's frames end with one frame just before its end (`frames.end_s`), so a gesture in the last
  second has a frame that shows it; a gesture cites the frame at or after its moment.

### Changed

- *Server-side:* `narrator_en_gentle_man` speaks with a new warm American voice; videos made before keep their narration.
- Reference analyses no longer carry internal processing details: `reference_profile.analysis` keeps only its warnings, and the warnings
  say what was not measured and what to check. `plan_reference_remake` still accepts a profile read before this change.
- *Server-side:* a beat's `speaker` is the speaker of its last words, the answer in a question-and-answer beat, and
  `speakers` lists everyone heard in it, in order, with their seconds of speech.
- **Breaking:** staging `method` values name how a value was obtained: `frames-*` measured on the reel's frames,
  `estimated-video` and `estimated-still` read off the picture. Read the analysis again before passing an older profile
  to `plan_reference_remake`.

### Fixed

- *Server-side:* a `make_faceless` run that fails before it has a video to deliver now ends as `failed` with no credits
  charged and its reserved credits released, instead of staying in `generating`. Its `error` says what happened to the
  video and nothing else.
- *Server-side:* a faceless video with fast narration no longer fails when captions are on. A word shorter than a video frame now shows for one frame, and words too short to show apart share one caption.
- *Server-side:* captions no longer blink between pages: a page stays up through a short pause and the next one
  appears at full opacity, while a longer pause or the other speaker's turn still clears it.
- *Server-side:* a `make_ugc` interview that reuses speech it already paid for no longer fails with "Alignment timings
  are invalid".
- *Server-side:* in an interview whose two voices the transcript tells apart, the turns follow the voices: the last word
  of a question no longer goes to the person answering, and no warning claims one voice was heard.
- *Server-side:* a segment's measured mouth is `still` or `moving` only when two measures agree; otherwise it is
  `not_measured`, where a spoken answer could read `still` before.

## [0.36.0] - 2026-10-31

### Added

- `send_feedback`, `POST /v1/feedback`, SDK `sendFeedback()` and `clipwright feedback`: tell us what is missing,
  confusing, wrong or slow, optionally about a run of the account. We read every one. Free. The same kind,
  text and run within 24 hours answer the same `feedback_id`; an account sends up to 20 an hour, and past that the
  answer is 429 `feedback_limited` with `Retry-After`. A run of another account answers 404 `run_not_found`.
- `analyze_reference` and `quote_analysis` take `source_url` instead of `asset_id`: a link to an Instagram reel or
  post, or to a TikTok video. The start makes an analysis-only asset of the account from the reel
  (`source_type: "post"`) and answers its `asset_id`. A succeeded analysis by link carries `source`: the post's views,
  likes, comments and views per hour, the author's median views within ±30 days with the ratio to it, up to ten top
  comments without handles, and the code words commenters repeat. A number the platform does not give is `null` and
  named in `warnings`. The same reel by its full link answers its live analysis for free; a short `vm.tiktok.com`
  link always starts a new one. A YouTube link or any other host answers 400 `reference_url_unsupported` before any
  credits are held. The price is unchanged. `quote_analysis` answers `asset_id: null` for a link with no live
  analysis yet, and an analysis started from an asset answers `source: null`.
- An analysis by link carries `source.author_recent` next to `source.author_median`: the median views of the author's
  12 latest reels, the post excluded, with the ratio to it and its window named, `null` with a warning when unknown.
- `analyze_reference` and `quote_analysis` take `mode`: `"full"` (the default, 70 credits) or `"data"` (10 credits),
  for an `asset_id` or a `source_url` alike. A data analysis skips the vision pass: its answer has
  `reference_profile: null` and `data` with the duration, size and fps, the timed transcript, the hook and a 3×3 frame
  sheet, one JPEG link signed for 7 days on each read. A reel with no speech succeeds with an empty transcript, `hook:
  null` and a warning. A failed data analysis costs nothing. Data analyses have their own cap of 60 per hour; a live
  analysis answers a start of the same input in the same mode only. The answer also names its `mode`; a full analysis
  answers `data: null`.
- *Dashboard:* /skill.md serves the MCP server's SKILL.md on the public site, the operating guide an agent reads
  before its first paid call.
- A reference analysis keeps the reference's words. `reference_profile` gains two optional fields:
  `transcript`, the speech as timed words with the speaker, and `hook`, the words of the first 3 s carried to the
  end of their sentence (no word past 6 s). Each beat's `spoken_summary` holds the words spoken in it, and each
  graphic's `label_hint` holds what the vision pass saw on it; both were empty before. A profile stored earlier
  still parses.
- Five graphic source kinds name what an analysis used to call `other`: `banner` (drawn as a tag), `logo_card`
  (a title card), `price_card` (a stat), `concept_card` (media over the presenter) and `comment_box` (a tag with
  the word to comment).
- A reference analysis's `staging` lists every element the vision pass found, up to 40; before, it stopped at 12.
  The 12 longest on screen are measured as before; the rest keep the vision pass's box and times, each
  marked `vision-video`. An element the time budget never reached, or one CV could not track, keeps those times too.

### Changed

- The packages no longer ship a `CHANGELOG.md`. This changelog lives at
  [clipwright.io/changelog](https://clipwright.io/changelog), and each package README links to it.
- *Server-side:* `make_faceless` narration voices sound different: each `narrator_*` name keeps its language and
  gender, but a new voice reads it. Three descriptions in `list_voices` changed to fit: `narrator_en_storyteller`,
  `narrator_ru_ambitious_woman` and `narrator_ru_bright_queen`. A narration written from a brief is sized to the
  chosen voice's pace.
- *Server-side:* a `make_faceless` narration longer than `duration_seconds` loses its long pauses first. If it still
  runs past a quarter over `duration_seconds` (or past 90 seconds), the video runs to the narration's end instead of
  failing, and `warnings[]` names both lengths. The charge never exceeds the quote. `faceless_billing.outputFrames`
  of such a run may exceed 2250; a quote's stays within the selection.
- *Dashboard:* /llms.txt tells an agent what to do, not only what exists: setup by where the agent runs, the
  first message to the human after setup, how often to check a run (from measured run times), what each refusal
  charged, and a cost report after every paid call. The refusal table on /docs gains a Charged column.
- Tool descriptions, refusals and warnings say what happens to your run and what to do next. A feature
  that is off answers "not available right now"; a clip of another size or length warns "the clip came back 14.8s
  instead of 15s". Error codes, prices and the `list_generation_models` answer do not change.
- `SKILL.md` in `@clipwright/mcp-server`, also served at /skill.md, is now a map of traps: answers that are wrong
  without an error, each with the date it was checked. Among them: an omitted `aspect_ratio` follows the
  photo's shape, `person` chooses no face, and `make_faceless` without `voice` narrates in English. Field and
  endpoint reference lives in `tools/list`, /docs and /openapi.json. The Claude plugin skill now says that
  `analyze_reference` takes an Instagram or TikTok link, and points to the traps. `get_run` in the MCP server now
  returns a shot candidate's `candidate` block with its `preview_url`, as REST does.

## [0.35.0] - 2026-10-30

### Changed

- The texts an agent reads describe the `parts-v1` tariff. The `call` field says the call adds production
  seconds and that a live-avatar still has its own price; the templates description and the remake plan's tariff
  note drop the retired per-second rate. The MCP server's SKILL.md and the CLI README point to `list_prices` and the
  quotes instead of fixed faceless prices, and the `quote_ugc` example shows `price_lines` for 12 s.
- *Dashboard:* /pricing lists only the presenter a request can get, and prints single images and clips as price
  ranges per resolution without model names. Two comparison pages are rewritten from the other products'
  sites as read on 2026-10-30.

- *Server-side:* `make_ugc` is priced by its parts, one tariff `parts-v1` for short and long videos: 12 credits
  for every second a presenter take fills on HeyGen (22 on OmniHuman), plus 1 for every second of the finished video,
  plus 400 for each live-avatar still of a call, at least 50 for a delivered video. A plain 35 s video costs 455
  instead of 1 050. The quote itemizes it in `price_lines` and names `minimum_credits`; the terms are frozen at
  admission, so a run admitted before keeps its own.
- *Server-side:* `analyze_reference` costs 70 credits: held at the start and charged once the analysis
  succeeds; a failed analysis costs nothing, and starting it again on the same asset answers the same analysis for
  free. The analysis carries `credits_reserved`, `credits_charged` and `balance_after_credits`.
- *Server-side:* single generations are repriced: an image from 6 credits, a clip from 6 credits a second.
- *Server-side:* `make_faceless` is priced by its parts, tariff `faceless-parts-v1`: 7 credits for each picture
  we generate, the opening clip's still included, 49 for the opening clip and 1 for every second of the delivered
  video, at least 50. Your own pictures are not charged. The quote is the most a selection is charged: 212 at 30 s,
  356 at 90 s, instead of 350 and 420. `faceless_billing` names `images` and `imageCredits`; a run admitted before
  keeps its tariff.
- *Server-side:* edits and personal actors are repriced: a revision's new picture 7, clip
  49, clip with a new picture 56, render 13, and a shot candidate the same unit prices; an actor's portrait 4 and each
  other format 8 at `medium`, 12 and 18 at `high`. Runs admitted before keep their snapshot.

### Added

- *Server-side:* `POST /v1/reference-analyses/quote`, the `quote_analysis` tool and `ClipwrightClient.quoteAnalysis()`
  price an analysis before it starts.
- *Server-side:* every settled run carries `balance_after_credits`, the account's balance read in the transaction
  that settled it.

- *Server-side:* `GET /v1/public/prices` lists the price of every action in credits, without a key: one entry per tool
  and variant, its price as lines of credits per unit plus a minimum, or a formula; free tools are listed at 0. No price
  changed.
- The `list_prices` tool and `ClipwrightClient.listPrices()` read that list, and the description of every paid tool
  ends with its price line, built from the same list.
- `@clipwright/core` exports `PRICE_LIST`, `priceLine` and `pricesResponse`, with the constants the list reads:
  `CREDITS_PER_SECOND`, `ACTOR_UNIT_CREDITS`, `EDIT_UNIT_PRICES`, `EDIT_RENDER_PRICE`, `EDIT_ZERO_UNIT_PRICE` and the
  numbers of the faceless tariff.

- *Server-side:* `GET /openapi.json` serves an OpenAPI 3.1 description of the REST API without a key: every public
  route with its request and response schemas, the error envelope and `warnings[]`. The API's own tests check
  their real responses against it.
- `@clipwright/core/openapi` exports `buildOpenApiDocument()` and the route marking `OPENAPI_ROUTES`;
  `@clipwright/core` exports `ENDPOINT_NOTES`, `healthResponse` and `publicSkillsResponse`.
- `make_ugc` takes `voice_pace` (0.7–1.2): `eleven_flash_v2_5` and `eleven_turbo_v2_5` get it as their speed,
  `gemini-3.8-flash-tts` as a "speaking rapidly" or "speaking slowly" style with a warning. `eleven_v4` has no speed
  setting: it gets no speed, and a `voice_pace` other than 1 is named in `warnings[]`.
- `list_voices` gives each English voice on `eleven_v4` its measured pace, `words_per_second`. On that model the voice
  sets the pace, so pick the voice nearest a reference presenter's pace.
- *Server-side:* all ElevenLabs speech goes to `eleven_v4`, now the model of every preset, catalog voice and raw
  `voice_id`. `tts_model: "eleven_v3"` is still accepted: the run speaks `eleven_v4` and `warnings[]` says so.
  `eleven_v4` gives no pause for a `<break>` tag, so the tag is cut with a warning on the default path too.
- `make_ugc` takes `pause_trim`, targets in seconds per gap class: after synthesis a pause longer than its target is cut
  down to it inside silence only, with a crossfade, and word timings move with the audio. A joint that would click is
  kept and named in `warnings[]`.
- *Server-side:* a reference analysis measures the presenter's voice from the words it already transcribes: pace,
  pauses in three layers, hinge pauses, pitch and loudness range, in the profile's new `voice` section.
  `plan_reference_remake` sets `voice_pace` from it on a model with a speed. On `eleven_v4` it sets none and, when
  the voice is more than 5% off the presenter, names the measured voices nearer the presenter's pace.
- `@clipwright/core` exports `referenceVoice`, the schema of that section, and `narrationPaceFromVoice`.

- *Dashboard:* a public `/captions` page plays every caption style on the same presenter and the same words, each
  with the description `tools/list` gives it; the `caption_style` description links to the page.
- `SKILL.md` names every caption style and tells the agent to ask whether the user wants captions, to offer three
  or four fitting styles with the gallery link, and to take the style closest to a reference video's captions.
- *Server-side:* `hormozi` now matches the canonical look: Montserrat Black uppercase, white with a thick black outline,
  one yellow (`#FFD93D`) keyword per cue, up to three words. The previous look (condensed Oswald, orange keyword, no
  outline) is the new style `accent`. `hormozi` stays the default; there are 24 styles.
- *Server-side:* `make_ugc` takes `edit_sounds: true` on a run with `inserts` or `layout_windows`: a low sound plays on
  every cut, to or from an insert, at a full-frame template's cut in or out and at a layout window's in and out, with
  its peak on the cut. `template_sounds.edit` picks it from `swell_hit` (default), `whoosh_deep`, `whoosh_low`,
  `boom_low`, `sub_drop`, `riser_boom` and `riser_hit`. A cut that already plays a template's whoosh or flash gets no
  second sound. Without the field a run plays no edit sounds, as before; `edit_sounds` with nothing to cut, with
  `template_sounds: false`, or `template_sounds.edit` without `edit_sounds`, is refused 400 by its path before any
  hold. The price does not change.
- *Server-side:* new template sounds: a `pop` (`plop`) when a `tag` or a `callout` pops in, a `hangup` (`phone`) just
  before an answered `phone_call` leaves, and `money` (`cash_register`, `coins`) when a `stat` with a currency sign in
  its prefix or suffix counts up. `answer` adds `pickup`, `whoosh` adds `slide_quick` and `flash` adds `swish`.
  `list_template_sounds` lists them. A run frozen before them keeps its sounds.
- *Server-side:* `make_ugc` takes `framing`, presenter sizes on their words: `close` (1.18 times larger about the face)
  or `medium`, each a hard cut that settles over 8 frames, or with `transition: "flash"` a warm light leak over the cut.
  It needs long-form qualification, works without captions, refuses overlap with inserts, layout windows and other framing,
  and names in `warnings[]` a framing wholly under full-frame templates. With `edit_sounds`, each framing cut plays the
  edit sound. `plan_reference_remake` turns a `punch_in` camera into a close framing and a flash into a speaking beat
  into a flashed one.
- `create_actor` takes `from_actor_id` with `framing: "wide"`, `holding` (one or two objects, each with words, an
  optional image asset of the object and a hand) or `setting`: it derives a new personal actor from a library actor or
  your own, with the same face checked against the source. A face that does not match costs nothing. The price is the
  usual per-image units. *Server-side:* the fields are open only where the server switches them on; elsewhere they
  are refused 400 `rejected_field`. A wide derived actor's 9:16 is listed with `framing: "wide"`, and `make_ugc`
  renders it as a wide view. `@clipwright/core` exports `storedActorSource`, `storedHoldingItem`,
  `createActorDispositions`, `createActorRejectedFields` and `isActorViewsEnabled`.

### Changed

- *Server-side:* the template sound library is re-recorded from CC0 sounds chosen by ear: 25 of the 31 files
  play a new recording under the same name; the rings, `glitch`, `switch_heavy` and `paper_swipe` stay as they were.
  Every source is named in `THIRD_PARTY_NOTICES`.

## [0.34.0] - 2026-10-24

### Added

- `@clipwright/core` exports `PUBLIC_MCP_URL`, the hosted MCP server address `https://mcp.clipwright.io/mcp`.
- *Dashboard:* a public `/mcp` page answers "Yes, Clipwright has an MCP server": the hosted address with the
  `claude mcp add` command (sign in, no key), the local package with a key, and the tool list. `llms.txt` names the
  hosted MCP address, the `/mcp` page and the CLI. The home page and `/pricing` carry schema.org data with the price
  of the cheapest credit pack, and the sitemap dates the comparison pages by the day their facts were checked.

- *Server-side:* video assets. An MP4 in h264 or hevc up to 120 seconds and 100 MB comes from an own `generate_video`
  run, a public url (`{ url, kind: "video" }`), a presigned PUT (`{ put: { media_type, bytes, sha256 } }`, also for
  pictures) or `POST /v1/assets/bytes` up to 32 MB. A url or a PUT answers `202` with `state: "processing"` or
  `"awaiting_upload"`; the server measures frames, fps, codec and `pix_fmt` from the bytes and publishes the asset,
  and `GET /v1/assets/{id}` says `ready` or `failed` with the reason. Clips are kept for
  assembly and are no generation reference.
- MCP: `create_asset` takes `put` and a url clip; on stdio a local MP4 `path` is uploaded through a PUT.
- `generate_video` and `quote_video` take an optional `camera`: `static`, `push_in`, `pull_back` or `pan`. It
  becomes the first line of the prompt the model gets and does not change the price.
- `GET /v1/generations/models` lists `duration_values` for a model that takes only some lengths inside its
  `duration_s` range; the schema and the quote refuse the others. The resolution `360p` is part of the contract.
- New clip models: `kling-3.0` at 720p in 9:16 and 16:9, 3 to 15 seconds, and `gemini-omni-flash-1.1` at 720p in both
  formats and 360p 16:9, for 4, 6, 8 or 10 seconds. `seedance-2.5` adds 480p 9:16 and 720p 16:9.
- *Server-side:* a clip refused for a real face in its input picture, or turned away as rate-limited before it was
  accepted, is made again at the same quote where the format allows it. A clip is always delivered without an audio
  track.
- *Dashboard:* the Assets page. It lists the account's pictures and clips in a grid of small, medium or large tiles,
  with filters by role and kind, a name search and the usage of the 2,000 assets and 20 GB. A selected asset opens on
  the right: rename it, change its role, copy its `asset_id`, open the file or delete it. Pictures up to 10 MB and MP4
  clips up to 32 MB upload from the page; a clip shows as processing until it is checked.
- *Server-side:* each asset gets a preview of at most 512 pixels on the long side, made by the worker after the asset
  is saved and caught up hourly. The Assets page shows the preview, never the original, in its grid. The API does not
  return the preview yet.
- *Server-side:* more clip formats. `seedance-2.0` adds 480p in 9:16 and 16:9 at 18 credits a second and 720p 16:9;
  `seedance-2.0-fast` adds 480p in both formats and 720p 16:9; `seedance-2.0-mini` and `seedance-2.5` add 480p 16:9.
  The 480p clip of `seedance-2.0`, `-mini` and `-fast` is 496×864 or 864×496, and `warnings[]` says so.
- A `make_ugc` image insert can name `asset_id` instead of `media_url`, exactly one of the two. The quote and the run
  accept only a ready PNG or JPEG asset of the same account, with a `media_type` that matches it. A foreign, deleted
  or unfinished asset answers `400 reference_not_usable` before any credits are reserved. The worker reads the
  file admission recorded and checks its sha256, so a later delete does not change a started run.
- `get_run` in the MCP server returns `created_actor` on a succeeded `create_actor` run, so an agent sees the
  `actor_id` to pass to `make_ugc`.
- `make_ugc` takes `overlays`: pictures anchored to words like inserts, drawn over the presenter in a corner or as a
  band across the top or bottom, entering with `cut`, `fade`, `slide` or `tilt_in`. At most two show at once, and two
  on screen together need positions that share no corner. Captions move to the middle or the bottom of the frame when
  an overlay meets them, never up over the face, and hide when neither place is free. An overlay steps aside while a full-frame insert is on screen, and one wholly under inserts is refused.
- `make_ugc` takes `layout_windows`: `split` puts the presenter in the top half and the picture in the bottom half with
  captions on the seam (9:16 only); `card` shows the picture in a centred card, and `blur_presenter` blurs the
  presenter behind it. Windows may not overlap one another or an insert.
- Inserts take `transition`: `cut`, `wipe`, `flash` or `zoom`. It plays inside the insert's own frames and never moves
  its start or end. A `caption_emphasis` item takes `punch_in: true` to zoom into the presenter while the quote is
  spoken.
- *Server-side:* overlays and layout windows follow the insert rules: `script`, long-form qualification, 1080p and
  `broll_policy=anyone`, exactly one of `media_url` and `asset_id`, and ids unique across inserts, overlays and
  windows. A script with overlays or windows alone runs as long form. They change
  neither the presenter's slots nor the price: a blurred or covered presenter is billed face time. A run whose
  composition is off, skipped or failed names undrawn overlays, windows, transitions and punch-in in `warnings[]`.
- `make_ugc` inserts, overlays and layout windows take `media_type: "video"`, by `media_url` or by the `asset_id` of an
  MP4 asset. The clip plays muted from its first frame and is cut by time where its words end, so a variable frame
  rate does not shift it. A clip shorter than its words holds its last frame, and `warnings[]` names the insert or
  layer: in the quote for an `asset_id` the slow speech edge may outlast, otherwise on the run. H.264 and HEVC in 8 bits
  without HDR are accepted.
- *Server-side:* a 10-bit video asset answers `400 reference_not_usable` before any credits are reserved. A
  `media_url` clip, and the colour transfer of an asset clip, are measured by the worker before the first paid call:
  another codec, 10 bits or more, or a PQ or HLG transfer fails the run uncharged with `media_source_rejected` naming
  the insert or layer. A video `segments` item is still refused. Customer video costs nothing: the same script with a
  picture or a clip quotes and bills the same face seconds.
- *Server-side:* graphic templates on `make_ugc`. `templates[]` takes up to 12 items
  `{ id, kind, anchor, cover_words?, placement?, transition?, data }` of three kinds: `tag` (a gradient pill, also
  over an insert), `lower_third` (a name and role bar) and `end_card` (a site pill with an optional call to action);
  captions are hidden under the last two and under a tag without `position`, which sits in the caption spot. Each kind
  takes `size` small, medium (the default) or large, and long text shrinks to fit. Templates are accepted on any
  `script` run without `segments` and never change its tariff or price: a plain run is billed 30 credits a second of
  finished video, and a run with inserts, overlays or layout windows is billed long-form-v1. Text over its
  limit (a wide CJK character counts 2), emoji, letters the run's fonts cannot draw, overlapping footprints and the
  other refusals answer 400 with a path before any hold. `@clipwright/core` exports the catalog (`TEMPLATE_KINDS`)
  and `@clipwright/mcp-server` offers a slim template item with the catalog in its description.
- *Server-side:* full-frame templates and template pictures. `title_card` (a hook card: a title in up to two lines on
  a white card, an optional logo picture shown whole and a gradient chip) and `quote` (up to four lines, an author and
  an optional round photo) fill the frame; `stat` counts a number up from zero, on a full frame or over the presenter.
  A full-frame template hides captions, overlays and over-presenter templates while it shows, takes a `wipe`, `flash`
  or `zoom` drawn over the live presenter, and on a long-form run the presenter under it is still billed as face time.
  `logo` and `photo` take `{ asset_id }`: pinned at admission under the template id and slot, a video or another
  account's asset is refused 400 `reference_not_usable` before any hold, and a photo cut to its circle is named in
  `warnings[]`. On a plain run a template picture needs explicit `broll_policy=anyone`, like a layer.
- *Server-side:* templates on a plain script run. A `script` run without inserts, overlays or layout windows
  takes `templates`, `template_theme` and `template_sounds` at 30 credits a second, with no minimum and no face
  seconds. The templates are drawn over its one take; if they cannot be drawn, the video is delivered at the same
  price and `warnings[]` says `templates was not drawn: <reason>`.
- Quotes carry `tariff`: `ugc-per-second-v1` on a plain run, or long form's `pricingVersion` (`long-form-v1`). The
  field is an optional string, so older clients and stored quotes still parse; templates never change it.
- *Server-side:* the `callout` template and template looks. `callout` draws an arrow or a ring onto a point given
  as `target { x, y }` in percent of the frame, pulses twice and rests, with an optional label pill below the point,
  or above it when there is no room or the face is below; the point may sit anywhere, the face rule covers the label.
  A run-level `template_theme { preset?, accent? }` picks `clean_light` (the default when absent) or `bold_dark`, and
  `accent` takes a `#RRGGBB` colour for the pills and accent text. A customer accent under 3:1 against the colours it
  meets is refused 400 at `template_theme.accent` before any hold, never shifted. The look freezes into the timeline,
  so a resumed run draws what it was admitted with, and footprints come from the frozen kind version.
- *Server-side:* three interactive templates with inner quotes. `checklist` draws 2–4 rows of switches or check boxes
  that a cursor clicks in turn; `phone_call` rings an incoming call on a neutral phone at the side and answers it; and
  `compare` sweeps an after picture in over a before picture on a diagonal, full frame. An inner quote
  (`clicks[].quote`, `answer_at`, `reveal_at`) names words inside the template's own: the click, answer or reveal lands
  on their first word, and a click without one is spread evenly. A quote missing from the script, outside the item's
  words, out of the script's order, or on words an insert or full-frame template covers is refused 400 by its path
  before any hold. `compare` takes two pictures, pinned apart as `before` and `after`. Templates still change no price.
- *Server-side:* three more templates and three more looks. `notification` drops a phone notification (an icon, the
  app, a title and a body line) into the band above the face, holds it at least 1.2 s and takes it away before its
  span ends; `progress` completes 2–5 steps in turn, each on its `advance_at` quote (exactly one per step) or spread
  evenly; `rating` fills five stars in turn up to a score in halves. `advance_at` is refused like the other inner
  quotes, and a list of the wrong length too. `template_theme.preset` adds `neon`, `paper` and `mono`, and a customer
  accent is checked against each look's own colours.
- *Server-side:* templates play sounds, well under the voice, from a library of 31 bundled with the composition: a
  checklist click and its switch landing, a phone ringing until it is answered and the answer, a notification dropping
  in, each progress step and rating star, a compare reveal, and a full-frame wipe, zoom or flash. A run plays the
  defaults; `template_sounds: { beat: name }` swaps a beat's sound and `template_sounds: false` plays none. An unknown
  beat or name, or `template_sounds` without templates, is refused 400 by its path before any hold. `GET
  /v1/template-sounds` and the MCP tool `list_template_sounds` list each beat, its default and its names, free. A run
  frozen before this plays none. Sounds change no price. `@clipwright/sdk` adds `listTemplateSounds()`.

### Changed

- *Server-side:* in `mono` the callout's ring and arrow have a white outline, so they read over a dark suit.
- *Server-side:* a template beat spoken before its template has entered (a checklist click before its rows and cursor are
  in, or an answer, step or reveal during the enter) moves to the first frame after the enter, the beats after it keep
  6 frames apart, and `warnings[]` names each move. Runs already rendered keep their frames.
- *Server-side:* captions and the light template look are blue, with no purple: the two-tier and pill captions and the
  `punch` keyword use the reference's periwinkle-to-sky blue, `clean_light` follows it, `bold_dark` sits on a neutral
  near-black ground, `checklist` switches are green when on and red when off in every look, and the `phone_call` screen
  is the device's own teal-to-blue.
- *Server-side:* a template no longer moves captions. While it meets their band it hides them, as the checklist and
  the phone do; a small one elsewhere, such as a notification at the top, leaves them on screen.
- *Server-side:* `generate_image` and `generate_video` cost less. A `seedream-5.0-flash` image costs 5 credits instead
  of 12 and a `flare` image 6 instead of 18; a second of `seedance-2.0-mini` at 720p costs 10 instead of 50,
  `seedance-2.0` at 1080p 91 instead of 250, `kling-3.0` 17 instead of 50 and `gemini-omni-flash-1.1` 19 instead of 55.
  A run already admitted keeps its quoted price.
- *Server-side:* a second of `seedance-2.5` at 480p costs 25 credits instead of 34.
- *Server-side:* every delivered video is encoded once, at a quality setting chosen by eye on text frames, so a
  35-second 1080×1920 video is about 11 MB instead of 27 MB. The resolution is unchanged.

### Fixed

- *Server-side:* a dropped connection while the worker checks on an ordered `make_ugc` clip no longer fails the run
  and charges for it. The worker checks again until its wait deadline, and a run that stays cut off ends with no charge.

## [0.33.0] - 2026-10-20

### Added

- *Server-side:* `POST /v1/uploads/import` downloads a public https PNG or JPEG (up to 10 MB, 20 seconds, up to 3
  redirects) and returns an `upload_id`; private and link-local addresses are refused, and downloads are limited to 30
  attempts per hour per account.
- *Server-side:* `POST /v1/uploads/intents` returns a presigned PUT url for a local PNG or JPEG; the `upload_id`
  becomes usable once the PUT lands, and `GET /v1/uploads/{id}` confirms it. Before the PUT, generations answer
  `upload_not_finished`.
- MCP: `upload_image` takes `url`, and the new `create_upload` and `get_upload` tools work on the hosted server, so a
  remote agent can pass its own picture as `first_frame` or a reference.
- *Server-side:* account assets, switched on since 2026-10-20. `POST /v1/assets` saves a picture from an own
  `generate_image` run, an upload, a public https url or base64, kept until the customer deletes it, and
  `{ asset_id }` works in `references` of both generations and in `first_frame` and `last_frame` of `generate_video`. `GET /v1/assets`,
  `GET /v1/assets/{id}`, `POST /v1/assets/{id}` and `DELETE /v1/assets/{id}` list, read, rename and delete them; an
  account keeps up to 2000 assets and 20 GB and makes up to 100 new ones a day. Free.
- MCP: `create_asset`, `list_assets`, `get_asset`, `update_asset` and `delete_asset`; SDK: `createAsset`,
  `createAssetFromBytes`, `listAssets`, `getAsset`, `updateAsset` and `deleteAsset`.

### Changed

- MCP: on the hosted server, `upload_image` with a `path` now points to `upload_image({url})` and `create_upload`
  instead of `quote_ugc`.
- The n8n workflow `n8n/clipwright-ugc.json` carries sticky notes: an overview with setup and requirements, and one
  note per step, as n8n's template gallery asks. Its whole path, render included, ran on n8n Cloud on 2026-10-20.

### Fixed

- SDK, CLI and MCP no longer retry `url_import_disabled` and `assets_disabled`: both mean the feature is switched off,
  and a repeat gets the same answer.
- `upload_not_finished` tells the agent to PUT the file to its `put_url`, confirm it with `get_upload`, and repeat
  the call.
- *Server-side:* a generation whose `first_frame` or `last_frame` names an unknown source fails before any vendor
  call, at zero credits, instead of running without the frame.

## [0.32.0] - 2026-10-20

### Added

- The public repository ships an n8n workflow, `n8n/clipwright-ugc.json`, built on n8n's own MCP Client node with
  an API key; no community node is needed. It quotes a script, stops when the quote is above `max_credits`, starts the
  render and polls `get_run` every 15 seconds until the run ends. The quote and polling steps ran in n8n 2.43.8; the
  render step and n8n's OAuth credential have not been tried. Setup is in the `@clipwright/mcp-server` README.
- The public repository is a Claude Code and Cursor plugin marketplace: `claude plugin marketplace add
  seocombat/clipwright-mcp`, then `claude plugin install clipwright@clipwright`. The plugin connects the hosted server
  at `https://mcp.clipwright.io/mcp`, which signs in with OAuth, and adds a skill that quotes before it spends credits.
- `SKILL.md` in `@clipwright/mcp-server` carries OpenClaw frontmatter: it needs `node` and `npx` and reads
  `CLIPWRIGHT_API_KEY`. The skill is on ClawHub as `seocombat/clipwright`.
- The four packages name their source repository, `seocombat/clipwright-mcp`, in `package.json`.
- `@clipwright/core` exports `facelessMaxGeneratedImages` and `FACELESS_PUBLIC_MAX_GENERATED_IMAGES` (31): how many
  pictures a faceless video may generate, one per two selected seconds plus four.
- *Server-side:* single generations are on since 2026-10-19: `quote_image`, `generate_image`, `quote_video` and
  `generate_video` no longer answer `generations_disabled`. The 0.31.0 entry announced them as pending.
- *Dashboard:* credits come in three one-time packs: 1,000 for $10, 2,750 for $25 and 6,000 for $50. The dashboard
  has one buy button per pack, and a payment buys one pack.
- *Dashboard:* the landing page is rebuilt. It starts with installing Clipwright in your agent, then shows the kinds
  of video an agent can make with their prices, a quickstart, a real run, actors and voices, and the three packs.

## [0.31.0] - 2026-10-19

### Added

- *Server-side:* the remote MCP server at `https://mcp.clipwright.io/mcp` signs in with OAuth 2.1 and needs no API key.
  A client registers itself, either with a metadata document or with dynamic registration. You approve it at
  app.clipwright.io, and its token carries `mcp:read`, or `mcp:write` for tools that spend credits. Headless agents
  sign in with a device code as the client `clipwright-agent`.
- *Dashboard:* the API keys page lists your connected apps and revokes them, effective on the app's next request.
  Signing in and signing up return you to the page that sent you there.
- `@clipwright/mcp-server` exports `createServer(client, { fileAccess })`, so the same tools can be served over HTTP;
  with `fileAccess: "refuse"`, `upload_image` refuses a local `path`. `ClipwrightClient` in the SDK takes an explicit
  `clientId` (it then ignores `CLIPWRIGHT_CLIENT_ID` and `~/.clipwright`) and an `apiKey` function called per
  request. *Server-side:* a new error code, `insufficient_scope` (403).
- *Server-side (activation pending):* new jobs admitted with required output marking verify signed provenance and a separate
  hidden watermark before delivering generated MP4/PNG/JPEG files; unverifiable required output is withheld with zero charge
  for the failed delivery. Optional `visible_ai_label` defaults to true for newly marked presenter videos, including long form;
  false hides only the visible label. Required machine marking stays enabled, and original uploads and historical files remain
  unchanged. Public contract version: `2026-10-18`. This entry does not announce deployment or activation.
- *Server-side (activation pending):* single paid generations. `generate_image` makes one image and `generate_video`
  makes one silent clip from a prompt, with optional reference images or a first frame. MCP tools: `list_generation_models`,
  `quote_image`, `generate_image`, `quote_video` and `generate_video`. SDK methods: `listGenerationModels`, `quoteImage`,
  `generateImage`, `quoteVideo` and `generateVideo`. An image costs one unit; a clip is priced per requested second. A
  failed generation costs nothing. The routes answer `generations_disabled` until the feature is switched on; this entry
  does not announce activation.

- *Server-side:* upload responses and the upload list include `content_digest`, the SHA-256 of the original bytes, alongside
  `upload_id`. CLI `upload --json` prints both for direct workflow asset binding; the default still prints the URL.
  SDK and MCP preserve the metadata, and the workflow docs show how to copy it without a digest lookup.
  Hand-built TypeScript `UploadResponse` values, including mocks, must supply the new required digest.
- Edit rules for long videos in `@clipwright/core`. The rules gain `cover_min_frames`, the shortest picture over a
  presenter take and the shortest presenter gap between two such pictures; it is `null` where it does not apply, and
  read as `null` when absent. `upload_aspect` may be `{ mode: "exact", epsilon }`, and `max_generated_per_revision`
  may be 0. *Server-side:* `GET /v1/runs/{id}/shots` of a long video carries these rules; the video stays view-only.
- **Breaking:** `SKILLS` gains `revise_long_form`, the revision of a long video that a later release opens. Code with
  an exhaustive `Record<Skill, …>` or `switch` over skills must add it. No run of this skill exists yet.
- *Server-side:* four workflow methods now render: `ugc-product-intro`, `ugc-faq-answer`, `faceless-explainer` and
  `product-image-story`. `plan-run` in the CLI, `run_workflow_plan` in MCP and `runWorkflowPlan` in the SDK buy the
  quoted plan, charged like the video type the method makes. `website-proof-demo` and `kinetic-launch` still only
  plan.
- *Dashboard:* the quickstart names the four workflow methods, and the Workflows section of the docs shows the CLI
  steps from a method's example to a finished run, and how to add your own product photos.
- *Dashboard:* a link to clipwright.io shared in a chat, a social post or a directory shows a preview picture: the
  Clipwright mark and name.

### Changed

- *Dashboard:* a long video's button says **View** instead of **Edit**, because the editor only shows long videos for
  now. The button appears only while the API shows long videos.

### Fixed

- The SDK reads server responses tolerantly: a field that a newer server adds to a quote, the generation models list,
  a run or a workflow answer no longer makes `ClipwrightResponseError` throw in an installed client. A response
  missing a required field still fails.
- *Server-side:* UGC output evidence accepts the measured AAC-LC tail beyond the last video frame, up to two
  AAC frames at the measured sample rate. It retains the container duration and existing billing behavior.
- *Server-side:* a short UGC video is charged for its picture, not for the audio that runs past the last frame.
  An 8.96-second video whose AAC track ends 0.04 s later was charged for 10 seconds; it is now charged for 9.
  `duration_seconds` still reports the file's full length.
- *Server-side:* UGC workflow quotes explicitly warn that duration and credits are estimates, so the final charge
  may differ. Short UGC keeps measured-duration rounding; long-form keeps its separate frozen face-time tariff.
  SDK, CLI and MCP retain the advice in the native quote warnings. Billing calculations are unchanged.
- UGC workflow outcomes expose the measured final-file format, duration and
  digest after verified delivery. Missing or damaged evidence stays explicit;
  the native video result and settlement remain available.
- *Server-side:* generated scenes in `product-image-story` use up to two distinct original product photos as
  references, including the opener image. The first anchors shape; extra originals keep their image placements.
  Plan readiness and the quote disclose the selection and possible visual differences. Older paid checkpoints
  reuse their existing scenes with a warning when product-photo conditioning cannot be verified. Revisions and
  candidates retain that known limitation through later edits.
- The examples of `ugc-product-intro` and `ugc-faq-answer` named the actor `actor_male`, which does not exist, so a
  plan built from either example was refused at the quote with `actor_unavailable`. They name `actor_marcus` now. Both
  cards get a new `content_digest`; a plan pinned to the old one needs a new revision.

## [0.30.0] - 2026-10-17

### Added

- Upload list: `listUploads` in the SDK and `uploads` in the CLI read the account's uploads that a revision still
  takes, newest first and one per picture. Each comes with a freshly signed url and `usable_until`, its creation plus
  30 days of storage less a two-hour margin. Free. *Server-side:* `GET /v1/uploads`.
- *Dashboard:* the editor's **Edit shot** dialog makes a new picture or clip for one shot and shows it beside the one in
  the video; you keep it or discard it. A result costs its price once it is made, kept or discarded; nothing if it fails.
  **Replace with a file** and the **Uploads** tab place your own picture in a shot at no cost, and **Generated assets**
  lists what you made for the video.
- *Dashboard:* long videos open in the editor to view. Each presenter take and each inserted picture or clip is a shot
  you can select and play, with the words said over it; a take also shows how many seconds of the video have the face
  on screen. Editing long videos comes later. *Server-side:* `GET /v1/runs/{id}/shots` answers a delivered long-form
  run with `planned: true` and the new `editable.state` `view_only`; a draft save of such a run gets 409
  `run_not_editable`.

### Fixed

- *Server-side:* uploads made before 2026-10-05T19:49Z are no longer listed or taken by a revision. The storage rule of
  that time deleted their files after 7 days, so a revision that named one failed at no charge.

## [0.29.0] - 2026-10-16

### Added

- Workflow plans: a method from the public workflow catalog becomes a plan that you prepare, save, approve and
  quote for free, and then start as one paid UGC or faceless run with an explicit idempotency key. `listWorkflows`,
  `getWorkflow`, `createWorkflowPlan`, `getWorkflowPlan`, `saveWorkflowPlan`, `approveWorkflowPlan`,
  `quoteWorkflowPlan` and `runWorkflowPlan` in the SDK; `workflows`, `workflow-show`, `plan-create`, `plan-show`,
  `plan-save`, `plan-approve`, `plan-quote` and `plan-run` in the CLI; the MCP tools `list_workflows`, `get_workflow`,
  `prepare_workflow_plan`, `get_workflow_plan`, `approve_workflow_plan`, `quote_workflow_plan` and
  `run_workflow_plan`. Approval and the paid start are separate explicit calls; nothing quotes, approves or starts on
  its own. A method starts only once it is enabled on the server; until then its availability says why. `getRun` of a
  workflow run carries the purchased plan revision and its receipt. *Dashboard:* the videos list labels a workflow
  run with its plan, method and revision.
- *Dashboard:* the editor of a faceless video edits its draft: move a cut by dragging it or with the keys, set a shot's
  start, end or length, start or end it on a word, remove a picture, and regenerate a picture or describe a new one.
  The draft saves itself. "Copy as API call" copies the revision as `curl` and as the MCP `revise_run` call, and
  "Render new version" shows the quote and starts the revision, which the header then follows to "Version ready".
  An answer that does not come is held in the browser, so a retry starts no second revision.
- A shot of a faceless video can get a candidate: one picture or clip made for that shot, to keep or discard in a
  revision. `quoteCandidate`, `createCandidate` and `listCandidates` in the SDK, `candidate-quote`, `candidate` and
  `candidates` in the CLI, and the MCP tools `quote_candidate` and `create_candidate`. The quote charges nothing. A
  delivered candidate is charged its one unit whether it is kept or discarded; one that fails is charged nothing.
  An identical request returns the same run; `take` (`--take` in the CLI)
  makes another candidate on purpose. `candidate` prints the quote and starts nothing without `--yes`. While shot
  candidates are closed on the server, every call answers `editing_disabled`.

### Changed

- **Breaking:** `ApiFailure` gains the kinds `workflow_invalid`, `workflow_conflict` and `workflow_not_ready`, for
  TypeScript callers that switch on the kind. Each keeps every issue and warning of the refusal.
- The agent report of `edit_ceiling_reached` and `edit_invalid` names a paid edit and the request, not a revision and
  a document, since shot candidates are refused with the same codes. *Dashboard:* the docs page lists the prices of a
  shot candidate.

## [0.28.0] - 2026-10-15

The revision of a faceless video is paid and open: `quoteRevision` and `startRevision` in the SDK, `revise-quote` and
`revise` in the CLI, and the MCP tools `quote_revision` and `revise_run`, which make the server list 17 tools. Three
failure kinds are new: `editing_closed`, `edit_ceiling_reached` and `edit_invalid`.

### Added

- A finished faceless video can be revised: `quoteRevision` and `startRevision` in the SDK, `revise-quote` and
  `revise` in the CLI, and the MCP tools `quote_revision` and `revise_run`. A revision is a new run made from the
  edited document, or from shots named to be generated anew. The quote charges nothing. An identical request returns
  the same run; `attempt` (`--retry` in the CLI) starts a second revision on purpose. A revision that delivers is
  charged its quoted total; one that fails is charged nothing. While paid
  edits are closed on the server, both calls answer `editing_disabled`.

### Changed

- **Breaking:** `@clipwright/core`, for TypeScript callers: the union `ApiFailure` has three more members,
  `editing_closed`, `edit_ceiling_reached` and `edit_invalid`. A `switch` over `failure.kind` that is checked for
  exhaustiveness does not compile until it handles them. Code that does not switch on the kind is not affected.
- The refusals of the revision routes have failure kinds of their own: `editing_closed` for the 503s
  `editing_disabled`, `editing_not_priced` and `editing_window_not_set`, which are no longer retried as server errors;
  `edit_ceiling_reached` with the limit, the count and the runs counted; `edit_invalid` with the issues of the
  document. They were `server_error` and a `client_error` without their fields.
- *Dashboard:* `/videos` lists faceless videos as well as UGC videos. A faceless video has no still frame, so its
  tile says that no preview was recorded, and a click plays it like any other tile. "Get video link" on the Balance
  page now gives the link of a faceless video, where it used to answer "No video for this run.".
- *Dashboard:* a revision is labelled with the run it revises on the Balance page and on `/videos`, and the docs page
  lists the prices of a revision.

## [0.27.0] - 2026-10-13

The shots of a finished video can be read, and the draft of an edit can be kept: `getRunShots`, `getRunEdit` and
`saveRunEdit` in the SDK, `shots`, `edit-show` and `edit-save` in the CLI, and the MCP tool `get_run_shots`. A draft
charges nothing and renders nothing, and no call makes a video from it yet.

### Added

- *Server-side:* the API reads the shots of a run and keeps the draft of an edit. `GET /v1/runs/{id}/shots` returns
  each shot of a finished video: its span in frames, its kind, the words it covers, its description and a signed link
  to its source picture or clip. A run with no shots to show answers `planned: false` with the reason, which is an
  answer and not an error. `GET` and `POST /v1/runs/{id}/edit` read and save a draft: a document of the wanted
  timeline, stored with a version. A save names the version it was written against and is refused with 409
  `edit_conflict` when the draft has another. The three calls are free. A draft charges nothing and renders
  nothing, and no call makes a video from it.
- `@clipwright/sdk`: `getRunShots(runId)`, `getRunEdit(runId)` and `saveRunEdit(runId, { base_version, document })`.
  The two 409 refusals of a draft arrive as `ClipwrightApiError` with their fields: `failure.version` on
  `edit_conflict`, `failure.state` and `failure.reason` on `run_not_editable`. `saveRunEdit` sends one request and
  never repeats it.
- `@clipwright/cli`: `shots <run>` lists the shots of a run, `edit-show <run>` prints the draft as JSON, and
  `edit-save <run> --file <path>` saves the file `edit-show` printed. A save answered 409 reads the draft once: when
  the draft already holds the file's document one version later, an earlier send went through and the save is
  reported as done; otherwise the command reports the conflict and the stored version.
- `@clipwright/mcp-server`: the tool `get_run_shots`, read-only. The MCP server now lists fifteen tools. The draft
  of an edit has no tool: it is read and saved over REST, the SDK and the CLI.
- `@clipwright/core` exports the contract of these calls, also on the subpath `@clipwright/core/edit`: `runShots`,
  `runEdit` and `saveRunEdit`, which the API emits and takes, and `runShotsRead` and `runEditRead`, which a client
  parses a response with. The read schemas take as plain strings the names a later API may add: a kind of shot, an
  action, a line, the code of an issue. The document of a draft keeps the keys a client does not know.
  `parseApiFailure` returns the kinds `edit_conflict` and `run_not_editable` for the two 409 bodies, and
  `agentFailureReport` carries `version`, `state` and `reason`.

### Changed

- **Breaking:** `@clipwright/core`, for TypeScript callers: the union `ApiFailure` has two more members,
  `edit_conflict` and `run_not_editable`. A `switch` over `failure.kind` that is checked for exhaustiveness does not
  compile until it handles them, and a 409 body with either code no longer parses as `client_error`. Code that
  does not switch on the kind is not affected.
- `@clipwright/sdk`: a `ClipwrightResponseError` of a call that starts no run now reads "No run was created and no
  credits were spent, and a retry creates no run and spends none." in place of "Nothing was created; retrying is
  safe.". The old sentence was false of `setActorDefaults` and would be of `saveRunEdit`: such a call may have
  stored what it was sent.
- *Dashboard:* the table "When a call fails" of the API docs lists the two refusals of a draft, and its row of
  ordinary refusals names status 422, which an upload that is not a readable image is answered with.
- *Server-side:* an uploaded image is kept for 30 days instead of 7, as long as the media of a finished run. The
  link returned by `POST /v1/uploads` is still valid for 24 hours; upload the same file again to get a fresh one.
  `@clipwright/core` states the period as `UPLOAD_OBJECT_RETENTION_DAYS`, now 30.

Older releases, 0.26.1 and earlier: see the
[full changelog as of 0.53.0](https://github.com/seocombat/clipwright-mcp/blob/v0.53.0/CHANGELOG.md).
