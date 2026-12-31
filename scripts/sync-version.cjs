// Synchronize the offline HTML and native package version with package.json.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const {version}=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8'));
if(!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(version))throw Error('Ungültige Versionsnummer: '+version);
const check=process.argv.includes('--check');
function update(file, replacements){
 const p=path.join(root,file),old=fs.readFileSync(p,'utf8');
 let out=old;
 for(const [pattern,replacement] of replacements){
  if(!pattern.test(out))throw Error('Versionsfeld fehlt: '+file);
  out=out.replace(pattern,replacement);
 }
 if(check&&out!==old)throw Error('Versionsnummer stimmt nicht überein: '+file+' (npm run version:sync)');
 if(!check&&out!==old)fs.writeFileSync(p,out);
}
update('web/index.html',[
 [/<title>Govee Pixelstudio v[^<]+<\/title>/, '<title>Govee Pixelstudio v'+version+'</title>'],
 [/(<span id="appVersion" class="app-version">)v[^<]+(<\/span>)/, (_m,a,b)=>a+'v'+version+b]
]);
update('src-tauri/tauri.conf.json', [[/("version"\s*:\s*")[^"]+(")/,(_m,a,b)=>a+version+b]]);
update('src-tauri/Cargo.toml', [[/(^version\s*=\s*")[^"]+(")/m,(_m,a,b)=>a+version+b]]);
console.log('Version '+version+(check?' geprüft':' synchronisiert'));
