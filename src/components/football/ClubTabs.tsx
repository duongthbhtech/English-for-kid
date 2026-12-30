import { useState, type ReactNode } from 'react';
import {
  CLUBS, COINS_PER_STAR, FORMATIONS, MAX_UPGRADE, PLAYERS, POS, TACTICS, UPGRADES, UPGRADE_COST, clubName, clubOf, playerOf,
  type Club, type Player, type Pos,
} from '../../data/football';
import { DEFAULT_QUIZ_LEVEL, QUIZ_LEVELS } from '../../data/footballQuiz';
import type { ClubState } from '../../types';
import {
  MAX_BOOST, ROUNDS, autoLineup, buyPlayer, clubPower, myFixture, myPower, overall, placePlayer, points, positionOf, priceOf, prizeFor,
  ratingAt, ratingOf, seasonOver, sellPlayer, sellPriceOf, squadOf, standings, upgradeClub, whyKeep,
} from '../../utils/footballEngine';
import { ChibiFace } from './Chibi';
import { DragShirt } from './DragShirt';
import { Badge, Shirt } from './Kit';
import { Stadium } from './Stadium';

export interface TabProps {
  club: ClubState;
  onSave: (c: ClubState) => void;
  /** Báo ngắn cho bé; `ok` quyết định tiếng kêu. */
  tell: (text: string, ok: boolean) => void;
}

const Card = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="rounded-3xl bg-white p-3">
    <h2 className="mb-2 text-base font-extrabold text-slate-700">{title}</h2>
    {children}
  </section>
);
const press = 'border-b-4 active:translate-y-1 active:border-b-0';
const Chip = ({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) => (
  <button type="button" aria-pressed={on} onClick={onClick} className={`min-h-[46px] flex-1 rounded-2xl px-2 text-sm font-extrabold ${press} ${on ? 'border-emerald-900 bg-emerald-700 text-white' : 'border-slate-300 bg-slate-100 text-slate-700'}`}>
    {children}
  </button>
);
const Rating = ({ n }: { n: number }) => (
  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-base font-black text-white ${n >= 85 ? 'bg-emerald-700' : n >= 75 ? 'bg-sky-700' : 'bg-slate-600'}`}>{n}</span>
);

/** Mặt cầu thủ kèm điểm, dùng trên sân và ghế dự bị. */
const Face = ({ p, club, rating }: { p: Player; club: Club; rating: number }) => (
  <span className="relative">
    <ChibiFace player={p} club={club} className="h-12 w-12 sm:h-16 sm:w-16" />
    <span className="absolute -right-2 bottom-0 rounded-md bg-slate-800 px-1 text-[11px] font-black leading-tight text-white sm:text-sm">{rating}</span>
  </span>
);

/** Một dòng cầu thủ, dùng ở đội hình, tập luyện và chợ. */
function PlayerRow({ p, club, rating, note, right, onClick, label, dim }: {
  p: Player;
  /** Áo đang mặc: đội của bé, hoặc đội cũ nếu chưa mua. */
  club: Club;
  rating: number; note?: string; right: ReactNode; onClick: () => void; label: string; dim?: boolean;
}) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className={`flex min-h-[60px] w-full items-center gap-2 rounded-2xl border-slate-300 bg-slate-50 p-2 text-left ${press}`}>
      <ChibiFace player={p} club={club} className="h-14 w-14" />
      <Rating n={rating} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-base font-extrabold leading-tight text-slate-800">{p.name}</span>
        <span className="block truncate text-xs font-bold text-slate-600">
          {POS[p.pos].vi} · {note ?? POS[p.pos].en}
        </span>
      </span>
      <span className={`shrink-0 text-right text-sm font-extrabold text-slate-700 ${dim ? 'opacity-60' : ''}`}>{right}</span>
    </button>
  );
}

// ---------------- Câu lạc bộ ----------------

export function HomeTab({ club, stars, onSave, tell, onExchange, onPlay, onNextSeason }: TabProps & {
  stars: number;
  onExchange: (stars: number) => boolean;
  onPlay: () => void;
  onNextSeason: () => void;
}) {
  const mine = clubOf(club.clubId);
  const over = seasonOver(club);
  const pos = positionOf(club);
  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-3xl border-4 border-white"><Stadium club={mine} level={club.upgrades.stadium} fans={club.upgrades.fans} /></div>

      {over ? (
        <section className="rounded-3xl bg-amber-100 p-4 text-center">
          <p className="text-5xl">{pos === 1 ? '🏆' : pos <= 4 ? '🥈' : '🎖️'}</p>
          <h2 className="mt-1 text-xl font-extrabold text-slate-800">{pos === 1 ? 'Vô địch rồi!' : `Hết mùa ${club.season}: hạng ${pos}`}</h2>
          <p className="text-sm font-bold text-slate-600">Thưởng cuối mùa: {prizeFor(pos)} xu 🪙</p>
          <button type="button" onClick={onNextSeason} className={`mt-3 min-h-[56px] w-full rounded-3xl border-amber-600 bg-amber-400 text-xl font-extrabold text-amber-950 ${press}`}>
            Nhận thưởng, sang mùa {club.season + 1}
          </button>
        </section>
      ) : (
        <NextMatch club={club} onPlay={onPlay} />
      )}

      <Card title="Độ khó câu hỏi 🧠">
        <div className="flex gap-2">
          {QUIZ_LEVELS.map((l) => (
            <Chip key={l.id} on={(club.quiz ?? DEFAULT_QUIZ_LEVEL) === l.id} onClick={() => onSave({ ...club, quiz: l.id })}>
              <span className="block leading-tight">{l.vi}</span>
              <span className="block text-xs leading-tight">{l.hint}</span>
            </Chip>
          ))}
        </div>
      </Card>

      <Card title="Đổi sao lấy xu">
        <p className="mb-2 text-sm font-bold text-slate-600">Bé đang có {stars} ⭐. Mỗi sao đổi được {COINS_PER_STAR} xu.</p>
        <div className="flex gap-2">
          {[1, 5, 10].map((n) => (
            <button
              key={n}
              type="button"
              aria-label={`Đổi ${n} sao lấy ${n * COINS_PER_STAR} xu`}
              onClick={() => (onExchange(n) ? tell(`Đã đổi được ${n * COINS_PER_STAR} xu! 🪙`, true) : tell('Chưa đủ sao, học thêm nhé! ⭐', false))}
              className={`min-h-[56px] flex-1 rounded-2xl border-amber-400 bg-amber-100 text-sm font-extrabold text-amber-950 ${press} ${stars < n ? 'opacity-60' : ''}`}
            >
              <span className="block">{n} ⭐</span>
              <span className="block">{n * COINS_PER_STAR} 🪙</span>
            </button>
          ))}
        </div>
      </Card>

      <Card title="Nâng cấp">
        <div className="flex flex-col gap-2">
          {UPGRADES.map((u) => {
            const level = club.upgrades[u.id];
            const cost = UPGRADE_COST[level - 1];
            const full = level >= MAX_UPGRADE;
            return (
              <button
                key={u.id}
                type="button"
                disabled={full}
                aria-label={full ? `${u.vi} đã cao nhất` : `Nâng cấp ${u.vi}, ${cost} xu`}
                onClick={() => {
                  const next = upgradeClub(club, u.id);
                  if (!next) return tell('Chưa đủ xu. Đá thêm trận hoặc đổi sao nhé! 🪙', false);
                  onSave(next);
                  tell(`${u.vi} lên cấp ${level + 1}! 🎉`, true);
                }}
                className={`flex min-h-[64px] items-center gap-3 rounded-2xl border-slate-300 bg-slate-50 p-2 text-left ${press} ${!full && club.coins < cost ? 'opacity-60' : ''}`}
              >
                <span className="text-3xl">{u.emoji}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-extrabold leading-tight text-slate-800">{u.vi} <span className="text-xs text-slate-600">({u.en})</span></span>
                  <span className="block text-xs font-bold text-slate-600">Cấp {level}/{MAX_UPGRADE} · {u.gain}</span>
                </span>
                <span className="shrink-0 text-sm font-extrabold text-amber-800">{full ? 'Cao nhất ✅' : `${cost} 🪙`}</span>
              </button>
            );
          })}
        </div>
      </Card>

      {club.trophies.length > 0 && (
        <Card title="Phòng truyền thống">
          <div className="flex flex-wrap gap-2">
            {club.trophies.map((t) => (
              <span key={t.season} className="rounded-2xl bg-amber-100 px-3 py-1.5 text-sm font-extrabold text-amber-950">
                {t.pos === 1 ? '🏆' : '🎖️'} Mùa {t.season}: hạng {t.pos}
              </span>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

function NextMatch({ club, onPlay }: { club: ClubState; onPlay: () => void }) {
  const { home, opponent } = myFixture(club);
  const sides = [
    { c: clubOf(club.clubId), power: overall(myPower(club)) },
    { c: clubOf(opponent), power: overall(clubPower(opponent, club.squad, club.season)) },
  ];
  return (
    <section className="rounded-3xl bg-emerald-800 p-3 text-white">
      <p className="text-center text-sm font-extrabold">Mùa {club.season} · Vòng {club.round + 1}/{ROUNDS} · {home ? 'Sân nhà' : 'Sân khách'}</p>
      <div className="my-2 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        {sides.map(({ c, power }, i) => (
          <div key={c.id} className={`grid justify-items-center text-center ${i ? 'order-3' : ''}`}>
            <Badge club={c} />
            <span className="text-base font-extrabold leading-tight">{clubName(c)}</span>
            <span className="text-sm font-bold">Sức mạnh {power}</span>
          </div>
        ))}
        <span className="order-2 text-2xl font-black">VS</span>
      </div>
      <button type="button" onClick={onPlay} className={`min-h-[60px] w-full rounded-3xl border-amber-600 bg-amber-400 text-2xl font-extrabold text-amber-950 ${press}`}>
        ⚽ Vào trận!
      </button>
    </section>
  );
}

// ---------------- Đội hình ----------------

export function SquadTab({ club, onSave, tell }: TabProps) {
  const [slot, setSlot] = useState<number | null>(null);
  /** Chỗ đang nằm dưới ngón tay khi kéo. */
  const [over, setOver] = useState<string | null>(null);
  const mine = clubOf(club.clubId);
  const slots = FORMATIONS[club.formation];
  const chosen = slot === null ? null : slots[slot];
  const byRating = (a: Player, b: Player) => ratingOf(b, club.boost) - ratingOf(a, club.boost);
  const bench = squadOf(club.squad).filter((p) => !club.lineup.includes(p.id)).sort(byRating);
  const others = chosen
    ? squadOf(club.squad)
        .filter((p) => p.id !== club.lineup[slot!])
        .sort((a, b) => ratingAt(b, chosen.pos, club.boost) - ratingAt(a, chosen.pos, club.boost))
    : [];

  const put = (at: number, id: number) => {
    const [incoming, outgoing] = [playerOf(id), playerOf(club.lineup[at])];
    setSlot(null);
    onSave(placePlayer(club, at, id));
    tell(
      club.lineup.includes(id)
        ? `${incoming?.name} và ${outgoing?.name} đổi chỗ! 🔁`
        : `${incoming?.name} vào sân thay ${outgoing?.name}! ✅`,
      true,
    );
  };
  /** Thả lên một người trên sân hoặc trên ghế dự bị. `from` và `to` có dạng "slot-3" hay "bench-1234". */
  const drop = (from: string, to: string) => {
    const [[fromKind, a], [toKind, b]] = [from, to].map((x) => x.split('-'));
    if (toKind === 'slot') put(Number(b), fromKind === 'slot' ? club.lineup[Number(a)] : Number(a));
    else if (fromKind === 'slot') put(Number(a), Number(b));
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        {Object.keys(FORMATIONS).map((f) => (
          <Chip key={f} on={club.formation === f} onClick={() => { setSlot(null); onSave({ ...club, formation: f, lineup: autoLineup(club.squad, f, club.boost) }); }}>{f}</Chip>
        ))}
      </div>
      <div className="flex gap-2">
        {TACTICS.map((t) => (
          <Chip key={t.id} on={club.tactic === t.id} onClick={() => onSave({ ...club, tactic: t.id })}>
            <span className="block leading-tight">{t.emoji} {t.vi}</span>
            <span className="block text-xs leading-tight">{t.en}</span>
          </Chip>
        ))}
      </div>
      <p className="text-center text-sm font-bold text-slate-600">
        Sức mạnh đội: <b className="text-slate-800">{overall(myPower(club))}</b>. Kéo cầu thủ thả vào nhau để đổi chỗ, hoặc bấm để chọn. Tên nền đỏ là trái vị trí.
      </p>
      <div className="relative aspect-[5/6] w-full sm:mx-auto sm:max-w-lg">
        <svg viewBox="0 0 100 120" aria-hidden className="absolute inset-0 h-full w-full rounded-3xl border-4 border-white bg-emerald-600">
          {[0, 2, 4].map((i) => <rect key={i} y={i * 20} width={100} height={20} fill="#0b8a55" />)}
          <g fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={0.7}>
            <path d="M3 3 H97 V117 H3 Z M3 60 H97 M28 3 V18 H72 V3 M28 117 V102 H72 V117" />
            <circle cx={50} cy={60} r={12} />
          </g>
        </svg>
        {slots.map((s, i) => {
          const p = playerOf(club.lineup[i]);
          if (!p) return null;
          const rating = ratingAt(p, s.pos, club.boost);
          return (
            <div key={i} style={{ left: `${s.x}%`, top: `${s.y}%` }} className="absolute w-[19%] -translate-x-1/2 -translate-y-1/2 has-[[data-dragging]]:z-30">
              <DragShirt
                id={`slot-${i}`}
                label={`${POS[s.pos].vi}: ${p.name}, ${rating} điểm`}
                lit={slot === i || over === `slot-${i}`}
                onTap={() => setSlot(slot === i ? null : i)}
                onOver={setOver}
                onDrop={drop}
              >
                <Face p={p} club={mine} rating={rating} />
                <span className={`w-full truncate rounded-md px-0.5 text-center text-[11px] font-extrabold leading-tight sm:text-sm ${p.pos !== s.pos ? 'bg-rose-700 text-white' : 'bg-white text-slate-800'}`}>{p.name.slice(2)}</span>
              </DragShirt>
            </div>
          );
        })}
      </div>
      {bench.length > 0 && (
        <Card title="Ghế dự bị (bench) 🪑">
          {(['GK', 'DF', 'MF', 'FW'] as const).map((pos) => bench.some((p) => p.pos === pos) && (
          <div key={pos} className="mt-2 grid grid-cols-5 gap-1">
            <h3 className="col-span-5 text-sm font-extrabold text-slate-600">{POS[pos].vi} ({POS[pos].en})</h3>
            {bench.filter((p) => p.pos === pos).map((p) => (
              <DragShirt
                key={p.id}
                id={`bench-${p.id}`}
                label={`Dự bị: ${p.name}, ${POS[p.pos].vi}, ${ratingOf(p, club.boost)} điểm`}
                lit={over === `bench-${p.id}`}
                onTap={() => (slot === null ? tell(`Kéo ${p.name} vào sân nhé! 👆`, true) : put(slot, p.id))}
                onOver={setOver}
                onDrop={drop}
              >
                <Face p={p} club={mine} rating={ratingOf(p, club.boost)} />
                <span className="w-full truncate text-center text-[11px] font-extrabold leading-tight text-slate-800 sm:text-sm">{p.name.slice(2)}</span>
              </DragShirt>
            ))}
          </div>
          ))}
        </Card>
      )}
      {chosen ? (
        <Card title={`Chọn ai đá ${POS[chosen.pos].vi.toLowerCase()} (${POS[chosen.pos].en})?`}>
          <div className="flex flex-col gap-1.5">
            {others.map((p) => (
              <PlayerRow
                key={p.id}
                p={p}
                club={mine}
                rating={ratingAt(p, chosen.pos, club.boost)}
                label={`Đưa ${p.name} vào sân`}
                right={club.lineup.includes(p.id) ? 'Đổi chỗ 🔁' : 'Vào sân ✅'}
                onClick={() => put(slot!, p.id)}
              />
            ))}
          </div>
        </Card>
      ) : (
        <button type="button" onClick={() => { onSave({ ...club, lineup: autoLineup(club.squad, club.formation, club.boost) }); tell('Đã xếp đội mạnh nhất! 💪', true); }} className={`min-h-[54px] rounded-3xl border-sky-800 bg-sky-600 text-lg font-extrabold text-white ${press}`}>
          🪄 Tự xếp đội mạnh nhất
        </button>
      )}
    </div>
  );
}

// ---------------- Tập luyện ----------------

export function TrainTab({ club, onTrain, tell }: Pick<TabProps, 'club' | 'tell'> & { onTrain: (p: Player) => void }) {
  const list = squadOf(club.squad).sort((a, b) => Number(club.lineup.includes(b.id)) - Number(club.lineup.includes(a.id)) || ratingOf(b, club.boost) - ratingOf(a, club.boost));
  return (
    <Card title={`Còn ${club.trainLeft} buổi tập trước trận tới 🏃`}>
      <p className="mb-2 text-sm font-bold text-slate-600">Chọn một cầu thủ rồi trả lời 5 câu tiếng Anh. Đúng 4 câu trở lên: +2 điểm. Ít hơn: +1 điểm.</p>
      <div className="flex flex-col gap-1.5">
        {list.map((p) => {
          const up = club.boost[p.id] ?? 0;
          const full = up >= MAX_BOOST || ratingOf(p, club.boost) >= 99;
          return (
            <PlayerRow
              key={p.id}
              p={p}
              club={clubOf(club.clubId)}
              rating={ratingOf(p, club.boost)}
              note={up ? `đã tập +${up}` : undefined}
              dim={full || club.trainLeft <= 0}
              label={`Tập cho ${p.name}`}
              right={full ? 'Tối đa ⭐' : 'Tập 🏃'}
              onClick={() => {
                if (full) tell('Bạn này đã tập tới mức cao nhất rồi!', false);
                else if (club.trainLeft <= 0) tell('Hết buổi tập rồi. Đá một trận để có thêm nhé! ⚽', false);
                else onTrain(p);
              }}
            />
          );
        })}
      </div>
    </Card>
  );
}

// ---------------- Chuyển nhượng ----------------

const PAGE = 20;
export function MarketTab({ club, onSave, tell }: TabProps) {
  const [mode, setMode] = useState<'buy' | 'sell'>('buy');
  const [pos, setPos] = useState<Pos | 'all'>('all');
  const [from, setFrom] = useState('all');
  const [shown, setShown] = useState(PAGE);
  const all = (mode === 'sell' ? squadOf(club.squad) : PLAYERS.filter((p) => !club.squad.includes(p.id) && (from === 'all' || p.clubId === from)))
    .filter((p) => pos === 'all' || p.pos === pos)
    .sort((a, b) => ratingOf(b, club.boost) - ratingOf(a, club.boost));
  const reset = <T,>(set: (v: T) => void) => (v: T) => { set(v); setShown(PAGE); };

  const buy = (p: Player) => {
    const next = buyPlayer(club, p);
    if (!next) return tell('Chưa đủ xu. Đá thêm trận hoặc đổi sao nhé! 🪙', false);
    onSave(next);
    tell(`${p.name} về đội! Vào Đội hình để xếp vào sân nhé 🎉`, true);
  };
  const sell = (p: Player) => {
    const why = whyKeep(club, p);
    if (why) return tell(why, false);
    const price = sellPriceOf(ratingOf(p, club.boost));
    if (!window.confirm(`Bán ${p.name} lấy ${price} xu nhé?`)) return;
    onSave(sellPlayer(club, p)!);
    tell(`Đã bán ${p.name}, nhận ${price} xu 🪙`, true);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <Chip on={mode === 'buy'} onClick={() => reset(setMode)('buy')}>🛒 Mua (buy)</Chip>
        <Chip on={mode === 'sell'} onClick={() => reset(setMode)('sell')}>💰 Bán (sell)</Chip>
      </div>
      <div className="flex flex-wrap gap-2">
        {(['all', 'GK', 'DF', 'MF', 'FW'] as const).map((x) => (
          <Chip key={x} on={pos === x} onClick={() => reset<Pos | 'all'>(setPos)(x)}>{x === 'all' ? 'Tất cả' : POS[x].vi}</Chip>
        ))}
      </div>
      {mode === 'buy' && (
        <label className="flex items-center gap-2 text-sm font-extrabold text-slate-700">
          Đội
          <select value={from} onChange={(e) => reset(setFrom)(e.target.value)} className="min-h-[46px] min-w-0 flex-1 rounded-2xl border-2 border-slate-300 bg-white px-3 text-base font-bold">
            <option value="all">Mọi đội</option>
            {CLUBS.map((c) => <option key={c.id} value={c.id}>{clubName(c)}</option>)}
          </select>
        </label>
      )}
      <Card title={mode === 'buy' ? `${all.length} cầu thủ có thể mua` : `Đội có ${club.squad.length} người`}>
        <div className="flex flex-col gap-1.5">
          {all.slice(0, shown).map((p) => {
            const rating = ratingOf(p, club.boost);
            const price = mode === 'buy' ? priceOf(p.rating) : sellPriceOf(rating);
            return (
              <PlayerRow
                key={p.id}
                p={p}
                club={clubOf(mode === 'buy' ? p.clubId : club.clubId)}
                rating={mode === 'buy' ? p.rating : rating}
                note={mode === 'buy' ? clubName(clubOf(p.clubId)) : club.lineup.includes(p.id) ? 'đang đá' : 'dự bị'}
                dim={mode === 'buy' && club.coins < price}
                label={`${mode === 'buy' ? 'Mua' : 'Bán'} ${p.name}, ${price} xu`}
                right={`${price} 🪙`}
                onClick={() => (mode === 'buy' ? buy : sell)(p)}
              />
            );
          })}
        </div>
        {all.length > shown && (
          <button type="button" onClick={() => setShown(shown + PAGE)} className={`mt-2 min-h-[48px] w-full rounded-2xl border-slate-300 bg-slate-100 font-extrabold text-slate-700 ${press}`}>
            Xem thêm
          </button>
        )}
      </Card>
    </div>
  );
}

// ---------------- Bảng xếp hạng ----------------

export function TableTab({ club, onChangeClub }: { club: ClubState; onChangeClub: () => void }) {
  return (
    <div className="flex flex-col gap-3">
      <Card title={`Bảng xếp hạng mùa ${club.season} · đã đá ${club.round}/${ROUNDS} vòng`}>
        <table className="w-full table-fixed text-sm font-bold text-slate-700">
          <thead>
            <tr className="text-xs text-slate-600">
              <th className="w-7">#</th><th className="text-left">Đội</th>
              <th className="w-9" title="Số trận">Trận</th><th className="w-9" title="Hiệu số bàn thắng">HS</th><th className="w-10">Điểm</th>
            </tr>
          </thead>
          <tbody>
            {standings(club.table).map(({ clubId, row }, i) => {
              const c = clubOf(clubId);
              const me = clubId === club.clubId;
              const diff = row[3] - row[4];
              return (
                <tr key={clubId} data-me={me || undefined} className={`h-9 border-t border-slate-100 ${me ? 'bg-amber-200 text-slate-900' : ''}`}>
                  <td className="text-center">{i + 1}</td>
                  <td><span className="flex items-center gap-1.5"><Shirt club={c} className="h-6 w-6 shrink-0" /><span className="truncate font-extrabold">{clubName(c)}</span></span></td>
                  <td className="text-center tabular-nums">{row[0] + row[1] + row[2]}</td>
                  <td className="text-center tabular-nums">{diff > 0 ? `+${diff}` : diff}</td>
                  <td className="text-center text-base font-black tabular-nums">{points(row)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
      {club.lastRound.length > 0 && <RoundResults club={club} />}
      <button type="button" onClick={onChangeClub} className="min-h-[46px] self-center px-4 text-sm font-extrabold text-slate-600 underline">
        Đổi sang đội khác (chơi lại từ đầu)
      </button>
    </div>
  );
}

export function RoundResults({ club }: { club: ClubState }) {
  return (
    <Card title="Kết quả vòng vừa rồi">
      <ul className="flex flex-col gap-1 text-sm font-bold text-slate-700">
        {club.lastRound.map((m) => (
          <li key={m.home} className={`grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-xl px-2 py-1 ${[m.home, m.away].includes(club.clubId) ? 'bg-amber-200' : ''}`}>
            <span className="truncate text-right">{clubName(clubOf(m.home))}</span>
            <span className="rounded-lg bg-slate-800 px-2 text-base font-black tabular-nums text-white">{m.hg} - {m.ag}</span>
            <span className="truncate">{clubName(clubOf(m.away))}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
