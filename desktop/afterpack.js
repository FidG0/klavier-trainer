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
  vi.setStringValues({ lang: 1033, codepage: 1200 }, { ProductName: 'Klavier Trainer', FileDescription: 'Klavier Trainer', CompanyName: 'Marvin', LegalCopyright: 'Marvin', OriginalFilename: 'Klavier Trainer.exe', InternalName: 'Klavier Trainer' });
  vi.setFileVersion(1, 0, 0, 0); vi.setProductVersion(1, 0, 0, 0);
  vi.outputToResourceEntries(res.entries);
  res.outputResource(pe);
  fs.writeFileSync(exe, Buffer.from(pe.generate()));
  console.log('Symbol gesetzt:', exe);
};
