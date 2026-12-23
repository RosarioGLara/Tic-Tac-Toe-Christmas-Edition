
const { app, BrowserWindow } = require("electron");
const { spawn } = require("child_process");
const path = require("path");
const http = require("http");

let mainWindow = null;
let flaskProcess = null;

const projectRoot = path.join(__dirname, "..");
const backendPath = path.join(projectRoot, "backend", "app.py");

// start flask
function startFlask() {

    return new Promise((resolve, reject) => {

        console.log("Starting Flask backend...");

        flaskProcess = spawn("python", ["-u", backendPath], {
            cwd: projectRoot,
            windowsHide: true,
            stdio: ["ignore", "pipe", "pipe"]
        });

        flaskProcess.stdout.on("data", (data) => {
            console.log(`Flask: ${data}`);
        });

        flaskProcess.stderr.on("data", (data) => {
            console.error(`Flask error: ${data}`);
        });

        flaskProcess.on("error", (error) => {
            reject(error);
        });

        flaskProcess.on("exit", (code) => {
            console.log(`Flask exited with code ${code}`);
            flaskProcess = null;
        });

        // Wait until Flask is ready before opening the game.
        waitForFlask(resolve, reject);

    });

}


// wait for flask to be ready
function waitForFlask(resolve, reject) {

    let attempts = 0;
    const maxAttempts = 50;

    const checkServer = () => {

        attempts++;

        const request = http.get(
            "http://127.0.0.1:5000/health",
            (response) => {

                response.resume();

                if (response.statusCode === 200) {
                    console.log("Flask is ready!");
                    resolve();
                } else {
                    retry();
                }

            }
        );

        request.on("error", retry);

        function retry() {

            if (attempts >= maxAttempts) {
                reject(new Error("Flask server did not start."));
                return;
            }

            setTimeout(checkServer, 300);

        }

    };

    checkServer();

}


// create window

function createWindow() {

    mainWindow = new BrowserWindow({
        width: 1000,
        height: 800,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    mainWindow.loadFile(
        path.join(projectRoot, "frontend", "index.html")
    );

    mainWindow.on("closed", () => {
        mainWindow = null;
    });

}


// stop flask

function stopFlask() {

    if (flaskProcess && !flaskProcess.killed) {

        console.log("Stopping Flask backend...");

        flaskProcess.kill();
        flaskProcess = null;

    }

}


// app lifecycle

app.whenReady().then(async () => {

    try {

        await startFlask();

        createWindow();

    } catch (error) {

        console.error("Could not start application:", error);

        stopFlask();

        app.quit();

    }

});


app.on("before-quit", () => {
    stopFlask();
});


app.on("window-all-closed", () => {

    if (process.platform !== "darwin") {
        app.quit();
    }

});
