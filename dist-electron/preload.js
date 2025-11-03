import { contextBridge, ipcRenderer } from "electron";
contextBridge.exposeInMainWorld("electronAPI", {
    controlWindow: (action) => {
        console.log("✅ Sending action:", action);
        ipcRenderer.send("window-control", action);
    },
});
