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
      <div className={styles.stage}>
        <div className={styles.world} aria-hidden="true">
          <span className={styles.peakA} />
          <span className={styles.peakB} />
          <span className={styles.peakC} />
          <span className={styles.oak} />
          <span className={styles.torch} />
          <span className={styles.chest} />
          <div className={styles.hero}>
            <span className={styles.hood} />
            <span className={styles.head} />
            <span className={styles.body} />
            <span className={styles.legs} />
          </div>
          <div className={styles.cubes}>
            {[0, 1, 2].map((row) => (
              <div key={row} className={styles.cubeRow}>
                {Array.from({ length: 10 }, (_, index) => (
                  <span key={index} className={(index + row) % 4 === 0 ? styles.snowCube : styles.grassCube} />
                ))}
              </div>
            ))}
          </div>
          <span className={styles.cliffLeft} />
          <span className={styles.cliffRight} />
          {flashKey > 0 && <div key={flashKey} className={styles.flash} data-testid="diamond-flash" />}
        </div>
        <p className={styles.banner} data-testid="minecraft-banner">
          {quiz.centerLine}
        </p>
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
