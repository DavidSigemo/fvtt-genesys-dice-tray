import "./styles/index.css";
import React from "react";
import { createRoot, Root } from "react-dom/client";
import { DiceBuilder } from "./components/DiceBuilder/DiceBuilder";
import { getGenesysAPI } from "./types/genesys";
import { parsePool } from "./utils/chat-utils";
import "./chat-editor";
import { ChatData, ChatLog } from "./types/foundry/chatMessage";

console.log("FVTT Genesys Dice Tray | Loading module");

let reactRoot: Root | null = null;
let mountElement: HTMLElement | null = null;

function mountDiceBuilder() {
  const inputElement = document.getElementById("chat-message");

  if (!inputElement) return;

  if (!mountElement) {
    mountElement = document.createElement("div");
    mountElement.id = "dice-builder";
    reactRoot = createRoot(mountElement);
    reactRoot.render(React.createElement(DiceBuilder));
  }

  // Ensure the element is immediately after the chat input.
  if (inputElement.nextElementSibling !== mountElement) {
    inputElement.insertAdjacentElement("afterend", mountElement);
  }
}

Hooks.once("setup", () => {
  console.log("FVTT Genesys Dice Tray | Setup hook triggered");

  const commands = foundry.applications.sidebar.tabs.ChatLog.CHAT_COMMANDS;

  commands.genesys = {
    rgx: /^\/genesys(?:\s+)([^]*)/i,

    fn: async (
      _command: string,
      match: RegExpMatchArray,
      _chatData: ChatData,
      _createOptions: object
    ) => {
      const expression = match[1];
      const dicePool = parsePool(expression);
      const genesys = getGenesysAPI();

      await genesys.rollDiceToChat(dicePool);

      return false;
    },
  };
});

Hooks.once("ready", () => {
  mountDiceBuilder();

  // Foundry can recreate parts of its UI, so keep our element mounted.
  const observer = new MutationObserver(() => {
    mountDiceBuilder();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
});

Hooks.on("chatMessage", (_chatLog: ChatLog, message: string, _chatData: ChatData) => {
  if (!message.startsWith("/genesys ")) return;

  const expression = message.slice("/genesys ".length);
  const dicePool = parsePool(expression);
  const genesys = getGenesysAPI();

  genesys.rollDice(dicePool);

  return false;
});
