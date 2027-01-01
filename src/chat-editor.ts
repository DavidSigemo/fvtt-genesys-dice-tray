import { Plugin, PluginKey } from "prosemirror-state";
import type { EditorView } from "prosemirror-view";

let chatEditor: EditorView | null = null;

Hooks.on("createProseMirrorEditor", (_uuid: string, plugins: Record<string, Plugin>) => {
  plugins.genesysDiceTray = new Plugin({
    key: new PluginKey("genesysDiceTray"),

    view(view: EditorView) {
      const chatInput = view.dom.closest("#chat-message");

      if (!chatInput) {
        return {};
      }

      chatEditor = view;

      return {
        destroy() {
          if (chatEditor === view) {
            chatEditor = null;
          }
        },
      };
    },
  });
});

export function getChatEditor(): EditorView | null {
  return chatEditor;
}
