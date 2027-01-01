import { DicePool, getGenesysAPI } from "@/types/genesys";
import styles from "./DiceButton.module.css";

interface DiceButtonProps {
  type: keyof DicePool;
  count: number;
  onClick: () => void;
  onRightClick: () => void;
}

export function DiceButton({
  type,
  count,
  onClick,
  onRightClick
}: DiceButtonProps) {
  const visual = getGenesysAPI().getDiceVisuals()[type];

  return (
    <button
      type="button"
      onClick={onClick}
      onContextMenu={(e) => {
        e.preventDefault();
        onRightClick();
      }}
      title={visual.label}
      className={styles.diceButton}
    >
      <span
        className={styles.diceButtonText}
        style={{ color: visual.color }}
      >
        {visual.symbol}
      </span>

      <span>{count}</span>
    </button>
  );
}