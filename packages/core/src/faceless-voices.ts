import type { Gender } from "./default-actor.js";
import { scriptLanguageOf } from "./caption-language.js";
import { namingLanguageOf } from "./naming.js";
import { SCRIPT_VOICE_NOTE_HEAD } from "./script-voice.js";
import { countWords, estimateWordsPerSecond } from "./pacing.js";
import type { CatalogLanguage } from "./voice-catalog.js";
import { detectScriptFamily, scriptLetterCounts } from "./voices.js";
import { FACELESS_MAX_SELECTED_SECONDS, FACELESS_MIN_SELECTED_SECONDS, facelessEstimateFloorSec, facelessMaxEstimateFrames } from "./faceless-price.js";

export const FACELESS_SPEECH_MODEL = "narrator-v1";

export interface FacelessVoice {
  language: CatalogLanguage;
  gender: Gender;
  description: string;
}

export const FACELESS_VOICES = {
  narrator_en_wise_lady: { language: "en", gender: "female", description: "Wise, genial middle-aged woman with a British accent" },
  narrator_en_kind_girl: { language: "en", gender: "female", description: "Kind, calm young woman with an American accent" },
  narrator_en_firm_lady: { language: "en", gender: "female", description: "Mature, commanding middle-aged woman with an American accent" },
  narrator_en_gentle_man: { language: "en", gender: "male", description: "Gentle, warm man with an American accent" },
  narrator_en_deep_gentleman: { language: "en", gender: "male", description: "Deep-voiced, thoughtful gentleman with a British accent" },
  narrator_en_storyteller: { language: "en", gender: "male", description: "Senior storyteller with a friendly Southern American accent" },
  narrator_en_brisk_man: { language: "en", gender: "male", description: "Brisk, confident professional man with an American accent" },
  narrator_ru_ambitious_woman: { language: "ru", gender: "female", description: "Warm, thoughtful young woman (Russian)" },
  narrator_ru_bright_queen: { language: "ru", gender: "female", description: "Bright, playful young woman (Russian)" },
  narrator_ru_reliable_man: { language: "ru", gender: "male", description: "Steady, reliable middle-aged man (Russian)" },
  narrator_ru_deep_man: { language: "ru", gender: "male", description: "Deep-voiced man (Russian)" },
  narrator_es_serene_woman: { language: "es", gender: "female", description: "Soothing, serene young woman (Spanish)" },
  narrator_es_storyteller: { language: "es", gender: "male", description: "Middle-aged narrator for storytelling (Spanish)" },
  narrator_pt_wise_lady: { language: "pt", gender: "female", description: "Smooth, wise middle-aged woman (Portuguese)" },
  narrator_pt_storyteller: { language: "pt", gender: "male", description: "Middle-aged narrator for storytelling (Portuguese)" },
  narrator_fr_classic_man: { language: "fr", gender: "male", description: "Classic narrator for storytelling (French)" },
  narrator_it_calm_woman: { language: "it", gender: "female", description: "Calm, diligent woman (Italian)" },
  narrator_it_classic_man: { language: "it", gender: "male", description: "Classic middle-aged narrator (Italian)" },
  narrator_tr_confident_woman: { language: "tr", gender: "female", description: "Clear, confident middle-aged woman (Turkish)" },
  narrator_tr_mature_man: { language: "tr", gender: "male", description: "Deep, mature, soft-spoken man for social video (Turkish)" },
} as const satisfies Record<string, FacelessVoice>;
export type FacelessVoiceName = keyof typeof FACELESS_VOICES;
export const FACELESS_VOICE_NAMES = Object.keys(FACELESS_VOICES) as [FacelessVoiceName, ...FacelessVoiceName[]];

export const DEFAULT_FACELESS_VOICE = "narrator_en_wise_lady" satisfies FacelessVoiceName;

export function isFacelessVoiceName(name: string): name is FacelessVoiceName {
  return Object.hasOwn(FACELESS_VOICES, name);
}

export const FACELESS_MEASURED_WORDS_PER_SECOND: Partial<Record<FacelessVoiceName, number>> = {
  narrator_en_wise_lady: 3.095, narrator_en_kind_girl: 3.125, narrator_en_firm_lady: 3.074, narrator_en_gentle_man: 3.324,
  narrator_en_deep_gentleman: 3.119, narrator_en_storyteller: 2.848, narrator_en_brisk_man: 3.606,
  narrator_tr_confident_woman: 2.418, narrator_tr_mature_man: 2.277,
};

export const FACELESS_MEASURED_CHARACTERS_PER_SECOND: Partial<Record<FacelessVoiceName, number>> = {
  narrator_en_wise_lady: 15.115, narrator_en_kind_girl: 15.262, narrator_en_firm_lady: 15.011, narrator_en_gentle_man: 16.232,
  narrator_en_deep_gentleman: 15.229, narrator_en_storyteller: 13.908, narrator_en_brisk_man: 17.608,
  narrator_tr_confident_woman: 16.05, narrator_tr_mature_man: 15.118,
};

type FacelessVoiceLanguage = (typeof FACELESS_VOICES)[FacelessVoiceName]["language"];

export const FACELESS_LANGUAGE_VOICES = {
  en: DEFAULT_FACELESS_VOICE, ru: "narrator_ru_ambitious_woman", es: "narrator_es_serene_woman", pt: "narrator_pt_wise_lady",
  fr: "narrator_fr_classic_man", it: "narrator_it_calm_woman", tr: "narrator_tr_confident_woman",
} as const satisfies Record<FacelessVoiceLanguage, FacelessVoiceName>;

const isVoiceLanguage = (language: string): language is FacelessVoiceLanguage => Object.hasOwn(FACELESS_LANGUAGE_VOICES, language);

function textLanguageOf(text: string): string {
  const letters = scriptLanguageOf(text), language = namingLanguageOf(text, letters);
  return language === "und" ? letters : language;
}
function spokenLanguageOf(input: { script?: string | undefined; brief?: string | undefined }): string | undefined {
  const text = input.script ?? input.brief?.split(`\n\n${SCRIPT_VOICE_NOTE_HEAD}`)[0];
  return text === undefined ? undefined : textLanguageOf(text);
}

export function facelessDefaultVoiceName(input: { format?: string | undefined; script?: string | undefined; brief?: string | undefined } | undefined):
  FacelessVoiceName {
  const { name } = facelessVoiceChoice({ ...input, voice: undefined });
  return isFacelessVoiceName(name) ? name : DEFAULT_FACELESS_VOICE;
}

export function facelessVoiceChoice(input: { voice?: string | undefined; format?: string | undefined; script?: string | undefined; brief?: string | undefined }):
  { name: string; source: "asked" | "language" | "default" } {
  if (input.voice !== undefined) return { name: input.voice, source: "asked" };
  const language = spokenLanguageOf(input);
  if (language === undefined || !isVoiceLanguage(language)) return { name: DEFAULT_FACELESS_VOICE, source: "default" };
  let fastest: FacelessVoiceName | undefined;
  for (const name of input.format === "explainer" && input.script !== undefined ? FACELESS_VOICE_NAMES : []) {
    const pace = FACELESS_MEASURED_WORDS_PER_SECOND[name];
    if (FACELESS_VOICES[name].language !== language || pace === undefined) continue;
    if (fastest === undefined || pace > FACELESS_MEASURED_WORDS_PER_SECOND[fastest]!) fastest = name;
  }
  return { name: fastest ?? FACELESS_LANGUAGE_VOICES[language], source: "language" };
}

export function facelessSpeechWordsPerSecond(input: { voice?: string | undefined; format?: string | undefined; script: string }): number {
  const voice = measuredSpeaker(input);
  return (voice ? FACELESS_MEASURED_WORDS_PER_SECOND[voice] : undefined) ?? estimateWordsPerSecond(input.script);
}

function measuredSpeaker(input: { voice?: string | undefined; format?: string | undefined; script: string }): FacelessVoiceName | undefined {
  const voice = input.voice !== undefined && isFacelessVoiceName(input.voice) ? input.voice : facelessDefaultVoiceName(input);
  const alphabet = detectScriptFamily(input.script);
  return alphabet === "neutral" || alphabet === VOICE_LANGUAGE[FACELESS_VOICES[voice].language].alphabet ? voice : undefined;
}

export function facelessEstimatedSeconds(input: { voice?: string | undefined; format?: string | undefined; script: string }): number {
  return Math.max(1, Math.round(facelessEstimatedSecondsExact(input)));
}

const SPOKEN_DIGIT_WORD = "nnnnn";
export function facelessSpokenText(script: string): string {
  return script.normalize("NFD").replace(/\p{Cf}|[̀-ͯ]/gu, "").normalize("NFC")
    .replace(/(?<![\p{L}\p{Nd}])\p{Nd}+(?:[.,]\p{Nd}+)*(?![\p{L}\p{Nd}])/gu, group => Array(Math.ceil((group.match(/\p{Nd}/gu) ?? []).length / 2)).fill(SPOKEN_DIGIT_WORD).join(" "))
    .replace(/\s+/gu, " ").trim();
}

export function facelessEstimatedSecondsExact(input: { voice?: string | undefined; format?: string | undefined; script: string }): number {
  const voice = measuredSpeaker(input), perSecond = voice ? FACELESS_MEASURED_CHARACTERS_PER_SECOND[voice] : undefined;
  const spoken = facelessSpokenText(input.script);
  return perSecond ? Array.from(spoken).length / perSecond : countWords(spoken) / facelessSpeechWordsPerSecond(input);
}

export function facelessScriptSeconds(input: { voice?: string | undefined; format?: string | undefined; script: string }): number {
  return Math.min(FACELESS_MAX_SELECTED_SECONDS, Math.max(FACELESS_MIN_SELECTED_SECONDS, Math.ceil(facelessEstimatedSecondsExact(input) - 1e-9)));
}
export function facelessScriptLengthNote(input: { voice?: string | undefined; format?: string | undefined; script: string }): string {
  const seconds = Math.ceil(facelessEstimatedSecondsExact(input) - 1e-9), words = countWords(input.script);
  return `No duration_seconds was sent: ${words} word${words === 1 ? "" : "s"} ≈ ${seconds} s with this voice, so the video is quoted ` +
    `and made at ${facelessScriptSeconds(input)} s`;
}

export function facelessEstimateRefusal(input: { voice?: string | undefined; format?: string | undefined; script: string },
  selectedFrames: number): string | null {
  const seconds = facelessEstimatedSecondsExact(input), floor = facelessEstimateFloorSec(selectedFrames);
  const ceiling = facelessMaxEstimateFrames(selectedFrames) / 25;
  const short = seconds < floor;
  if (!short && Math.round(seconds) <= ceiling) return null;
  const spoken = facelessSpokenText(input.script), words = countWords(spoken), voice = measuredSpeaker(input);
  const perSecond = voice ? FACELESS_MEASURED_CHARACTERS_PER_SECOND[voice] : undefined;
  const wordsPerSecond = perSecond && words ? perSecond * words / Array.from(spoken).length : facelessSpeechWordsPerSecond(input);
  const gap = Math.max(1, Math.ceil((short ? floor - seconds : seconds - ceiling) * wordsPerSecond - 1e-9));
  const longest = selectedFrames >= FACELESS_MAX_SELECTED_SECONDS * 25;
  const fix = short ? `add about ${gap} word${gap === 1 ? "" : "s"}`
    : `cut about ${gap} word${gap === 1 ? "" : "s"}${longest ? "" : " or choose a longer duration_seconds"}`;
  return `the script reads about ${Math.floor(seconds * 10) / 10} s; a ${selectedFrames / 25} s video needs ` +
    `${Math.ceil(floor * 10 - 1e-9) / 10} to ${ceiling} s of speech: ${fix}`;
}

const VOICE_LANGUAGE = {
  en: { voice: "an English voice", alphabet: "latin" },
  ru: { voice: "a Russian voice", alphabet: "cyrillic" },
  es: { voice: "a Spanish voice", alphabet: "latin" },
  pt: { voice: "a Portuguese voice", alphabet: "latin" },
  fr: { voice: "a French voice", alphabet: "latin" },
  it: { voice: "an Italian voice", alphabet: "latin" },
  tr: { voice: "a Turkish voice", alphabet: "latin" },
} as const satisfies Record<FacelessVoiceLanguage, { voice: string; alphabet: "cyrillic" | "latin" }>;

const ALPHABET_LETTERS = { cyrillic: "Cyrillic letters", latin: "Latin letters" } as const;

const LIST_HINT = "list_voices with skill=make_faceless names the voices of each language";

const UNVOICED_LANGUAGES: Readonly<Record<string, string>> = { el: "Greek", ja: "Japanese", zh: "Chinese", ko: "Korean", ar: "Arabic", hi: "Hindi", ta: "Tamil" };

export function buildFacelessVoiceWarnings(input: {
  voice?: string | undefined;
  script?: string | undefined;
  brief?: string | undefined;
}): string[] {
  const spoken = spokenLanguageOf(input), text = input.script === undefined ? "brief" : "script";
  if (input.voice === undefined && spoken !== undefined && !isVoiceLanguage(spoken)) {
    const unvoiced = UNVOICED_LANGUAGES[spoken];
    return [`${unvoiced === undefined ? `the language of the ${text} could not be told as one we have a narration voice for`
      : `no narration voice of ours speaks ${unvoiced}, the language of the ${text}`}: ${DEFAULT_FACELESS_VOICE} reads it with its own ` +
      `accent; pass voice to pick another; ${LIST_HINT}`];
  }
  if (input.voice === undefined || !isFacelessVoiceName(input.voice)) return [];
  const language = VOICE_LANGUAGE[FACELESS_VOICES[input.voice].language];
  const named = `voice "${input.voice}" is ${language.voice}, but`;
  if (input.script !== undefined) {
    const alphabet = detectScriptFamily(input.script);
    if (alphabet === "neutral" || alphabet === language.alphabet) return [];
    return [
      `${named} the script is written in ${ALPHABET_LETTERS[alphabet]}: the voice may mispronounce it, and the video may ` +
        `come out longer than its length limit and fail; ${LIST_HINT}`,
    ];
  }
  if (input.brief === undefined) return [];
  const letters = scriptLetterCounts(input.brief);
  const other = language.alphabet === "cyrillic" ? "latin" : "cyrillic";
  if (letters[language.alphabet] > 0 || letters[other] === 0) return [];
  return [
    `${named} the brief is written in ${ALPHABET_LETTERS[other]}: if the narration is written in the same language as ` +
      `the brief, ${language.voice} may mispronounce it, and the video may come out longer than its length limit and fail; ` +
      `a brief may ask for the narration's language in words; ${LIST_HINT}`,
  ];
}
