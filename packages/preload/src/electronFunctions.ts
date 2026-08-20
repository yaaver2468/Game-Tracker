import {ipcRenderer, shell} from 'electron';
const nodeFetch = require('node-fetch');

function closeProgram() {
  ipcRenderer.send('closeProgram');
}

function minimizeProgram() {
  ipcRenderer.send('minimizeProgram');
}

function openUrl(url:string) {
  shell.openExternal(url);
}

async function checkUpdate() {
  return true; // REMOVED FOR GIT
}

async function addReplay() {
  const result = await ipcRenderer.invoke('addReplay');
  return result as string;
}

export {closeProgram, minimizeProgram, openUrl, addReplay, checkUpdate};
