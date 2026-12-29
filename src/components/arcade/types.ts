import type { SfxName } from '../../hooks/useSoundFx';
import type { PetState, SkillLevel } from '../../types';
import type { SpeechApi } from '../games/types';

export interface ArcadeGameProps {
  level: SkillLevel;
  speech: SpeechApi;
  sfx: (name: SfxName) => void;
  pet?: PetState;
  onExit: () => void;
  onComplete: (stars: number) => void;
}
