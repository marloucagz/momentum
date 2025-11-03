import { contextBridge, ipcRenderer } from "electron";

type WindowAction = "minimize" | "maximize" | "close";

contextBridge.exposeInMainWorld("electronAPI", {
  controlWindow: (action: WindowAction) => {
    console.log("✅ Sending action:", action);
    ipcRenderer.send("window-control", action);
  },
});

declare global {
  interface Window {
    electronAPI: {
      controlWindow: (action: WindowAction) => void;
    };
  }
}
