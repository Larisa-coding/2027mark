import { useState } from 'react';
import { bulbsLabel, COPY } from '../data/copy';
import { QUIZZES } from '../data/questions';
import { QuizEngine } from '../components/QuizEngine';
import { RewardModal } from '../components/RewardModal';
import { SceneFrame } from '../components/SceneFrame';
import { useSound } from '../hooks/useSound';
import { cls } from '../utils/cls';
import styles from './SchoolScene.module.css';

type SceneProps = {
  alreadyDone: boolean;
  onExit: () => void;
  onComplete: () => void;
};

const quiz = QUIZZES.school;

export const SchoolScene = ({ alreadyDone, onExit, onComplete }: SceneProps) => {
  const sound = useSound();
  const [lit, setLit] = useState(0);
  const [reward, setReward] = useState(false);

  const handleCorrect = () => setLit((value) => Math.min(5, value + 1));

  const handleFinished = () => {
    sound.play('chest');
    sound.play('reward');
    onComplete();
    setReward(true);
  };

  return (
    <SceneFrame kicker={quiz.kicker} title={quiz.title} subtitle={quiz.subtitle} onBack={onExit}>
      {alreadyDone && <p className={styles.replay}>{COPY.replayNote}</p>}
      <div className={styles.room}>
        <div className={styles.garland} aria-hidden="true">
          {Array.from({ length: 5 }, (_, index) => (
            <span
              key={index}
              className={cls(styles.bulb, index < lit && styles.on)}
              data-testid={`bulb-${index}`}
              data-on={index < lit ? 'true' : 'false'}
            />
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {bulbsLabel(lit)}
        </p>
        <div className={styles.board} aria-hidden="true">
          5 вопросов
        </div>
      </div>
      {reward ? (
        <RewardModal
          rewardId={quiz.rewardId}
          title={quiz.resultTitle}
          text={quiz.resultText}
          actionLabel={quiz.returnLabel}
          onAction={onExit}
        />
      ) : (
        <QuizEngine questions={quiz.questions} onCorrect={handleCorrect} onFinished={handleFinished} />
      )}
    </SceneFrame>
  );
};
