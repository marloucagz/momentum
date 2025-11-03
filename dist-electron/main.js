import { app, BrowserWindow, screen, Menu, ipcMain } from "electron";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
let mainWindow = null;
async function createWindow() {
    const { width, height } = screen.getPrimaryDisplay().workAreaSize;
    mainWindow = new BrowserWindow({
        width,
        height,
        frame: false,
        titleBarStyle: "hidden",
        backgroundColor: "#1e1e1e",
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false,
        },
    });
    Menu.setApplicationMenu(null);
    if (process.env.VITE_DEV_SERVER_URL) {
        console.log(process.env.VITE_DEV_SERVER_URL);
        await mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
    }
    else {
        await mainWindow.loadFile(path.resolve(__dirname, "../dist-react/index.html"));
    }
    ipcMain.on("window-control", (event, action) => {
        console.log("Received window-control action:", action);
        if (!mainWindow)
            return;
        switch (action) {
            case "minimize":
                mainWindow.minimize();
                break;
            case "maximize":
                if (mainWindow.isMaximized()) {
                    mainWindow.unmaximize();
                }
                else {
                    mainWindow.maximize();
                }
                break;
            case "close":
                mainWindow.close();
                break;
        }
    });
}
app.whenReady().then(createWindow);
app.on("window-all-closed", () => {
    if (process.platform !== "darwin")
        app.quit();
});
app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0)
        createWindow();
});
