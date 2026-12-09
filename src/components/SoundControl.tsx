import { COPY } from '../data/copy';
import { useSound } from '../hooks/useSound';
import styles from './SoundControl.module.css';

export const SoundControl = () => {
  const { muted, toggleMute } = useSound();

  const handleToggle = () => {
    toggleMute();
  };

  return (
    <button
      type="button"
      className={styles.sound}
      onClick={handleToggle}
      aria-pressed={!muted}
      aria-label={muted ? COPY.soundOff : COPY.soundOn}
      data-sound-toggle="true"
      data-testid="mute-toggle"
    >
      {muted ? COPY.soundLabelOff : COPY.soundLabelOn}
    </button>
  );
};
