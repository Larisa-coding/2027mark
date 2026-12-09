import { COPY } from '../data/copy';
import { REWARDS } from '../data/rewards';
import type { HouseId } from '../types';
import { cls } from '../utils/cls';
import { Dialog } from './Dialog';
import { RewardArt } from './RewardArt';
import styles from './ProgressPanel.module.css';

type ProgressPanelProps = {
  completed: Record<HouseId, boolean>;
  completedCount: number;
  onClose: () => void;
};

export const ProgressPanel = ({ completed, completedCount, onClose }: ProgressPanelProps) => {
  const handleClose = () => onClose();

  return (
    <Dialog label={COPY.achievements} onClose={handleClose} testId="achievements-dialog">
      <h2>{COPY.achievements}</h2>
      <p className={styles.count}>
        {COPY.collectedLabel}: {completedCount} из 4
      </p>
      <ul className={styles.list}>
        {REWARDS.map((reward) => {
          const earned = completed[reward.houseId];
          return (
            <li key={reward.id} className={cls(styles.item, earned && styles.earned)}>
              <span className={styles.icon} aria-hidden="true">
                <RewardArt id={reward.id} />
              </span>
              <span>
                <strong>{reward.shortName}</strong>
                <small>{reward.name}</small>
              </span>
              <em>{earned ? COPY.earned : COPY.pending}</em>
            </li>
          );
        })}
      </ul>
      <button type="button" className="btn" onClick={handleClose} data-autofocus>
        {COPY.close}
      </button>
    </Dialog>
  );
};
