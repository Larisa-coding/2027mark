import { useCallback, useState } from 'react';
import { COPY } from '../data/copy';
import { PLAYER_CARDS } from '../data/players';
import { PlayerPortrait } from '../components/PlayerPortraits';
import { QuizEngine } from '../components/QuizEngine';
import { RewardModal } from '../components/RewardModal';
import { SceneFrame } from '../components/SceneFrame';
import { SkateGame } from '../components/SkateGame';
import { useSound } from '../hooks/useSound';
import styles from './HockeyScene.module.css';

type SceneProps = {
  alreadyDone: boolean;
  onExit: () => void;
  onComplete: () => void;
};

export const HockeyScene = ({ alreadyDone, onExit, onComplete }: SceneProps) => {
  const sound = useSound();
  const [phase, setPhase] = useState<'cards' | 'skate' | 'reward'>('cards');

  const handleCardsDone = () => setPhase('skate');

  const handleGoal = useCallback(() => {
    sound.play('correct');
    sound.play('reward');
    onComplete();
    setPhase('reward');
  }, [onComplete, sound]);

  return (
    <SceneFrame
      kicker="Ледовая арена"
      title="МАРК, ПОКАЖИ, ЧТО ТЫ ЗНАЕШЬ О ХОККЕЕ!"
      subtitle="Сначала пять карточек настоящих игроков. Потом лёд, помехи и ворота."
      onBack={onExit}
    >
      {alreadyDone && <p className={styles.replay}>{COPY.replayNote}</p>}
      {phase === 'cards' && (
        <div className={styles.stage}>
          <div className={styles.crowd} aria-hidden="true">
            <span className={styles.skaterA} />
            <span className={styles.skaterB} />
            <span className={styles.skaterC} />
          </div>
          <div className={styles.dock}>
            <QuizEngine
              questions={PLAYER_CARDS.map((card) => card.question)}
              onCorrect={() => undefined}
              onFinished={handleCardsDone}
              finishLabel="НА ЛЁД!"
              renderIntro={(index) => {
                const card = PLAYER_CARDS[index];
                if (!card) return null;
                return (
                  <article className={styles.card} data-testid={`player-card-${card.id}`}>
                    <PlayerPortrait id={card.id} number={card.ask === 'number' ? null : card.number} />
                    {card.ask !== 'name' && <p className={styles.playerName}>{card.name}</p>}
                    {card.ask !== 'team' && <p>{card.team}</p>}
                    {card.ask !== 'number' && <p>Номер {card.number}</p>}
                  </article>
                );
              }}
            />
          </div>
        </div>
      )}
      {phase === 'skate' && <SkateGame onGoal={handleGoal} />}
      {phase === 'reward' && (
        <RewardModal
          rewardId="puck"
          title="ГОЛ! МАРК — ЧЕМПИОН ЛЕДОВОЙ АРЕНЫ!"
          text="Ты узнал игроков, обошёл помехи и забил. Золотая шайба твоя."
          actionLabel="ВОЗВРАЩАЕМСЯ В ДЕРЕВНЮ"
          onAction={onExit}
        />
      )}
    </SceneFrame>
  );
};
