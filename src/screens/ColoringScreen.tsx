import { ArrowLeft, Download, ImagePlus, Lightbulb, RotateCcw, Trash2, Undo2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ColoringCanvas } from '../components/ui/ColoringCanvas';
import { PaintPalette } from '../components/ui/PaintPalette';
import { SpeakerButton } from '../components/ui/SpeakerButton';
import type { SpeechApi } from '../components/games/types';
import {
  COLORING_STARS, colorTasks, coloringPictures, paintOf, pieceKeys,
  type ColoringMode, type ColoringPicture,
} from '../data/coloring';
import type { SfxName } from '../hooks/useSoundFx';
import type { UserProgress } from '../types';
import { bigCelebration, popConfetti } from '../utils/celebrate';
import { makeLineArt } from '../utils/lineArt';
import { addOwnPicture, deleteOwnPicture, listOwnPictures, loadPainting, type OwnPicture } from '../utils/paintingStore';
import { savePicture } from '../utils/savePicture';
import { BrushEasel } from './BrushEasel';

type Fills = Record<string, string>;

interface Props {
  accountId: string;
  coloring: UserProgress['coloring'];
  speech: SpeechApi;
  sfx: (n: SfxName) => void;
  onBack: () => void;
  onSave: (pictureId: string, fills: Fills) => void;
  /** Trả về số sao được thưởng (0 nếu tranh này đã thưởng rồi). */
  onDone: (pictureId: string, mode: ColoringMode) => number;
}

const roundButton = 'grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-b-4 border-slate-300 bg-white text-slate-700 active:translate-y-1 active:border-b-0 disabled:opacity-40';

export function ColoringScreen(props: Props) {
  const { accountId, coloring, sfx, speech, onBack, onDone } = props;
  const [openId, setOpenId] = useState<string | null>(null);
  const [mode, setMode] = useState<ColoringMode>('brush');
  const open = coloringPictures.find((p) => p.id === openId);

  const [own, setOwn] = useState<OwnPicture[]>([]);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');
  const [askDelete, setAskDelete] = useState('');
  useEffect(() => {
    let gone = false;
    void listOwnPictures(accountId).then((list) => {
      if (!gone) setOwn(list);
    });
    return () => {
      gone = true;
    };
  }, [accountId]);

  const addPhoto = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    setProblem('');
    try {
      const pic = await addOwnPicture(accountId, await makeLineArt(file));
      setOwn((list) => [pic, ...list]);
      setOpenId(pic.id);
    } catch {
      setProblem('Không mở được ảnh này. Thử chụp màn hình ảnh đó rồi thêm lại nhé.');
    }
    setBusy(false);
  };

  const leave = () => {
    speech.stopSpeaking();
    setOpenId(null);
  };

  const openOwn = own.find((p) => p.id === openId);
  if (openOwn) {
    // Ảnh tự nạp thì không thưởng sao, không thì nạp ảnh mới liên tục để lấy sao.
    return <BrushEasel key={openOwn.id} sheet={openOwn} accountId={accountId} speech={speech} sfx={sfx} onBack={leave} onDone={() => 0} />;
  }
  if (open && mode === 'brush') {
    return <BrushEasel key={open.id} sheet={{ id: open.id, picture: open }} accountId={accountId} speech={speech} sfx={sfx} onBack={leave} onDone={() => onDone(open.id, mode)} />;
  }

  if (open) {
    return (
      <Easel
        key={`${open.id}-${mode}`}
        {...props}
        picture={open}
        mode={mode}
        onBack={leave}
      />
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-3 py-4">
      <div className="mb-3 flex items-center gap-3">
        <button type="button" onClick={onBack} aria-label="Quay lại" className={roundButton}><ArrowLeft size={26} strokeWidth={2.8} /></button>
        <h1 className="text-2xl font-extrabold text-slate-800">Tô màu 🎨</h1>
      </div>

      <div className="grid grid-cols-3 gap-1 rounded-2xl bg-slate-200/70 p-1">
        {([['brush', '🖍️', 'Bút màu'], ['free', '👆', 'Chạm để tô'], ['listen', '👂', 'Nghe rồi tô']] as const).map(([id, emoji, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={mode === id}
            onClick={() => {
              sfx('click');
              setMode(id);
            }}
            className={`min-h-[56px] rounded-xl text-sm font-extrabold ${mode === id ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-600'}`}
          >
            <span className="block text-xl leading-6">{emoji}</span>
            {label}
          </button>
        ))}
      </div>
      <p className="my-2 px-1 text-sm font-bold text-slate-500">
        {mode === 'brush'
          ? `Rê ngón tay để tô như bút sáp, không sợ lem ra ngoài. Tô xong lần đầu được ${COLORING_STARS.brush} ⭐`
          : mode === 'free'
          ? `Bé chọn màu nào cũng được. Tô kín tranh lần đầu được ${COLORING_STARS.free} ⭐`
          : `Nghe câu tiếng Anh rồi tô đúng chỗ, đúng màu. Xong lần đầu được ${COLORING_STARS.listen} ⭐`}
      </p>

      {problem && <p role="alert" className="mb-2 rounded-2xl bg-rose-100 px-3 py-2 text-sm font-bold text-rose-800">{problem}</p>}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {mode === 'brush' && (
          <label className="grid min-h-[190px] cursor-pointer place-items-center rounded-3xl border-4 border-dashed border-teal-400 bg-teal-50 p-3 text-center focus-within:ring-4">
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              disabled={busy}
              onChange={(e) => {
                void addPhoto(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
            <span>
              <ImagePlus size={44} className="mx-auto text-teal-700" />
              <span className="mt-1 block text-base font-extrabold text-teal-900">{busy ? 'Đang vẽ nét…' : 'Thêm ảnh để tô'}</span>
              <span className="block text-xs font-bold text-teal-800">Ảnh chỉ nằm trên máy này</span>
            </span>
          </label>
        )}
        {mode === 'brush' && own.map((p) => (
          <div key={p.id} className="relative">
            <button
              type="button"
              onClick={() => {
                sfx('click');
                setOpenId(p.id);
              }}
              className="block w-full rounded-3xl border-b-4 border-slate-300 bg-white p-2 active:translate-y-1 active:border-b-0"
            >
              <span className="relative isolate block aspect-square">
                <OwnLines lines={p.lines} />
                <PaintedLayer accountId={accountId} pictureId={p.id} />
              </span>
              <span className="mt-1 block text-base font-extrabold leading-tight text-slate-800">my picture</span>
              <span className="block text-xs font-bold text-slate-500">tranh của bé</span>
            </button>
            <button
              type="button"
              aria-label={askDelete === p.id ? 'Bấm lần nữa để xoá tranh' : 'Xoá tranh này'}
              onClick={() => {
                sfx('click');
                if (askDelete !== p.id) {
                  setAskDelete(p.id);
                  return;
                }
                setAskDelete('');
                void deleteOwnPicture(accountId, p.id).then(() => setOwn((list) => list.filter((x) => x.id !== p.id)));
              }}
              className={`absolute right-1 top-1 flex h-11 min-w-11 items-center justify-center gap-1 rounded-2xl px-2 text-sm font-extrabold ${askDelete === p.id ? 'bg-rose-600 text-white' : 'bg-white/90 text-slate-600'}`}
            >
              <Trash2 size={20} /> {askDelete === p.id && 'Xoá?'}
            </button>
          </div>
        ))}
        {coloringPictures.map((p) => {
          const done = coloring?.done.includes(`${mode}:${p.id}`);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                sfx('click');
                speech.speak(mode === 'listen' ? colorTasks(p)[0].en : `${p.en}.`);
                setOpenId(p.id);
              }}
              className="relative rounded-3xl border-b-4 border-slate-300 bg-white p-2 active:translate-y-1 active:border-b-0"
            >
              <span className="relative isolate block">
                <ColoringCanvas picture={p} fills={mode === 'free' ? (coloring?.fills[p.id] ?? {}) : {}} className="w-full rounded-2xl" />
                {mode === 'brush' && <PaintedLayer accountId={accountId} pictureId={p.id} />}
              </span>
              <span className="mt-1 block text-base font-extrabold leading-tight text-slate-800">{p.en}</span>
              <span className="block text-xs font-bold text-slate-500">{p.vi}</span>
              {done && <span role="img" aria-label="Đã xong" className="absolute -right-1 -top-1 text-3xl">🏅</span>}
            </button>
          );
        })}
      </div>
    </main>
  );
}

function OwnLines({ lines }: { lines: Blob }) {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    const made = URL.createObjectURL(lines);
    setUrl(made);
    return () => URL.revokeObjectURL(made);
  }, [lines]);
  return url ? <img src={url} alt="" className="absolute inset-0 h-full w-full rounded-2xl" /> : null;
}

/** Nét bút màu đã cất, đặt chồng lên tranh trong bảng chọn. */
function PaintedLayer({ accountId, pictureId }: { accountId: string; pictureId: string }) {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    let made: string | undefined;
    let gone = false;
    void loadPainting(accountId, pictureId).then((png) => {
      if (png && !gone) setUrl((made = URL.createObjectURL(png)));
    });
    return () => {
      gone = true;
      if (made) URL.revokeObjectURL(made);
    };
  }, [accountId, pictureId]);
  return url ? <img src={url} alt="" className="absolute inset-0 h-full w-full rounded-2xl mix-blend-multiply" /> : null;
}

function Easel({ picture, mode, coloring, speech, sfx, onBack, onSave, onDone }: Props & { picture: ColoringPicture; mode: ColoringMode }) {
  const free = mode === 'free';
  const [fills, setFills] = useState<Fills>(() => (free ? (coloring?.fills[picture.id] ?? {}) : {}));
  const [past, setPast] = useState<Fills[]>([]);
  const [paintId, setPaintId] = useState('red');
  const [note, setNote] = useState(free ? 'Chọn màu rồi chạm vào tranh nhé!' : '');
  const [hint, setHint] = useState(false);
  const [reward, setReward] = useState<number | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const keys = pieceKeys(picture);

  const tasks = colorTasks(picture);
  const isDone = (f: Fills, t: (typeof tasks)[number]) =>
    keys.filter((k) => k.startsWith(`${t.part}.`)).every((k) => f[k] === t.paint.id);
  const taskIndex = tasks.findIndex((t) => !isDone(fills, t));
  const task = free ? undefined : tasks[taskIndex];

  const update = (next: Fills) => {
    setPast((h) => [...h.slice(-49), fills]);
    setFills(next);
    if (free) onSave(picture.id, next);
  };

  const finish = () => {
    const stars = onDone(picture.id, mode);
    setReward(stars);
    sfx('win');
    bigCelebration();
    speech.speak('Great job!');
  };

  const tap = (key: string, part: string) => {
    const { en, vi } = picture.parts[part];
    if (free) {
      if (paintId === 'eraser') {
        if (!fills[key]) return;
        sfx('click');
        const next = { ...fills };
        delete next[key];
        update(next);
        return;
      }
      const paint = paintOf(paintId)!;
      setNote(`${paint.en} ${en} · ${vi} ${paint.vi}`);
      if (fills[key] === paintId) return;
      const next = { ...fills, [key]: paintId };
      update(next);
      const full = keys.every((k) => next[k]);
      if (full && !keys.every((k) => fills[k]) && !coloring?.done.includes(`free:${picture.id}`)) finish();
      else {
        sfx('click');
        speech.speak(`${en}.`);
      }
      return;
    }

    if (!task || (part === task.part && fills[key] === task.paint.id)) return;
    if (part !== task.part) {
      sfx('wrong');
      setNote(`Đây là ${en} (${vi}). Nghe lại nhé!`);
      return;
    }
    if (paintId !== task.paint.id) {
      sfx('wrong');
      setNote(`Đúng chỗ rồi! Nhưng bé đang cầm màu ${paintOf(paintId)!.en}.`);
      return;
    }
    const next = { ...fills, [key]: paintId };
    setFills(next);
    if (!isDone(next, task)) {
      sfx('click');
      setNote('Còn chỗ nữa cũng tên như vậy!');
      return;
    }
    setHint(false);
    const after = tasks.find((t) => !isDone(next, t));
    if (!after) {
      setNote('');
      finish();
      return;
    }
    sfx('correct');
    popConfetti();
    setNote('Giỏi quá! Câu tiếp theo nhé.');
    speech.speak(after.en);
  };

  const restart = () => {
    sfx('click');
    setReward(null);
    if (free) update({});
    else {
      setFills({});
      setNote('');
      speech.speak(tasks[0].en);
    }
  };

  return (
    <main className="mx-auto max-w-xl px-3 py-3">
      <div className="mb-2 flex items-center gap-2">
        <button type="button" onClick={onBack} aria-label="Chọn tranh khác" className={roundButton}><ArrowLeft size={26} strokeWidth={2.8} /></button>
        <h1 className="min-w-0 flex-1 text-xl font-extrabold leading-tight text-slate-800">
          {picture.en}
          <span className="block text-sm font-bold text-slate-500">{picture.vi}</span>
        </h1>
        {free && (
          <button type="button" aria-label="Quay lại một bước" disabled={!past.length} className={roundButton}
            onClick={() => {
              sfx('click');
              const prev = past[past.length - 1];
              setPast(past.slice(0, -1));
              setFills(prev);
              onSave(picture.id, prev);
            }}>
            <Undo2 size={22} />
          </button>
        )}
        <button type="button" aria-label="Tô lại từ đầu" disabled={!Object.keys(fills).length} className={roundButton} onClick={restart}><RotateCcw size={22} /></button>
        <button type="button" aria-label="Lưu ảnh về máy" className={roundButton}
          onClick={() => {
            sfx('click');
            if (svg.current) void savePicture(svg.current, `${picture.id}.png`).catch(() => setNote('Máy này không lưu được ảnh.'));
          }}>
          <Download size={22} />
        </button>
      </div>

      {task && (
        <div className="mb-2 rounded-3xl bg-white p-3">
          <div className="flex items-center gap-3">
            <SpeakerButton size="sm" onClick={() => speech.speak(task.en, { rate: 0.8 })} />
            <p data-testid="coloring-task" className="min-w-0 flex-1 text-lg font-extrabold leading-tight text-slate-800">{task.en}</p>
            <span className="text-sm font-extrabold text-slate-500">{taskIndex + 1}/{tasks.length}</span>
            <button type="button" aria-label="Gợi ý" aria-pressed={hint} onClick={() => setHint(!hint)} className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-amber-100 text-amber-700"><Lightbulb size={22} /></button>
          </div>
          {hint && <p className="mt-1 text-sm font-bold text-amber-800">{task.vi}</p>}
        </div>
      )}

      <ColoringCanvas svgRef={svg} picture={picture} fills={fills} onTap={tap} className="mx-auto block w-full max-w-[52dvh] rounded-3xl border-4 border-white bg-white" />

      <p role="status" className="my-1.5 min-h-[24px] text-center text-base font-extrabold text-slate-700">
        {reward === null ? note : reward > 0 ? `Tranh đẹp quá! Bé được thưởng ${reward} ⭐` : 'Tranh đẹp quá! 🎉'}
      </p>

      <PaintPalette
        value={paintId}
        onPick={(c) => {
          setPaintId(c.id);
          if (free) setNote(`${c.en} · ${c.vi}`);
          speech.speak(`${c.en}.`);
        }}
        onEraser={free ? () => {
          setPaintId('eraser');
          setNote('Cục tẩy: chạm vào chỗ muốn xoá');
        } : undefined}
      />
    </main>
  );
}
