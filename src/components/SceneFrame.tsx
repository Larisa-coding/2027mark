import type { ReactNode } from 'react';
import { COPY } from '../data/copy';
import styles from './SceneFrame.module.css';

type SceneFrameProps = {
  kicker?: string;
  title: string;
  subtitle?: string;
  onBack: () => void;
  children: ReactNode;
};

export const SceneFrame = ({ kicker, title, subtitle, onBack, children }: SceneFrameProps) => {
  const handleBack = () => onBack();

  return (
    <main className={styles.frame}>
      <header className={styles.header}>
        <button type="button" className="btn btnSecondary" onClick={handleBack} data-testid="back-village">
          {COPY.back}
        </button>
        <div className={styles.titles}>
          {kicker && <p className={styles.kicker}>{kicker}</p>}
          <h1>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
      </header>
      {children}
    </main>
  );
};
