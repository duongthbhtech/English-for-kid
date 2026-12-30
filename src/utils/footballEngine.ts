import {
  CLUBS, FORMATIONS, MAX_UPGRADE, PLAYERS, RESERVES, START_COINS, UPGRADE_COST, playerOf,
  type Player, type Pos, type UpgradeId,
} from '../data/football';
import type { ClubState, LeagueRow } from '../types';

/** Luật của câu lạc bộ bóng đá. Mọi hàm đều thuần: nhận trạng thái, trả về trạng thái mới. */
type Rnd = () => number;
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));
const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / (xs.length || 1);

export const MAX_BOOST = 10;
export const MIN_SQUAD = 11;
export const ROUNDS = CLUBS.length - 1;

export const ratingOf = (p: Player, boost: ClubState['boost'] = {}) => Math.min(99, p.rating + (boost[p.id] ?? 0));
export const priceOf = (rating: number) => Math.round((100 * 1.13 ** (rating - 65)) / 10) * 10;
export const sellPriceOf = (rating: number) => Math.round(priceOf(rating) / 20) * 10;
export const squadOf = (ids: number[]) => ids.map(playerOf).filter((p): p is Player => !!p);
const clubSquad = (clubId: string) => PLAYERS.filter((p) => p.clubId === clubId);

/** Đá trái vị trí thì yếu đi; thủ môn với cầu thủ thường đổi chỗ cho nhau thì yếu hẳn. */
export function ratingAt(p: Player, pos: Pos, boost?: ClubState['boost']) {
  const r = ratingOf(p, boost);
  if (p.pos === pos) return r;
  return r - (p.pos === 'GK' || pos === 'GK' ? 35 : 8);
}

/** Đội hình mạnh nhất: xếp đúng vị trí trước, còn thiếu mới lấy người trái vị trí. */
export function autoLineup(ids: number[], formation: string, boost?: ClubState['boost']): number[] {
  const slots = FORMATIONS[formation];
  const left = squadOf(ids).sort((a, b) => ratingOf(b, boost) - ratingOf(a, boost));
  const out: (number | undefined)[] = slots.map(() => undefined);
  const take = (i: number, ok: (p: Player) => boolean) => {
    const at = left.findIndex(ok);
    if (at >= 0) out[i] = left.splice(at, 1)[0].id;
  };
  slots.forEach((s, i) => take(i, (p) => p.pos === s.pos));
  slots.forEach((_, i) => out[i] === undefined && take(i, (p) => p.pos !== 'GK'));
  slots.forEach((_, i) => out[i] === undefined && take(i, () => true));
  return out as number[];
}

export interface Power { att: number; def: number }
export const overall = (p: Power) => Math.round((p.att + p.def) / 2);

function lineupPower(lineup: number[], formation: string, boost?: ClubState['boost']): Power {
  const by: Record<Pos, number[]> = { GK: [], DF: [], MF: [], FW: [] };
  FORMATIONS[formation].forEach((s, i) => {
    const p = playerOf(lineup[i]);
    by[s.pos].push(p ? ratingAt(p, s.pos, boost) : 40);
  });
  const [gk, df, mf, fw] = [avg(by.GK), avg(by.DF), avg(by.MF), avg(by.FW)];
  return { att: 0.5 * fw + 0.35 * mf + 0.15 * df, def: 0.45 * df + 0.25 * gk + 0.3 * mf };
}

export function myPower(c: ClubState): Power {
  const p = lineupPower(c.lineup, c.formation, c.boost);
  const fans = (c.upgrades.fans - 1) * 0.8;
  const lean = c.tactic === 'attack' ? 3 : c.tactic === 'defend' ? -3 : 0;
  return { att: p.att + fans + lean, def: p.def + fans - lean };
}

/** Đội hình 4-3-3 của đội khác, trừ những người bé đã mua. */
export const clubLineup = (clubId: string, owned: number[] = []) =>
  autoLineup(clubSquad(clubId).map((p) => p.id).filter((id) => !owned.includes(id)), '4-3-3');

/** Đội khác mất những người bé đã mua, và nhỉnh lên một chút mỗi mùa. */
export function clubPower(clubId: string, owned: number[] = [], season = 1): Power {
  const p = lineupPower(clubLineup(clubId, owned), '4-3-3');
  const up = Math.min(5, season - 1);
  return { att: p.att + up, def: p.def + up };
}

// ---------------- Lịch và bảng xếp hạng ----------------

/** Vòng tròn một lượt: 20 đội, 19 vòng, mỗi vòng 10 trận. */
export function fixtures(round: number, season = 1): [string, string][] {
  const ids = CLUBS.map((c) => c.id);
  const n = ids.length;
  const ring = [...ids.slice(1 + round), ...ids.slice(1, 1 + round)];
  const row = [ids[0], ...ring];
  return Array.from({ length: n / 2 }, (_, i) => {
    const pair: [string, string] = [row[i], row[n - 1 - i]];
    return (round + i + season) % 2 ? pair : [pair[1], pair[0]];
  });
}

export function myFixture(c: ClubState) {
  const [home, away] = fixtures(c.round, c.season).find((f) => f.includes(c.clubId))!;
  return { home: home === c.clubId, opponent: home === c.clubId ? away : home };
}

const emptyTable = () => Object.fromEntries(CLUBS.map((c) => [c.id, [0, 0, 0, 0, 0] as LeagueRow]));
export const points = ([w, d]: LeagueRow) => w * 3 + d;

export function standings(table: ClubState['table']) {
  return CLUBS.map((c) => ({ clubId: c.id, row: table[c.id] ?? ([0, 0, 0, 0, 0] as LeagueRow) })).sort(
    (a, b) =>
      points(b.row) - points(a.row) ||
      b.row[3] - b.row[4] - (a.row[3] - a.row[4]) ||
      b.row[3] - a.row[3] ||
      a.clubId.localeCompare(b.clubId),
  );
}
export const positionOf = (c: ClubState) => standings(c.table).findIndex((s) => s.clubId === c.clubId) + 1;

function addResult(row: LeagueRow, gf: number, ga: number): LeagueRow {
  return [row[0] + +(gf > ga), row[1] + +(gf === ga), row[2] + +(gf < ga), row[3] + gf, row[4] + ga];
}

// ---------------- Trận đấu ----------------

export interface Chance { minute: number; mine: boolean }

/** Các cơ hội trong trận: đội mạnh hơn thì có nhiều cơ hội hơn. */
export function planMatch(me: Power, opp: Power, home: boolean, rnd: Rnd = Math.random): Chance[] {
  const count = (base: number, gap: number, lo: number, hi: number) =>
    clamp(Math.round(base * Math.exp(gap / 45) + rnd() - 0.5), lo, hi);
  const mine = count(home ? 4.3 : 4, me.att - opp.def, 3, 6);
  const theirs = count(home ? 2.7 : 3, opp.att - me.def, 2, 5);
  const sides = [...Array(mine).fill(true), ...Array(theirs).fill(false)] as boolean[];
  for (let i = sides.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [sides[i], sides[j]] = [sides[j], sides[i]];
  }
  const step = 78 / sides.length;
  return sides.map((m, i) => ({ mine: m, minute: Math.round(10 + step * i + rnd() * (step - 3)) }));
}

/** Trả lời đúng rồi sút: khả năng thành bàn. */
export const scoreChance = (shooter: number, me: Power, opp: Power) =>
  clamp(0.72 + (me.att - opp.def) * 0.006 + (shooter - 75) * 0.005, 0.45, 0.93);
/** Bé bay sai hướng: khả năng thủng lưới (không thì bóng ra ngoài). */
export const concedeChance = (me: Power, opp: Power) => clamp(0.68 + (opp.att - me.def) * 0.007, 0.4, 0.9);

function goals(att: number, def: number, home: boolean, rnd: Rnd) {
  const mean = clamp((home ? 1.55 : 1.25) * Math.exp((att - def) / 14), 0.2, 4);
  let k = 0;
  for (let p = rnd(); p > Math.exp(-mean) && k < 8; p *= rnd()) k++;
  return k;
}

export const trainingPerRound = (c: Pick<ClubState, 'upgrades'>) => 1 + c.upgrades.ground;

export function matchReward(c: ClubState, my: number, theirs: number) {
  return (my > theirs ? 120 : my === theirs ? 70 : 40) + my * 10 + (c.upgrades.stadium - 1) * 25;
}

/** Ghi kết quả của bé, đá nốt chín trận còn lại của vòng rồi sang vòng sau. */
export function finishRound(c: ClubState, my: number, theirs: number, rnd: Rnd = Math.random): ClubState {
  const table = { ...c.table };
  const lastRound = fixtures(c.round, c.season).map(([home, away]) => {
    let hg: number;
    let ag: number;
    if (home === c.clubId || away === c.clubId) [hg, ag] = home === c.clubId ? [my, theirs] : [theirs, my];
    else {
      const [h, a] = [clubPower(home, c.squad), clubPower(away, c.squad)];
      hg = goals(h.att, a.def, true, rnd);
      ag = goals(a.att, h.def, false, rnd);
    }
    table[home] = addResult(table[home] ?? [0, 0, 0, 0, 0], hg, ag);
    table[away] = addResult(table[away] ?? [0, 0, 0, 0, 0], ag, hg);
    return { home, away, hg, ag };
  });
  return { ...c, table, lastRound, round: c.round + 1, coins: c.coins + matchReward(c, my, theirs), trainLeft: trainingPerRound(c) };
}

export const seasonOver = (c: ClubState) => c.round >= ROUNDS;
export const prizeFor = (pos: number) => [1000, 700, 500, 400][pos - 1] ?? (pos <= 10 ? 250 : 150);

export function nextSeason(c: ClubState): ClubState {
  const pos = positionOf(c);
  return {
    ...c,
    season: c.season + 1,
    round: 0,
    table: emptyTable(),
    lastRound: [],
    coins: c.coins + prizeFor(pos),
    trainLeft: trainingPerRound(c),
    trophies: [...c.trophies, { season: c.season, pos }],
  };
}

// ---------------- Quản lý đội ----------------

export function newClub(clubId: string): ClubState {
  const squad = clubSquad(clubId).map((p) => p.id);
  return {
    clubId, squad, reserves: RESERVES.length, coins: START_COINS, formation: '4-3-3', lineup: autoLineup(squad, '4-3-3'), tactic: 'balance',
    boost: {}, trainLeft: 2, season: 1, round: 0, table: emptyTable(), lastRound: [],
    upgrades: { stadium: 1, ground: 1, fans: 1 }, trophies: [], updatedAt: 0,
  };
}

/**
 * Câu lạc bộ lập từ trước được nhận thêm người của đội mình, mỗi đợt bổ sung đúng một lần:
 * người bé bán sau đó không quay lại. Tính lúc hiện, chỉ lưu khi bé làm gì đó, nên không đè bản mới hơn khi đồng bộ.
 */
export function withReserves(c: ClubState): ClubState {
  const got = Number(c.reserves ?? 0);
  if (got >= RESERVES.length) return c;
  const extra = RESERVES.slice(got).flat().filter((p) => p.clubId === c.clubId).map((p) => p.id);
  return { ...c, reserves: RESERVES.length, squad: [...new Set([...c.squad, ...extra])] };
}

export function buyPlayer(c: ClubState, p: Player): ClubState | null {
  const cost = priceOf(p.rating);
  if (c.squad.includes(p.id) || c.coins < cost) return null;
  return { ...c, coins: c.coins - cost, squad: [...c.squad, p.id] };
}

/** Lý do không bán được, hoặc null nếu bán được. */
export function whyKeep(c: ClubState, p: Player): string | null {
  if (c.squad.length <= MIN_SQUAD) return `Đội cần ít nhất ${MIN_SQUAD} người.`;
  if (p.pos === 'GK' && squadOf(c.squad).filter((x) => x.pos === 'GK').length <= 1) return 'Đội phải có một thủ môn.';
  return null;
}

export function sellPlayer(c: ClubState, p: Player): ClubState | null {
  if (!c.squad.includes(p.id) || whyKeep(c, p)) return null;
  const squad = c.squad.filter((id) => id !== p.id);
  const lineup = c.lineup.includes(p.id) ? autoLineup(squad, c.formation, c.boost) : c.lineup;
  return { ...c, squad, lineup, coins: c.coins + sellPriceOf(ratingOf(p, c.boost)) };
}

/** Đưa một người vào vị trí; nếu đang đá chỗ khác thì hai người đổi chỗ. */
export function placePlayer(c: ClubState, slot: number, id: number): ClubState {
  const lineup = [...c.lineup];
  const from = lineup.indexOf(id);
  if (from >= 0) lineup[from] = lineup[slot];
  lineup[slot] = id;
  return { ...c, lineup };
}

export function trainPlayer(c: ClubState, id: number, gain: number): ClubState {
  if (c.trainLeft <= 0) return c;
  const boost = { ...c.boost, [id]: Math.min(MAX_BOOST, (c.boost[id] ?? 0) + gain) };
  return { ...c, trainLeft: c.trainLeft - 1, boost };
}

export function upgradeClub(c: ClubState, id: UpgradeId): ClubState | null {
  const level = c.upgrades[id];
  const cost = UPGRADE_COST[level - 1];
  if (level >= MAX_UPGRADE || c.coins < cost) return null;
  return {
    ...c,
    coins: c.coins - cost,
    upgrades: { ...c.upgrades, [id]: level + 1 },
    trainLeft: c.trainLeft + +(id === 'ground'),
  };
}
