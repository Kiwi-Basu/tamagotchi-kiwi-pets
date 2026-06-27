import { app , BrowserWindow , screen} from "electron"


function createWindow() {
  const { width , height } = screen.getPrimaryDisplay().workAreaSize;
  const window = new BrowserWindow({
    width : 400,
    height : 400,
    
    x : width - 420,
    y : height - 420,
    
    transparent : true,
    // frame : false,
    resizable : false,
    // alwaysOnTop : true,
    hasShadow : false,
    webPreferences : {
      nodeIntegration : false,
    }
  });

  window.loadURL("http://localhost:5173")
}

app.whenReady().then(() => {
  createWindow();
})