// types/GenesysAPI.ts

export interface DicePool {
  boost: number;
  setback: number;
  ability: number;
  difficulty: number;
  proficiency: number;
  challenge: number;
}

export interface DiceFace {
  blank?: boolean;
  success?: number;
  advantage?: number;
  threat?: number;
  failure?: number;
  triumph?: number;
  despair?: number;
  faceIndex?: number;
}

export interface DiceRollerResult {
  rolls: Record<string, DiceFace[]>;
  summary: {
    success: number;
    failure: number;
    advantage: number;
    threat: number;
    triumph: number;
    despair: number;
  };
}

export interface GenesysAPI {
  rollDice(pool: DicePool): DiceRollerResult;

  getDiceVisuals(): Record<
    string,
    { symbol: string; color: string; label: string }
  >;

  getSymbolMap(): Record<string, string>;
  rollDiceToChat(pool: DicePool): Promise<void>;
}

export function getGenesysAPI(): GenesysAPI {
  const system = game.system as typeof game.system & {
    api: GenesysAPI;
  };

  return system.api;
}