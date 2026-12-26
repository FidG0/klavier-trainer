// Testvideo für import.js und vorschau.js: ein dunkles Video mit Klavier-ähnlichem Ton, einmal mit ffmpeg erzeugt und im Temp-Ordner des Systems abgelegt.
// Vorher stand hier ein fester Pfad (/tmp/vid/dunkel.webm), der auf keinem anderen Rechner existierte. Eigene Datei: KT_TESTVIDEO=<Pfad> setzen.
const fs = require('fs'), os = require('os'), path = require('path'), { spawnSync } = require('child_process');
module.exports = function () {
  if (process.env.KT_TESTVIDEO) return process.env.KT_TESTVIDEO;
  const ziel = path.join(os.tmpdir(), 'kt-testvideo-dunkel.webm');
  if (fs.existsSync(ziel) && fs.statSync(ziel).size > 10000) return ziel;
  const ton = "aevalsrc='0.4*sin(2*PI*(261.6+65.4*floor(mod(t,4)))*t)*exp(-3*mod(t,1))':d=14:s=44100";
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'color=c=0x0C0A18:s=320x180:r=25:d=14', '-f', 'lavfi', '-i', ton, '-c:v', 'libvpx', '-b:v', '200k', '-c:a', 'libvorbis', '-shortest', ziel]);
  if (r.status !== 0 || !fs.existsSync(ziel)) throw new Error('Testvideo ließ sich nicht erzeugen (ffmpeg fehlt?). Eigene Datei mit KT_TESTVIDEO=<Pfad> angeben. ' + String(r.stderr || '').slice(0, 200));
  return ziel;
};
