// Electron main.js - Point d'entrée de l'application desktop
const { app, BrowserWindow } = require('electron');
const path = require('path');

// Variable pour stocker la fenêtre principale
let mainWindow;

/**
 * Crée la fenêtre principale de l'application
 */
function createWindow() {
  // Création d'une nouvelle fenêtre avec des dimensions spécifiques
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      // Permet l'utilisation de Node.js dans le renderer process
      nodeIntegration: true,
      contextIsolation: false,
      // Active les DevTools pour le développement
      devTools: true
    },
    // Configuration de l'apparence de la fenêtre
    autoHideMenuBar: false,
    resizable: true,
    icon: path.join(__dirname, '../assets/icon.png') // Optionnel: ajouter une icône
  });

  // Charge la page de login au démarrage
  mainWindow.loadFile(path.join(__dirname, '../frontend/login.html'));

  // Ouvre les DevTools automatiquement (à commenter en production)
  mainWindow.webContents.openDevTools();

  // Gestion de la fermeture de la fenêtre
  mainWindow.on('closed', function () {
    mainWindow = null;
  });

  // Log pour indiquer que la fenêtre est prête
  mainWindow.webContents.on('did-finish-load', () => {
    console.log('Application Electron chargée avec succès');
  });
}

/**
 * Événement déclenché quand Electron a fini de s'initialiser
 * C'est le moment de créer les fenêtres
 */
app.whenReady().then(() => {
  createWindow();

  // Sur macOS, recrée une fenêtre quand l'icône du dock est cliquée
  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

/**
 * Quitte l'application quand toutes les fenêtres sont fermées
 * Sauf sur macOS où les apps restent actives jusqu'à Cmd + Q
 */
app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

/**
 * Gestion des erreurs non capturées
 */
process.on('uncaughtException', (error) => {
  console.error('Erreur non capturée:', error);
});

// Log de démarrage
console.log('Electron app starting...');
console.log('Environment:', process.env.NODE_ENV || 'development');
