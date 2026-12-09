import { useState } from 'react';
import { QUIZZES } from '../data/questions';
import { COPY } from '../data/copy';
import { useSound } from '../hooks/useSound';
import { QuizEngine } from '../components/QuizEngine';
import { RewardModal } from '../components/RewardModal';
import { SceneFrame } from '../components/SceneFrame';
import styles from './MinecraftScene.module.css';

type SceneProps = {
  alreadyDone: boolean;
  onExit: () => void;
  onComplete: () => void;
};

const quiz = QUIZZES.minecraft;

export const MinecraftScene = ({ alreadyDone, onExit, onComplete }: SceneProps) => {
  const sound = useSound();
  const [flashKey, setFlashKey] = useState(0);
  const [reward, setReward] = useState(false);

  const handleCorrect = () => setFlashKey((value) => value + 1);

  const handleFinished = () => {
    sound.play('chest');
    sound.play('reward');
    onComplete();
    setReward(true);
  };

  return (
    <SceneFrame kicker={quiz.kicker} title={quiz.title} subtitle={quiz.subtitle} onBack={onExit}>
      {alreadyDone && <p className={styles.replay}>{COPY.replayNote}</p>}
      <p className={styles.banner} data-testid="minecraft-banner">
        {quiz.centerLine}
      </p>
      <div className={styles.world} aria-hidden="true">
        <div className={styles.leaves} />
        <div className={styles.hero}>
          <span className={styles.hat} />
          <span className={styles.head} />
          <span className={styles.body} />
          <span className={styles.legs} />
        </div>
        <div className={styles.ground}>
          {Array.from({ length: 8 }, (_, index) => (
            <span key={index} className={index % 3 === 0 ? styles.snowBlock : styles.grass} />
          ))}
        </div>
        {flashKey > 0 && (
          <div key={flashKey} className={styles.flash} data-testid="diamond-flash">
            <span />
          </div>
        )}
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
