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
      <div className={styles.stage}>
        <div className={styles.arena} aria-hidden="true">
          <span className={styles.lights}>
            <i />
            <i />
            <i />
          </span>
          <div className={styles.rink}>
            <span className={styles.blueLineLeft} />
            <span className={styles.blueLineRight} />
            <span className={styles.centerLine} />
            <span className={styles.circleLeft} />
            <span className={styles.circleRight} />
            <span className={styles.faceoff} />
            <span className={styles.goalLeft} />
            <span className={styles.goalRight} />
            <span key={shotKey} className={cls(styles.puck, shotKey > 0 && styles.shot)} data-testid="puck" />
          </div>
        </div>
        <div className={styles.dock}>
          {alreadyDone && <p className={styles.replay}>{COPY.replayNote}</p>}
          {!reward && (
            <QuizEngine questions={quiz.questions} onCorrect={handleCorrect} onFinished={handleFinished} />
          )}
        </div>
      </div>
      {reward && (
        <RewardModal
          rewardId={quiz.rewardId}
          title={quiz.resultTitle}
          text={quiz.resultText}
          actionLabel={quiz.returnLabel}
          onAction={onExit}
        />
      )}
    </SceneFrame>
  );
};
