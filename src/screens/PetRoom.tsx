import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Lock, ShoppingBasket } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BigButton } from '../components/ui/BigButton';
import { PetAvatar, type PetDoing } from '../components/pet/PetAvatar';
import { PetDex } from '../components/pet/PetDex';
import { StarBadge } from '../components/ui/StarBadge';
import { SpeakerButton } from '../components/ui/SpeakerButton';
import {
  NEED_META, PET_ACTIONS, ROOMS, STAGE_NAMES, speciesOf, stageOf,
  type RoomId,
} from '../data/pet';
import { ACCESSORY_SLOTS, accessories, stickers } from '../data/rewards';
import {
  applyAction, applyFeed, canFeed, foodByCategory, foodShop, hatchProgress, incubate,
  incubateCooldown, incubationsLeft, isEgg, mood, neediest, toNextStage,
} from '../utils/petLogic';
import { outfitOf, toggleWear } from '../utils/petWearing';
import { bigCelebration, popConfetti } from '../utils/celebrate';
import type { SpeechApi } from '../components/games/types';
import type { SfxName } from '../hooks/useSoundFx';
import type { PetState, Topic, UserProgress } from '../types';

interface Props {
  progress: UserProgress;
  topics: Topic[];
  speech: SpeechApi;
  sfx: (n: SfxName) => void;
  onBack: () => void;
  onBuy: (cost: number, kind: 'sticker' | 'accessory', id: string) => boolean;
  onBuyFood: (vocabId: string, cost: number) => boolean;
  onSetPet: (pet: PetState) => void;
  onAdopt: (speciesId: string) => void;
  onSwitch: (speciesId: string) => void;
}

const NEEDS = ['hunger', 'clean', 'happy', 'energy', 'bladder'] as const;

/** Phòng nào thì thú diễn kiểu đó — bếp là ăn, nhà tắm là tắm… */
const ROOM_DOING: Partial<Record<RoomId, PetDoing>> = {
  kitchen: 'eat', bathroom: 'bath', toilet: 'toilet', bedroom: 'sleep', playground: 'play',
};
/** Đủ lâu để bé xem trọn cảnh (đi vệ sinh có hai nhịp), vẫn ngắn hơn bong bóng thoại 6 giây. */
const DOING_MS = 4800;
const MOOD_FACE = { happy: '💖', ok: '🙂', sad: '💧' } as const;

export function PetRoom({ progress, topics, speech, sfx, onBack, onBuy, onBuyFood, onSetPet, onAdopt, onSwitch }: Props) {
  const { speak } = speech;
  const pet = progress.pet!;
  const egg = isEgg(pet);
  const [room, setRoom] = useState<RoomId>(egg ? 'incubator' : 'playground');
  const [bubble, setBubble] = useState<{ en: string; vi: string } | null>(null);
  const [toast, setToast] = useState('');
  // Thú diễn lại hành động vừa bấm trong vài giây rồi về đứng yên.
  const [doing, setDoing] = useState<PetDoing>(null);
  const [eating, setEating] = useState<string>();
  const [tab, setTab] = useState<'care' | 'shop'>('care');
  const [slotTab, setSlotTab] = useState<(typeof ACCESSORY_SLOTS)[number]['id']>('hat');

  // Đếm ngược thời gian chờ giữa hai lần ủ.
  const [cooldown, setCooldown] = useState(() => incubateCooldown(pet));
  useEffect(() => {
    if (!egg) return;
    const tick = () => setCooldown(incubateCooldown(pet));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [egg, pet]);

  // Giữ lại hẹn giờ: bấm liên tiếp thì lần bấm trước không được cắt ngang lần sau.
  const doingTimer = useRef<number | undefined>(undefined);
  const playDoing = useCallback((d: PetDoing) => {
    window.clearTimeout(doingTimer.current);
    setDoing(d);
    if (d) doingTimer.current = window.setTimeout(() => setDoing(null), DOING_MS);
  }, []);
  useEffect(() => () => window.clearTimeout(doingTimer.current), []);

  const species = speciesOf(pet.species);
  const stage = stageOf(pet.carePoints);
  const next = toNextStage(pet.carePoints);
  const need = neediest(pet);
  const petMood = mood(pet);
  const shop = useMemo(() => foodShop(topics), [topics]);
  const pantry = shop.filter((f) => (pet.food[f.vocabId] ?? 0) > 0);

  const outfit = outfitOf(pet);
  const aura = accessories.find((a) => a.id === outfit.aura);
  const wallStickers = stickers.filter((st) => progress.unlockedStickers.includes(st.id));
  const petSize = 120 + stage * 26;

  // Cùng lý do với doingTimer: câu trước hết giờ không được tắt luôn câu đang nói.
  const bubbleTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(bubbleTimer.current), []);
  const say = useCallback(
    (en: string, vi: string) => {
      setBubble({ en, vi });
      speak(en, { rate: 0.8, pitch: 1.3 });
      window.clearTimeout(bubbleTimer.current);
      bubbleTimer.current = window.setTimeout(() => setBubble(null), 6000);
    },
    [speak],
  );

  const flash = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(''), 2200);
  };

  const doAction = useCallback(
    (actionId: string) => {
      const action = PET_ACTIONS.find((a) => a.id === actionId);
      if (!action) return;
      sfx('correct');
      playDoing(ROOM_DOING[action.room] ?? null);
      const { pet: after, grewUp } = applyAction(pet, action);
      onSetPet(after);
      say(action.say, action.sayVi);
      if (grewUp) {
        sfx('win');
        bigCelebration();
        flash(`${pet.name} đã lớn thành ${STAGE_NAMES[stageOf(after.carePoints)]}! 🎉`);
      } else {
        popConfetti();
      }
    },
    [pet, sfx, onSetPet, say, playDoing],
  );

  const feed = useCallback(
    (vocabId: string) => {
      const item = shop.find((f) => f.vocabId === vocabId);
      if (!item || !canFeed(pet, vocabId)) return;
      sfx('correct');
      setEating(item.emoji);
      playDoing('eat');
      const { pet: after, grewUp } = applyFeed(pet, item);
      onSetPet(after);
      // Cho ăn cũng là học từ: đọc tên món và câu ví dụ.
      say(`Yum! ${item.word}. ${item.sentence}`, `Ngon quá! ${item.meaningVi}.`);
      if (grewUp) {
        sfx('win');
        bigCelebration();
        flash(`${pet.name} đã lớn thành ${STAGE_NAMES[stageOf(after.carePoints)]}! 🎉`);
      } else {
        popConfetti();
      }
    },
    [shop, pet, sfx, onSetPet, say, playDoing],
  );

  const doIncubate = useCallback(() => {
    const r = incubate(pet);
    if (r.tooSoon) {
      sfx('wrong');
      flash(`Trứng cần nghỉ một chút — còn ${incubateCooldown(pet)} giây nữa nhé ⏳`);
      return;
    }
    sfx('correct');
    onSetPet(r.pet);
    setCooldown(incubateCooldown(r.pet));
    if (r.hatched) {
      sfx('win');
      bigCelebration();
      setRoom('playground');
      say(`Hello! I am ${pet.name}. Nice to meet you!`, `Chào bạn! Tớ là ${pet.name}. Rất vui được gặp bạn!`);
      flash('Trứng đã nở! 🎉');
    } else {
      popConfetti();
      say('Keep me warm, please. I am almost ready!', 'Ủ ấm cho tớ nhé. Tớ sắp nở rồi!');
    }
  }, [pet, sfx, onSetPet, say]);

  const roomMeta = ROOMS.find((r) => r.id === room)!;
  const roomActions = PET_ACTIONS.filter((a) => a.room === room);

  return (
    <div className="mx-auto max-w-2xl px-3 py-5">
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <button
          type="button"
          aria-label="Quay lại"
          onClick={onBack}
          className="h-12 w-12 shrink-0 grid place-items-center rounded-2xl bg-white border-b-4 border-slate-300 text-slate-600 active:border-b-0 active:translate-y-1"
        >
          <ArrowLeft size={26} strokeWidth={2.8} />
        </button>
        <h1 className="text-2xl font-extrabold text-slate-800 flex-1 min-w-0 truncate">
          Nhà của {pet.name} 🏡
        </h1>
        <StarBadge count={progress.stars} />
      </div>

      {/* ---- căn phòng ---- */}
      <div className={`rounded-[2rem] bg-gradient-to-b ${roomMeta.bg} border-4 border-white p-4`}>
        <p className="text-center text-sm font-extrabold text-black/50 mb-1">
          {roomMeta.emoji} {roomMeta.label}
        </p>

        <AnimatePresence>
          {bubble && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto mb-2 max-w-sm rounded-3xl bg-white/95 border-b-4 border-white px-4 py-2.5 text-center"
            >
              <p className="text-base font-extrabold text-slate-800">{bubble.en}</p>
              <p className="text-sm font-bold text-slate-500">{bubble.vi}</p>
              <div className="mt-1 flex justify-center">
                <SpeakerButton size="sm" onClick={() => speak(bubble.en, { rate: 0.7, pitch: 1.3 })} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative grid place-items-center min-h-[140px] pt-4 pb-1">
          {/* Sticker bé đã mở thì dán lên tường, chia đều hai bên thú. */}
          {wallStickers.map((st, i) => (
            <span
              key={st.id}
              role="img"
              aria-label={`Sticker ${st.label}`}
              className={`absolute text-[26px] leading-none ${i % 2 ? 'right-0' : 'left-0'}`}
              style={{
                top: `${22 + Math.floor(i / 2) * 20}%`,
                transform: `rotate(${i % 4 < 2 ? -8 : 9}deg)`,
                filter: 'drop-shadow(0 0 1px #fff) drop-shadow(0 0 1px #fff) drop-shadow(0 1px 1px rgb(0 0 0 / 0.25))',
              }}
            >
              {st.emoji}
            </span>
          ))}
          {/* Đi ngủ thì tắt đèn. */}
          <span
            aria-hidden
            className={`absolute -inset-x-2 inset-y-0 rounded-3xl bg-indigo-950/70 transition-opacity duration-700 ${
              doing === 'sleep' ? 'opacity-100' : 'opacity-0'
            }`}
          />
          {/* Vòng sáng sau lưng thú: nền phòng đổi màu theo tâm trạng, thiếu vòng này
              thì thú màu trắng/hồng chìm hẳn vào nền. */}
          <span
            aria-hidden
            className={`absolute h-[150px] w-[150px] rounded-full bg-white/55 blur-[2px] transition-opacity ${
              doing === 'sleep' ? 'opacity-0' : 'opacity-100'
            }`}
          />
          {/* Hào quang: bốn cái bay vòng quanh sau lưng thú. */}
          {aura && doing !== 'sleep' && (
            <motion.div
              aria-hidden
              data-testid="pet-aura"
              className="absolute"
              style={{ width: petSize + 24, height: petSize + 24 }}
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
            >
              {['left-1/2 top-0 -translate-x-1/2', 'right-0 top-1/2 -translate-y-1/2', 'bottom-0 left-1/2 -translate-x-1/2', 'left-0 top-1/2 -translate-y-1/2'].map((at) => (
                <span key={at} className={`absolute text-2xl leading-none ${at}`}>{aura.emoji}</span>
              ))}
            </motion.div>
          )}
          <motion.button
            type="button"
            aria-label={`Vuốt ve ${pet.name}`}
            onClick={() => {
              sfx('click');
              say(species.sound, 'Thú cưng kêu lên vui vẻ!');
            }}
            // Đang diễn thì đứng yên, không thì bồn tắm với cái giường cũng nhún theo.
            animate={doing ? { y: 0 } : { y: [0, petMood === 'sad' ? -2 : -5, 0] }}
            transition={doing ? { duration: 0.2 } : { repeat: Infinity, duration: petMood === 'sad' ? 2.4 : 1.8 }}
            className="relative grid place-items-center"
          >
            <PetAvatar
              art={species.art}
              stage={stage as 0 | 1 | 2 | 3}
              mood={petMood}
              size={petSize}
              hatching={egg && hatchProgress(pet) >= 0.75}
              doing={doing}
              food={eating}
              wear={outfit}
            />
          </motion.button>
          {!doing && <span className="absolute right-2 top-0 text-2xl">{MOOD_FACE[petMood]}</span>}
        </div>

        <p className="mt-1 text-center text-sm font-extrabold text-black/60">
          {STAGE_NAMES[stage]}
          {next ? ` · còn ${next.need} điểm chăm sóc nữa là lớn thêm` : ' · đã lớn hết cỡ 🏆'}
        </p>

        {need && (
          <p className="mt-2 rounded-2xl bg-white/85 px-3 py-2 text-center text-sm font-extrabold text-rose-700">
            {NEED_META[need.need].emoji} {NEED_META[need.need].low}
          </p>
        )}
      </div>

      {/* ---- chỉ số ---- */}
      <div className="mt-3 grid grid-cols-5 gap-1.5">
        {NEEDS.map((n) => {
          const v = pet[n];
          return (
            <div key={n} className="rounded-2xl bg-white border-2 border-slate-200 p-1.5 text-center">
              <div className="text-xl">{NEED_META[n].emoji}</div>
              <div className="mt-1 h-2 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className={`h-full rounded-full ${v < 25 ? 'bg-rose-400' : v < 50 ? 'bg-amber-400' : 'bg-lime-500'}`}
                  style={{ width: `${v}%` }}
                />
              </div>
              <div className="mt-0.5 text-[10px] font-extrabold text-slate-500 leading-tight">
                {NEED_META[n].label}
              </div>
            </div>
          );
        })}
      </div>

      {/* ---- chọn phòng ---- */}
      <div className="mt-3 grid grid-cols-5 gap-1.5">
        {ROOMS.filter((r) => (r.id === 'incubator' ? egg : !egg)).map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => {
              sfx('click');
              setRoom(r.id);
              playDoing(null);
              setTab('care');
            }}
            className={`min-h-[60px] rounded-2xl border-b-4 px-1 py-1.5 text-center ${
              room === r.id ? 'bg-amber-300 border-amber-500' : 'bg-white border-slate-300'
            } active:border-b-0 active:translate-y-1`}
          >
            <div className="text-2xl">{r.emoji}</div>
            <div className="text-[10px] font-extrabold text-slate-600 leading-tight">{r.label}</div>
          </button>
        ))}
      </div>

      {/* ---- hành động trong phòng ---- */}
      {egg ? (
        <div className="mt-4 flex flex-col items-center gap-3">
          <div className="w-full rounded-3xl bg-white border-2 border-amber-200 p-3">
            <div className="flex items-center justify-between text-sm font-extrabold text-slate-600">
              <span>🪺 Tiến độ ấp</span>
              <span>{Math.round(hatchProgress(pet) * 100)}%</span>
            </div>
            <div className="mt-1.5 h-4 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-500"
                style={{ width: `${hatchProgress(pet) * 100}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs font-bold text-slate-500">
              Còn khoảng <b>{incubationsLeft(pet)} lần ủ</b> nữa là trứng nở. Độ ấm hiện tại:{' '}
              <b>{pet.warmth}%</b>
            </p>
          </div>

          <BigButton variant="primary" disabled={cooldown > 0} onClick={doIncubate}>
            <span className="flex items-center gap-2 text-base">
              <span className="text-xl">🔥</span>
              {cooldown > 0 ? `Trứng đang nghỉ… ${cooldown}s` : 'Ủ ấm cho trứng'}
            </span>
          </BigButton>

          <p className="text-center text-xs font-bold text-slate-400 max-w-sm">
            Trứng cần được ủ nhiều lần, mỗi lần cách nhau một chút — giống ấp trứng thật.
            Các phòng khác sẽ mở khi trứng nở.
          </p>
        </div>
      ) : room === 'kitchen' ? (
        <div className="mt-4">
          <div className="flex gap-1 rounded-2xl bg-slate-100 p-1">
            {([['care', `Tủ lạnh (${pantry.length})`], ['shop', 'Đi chợ']] as const).map(([t, label]) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`flex-1 min-h-[44px] rounded-xl text-sm font-extrabold ${
                  tab === t ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === 'care' ? (
            pantry.length === 0 ? (
              <p className="mt-3 text-center font-bold text-slate-500">
                Tủ lạnh trống rồi — bấm <b>Đi chợ</b> để mua đồ ăn bằng sao nhé! 🛒
              </p>
            ) : (
              <div className="mt-3 grid grid-cols-3 sm:grid-cols-4 gap-2">
                {pantry.map((f) => (
                  <button
                    key={f.vocabId}
                    type="button"
                    onClick={() => feed(f.vocabId)}
                    className="min-h-[96px] rounded-2xl bg-white border-b-4 border-lime-400 p-2 active:border-b-0 active:translate-y-1"
                  >
                    <div className="text-3xl">{f.emoji}</div>
                    <div className="text-xs font-extrabold text-slate-700 leading-tight">{f.word}</div>
                    <div className="text-[10px] font-bold text-slate-400">×{pet.food[f.vocabId]}</div>
                  </button>
                ))}
              </div>
            )
          ) : (
            <div className="mt-3 flex flex-col gap-4">
              {foodByCategory(shop).map((group) => (
                <section key={group.id}>
                  <h3 className="mb-1.5 px-1 text-sm font-extrabold text-slate-600">
                    {group.emoji} {group.label}
                    {group.id === 'treat' && (
                      <span className="ml-1.5 text-[10px] font-bold text-rose-500">thú thích nhất 💗</span>
                    )}
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {group.items.map((f) => {
                      const afford = progress.stars >= f.cost;
                      return (
                        <button
                          key={f.vocabId}
                          type="button"
                          onClick={() => {
                            const ok = onBuyFood(f.vocabId, f.cost);
                            sfx(ok ? 'correct' : 'wrong');
                            flash(ok ? `Đã mua ${f.word} (${f.meaningVi})` : 'Chưa đủ sao, chơi thêm nhé! ⭐');
                            if (ok) speak(f.word, { rate: 0.7 });
                          }}
                          className={`min-h-[100px] rounded-2xl border-b-4 p-2 ${
                            afford
                              ? 'bg-white border-slate-300 active:border-b-0 active:translate-y-1'
                              : 'bg-slate-100 border-slate-200 opacity-70'
                          }`}
                        >
                          <div className="text-3xl">{f.emoji}</div>
                          <div className="text-xs font-extrabold text-slate-700 leading-tight">{f.word}</div>
                          <div className="text-[10px] font-bold text-slate-400 leading-tight">{f.meaningVi}</div>
                          <div className="text-[10px] font-extrabold text-amber-700">⭐ {f.cost}</div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap gap-2 justify-center">
          {roomActions.map((a) => (
            <BigButton key={a.id} variant="primary" onClick={() => doAction(a.id)}>
              <span className="flex items-center gap-2 text-base">
                <span className="text-xl">{a.emoji}</span> {a.label}
              </span>
            </BigButton>
          ))}
          {roomActions.length === 0 && (
            <p className="text-center font-bold text-slate-500">Phòng này chỉ để nghỉ ngơi thôi 😊</p>
          )}
        </div>
      )}

      {/* ---- bảng thú & tên ---- */}
      <PetDex progress={progress} activeId={pet.species} onAdopt={onAdopt} onSwitch={onSwitch} />

      <section className="mt-4 rounded-3xl bg-white p-4 text-center">
        <h2 className="mb-2 text-base font-extrabold text-slate-700">Đặt tên cho bạn đang bế</h2>
        <input
          value={pet.name}
          onChange={(e) => onSetPet({ ...pet, name: e.target.value.slice(0, 14) })}
          aria-label="Tên thú cưng"
          className="w-full max-w-[240px] rounded-2xl border-2 border-slate-200 px-4 py-2 text-center text-lg font-extrabold text-slate-800"
        />
      </section>

      {/* ---- phụ kiện & sticker ---- */}
      <h2 className="mt-6 mb-2 text-base font-extrabold text-slate-700 flex items-center gap-2">
        <ShoppingBasket size={18} /> Tủ đồ chung · cả đàn mặc được
      </h2>
      <div className="flex gap-1 rounded-2xl bg-slate-100 p-1">
        {ACCESSORY_SLOTS.map((sl) => (
          <button
            key={sl.id}
            type="button"
            onClick={() => setSlotTab(sl.id)}
            aria-label={sl.label}
            className={`flex-1 min-h-[48px] rounded-xl text-sm font-extrabold ${
              slotTab === sl.id ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'
            }`}
          >
            <span className="text-lg">{sl.emoji}</span>
          </button>
        ))}
      </div>
      <p className="mt-1.5 px-1 text-xs font-bold text-slate-500">
        {ACCESSORY_SLOTS.find((sl) => sl.id === slotTab)!.label} — mỗi vị trí chỉ mặc được một món. Bấm món đã có để mặc hoặc cởi.
      </p>
      <div className="mt-2 grid grid-cols-3 sm:grid-cols-4 gap-2">
        {accessories
          .filter((a) => a.slot === slotTab)
          .map((a) => {
            const owned = pet.accessories.includes(a.id);
            const wearing = outfit[a.slot] === a.id;
            return (
              <button
                key={a.id}
                type="button"
                aria-pressed={owned ? wearing : undefined}
                onClick={() => {
                  if (owned) {
                    sfx('click');
                    onSetPet(toggleWear(pet, a));
                    return;
                  }
                  const ok = onBuy(a.cost, 'accessory', a.id);
                  sfx(ok ? 'correct' : 'wrong');
                  flash(ok ? `Đã nhận ${a.label}! 🎉` : 'Chưa đủ sao, chơi thêm nhé! ⭐');
                }}
                className={`min-h-[96px] rounded-2xl border-b-4 p-2 ${
                  owned
                    ? wearing ? 'bg-lime-100 border-lime-400' : 'bg-sky-50 border-sky-300'
                    : 'bg-white border-slate-300 active:border-b-0 active:translate-y-1'
                }`}
              >
                <div className="text-2xl">{a.emoji}</div>
                <div className="text-[11px] font-bold text-slate-600 leading-tight">{a.label}</div>
                <div className="text-[10px] font-extrabold text-amber-700">
                  {owned ? (wearing ? 'Đang mặc ✅' : 'Bấm để mặc') : `⭐ ${a.cost}`}
                </div>
              </button>
            );
          })}
      </div>

      <h2 className="mt-6 mb-2 text-base font-extrabold text-slate-700">Bộ sưu tập sticker · dán lên tường phòng thú</h2>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {stickers.map((st) => {
          const owned = progress.unlockedStickers.includes(st.id);
          return (
            <button
              key={st.id}
              type="button"
              disabled={owned}
              onClick={() => {
                const ok = onBuy(st.cost, 'sticker', st.id);
                sfx(ok ? 'correct' : 'wrong');
                flash(ok ? `Đã nhận ${st.label}! 🎉` : 'Chưa đủ sao, chơi thêm nhé! ⭐');
              }}
              className={`min-h-[92px] rounded-2xl border-b-4 p-2 ${
                owned ? 'bg-amber-100 border-amber-400' : 'bg-white border-slate-300 active:border-b-0 active:translate-y-1'
              }`}
            >
              <div className={`text-2xl ${owned ? '' : 'grayscale opacity-50'}`}>{st.emoji}</div>
              <div className="text-[11px] font-bold text-slate-600 leading-tight">{st.label}</div>
              <div className="text-[10px] font-extrabold text-amber-700 flex items-center justify-center gap-1">
                {owned ? 'Đã mở ✅' : <><Lock size={10} /> ⭐ {st.cost}</>}
              </div>
            </button>
          );
        })}
      </div>

      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 rounded-3xl bg-slate-800 text-white px-5 py-3 text-base font-extrabold shadow-xl max-w-[92vw] text-center"
        >
          {toast}
        </motion.div>
      )}
    </div>
  );
}
