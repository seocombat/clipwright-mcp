import { FACELESS_ROUTES, type FacelessRoute } from "@clipwright/core";

import { commandLine } from "./output.js";

export const GUIDE_PATHS = ["ad", "talking_head", "faceless", "image", "clip", "remake", "trends"] as const;
export type GuidePath = (typeof GUIDE_PATHS)[number];

interface GuideStep { what: string; quote_command?: string; start_command: string; requires_approval: boolean; pick?: FacelessRoute }

interface PathEntry { title: string; when: string; cues: RegExp[]; steps: (goal: string) => GuideStep[] }

const routeName = (route: FacelessRoute): string => FACELESS_ROUTES.find((entry) => entry.route === route)!.name;
const ROUTE_NAMES = FACELESS_ROUTES.map((entry) => entry.name.toLowerCase()).join(", ");

const free = (what: string, words: string[]): GuideStep => ({ what, start_command: commandLine(words), requires_approval: false });
const paid = (what: string, quote: string[], start: string[]): GuideStep =>
  ({ what, quote_command: commandLine(quote), start_command: commandLine(start), requires_approval: true });

const PATHS: Record<GuidePath, PathEntry> = {
  remake: {
    title: "A video like a reel you bring",
    when: "The user brings a reel or a link to make one like it.",
    cues: [/https?:\/\/\S*(instagram|tiktok|youtu|reel)/, /\b(like|similar to|same as|remake|recreate|copy) (this|that|the) (reel|video|tiktok|short)/,
      /\bremake\b/, /как (в )?(этом|этот|том|тот) (рилс|ролик|видео)/, /ремейк|повтори(ть)? (этот|такой) ролик/],
    steps: (goal) => [
      paid("Break the reel down: its hook, beats, shots and words.", ["quote-analysis", "--set", "source_url=<link>"],
        ["analyze-reference", "--set", "source_url=<link>", "--max-credits", "<credits>", "--wait"]),
      ...(asksForPresenter(goal) ? PATHS.talking_head.steps(goal) : [free("Make a clip that looks filmed on a phone, on the reel's mechanic and in the user's own words: read this guide and follow it. " +
        "For a drawn reel with no presenter, or a topic with no product, run guided with --path faceless instead.",
      ["get-ad-guide", "--set", "section=phone_clip"])]),
    ],
  },
  talking_head: {
    title: "A person talking to camera",
    when: "The user asks for a presenter, a testimonial or someone speaking to camera.",
    cues: [/\b(talking head|talks? (to|into) (the )?camera|speak(s|ing)? (to|into) (the )?camera|to camera|testimonial|presenter|spokesperson|avatar)\b/,
      /в камеру|говорящ|ведущ(ий|ая|его|ему|ей|ую|им)(?![а-яё])|отзыв|блогер (говорит|рассказывает)|аватар/],
    steps: () => [
      free("Write the spoken script from the goal, show it to the user, and pick a voice from this list.", ["voices"]),
      paid("Price the video for that script, then start it.", ["quote", "--script", "<script>"],
        ["make", "--script", "<script>", "--max-credits", "<credits>"]),
    ],
  },
  trends: {
    title: "Find what took off first",
    when: "The user wants to know what works on a topic before making anything.",
    cues: [/\b(trend(s|ing)?|viral|went viral|what works|took off|blew up)\b/, /тренд|вирусн|что заходит|залетел/],
    steps: () => [
      paid("Find reels on the topic that took off in the last 7 days.", ["quote-trends", "--set", "keywords=<topic in a few words>"],
        ["find-trends", "--set", "keywords=<topic in a few words>", "--max-credits", "<credits>", "--wait"]),
      free("Show 3 to 5 of them with views and x_median; the user picks one, then run guided with --path remake.",
        ["guided", "--goal", "<goal>", "--path", "remake"]),
    ],
  },
  ad: {
    title: "An ad that looks filmed on a phone",
    when: "The user wants an ad or a product video and has not asked for a person talking to camera.",
    cues: [/\b(ad|ads|advert|advertisement|commercial|promo|ugc|product video|launch video)\b/, /реклам|промо|продающ/],
    steps: () => [
      free("Read the ad workflow; it says when another kind of ad fits better.", ["get-ad-guide", "--set", "section=workflow"]),
      free("Read how the phone clip is made: every shot in one clip.", ["get-ad-guide", "--set", "section=phone_clip"]),
      paid("Make each picture the clip needs.", ["quote-image", "--file", "<shot picture.json>"], ["generate-image", "--file", "<shot picture.json>", "--wait"]),
      paid("Only for an ad not in English: record its lines before the clip; the person speaks them, or a narrator does, as the workflow says.",
        ["quote-voice", "--set", "text=<script>"], ["make-voice", "--set", "text=<script>", "--wait"]),
      paid("Make the clip, all its shots in one call.", ["quote-video", "--file", "<shot clip.json>"], ["generate-video", "--file", "<shot clip.json>", "--wait"]),
      paid("Cut the clip, with its captions, into the ad.", ["quote-edit", "--file", "<edit.json>"],
        ["render-edit", "--file", "<edit.json>", "--max-credits", "<credits>", "--output", "ad.mp4"]),
    ],
  },
  faceless: {
    title: "A video without a presenter",
    when: "A story, list, how-to, kids or cartoon video, or a topic with no product.",
    cues: [/\b(faceless|story|stories|list|top \d+|\d+ (facts|reasons|ways|tips)|facts|how[- ]to|explainer|cartoon|animated|kids|slideshow|narrat)/,
      /без лица|истори|факт|топ[- ]?\d|список|как сделать|объясн|мульт|для детей|слайд/],
    steps: (goal) => [
      free(`Price it and show the user the ways the quote lists, each with its price: ${ROUTE_NAMES}. The user picks one; ` +
        "the price is no go-ahead.", ["quote-faceless", "--brief", goal, "--duration", "30"]),
      { ...paid(`${routeName("pictures")}: start it once the user agrees to the quoted credits.`,
        ["quote-faceless", "--brief", goal, "--duration", "30"],
        ["make-faceless", "--brief", goal, "--duration", "30", "--max-credits", "<credits>", "--output", "video.mp4"]), pick: "pictures" },
      { ...free(`${routeName("cartoon")}: read its workflow and follow it; each paid step there has its own quote.`,
        ["get-film-guide", "--set", "format=cartoon", "--set", "section=workflow"]), pick: "cartoon" },
      { ...free(`${routeName("explainer")}: read its guide and follow it; each paid step there has its own quote.`,
        ["get-film-guide", "--set", "format=explainer"]), pick: "explainer" },
    ],
  },
  image: {
    title: "One image",
    when: "The user asks for a single picture: a poster, a cover or a product shot.",
    cues: [/\b(an? |one |single )(image|picture|photo|poster|thumbnail|cover)\b/, /\b(image|picture|poster|thumbnail) of\b/,
      /картинк|изображени|постер|обложк|фото (для|с)/],
    steps: (goal) => [
      free("Pick a model and its size.", ["list-generation-models"]),
      paid("Make the image.", ["quote-image", "--set", `prompt=${goal}`, "--set", "model=<model>", "--set", "aspect_ratio=9:16"],
        ["generate-image", "--set", `prompt=${goal}`, "--set", "model=<model>", "--set", "aspect_ratio=9:16", "--output", "image.png"]),
    ],
  },
  clip: {
    title: "One short clip",
    when: "The user asks for a single clip or a b-roll shot, not a finished video.",
    cues: [/\b(an? |one |single )(clip|shot|b-roll|broll)\b/, /\bb-?roll\b/, /клип|футаж|один кадр|короткий план/],
    steps: (goal) => [
      free("Pick a model, its mode and length.", ["list-generation-models"]),
      paid("Make the clip.", ["quote-video", "--set", `prompt=${goal}`, "--set", "model=<model>", "--set", "mode=<mode>",
        "--set", "aspect_ratio=9:16", "--set", "duration_s:=5"],
      ["generate-video", "--set", `prompt=${goal}`, "--set", "model=<model>", "--set", "mode=<mode>", "--set", "aspect_ratio=9:16",
        "--set", "duration_s:=5", "--output", "clip.mp4"]),
    ],
  },
};

const PRESENTER_REFUSED = new RegExp([
  String.raw`\b(without|no|not|never|(don't|do not|doesn't|does not)( \w+)?)( an?| any| the)?( talking| ai)? ?(presenter|spokesperson|avatar|talking head|testimonial)s?\b`,
  String.raw`\b(no one|nobody|no person|without anyone|without a person) ?(is )?(talk|speak)(s|ing)? (to|into) (the )?camera\b`,
  String.raw`(без|не (нужен|нужна|нужны|нужно|надо|хочу|хотим)) (говорящ\S* )?(ведущ|аватар|говорящ|отзыв)\S*( голов\S*)?`,
  String.raw`(ведущ|аватар)\S* не (нуж|над)\S*`,
].join("|"), "g");

const wishOf = (goal: string): string => goal.toLowerCase().replaceAll("’", "'").replace(PRESENTER_REFUSED, " ");
const asksForPresenter = (goal: string): boolean => PATHS.talking_head.cues.some((cue) => cue.test(wishOf(goal)));

const NOT_RECOMMENDED: Partial<Record<GuidePath, { path: GuidePath; why: string }[]>> = {
  ad: [{ path: "talking_head", why: "Only when the user asks for a person talking to camera." }],
  remake: [{ path: "talking_head", why: "Only when the user asks for a presenter, even if the reel has one." }],
  faceless: [{ path: "talking_head", why: "The goal names no presenter." }],
  talking_head: [{ path: "faceless", why: "The user asked for a person on screen." }],
  image: [{ path: "faceless", why: "The user asked for one picture, not a video." }],
  clip: [{ path: "ad", why: "The user asked for one clip, not a finished video." }],
};

const PRODUCT = /\b(product|brand|shop|store|app|business|service|cafe|restaurant|salon|startup)\b|продукт|бренд|магазин|кафе|приложени|бизнес|сервис|салон/;

export function guidedPlan(goal: string, chosen?: GuidePath): Record<string, unknown> {
  const text = wishOf(goal);
  const scores = GUIDE_PATHS.map((path) => ({ path, score: PATHS[path].cues.filter((cue) => cue.test(text)).length }))
    .filter((entry) => entry.score > 0).sort((a, b) => b.score - a.score);
  const matched = new Set(scores.map((entry) => entry.path));
  const pick = chosen ?? (matched.has("remake") ? "remake" : matched.has("talking_head") ? "talking_head"
    : scores.length === 1 || (scores.length > 1 && scores[0]!.score > scores[1]!.score) ? scores[0]!.path : undefined);
  const describe = (path: GuidePath) => ({ path, title: PATHS[path].title, when: PATHS[path].when });
  if (pick === undefined) {
    const choices: GuidePath[] = scores.length > 1 ? scores.map((entry) => entry.path)
      : PRODUCT.test(text) ? ["ad", "talking_head", "faceless", "trends"] : ["ad", "talking_head", "faceless", "image", "clip"];
    return {
      goal, recommended: null,
      questions: [{ question: "Which of these should it be?", flag: "--path",
        choices: choices.map((path) => ({ value: path, description: `${PATHS[path].title}: ${PATHS[path].when}` })) }],
      next: commandLine(["guided", "--goal", goal, "--path", "<choice>"]),
      ...(PRODUCT.test(text) && { hint: "Not sure which? Start from what took off on the topic: --path trends." }),
    };
  }
  return {
    goal,
    recommended: { ...describe(pick), why: chosen === undefined ? `Picked from the words of the goal. ${PATHS[pick].when}` : "Chosen with --path.",
      steps: PATHS[pick].steps(goal) },
    alternatives: GUIDE_PATHS.filter((path) => path !== pick && matched.has(path)).map(describe),
    not_recommended: pick === "remake" && asksForPresenter(goal) ? [] : NOT_RECOMMENDED[pick] ?? [],
    rule: "Run each quote_command first and show its credits; run a start_command marked requires_approval only after the user agrees. " +
      "Fill each <blank>; <credits> is the number the quote shows. A step with pick applies only to the way the user picked.",
  };
}
