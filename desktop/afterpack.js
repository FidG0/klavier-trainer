/* Setzt Symbol und Programmangaben in die .exe, ohne Wine (reines JavaScript) */
const fs = require('fs'), path = require('path');
exports.default = async function (ctx) {
  if (ctx.electronPlatformName !== 'win32') return;
  const ResEdit = await import('resedit'), PE = await import('pe-library');
  const R = ResEdit.default || ResEdit, P = PE.default || PE;
  const exe = path.join(ctx.appOutDir, ctx.packager.appInfo.productFilename + '.exe');
  const pe = P.NtExecutable.from(fs.readFileSync(exe), { ignoreCert: true });
  const res = P.NtExecutableResource.from(pe);
  const ico = R.Data.IconFile.from(fs.readFileSync(path.join(__dirname, 'icon.ico')));
  const groups = R.Resource.IconGroupEntry.fromEntries(res.entries);
  const id = groups.length ? groups[0].id : 1, lang = groups.length ? groups[0].lang : 1033;
  R.Resource.IconGroupEntry.replaceIconsForResource(res.entries, id, lang, ico.icons.map(i => i.data));
  const vi = R.Resource.VersionInfo.fromEntries(res.entries)[0];
  vi.setStringValues({ lang: 1033, codepage: 1200 }, { ProductName: 'Klavando', FileDescription: 'Klavando', CompanyName: 'Marvin', LegalCopyright: 'Marvin', OriginalFilename: 'Klavando.exe', InternalName: 'Klavando' });
  vi.setFileVersion(1, 1, 0, 0); vi.setProductVersion(1, 1, 0, 0);
  vi.outputToResourceEntries(res.entries);
  res.outputResource(pe);
  fs.writeFileSync(exe, Buffer.from(pe.generate()));
  /* GitHub nimmt höchstens 100 MB je Datei: der Übersetzer für WebGPU fliegt raus, die App zeichnet mit WebGL (war schon in der ersten Fassung so) */
  fs.rmSync(path.join(ctx.appOutDir, 'dxcompiler.dll'), { force: true });
  console.log('Symbol gesetzt:', exe);
};
