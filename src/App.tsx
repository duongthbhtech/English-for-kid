import { Suspense, lazy, useCallback, useMemo, useState, type ReactElement } from 'react';
import { Header } from './components/layout/Header';
import { WinOverlay } from './components/ui/WinOverlay';
import { LevelUpOverlay } from './components/ui/LevelUpOverlay';
import { Flashcards } from './components/games/Flashcards';
import { MemoryFlip } from './components/games/MemoryFlip';
import { BalloonPop } from './components/games/BalloonPop';
import { QuizTime } from './components/games/QuizTime';
import { OddOneOut } from './components/games/OddOneOut';
import { MissingLetter } from './components/games/MissingLetter';
import { SpellIt } from './components/games/SpellIt';
import { SentenceBuilder } from './components/games/SentenceBuilder';
import { SimonSays } from './components/games/SimonSays';
import { SpeakRoleplay } from './components/games/SpeakRoleplay';
import type { GameProps } from './components/games/types';
import { LoginScreen } from './screens/LoginScreen';
import { HomeMap } from './screens/HomeMap';
import { TopicHub } from './screens/TopicHub';
const PetRoom = lazy(() => import('./screens/PetRoom').then((m) => ({ default: m.PetRoom })));
/**
 * Tách gói: ba màn này kéo theo phần lớn dữ liệu nặng (5 đề nâng cao, đề thi
 * thử, 18 bài nghe, dữ liệu thú cưng). Bé vào bản đồ chơi game thì không cần
 * tải chúng — chỉ tải khi thật sự mở.
 */
const ExamScreen = lazy(() => import('./screens/ExamScreen').then((m) => ({ default: m.ExamScreen })));
const ListeningScreen = lazy(() =>
  import('./screens/ListeningScreen').then((m) => ({ default: m.ListeningScreen })),
);
const ColoringScreen = lazy(() =>
  import('./screens/ColoringScreen').then((m) => ({ default: m.ColoringScreen })),
);
const ArcadeScreen = lazy(() =>
  import('./screens/ArcadeScreen').then((m) => ({ default: m.ArcadeScreen })),
);
const FootballScreen = lazy(() =>
  import('./screens/FootballScreen').then((m) => ({ default: m.FootballScreen })),
);
const AdminPanel = lazy(() => import('./screens/admin/AdminPanel').then((m) => ({ default: m.AdminPanel })));
import { LEVEL_STAGES } from './data/levels';
import { findLesson, lessonTopic } from './data/lessons';
import { useAuth } from './hooks/useAuth';
import { useContent } from './hooks/useContent';
import { useProgress } from './hooks/useProgress';
import { useSync } from './hooks/useSync';
import { useSoundFx } from './hooks/useSoundFx';
import { useSpeech } from './hooks/useSpeech';
import { bigCelebration } from './utils/celebrate';
import type { Account, GameId, Lesson } from './types';

type View =
  | { name: 'map' }
  | { name: 'hub'; topicId: string }
  | { name: 'game'; topicId: string; gameId: GameId; runId: number }
  | { name: 'lesson'; lessonId: string; gameId: GameId; runId: number }
  | { name: 'pet' }
  | { name: 'exam' }
  | { name: 'listen' }
  | { name: 'coloring' }
  | { name: 'arcade' }
  | { name: 'football' };

const GAME_COMPONENTS: Record<GameId, (p: GameProps) => ReactElement> = {
  flashcard: Flashcards,
  memory: MemoryFlip,
  balloon: BalloonPop,
  quiz: QuizTime,
  oddone: OddOneOut,
  missing: MissingLetter,
  spell: SpellIt,
  sentence: SentenceBuilder,
  simon: SimonSays,
  speak: SpeakRoleplay,
};

/** Hiện trong lúc tải phần đã tách gói. */
function Loading() {
  return (
    <div className="mx-auto max-w-md px-4 py-16 text-center">
      <p className="text-5xl animate-bounce">⏳</p>
      <p className="mt-3 text-lg font-extrabold text-slate-600">Đang mở, chờ bé một chút nhé…</p>
    </div>
  );
}

export default function App() {
  const auth = useAuth();
  const content = useContent();
  const sync = useSync();

  if (!auth.currentUser) {
    return (
      <LoginScreen
        kids={auth.kids}
        onLoginKid={auth.loginKid}
        onLoginAdmin={auth.loginAdmin}
        onCreateKid={auth.createKid}
        defaultAdminHint={auth.isDefaultAdminPassword}
      />
    );
  }

  if (auth.currentUser.role === 'admin') {
    return (
      <Suspense fallback={<Loading />}>
        <AdminPanel auth={auth} content={content} sync={sync} />
      </Suspense>
    );
  }

  return <KidApp account={auth.currentUser} onLogout={auth.logout} content={content} sync={sync} />;
}

function KidApp({
  account,
  onLogout,
  content,
  sync,
}: {
  account: Account;
  onLogout: () => void;
  content: ReturnType<typeof useContent>;
  sync: ReturnType<typeof useSync>;
}) {
  const {
    progress,
    muted,
    setMuted,
    unlockedLevels,
    justUnlocked,
    clearJustUnlocked,
    setLevel,
    completeGame,
    completeLessonStep,
    recordExam,
    buy,
    pickDecor,
    setPet,
    adoptPet,
    switchPet,
    buyFood,
    saveColoring,
    finishColoring,
    finishArcade,
    saveClub,
    starsToCoins,
  } = useProgress(account.id);
  const sfx = useSoundFx(muted);
  const speech = useSpeech(muted);
  const [view, setView] = useState<View>({ name: 'map' });
  const [win, setWin] = useState<{ stars: number; isLast: boolean } | null>(null);

  const topics = content.visibleTopics;
  const lesson = view.name === 'lesson' ? findLesson(view.lessonId) : undefined;
  const topic =
    view.name === 'hub' || view.name === 'game'
      ? topics.find((t) => t.id === view.topicId)
      : lesson
        ? topics.find((t) => t.id === lesson.topicId)
        : undefined;

  // Phải giữ nguyên MỘT object suốt ván chơi: các trò chơi xáo bài theo `topic`, nên nếu
  // dựng lại ở mỗi lần render (đọc một từ là render lại) thì bài bị xáo ngay giữa ván.
  const lessonPlay = useMemo(() => (topic && lesson ? lessonTopic(topic, lesson) : undefined), [topic, lesson]);

  // Distractors for Odd One Out come from every other island.
  const otherVocab = useMemo(
    () => (topic ? topics.filter((t) => t.id !== topic.id).flatMap((t) => t.vocab) : []),
    [topics, topic],
  );

  const goMap = useCallback(() => {
    speech.stopSpeaking();
    setWin(null);
    setView({ name: 'map' });
  }, [speech]);

  const handleComplete = useCallback(
    (stars: number) => {
      if (view.name !== 'game') return;
      const talkStage = LEVEL_STAGES[progress.level].at(-1);
      const isLast = talkStage?.games.includes(view.gameId) ?? false;
      completeGame(view.topicId, view.gameId, stars);
      sfx('win');
      bigCelebration();
      speech.stopSpeaking();
      setWin({ stars, isLast });
      // Đẩy tiến độ lên ngay để máy khác thấy; thất bại thì im lặng, lần sau đồng bộ tiếp.
      if (sync.session) void sync.syncNow();
    },
    [view, progress.level, completeGame, sfx, speech, sync],
  );

  const handleLessonComplete = useCallback(
    (stars: number) => {
      if (view.name !== 'lesson' || !lesson) return;
      const isLast = view.gameId === lesson.steps[lesson.steps.length - 1];
      completeLessonStep(lesson.id, view.gameId, stars);
      sfx('win');
      bigCelebration();
      speech.stopSpeaking();
      setWin({ stars, isLast });
      if (sync.session) void sync.syncNow();
    },
    [view, lesson, completeLessonStep, sfx, speech, sync],
  );

  const handleWinNext = useCallback(() => {
    setWin(null);
    if (view.name === 'lesson' && lesson) {
      setView({ name: 'hub', topicId: lesson.topicId });
      return;
    }
    if (view.name !== 'game') return goMap();
    setView(win?.isLast ? { name: 'map' } : { name: 'hub', topicId: view.topicId });
  }, [view, win, goMap, lesson]);

  const { session, syncNow } = sync;
  const syncSoon = useCallback(() => {
    if (session) void syncNow();
  }, [session, syncNow]);

  const handleReplay = useCallback(() => {
    if (view.name !== 'game' && view.name !== 'lesson') return;
    setWin(null);
    setView({ ...view, runId: view.runId + 1 });
  }, [view]);

  const GameComponent =
    view.name === 'game' || view.name === 'lesson' ? GAME_COMPONENTS[view.gameId] : null;

  return (
    <div className="min-h-dvh bg-gradient-to-b from-sky-100 via-amber-50 to-amber-100">
      <Header
        progress={{ ...progress, avatar: account.avatar }}
        userName={account.name}
        unlockedLevels={unlockedLevels}
        muted={muted}
        onToggleMute={() => setMuted((m) => !m)}
        onChangeLevel={(lv) => {
          setLevel(lv);
          goMap();
        }}
        onOpenPet={() => {
          sfx('click');
          setView({ name: 'pet' });
        }}
        onHome={goMap}
        onLogout={() => {
          speech.stopSpeaking();
          if (sync.session) void sync.syncNow();
          onLogout();
        }}
      />

      {view.name === 'map' &&
        (topics.length === 0 ? (
          <p className="mx-auto max-w-md mt-16 text-center text-lg font-extrabold text-slate-500 px-4">
            Chưa có chủ đề nào đang hiện. Bố mẹ vào trang quản trị để bật hoặc thêm chủ đề nhé! 🛠️
          </p>
        ) : (
          <HomeMap
            progress={progress}
            topics={topics}
            onOpenTopic={(topicId) => {
              sfx('click');
              setView({ name: 'hub', topicId });
            }}
            onOpenExam={() => {
              sfx('click');
              setView({ name: 'exam' });
            }}
            onOpenListening={() => {
              sfx('click');
              setView({ name: 'listen' });
            }}
            onOpenColoring={() => {
              sfx('click');
              setView({ name: 'coloring' });
            }}
            onOpenArcade={() => {
              sfx('click');
              setView({ name: 'arcade' });
            }}
            onOpenFootball={() => {
              sfx('click');
              setView({ name: 'football' });
            }}
            englishVoiceMissing={speech.englishVoiceMissing === true}
          />
        ))}

      {view.name === 'hub' && topic && (
        <TopicHub
          topic={topic}
          progress={progress}
          onBack={goMap}
          onPlay={(gameId) => {
            sfx('click');
            setView({ name: 'game', topicId: topic.id, gameId, runId: 0 });
          }}
          onPlayLesson={(l: Lesson, step: GameId) => {
            sfx('click');
            setView({ name: 'lesson', lessonId: l.id, gameId: step, runId: 0 });
          }}
        />
      )}

      {view.name === 'game' && topic && GameComponent && (
        <main className="mx-auto max-w-3xl px-3 py-4">
          <GameComponent
            key={`${topic.id}-${view.gameId}-${progress.level}-${view.runId}`}
            topic={topic}
            level={progress.level}
            speech={speech}
            sfx={sfx}
            otherVocab={otherVocab}
            onExit={() => setView({ name: 'hub', topicId: topic.id })}
            onComplete={handleComplete}
          />
        </main>
      )}

      {view.name === 'lesson' && lessonPlay && lesson && GameComponent && (
        <main className="mx-auto max-w-3xl px-3 py-4">
          <GameComponent
            key={`${lesson.id}-${view.gameId}-${view.runId}`}
            topic={lessonPlay}
            level={lesson.level}
            speech={speech}
            sfx={sfx}
            otherVocab={otherVocab}
            onExit={() => setView({ name: 'hub', topicId: lesson.topicId })}
            onComplete={handleLessonComplete}
          />
        </main>
      )}

      {view.name === 'exam' && (
        <Suspense fallback={<Loading />}>
        <ExamScreen
          topics={topics}
          privateExams={content.privateExams}
          history={progress.examHistory ?? []}
          level={progress.level}
          speech={speech}
          sfx={sfx}
          onBack={goMap}
          onFinish={recordExam}
        />
        </Suspense>
      )}

      {view.name === 'listen' && (
        <Suspense fallback={<Loading />}>
        <ListeningScreen
          level={progress.level}
          speech={speech}
          sfx={sfx}
          onBack={goMap}
          onFinish={recordExam}
        />
        </Suspense>
      )}

      {view.name === 'coloring' && (
        <Suspense fallback={<Loading />}>
        <ColoringScreen
          accountId={account.id}
          coloring={progress.coloring}
          speech={speech}
          sfx={sfx}
          onBack={goMap}
          onSave={saveColoring}
          onDone={finishColoring}
        />
        </Suspense>
      )}

      {view.name === 'arcade' && (
        <Suspense fallback={<Loading />}>
        <ArcadeScreen
          progress={progress}
          speech={speech}
          sfx={sfx}
          onBack={goMap}
          onFinish={finishArcade}
        />
        </Suspense>
      )}

      {view.name === 'football' && (
        <Suspense fallback={<Loading />}>
        <FootballScreen
          progress={progress}
          muted={muted}
          speech={speech}
          sfx={sfx}
          onBack={goMap}
          onSave={saveClub}
          onExchange={starsToCoins}
          onMatchDone={syncSoon}
        />
        </Suspense>
      )}

      {view.name === 'pet' && (
        <Suspense fallback={<Loading />}>
        <PetRoom
          progress={progress}
          topics={topics}
          speech={speech}
          sfx={sfx}
          onBack={goMap}
          onBuy={buy}
          onPickDecor={pickDecor}
          onBuyFood={buyFood}
          onSetPet={setPet}
          onAdopt={adoptPet}
          onSwitch={switchPet}
        />
        </Suspense>
      )}

      {justUnlocked && (
        <LevelUpOverlay
          level={justUnlocked}
          onStay={clearJustUnlocked}
          onSwitch={() => {
            clearJustUnlocked();
            setLevel(justUnlocked);
            goMap();
          }}
        />
      )}

      {win && !justUnlocked && (
        <WinOverlay
          stars={win.stars}
          isLastGame={win.isLast}
          onNext={handleWinNext}
          onReplay={handleReplay}
        />
      )}
    </div>
  );
}
