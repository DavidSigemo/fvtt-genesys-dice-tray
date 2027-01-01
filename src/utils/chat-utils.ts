import { getChatEditor } from "@/chat-editor";
import { DicePool } from "@/types/dicePool";

export function setChatMessage(message: string) {
  const view = getChatEditor();
  console.log(view);
  if (!view) return;

  const { state } = view;

  const transaction = state.tr.insertText(message, 0, state.doc.content.size);

  view.dispatch(transaction);
}

export function serializePool(pool: DicePool): string {
  const dice = [
    ["boost", "b"],
    ["setback", "s"],
    ["ability", "a"],
    ["difficulty", "d"],
    ["proficiency", "p"],
    ["challenge", "c"],
  ] as const;

  const expression = dice
    .filter(([type]) => pool[type] > 0)
    .map(([type, symbol]) => `${pool[type]}${symbol}`)
    .join(" ");

  return expression ? `/genesys ${expression}` : "";
}

export function parsePool(expression: string): DicePool {
  const pool: DicePool = {
    boost: 0,
    setback: 0,
    ability: 0,
    difficulty: 0,
    proficiency: 0,
    challenge: 0,
  };

  const regex = /(\d+)([bsadpc])/g;
  let match;
  while ((match = regex.exec(expression)) !== null) {
    const [, count, symbol] = match;
    const num = parseInt(count, 10);
    switch (symbol) {
      case "b":
        pool.boost += num;
        break;
      case "s":
        pool.setback += num;
        break;
      case "a":
        pool.ability += num;
        break;
      case "d":
        pool.difficulty += num;
        break;
      case "p":
        pool.proficiency += num;
        break;
      case "c":
        pool.challenge += num;
        break;
    }
  }

  return pool;
}
