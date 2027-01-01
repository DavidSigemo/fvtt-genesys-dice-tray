import { DicePool } from "@/types/dicePool";
import { useEffect } from "react";
import styles from "./DiceBuilder.module.css";
import { useState } from "react";
import { setChatMessage } from "@/utils/chat-utils";
import { serializePool } from "@/utils/chat-utils";
import { DiceButton } from "../DiceButton/DiceButton";

type DiceType = keyof DicePool;

const emptyDicePool: DicePool = {
  boost: 0,
  setback: 0,
  ability: 0,
  difficulty: 0,
  proficiency: 0,
  challenge: 0,
};

export function DiceBuilder() {
  const [pool, setPool] = useState<DicePool>(emptyDicePool);

  function addDie(type: DiceType) {
    const next = {
      ...pool,
      [type]: pool[type] + 1,
    };

    setPool(next);
    setChatMessage(serializePool(next));
  }

  function removeDie(type: DiceType) {
    const next = {
      ...pool,
      [type]: Math.max(0, pool[type] - 1),
    };

    setPool(next);
    setChatMessage(serializePool(next));
  }

  useEffect(() => {
    const handleReset = () => {
      setPool(emptyDicePool);
    };

    window.addEventListener("genesysDiceRolled", handleReset);

    return () => {
      window.removeEventListener("genesysDiceRolled", handleReset);
    };
  }, []);

  return (
    <div className={styles.diceBuilder}>
      {(Object.keys(pool) as (keyof DicePool)[]).map((type) => (
        <DiceButton
          key={type}
          type={type}
          count={pool[type]}
          onClick={() => addDie(type)}
          onRightClick={() => removeDie(type)}
        />
      ))}
    </div>
  );
}
