import { useState } from 'react';
import { COPY } from '../data/copy';
import { QUIZZES } from '../data/questions';
import { QuizEngine } from '../components/QuizEngine';
import { RewardModal } from '../components/RewardModal';
import { SceneFrame } from '../components/SceneFrame';
import { useSound } from '../hooks/useSound';
import { cls } from '../utils/cls';
import styles from './HockeyScene.module.css';

type SceneProps = {
  alreadyDone: boolean;
  onExit: () => void;
  onComplete: () => void;
};

const quiz = QUIZZES.hockey;

export const HockeyScene = ({ alreadyDone, onExit, onComplete }: SceneProps) => {
  const sound = useSound();
  const [shotKey, setShotKey] = useState(0);
  const [reward, setReward] = useState(false);

  const handleCorrect = () => setShotKey((value) => value + 1);

  const handleFinished = () => {
    sound.play('chest');
    sound.play('reward');
    onComplete();
    setReward(true);
  };

  return (
    <SceneFrame kicker={quiz.kicker} title={quiz.title} subtitle={quiz.subtitle} onBack={onExit}>
      {alreadyDone && <p className={styles.replay}>{COPY.replayNote}</p>}
      <div className={styles.rink} aria-hidden="true">
        <span className={styles.goalLeft} />
        <span className={styles.goalRight} />
        <span className={styles.faceoff} />
        <span key={shotKey} className={cls(styles.puck, shotKey > 0 && styles.shot)} data-testid="puck" />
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
