/* Sagt der Web-App, dass sie als Windows-Programm läuft */
const { contextBridge } = require('electron');
contextBridge.exposeInMainWorld('KTDesktop', { version: '1.0.0', platform: process.platform });
