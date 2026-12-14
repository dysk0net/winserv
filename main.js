const { app, BrowserWindow, shell } = require("electron");
const path = require("path");
app.setAppUserModelId("net.dysk0.winserv");
function createWindow() {
 const win = new BrowserWindow({width:1360,height:900,minWidth:850,minHeight:650,backgroundColor:"#0b1222",autoHideMenuBar:true,webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true}});
 win.loadFile(path.join(__dirname,"index.html"));
 win.webContents.setWindowOpenHandler(({url})=>{if(url.startsWith("https://")) shell.openExternal(url);return {action:"deny"};});
}
app.whenReady().then(()=>{createWindow();app.on("activate",()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});});
app.on("window-all-closed",()=>{if(process.platform!=="darwin")app.quit();});