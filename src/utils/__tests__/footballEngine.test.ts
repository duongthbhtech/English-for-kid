import { describe, expect, it } from 'vitest';
import voiceIndex from '../../../public/voice/index.json';
import { CLUBS, FORMATIONS, PLAYERS, RESERVES, footballVoiceLines, playerOf } from '../../data/football';
import { HARD_BANKS } from '../../data/footballHard';
import { GRAMMAR, QUIZ_LEVELS, makeQuestion } from '../../data/footballQuiz';
import { defaultProgress } from '../../hooks/useProgress';
import {
  MIN_SQUAD, ROUNDS, autoLineup, buyPlayer, clubPower, concedeChance, finishRound, fixtures, myFixture, myPower, newClub,
  nextSeason, overall, placePlayer, planMatch, positionOf, priceOf, prizeFor, scoreChance, seasonOver, sellPlayer, squadOf,
  standings, trainPlayer, upgradeClub, whyKeep, withReserves,
} from '../footballEngine';
import { mergeProgress } from '../mergeProgress';
import { clipId, splitSentences } from '../voiceClips';

/** Ngẫu nhiên có hạt giống để kết quả không đổi giữa các lần chạy. */
function seeded(a: number) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

describe('dữ liệu giải đấu', () => {
  it('20 đội, tên đều có G-, đội nào cũng đủ người đúng vị trí', () => {
    expect(CLUBS).toHaveLength(20);
    expect(new Set(PLAYERS.map((p) => p.id)).size).toBe(PLAYERS.length);
    for (const p of PLAYERS) {
      expect(p.name).toMatch(/^G-/);
      expect(p.look, p.name).toMatch(/^[1-5][sbwpqfclud][knyrtw][.bs]$/);
      expect(p.rating).toBeGreaterThanOrEqual(54);
      expect(p.rating).toBeLessThanOrEqual(92);
    }
    for (const c of CLUBS) {
      const lineup = newClub(c.id).lineup;
      const needed = FORMATIONS['4-4-2'].map((s) => s.pos);
      expect(autoLineup(newClub(c.id).squad, '4-4-2').filter((id, i) => playerOf(id)!.pos !== needed[i]).length, c.id).toBeLessThanOrEqual(1);
      expect(new Set(lineup).size, c.id).toBe(11);
      expect(newClub(c.id).squad.length, c.id).toBeGreaterThanOrEqual(23);
      const names = PLAYERS.filter((p) => p.clubId === c.id).map((p) => p.name);
      expect(new Set(names).size, c.id).toBe(names.length);
    }
  });

  it('câu nào cũng đã thu giọng', () => {
    const recorded = new Set(voiceIndex as string[]);
    expect(footballVoiceLines().flatMap(splitSentences).filter((s) => !recorded.has(clipId(s, 'narrator')))).toEqual([]);
  });

  it('câu ngữ pháp: đúng một chỗ trống, bốn lựa chọn khác nhau, không trùng câu', () => {
    for (const [text, answer, wrong] of GRAMMAR) {
      expect(text.split('____'), text).toHaveLength(2);
      expect(new Set([answer, ...wrong].map((x) => x.toLowerCase())).size, text).toBe(4);
    }
    expect(new Set(GRAMMAR.map((g) => g[0])).size).toBe(GRAMMAR.length);
  });

  it('bậc Khó và Siêu khó: chỗ trống, lựa chọn và phần sai đều hợp lệ', () => {
    for (const b of Object.values(HARD_BANKS)) {
      for (const [text, answer, wrong] of b.gaps) {
        expect(text.split('____'), text).toHaveLength(2);
        expect(new Set([answer, ...wrong]).size, text).toBe(4);
      }
      for (const [text, at, fixed] of b.errors) {
        const parts = text.split(' | ');
        expect(new Set(parts).size, text).toBe(4);
        // Bỏ phần sai đi thì các phần còn lại phải nằm nguyên trong câu đã sửa.
        const flat = (x: string) => x.toLowerCase().replace(/[^a-z' ]/g, '');
        parts.forEach((p, i) => i === at || expect(` ${flat(fixed)} `.includes(flat(p).trim().replace(/^but he$/, 'he')), `${text} / ${p}`).toBe(true));
        expect(flat(fixed)).not.toContain(` ${flat(parts[at])} `);
      }
      for (const [text, answer, wrong] of b.same) expect(new Set([text, answer, ...wrong]).size, text).toBe(5);
      const words = b.defs.flat().map((d) => d[0]);
      expect(new Set(words).size).toBe(words.length);
    }
  });

  it('bậc nào cũng có đúng một đáp án trong bốn lựa chọn, không lặp câu đã hỏi, câu nào cũng có giọng', () => {
    const rnd = seeded(1);
    const recorded = new Set(voiceIndex as string[]);
    for (const { id: level } of QUIZ_LEVELS) {
      const first = level === 1 ? GRAMMAR[0][0] : HARD_BANKS[level].gaps[0][0];
      const kinds = new Set<string>();
      for (let i = 0; i < 3000; i++) {
        const q = makeQuestion(level, ['captain', 'journey', first], rnd);
        kinds.add(q.kind);
        expect(['captain', 'journey', first]).not.toContain(q.id);
        expect(new Set(q.options).size, q.id).toBe(4);
        expect(q.options).toContain(q.answer);
        if (q.kind === 'grammar' || q.kind === 'meaning') expect(q.text.split('____'), q.id).toHaveLength(2);
        if (q.kind === 'listen') expect(q.hear && q.muted, q.id).toBeTruthy();
        for (const s of splitSentences(`${q.hear ?? ''} ${q.say}`)) expect(recorded.has(clipId(s, 'narrator')), s).toBe(true);
      }
      expect(kinds.size).toBe(level === 1 ? 4 : 5);
    }
  });
});

describe('giải đấu', () => {
  it('mỗi cặp gặp nhau đúng một lần trong mùa', () => {
    const seen = new Set<string>();
    for (let r = 0; r < ROUNDS; r++) {
      const f = fixtures(r);
      expect(new Set(f.flat()).size).toBe(20);
      f.forEach((p) => seen.add([...p].sort().join()));
    }
    expect(seen.size).toBe(190);
  });

  it('đá hết mùa: bảng khớp nhau, có thưởng, sang mùa mới giữ đội', () => {
    const rnd = seeded(2);
    let c = newClub('ARS');
    while (!seasonOver(c)) {
      expect(myFixture(c).opponent).not.toBe('ARS');
      c = finishRound(c, 2, 1, rnd);
    }
    const rows = standings(c.table).map((s) => s.row);
    for (const [w, d, l] of rows) expect(w + d + l).toBe(ROUNDS);
    expect(rows.reduce((n, r) => n + r[3] - r[4], 0)).toBe(0);
    expect(c.table.ARS).toEqual([19, 0, 0, 38, 19]);
    expect(positionOf(c)).toBe(1);
    const n = nextSeason(c);
    expect(n).toMatchObject({ season: 2, round: 0, coins: c.coins + prizeFor(1), squad: c.squad, trophies: [{ season: 1, pos: 1 }] });
    expect(n.table.ARS).toEqual([0, 0, 0, 0, 0]);
  });

  it('vừa sức: trả lời đúng 8/10 thì đội yếu cũng thắng được, đội mạnh thắng nhiều hơn', () => {
    const winRate = (clubId: string, right: number) => {
      const rnd = seeded(3);
      const c = newClub(clubId);
      let wins = 0;
      const N = 1900;
      for (let i = 0; i < N; i++) {
        const { home, opponent } = myFixture({ ...c, round: i % ROUNDS });
        const [me, opp] = [myPower(c), clubPower(opponent, c.squad)];
        let my = 0;
        let their = 0;
        for (const ch of planMatch(me, opp, home, rnd)) {
          if (ch.mine) my += +(rnd() < right && rnd() < scoreChance(78, me, opp));
          else their += +(rnd() > 1 / 3 && rnd() < concedeChance(me, opp));
        }
        wins += +(my > their);
      }
      return wins / N;
    };
    const [strong, weak, guessing] = [winRate('MCI', 0.8), winRate('COV', 0.8), winRate('MCI', 0.34)];
    expect(strong).toBeGreaterThan(weak);
    expect(strong).toBeLessThan(0.9);
    expect(weak).toBeGreaterThan(0.3);
    expect(guessing).toBeLessThan(strong - 0.2);
  });
});

describe('quản lý đội', () => {
  const rich = { ...newClub('COV'), coins: 99_999 };
  const star = [...PLAYERS].sort((a, b) => b.rating - a.rating).find((p) => p.clubId !== 'COV')!;

  it('mua: trừ xu, đội cũ yếu đi; không đủ xu thì thôi', () => {
    const c = buyPlayer(rich, star)!;
    expect(c.coins).toBe(rich.coins - priceOf(star.rating));
    expect(buyPlayer(c, star)).toBeNull();
    expect(buyPlayer(newClub('COV'), star)).toBeNull();
    expect(overall(clubPower(star.clubId, c.squad))).toBeLessThanOrEqual(overall(clubPower(star.clubId)));
  });

  it('bán người đang đá thì đội hình tự lấp; không bán được thủ môn cuối hay khi còn 11 người', () => {
    let c = rich;
    const gks = squadOf(c.squad).filter((p) => p.pos === 'GK');
    for (const gk of gks.slice(0, -1)) c = sellPlayer(c, gk)!;
    expect(new Set(c.lineup).size).toBe(11);
    expect(c.lineup).not.toContain(gks[0].id);
    expect(whyKeep(c, gks.at(-1)!)).toMatch(/thủ môn/);
    while (c.squad.length > MIN_SQUAD) c = sellPlayer(c, squadOf(c.squad).find((p) => p.pos !== 'GK')!)!;
    expect(whyKeep(c, squadOf(c.squad).find((p) => p.pos !== 'GK')!)).toMatch(/11/);
    expect(new Set(c.lineup).size).toBe(11);
  });

  it('câu lạc bộ lập từ trước được thêm người dự bị đúng một lần, người đã bán không quay lại', () => {
    const extra = RESERVES.flat().filter((p) => p.clubId === 'COV').map((p) => p.id);
    const { reserves: _, ...rest } = newClub('COV');
    const first = rest.squad.filter((id) => !extra.includes(id));
    const [sold, ...kept] = first.filter((id) => !autoLineup(first, '4-3-3').includes(id));
    const old = { ...rest, lineup: autoLineup(first, '4-3-3'), squad: first.filter((id) => id !== sold).concat(star.id) };
    const now = withReserves(old);
    expect(now.squad).toEqual([...old.squad, ...extra]);
    expect(now.squad).toEqual(expect.arrayContaining(kept));
    expect(now.squad).not.toContain(sold);
    expect(now.lineup).toEqual(old.lineup);
    // Bản trước ghi `true`: đã có đợt một thì chỉ nhận đợt hai.
    const [one, two] = RESERVES.map((r) => r.filter((p) => p.clubId === 'COV').map((p) => p.id));
    expect(withReserves({ ...old, reserves: true, squad: [...old.squad, ...one.slice(1)] }).squad).toEqual([...old.squad, ...one.slice(1), ...two]);
    const after = sellPlayer(now, playerOf(extra[0])!)!;
    expect(withReserves(after)).toBe(after);
  });

  it('đổi chỗ, tập luyện, nâng cấp', () => {
    const [a, b] = [rich.lineup[1], rich.lineup[5]];
    const swapped = placePlayer(rich, 1, b).lineup;
    expect([swapped[1], swapped[5]]).toEqual([b, a]);
    const t = trainPlayer(trainPlayer(rich, a, 2), a, 2);
    expect(t.boost[a]).toBe(4);
    expect(t.trainLeft).toBe(0);
    expect(trainPlayer(t, a, 2)).toBe(t);
    const up = upgradeClub(rich, 'ground')!;
    expect(up.trainLeft).toBe(rich.trainLeft + 1);
    expect(finishRound(up, 0, 0, seeded(4)).trainLeft).toBe(3);
    expect(upgradeClub({ ...rich, coins: 0 }, 'fans')).toBeNull();
  });

  it('gộp hai máy: lấy nguyên bản chơi sau cùng dù nằm ở máy nào', () => {
    const old = { ...defaultProgress, club: { ...newClub('ARS'), updatedAt: 1 } };
    const late = { ...defaultProgress, club: { ...newClub('LIV'), updatedAt: 2 } };
    expect(mergeProgress(old, late).club?.clubId).toBe('LIV');
    expect(mergeProgress(late, old).club?.clubId).toBe('LIV');
    expect(mergeProgress(defaultProgress, late).club?.clubId).toBe('LIV');
    expect(mergeProgress(defaultProgress, defaultProgress).club).toBeUndefined();
  });
});
