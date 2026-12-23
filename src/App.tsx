import { useCallback, useEffect, useMemo, useState } from 'react';
import { Header } from './components/layout/Header';
import { WinOverlay } from './components/ui/WinOverlay';
import { MemoryFlip } from './components/games/MemoryFlip';
import { BalloonPop } from './components/games/BalloonPop';
import { SpellIt } from './components/games/SpellIt';
import { SentenceBuilder } from './components/games/SentenceBuilder';
import { SpeakRoleplay } from './components/games/SpeakRoleplay';
import type { GameProps } from './components/games/types';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { HomeMap } from './screens/HomeMap';
import { TopicHub } from './screens/TopicHub';
import { PetRoom } from './screens/PetRoom';
import { LEVEL_GAMES } from './data/levels';
import { getTopic } from './data/topics';
import { useProgress } from './hooks/useProgress';
import { useSoundFx } from './hooks/useSoundFx';
import { useSpeech } from './hooks/useSpeech';
import { bigCelebration } from './utils/celebrate';
import type { AgeLevel, GameId } from './types';

type View =
  | { name: 'welcome' }
  | { name: 'map' }
  | { name: 'hub'; topicId: string }
  | { name: 'game'; topicId: string; gameId: GameId; runId: number }
  | { name: 'pet' };

const GAME_COMPONENTS: Record<GameId, (p: GameProps) => React.ReactElement> = {
  memory: MemoryFlip,
  balloon: BalloonPop,
  spell: SpellIt,
  sentence: SentenceBuilder,
  speak: SpeakRoleplay,
};

export default function App() {
  const { progress, muted, setMuted, setLevel, setAvatar, setPetName, completeGame, buy } = useProgress();
  const sfx = useSoundFx(muted);
  const speechApi = useSpeech(muted);
  const [view, setView] = useState<View>(() => (localStorage.getItem('kea.started') === '1' ? { name: 'map' } : { name: 'welcome' }));
  const [win, setWin] = useState<{ stars: number; isLast: boolean } | null>(null);

  const speech = useMemo(() => speechApi, [speechApi]);

  useEffect(() => {
    if (muted) speech.stopSpeaking();
  }, [muted, speech]);

  const goMap = useCallback(() => {
    speech.stopSpeaking();
    setWin(null);
    setView({ name: 'map' });
  }, [speech]);

  const handleStart = useCallback(
    (avatar: string, level: AgeLevel) => {
      setAvatar(avatar);
      setLevel(level);
      localStorage.setItem('kea.started', '1');
      sfx('win');
      setView({ name: 'map' });
    },
    [setAvatar, setLevel, sfx],
  );

  const handleComplete = useCallback(
    (stars: number) => {
      if (view.name !== 'game') return;
      const games = LEVEL_GAMES[progress.level];
      const isLast = games.indexOf(view.gameId) === games.length - 1;
      completeGame(view.topicId, view.gameId, stars);
      sfx('win');
      bigCelebration();
      speech.stopSpeaking();
      setWin({ stars, isLast });
    },
    [view, progress.level, completeGame, sfx, speech],
  );

  const handleWinNext = useCallback(() => {
    if (view.name !== 'game') return goMap();
    const games = LEVEL_GAMES[progress.level];
    const idx = games.indexOf(view.gameId);
    setWin(null);
    if (idx === games.length - 1) setView({ name: 'map' });
    else setView({ name: 'hub', topicId: view.topicId });
  }, [view, progress.level, goMap]);

  const handleReplay = useCallback(() => {
    if (view.name !== 'game') return;
    setWin(null);
    setView({ ...view, runId: view.runId + 1 });
  }, [view]);

  if (view.name === 'welcome') {
    return <WelcomeScreen initialAvatar={progress.avatar} onStart={handleStart} />;
  }

  const topic = view.name === 'hub' || view.name === 'game' ? getTopic(view.topicId) : undefined;
  const GameComponent = view.name === 'game' ? GAME_COMPONENTS[view.gameId] : null;

  return (
    <div className="min-h-dvh bg-gradient-to-b from-sky-100 via-amber-50 to-amber-100">
      <Header
        progress={progress}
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
      />

      {view.name === 'map' && (
        <HomeMap
          progress={progress}
          onOpenTopic={(topicId) => {
            sfx('click');
            setView({ name: 'hub', topicId });
          }}
        />
      )}

      {view.name === 'hub' && topic && (
        <TopicHub
          topic={topic}
          progress={progress}
          onBack={goMap}
          onPlay={(gameId) => {
            sfx('click');
            setView({ name: 'game', topicId: topic.id, gameId, runId: 0 });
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
            onExit={() => setView({ name: 'hub', topicId: topic.id })}
            onComplete={handleComplete}
          />
        </main>
      )}

      {view.name === 'pet' && (
        <PetRoom progress={progress} onBack={goMap} onBuy={buy} onRename={setPetName} />
      )}

      {win && (
        <WinOverlay stars={win.stars} isLastGame={win.isLast} onNext={handleWinNext} onReplay={handleReplay} />
      )}
    </div>
  );
}
