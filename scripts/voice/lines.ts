import { topics } from '../../src/data/topics';
import { listeningTracks } from '../../src/data/listening';
import { grade5Tracks } from '../../src/data/listeningGrade5';
import { examBank } from '../../src/data/examBank';
import { entranceExams } from '../../src/data/entranceExams';
import { toeflExams } from '../../src/data/toeflExams';
import { lqdExams } from '../../src/data/lqdExams';
import { PAINTS, colorTasks, coloringPictures } from '../../src/data/coloring';
import { arcadeVoiceLines } from '../../src/data/arcade';
import { footballVoiceLines } from '../../src/data/football';
import * as pet from '../../src/data/pet';
import { DECOR } from '../../src/data/petDecor';
import { PET_ITEMS } from '../../src/data/petItems';
import { article } from '../../src/components/games/types';
import { clipId, splitSentences, voiceForSpeaker, type VoiceName } from '../../src/utils/voiceClips';

export interface VoiceLine {
  id: string;
  text: string;
  voice: VoiceName;
}

/** Mọi câu app có thể đọc. Câu mẫu trong game đổi chữ thì phải sửa ở đây rồi thu lại. */
export function voiceLines(): VoiceLine[] {
  const lines = new Map<string, VoiceLine>();
  const add = (text: string | undefined, voice: VoiceName = 'narrator') => {
    for (const s of splitSentences(text ?? '')) {
      const id = clipId(s, voice);
      const old = lines.get(id);
      if (!old) lines.set(id, { id, text: s, voice });
    }
  };

  for (const t of topics) {
    for (const v of t.vocab) {
      add(`${v.word}.`);
      add(v.sentence);
      add(v.sentence.replace(new RegExp(v.word, 'i'), 'something'));
      add(`Where is the ${v.word}?`);
      add(`Find the ${v.word}`);
      add(`Simon says: touch the ${v.word}`);
      add(`Touch the ${v.word}`);
      add(`That is ${article(v.word)} ${v.word}.`);
      add(`That is the ${v.word}.`);
      for (const w of v.sentence.replace(/[.!?]$/, '').split(' ')) add(w);
    }
    for (const steps of Object.values(t.roleplay)) {
      for (const step of steps ?? []) {
        add(step.npcText);
        for (const o of step.options) {
          add(o.label);
          add(o.npcReply);
        }
      }
    }
  }
  for (const s of [
    'Which one?', 'Which one is different?', 'That one is different!', 'Yes!', 'Yum!', 'Try again!',
    'Oops, try again!', 'Great job!', 'Listen again!', 'I did not say Simon says!', 'Wait next time.',
    'Simon said it!', 'You can touch now.', 'Perfect!', 'I did not say Simon says.',
    'Keep me warm, please. I am almost ready!',
  ]) add(s);
  for (const s of arcadeVoiceLines()) add(s);
  for (const s of footballVoiceLines()) add(s);
  for (const s of pet.PET_SPECIES) add(s.sound);
  for (const f of pet.PET_TREATS) {
    add(`${f.word}.`);
    add(f.sentence);
  }
  for (const a of Object.values(pet.PET_ACTIONS)) add(a.say);
  for (const i of PET_ITEMS) add(i.say);
  for (const d of DECOR) add(d.say);
  for (const c of PAINTS) add(`${c.en}.`);
  for (const p of coloringPictures) {
    add(`${p.en}.`);
    for (const x of Object.values(p.parts)) add(`${x.en}.`);
    for (const t of colorTasks(p)) add(t.en);
  }
  for (const t of [...listeningTracks, ...grade5Tracks]) {
    for (const l of t.lines) add(l.text, voiceForSpeaker(l.speaker, l.voice));
  }
  for (const e of [...examBank, ...entranceExams, ...toeflExams, ...lqdExams]) {
    for (const s of e.sections) {
      add(s.passage);
      for (const q of s.questions) add(q.speak);
    }
  }
  return [...lines.values()];
}
