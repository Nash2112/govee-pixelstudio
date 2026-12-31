const {chromium}=require('playwright'); const assert=require('node:assert/strict'); const fs=require('node:fs'); const {pathToFileURL}=require('node:url'); const path=require('node:path');
(async()=>{let browser=await chromium.launch({headless:true,args:['--no-sandbox']});let page=await browser.newPage({viewport:{width:1280,height:900},acceptDownloads:true});let errors=[];page.on('pageerror',e=>errors.push(String(e)));await page.goto(pathToFileURL(path.resolve(__dirname,'../web/index.html')).href);await page.waitForTimeout(300);const version=require('../package.json').version;assert.equal(await page.locator('#appVersion').textContent(),'v'+version);assert.ok(await page.locator('#appVersion').isVisible());assert.match(await page.title(),new RegExp(version.replace(/\./g,'\\.')));
let results=await page.evaluate(()=>{
 layoutOn=false;layoutLoop();
 let check=(b,m)=>{if(!b)throw Error(m)};
 check(BUILTIN.length===40,'old motifs'); for(const m of BUILTIN)check(template(m[0]).length===10,'old motif '+m[0]); check(MINIS.length===40,'mini count');
 for(let i=0;i<40;i++){let b=miniBitmap(i,0);check(b.length&&b.every(r=>r.length===b[0].length),'mini row '+i);let f=blank();drawMini(f,{id:i,color:'#ffca42',x:0,y:0,width:12,height:5,dir:'static',speed:1,animate:true,flip:false},3);check(f.some(c=>c!==black),'empty mini '+i)}
 let old=JSON.stringify(frames); let roundtrip=JSON.parse(old);applyProject({frames:roundtrip,current:0,active:10,speed:300});check(frames.length===10,'legacy project');
 let a=blank(),b=blank();point(a,0,0,'#ffca42');point(b,1,1,'#00d9ff');
 let merged=gifEncode([a,a,b],150,true),raw=gifEncode([a,a,b],150,false),dec=decodeGIF(merged);
 check(dec.width===40&&dec.height===12&&dec.pixels.length===2&&dec.delays[0]===300,'merged GIF');check(merged.length<raw.length,'GIF compression');
 let random=Array.from({length:160},(_,i)=>Array.from({length:N},(_,j)=>rainbowColors[(i*7+j*11+(i*j%19))%7]));let bytes=gifEncode(random,150,false),decoded=decodeGIF(bytes);check(decoded.pixels.length===160&&!decoded.truncated,'160 GIF frames');
 for(let i of [0,1,80,159])for(let j of [0,99,479]){let c=parseInt(random[i][j].slice(1),16),p=decoded.pixels[i];check(p[j*4]===c>>16&&p[j*4+1]===(c>>8&255)&&p[j*4+2]===(c&255),'pixel roundtrip')}
 // saturate LZW dictionary with many colors
 const noisy=Array.from({length:N},(_,j)=>'#'+((j*19371+j*j*29)%0xffffff).toString(16).padStart(6,'0'));check(decodeGIF(gifEncode([noisy],100)).pixels.length===1,'high-color GIF');
 $('layoutMode').value='dual';$('layoutScrollLoop').value='classic';textLayers[0]={...newText(0),text:'AB',dir:'static',x:0,y:0};textLayers[1]={...newText(1),text:'CD',dir:'static',x:0,y:7};miniLayers=[];let f=layoutFrameAt(0,40);check(f.slice(0,200).some(c=>c!=='#000000')&&f.slice(280).some(c=>c!=='#000000'),'dual text');
 textLayers[0].dir='left';textLayers[1].dir='right';let x=layoutFrameAt(1,40),y=layoutFrameAt(5,40);check(x.some((v,i)=>v!==y[i]),'opposite movement');
 // Automatic per-line symbol clearance and full-width restoration.
 let symbol={id:1,color:'#2ee67a',x:30,y:0,width:10,height:5,dir:'static',speed:1,animate:true,flip:false};
 textLayers=[{...newText(0),text:'F',dir:'left'}, {...newText(1),text:'F',dir:'right'}];miniLayers=[symbol];
 check(textRegion(textLayers[0]).span===29&&textRegion(textLayers[1]).span===40,'symbol reserves only overlapping row');
 let reserved=layoutFrameAt(1,40);check(reserved[28]===textLayers[0].color&&reserved[39]!==textLayers[0].color,'right entry at symbol edge');
 miniLayers[0].visible=false;let full=layoutFrameAt(1,40);check(full[39]===textLayers[0].color&&full[28]!==textLayers[0].color,'rightmost LED entry restored');
 check(textRegion(textLayers[0]).span===40,'hidden symbol full width');miniLayers=[];check(textRegion(textLayers[0]).span===40,'no symbols full width');symbol.visible=true;
 miniLayers=[{...symbol,x:0}];check(textRegion(textLayers[0]).x===11&&textRegion(textLayers[0]).span===29,'left symbol clearance');
 miniLayers=[{...symbol,dir:'left'}];check(textRegion(textLayers[0]).span===40,'moving symbol not reserved');
 textLayers[0].autoSpan=false;textLayers[0].span=20;miniLayers=[];check(textRegion(textLayers[0]).span===20,'manual range retained');
 let legacy=layoutSnapshot();legacy=JSON.parse(JSON.stringify(legacy));delete legacy.textLayers[0].autoSpan;legacy.textLayers[0].span=29;restoreLayout(legacy);check(textLayers[0].autoSpan&&textRegion(textLayers[0]).span===40,'legacy default migrated');
 textLayers[0].autoSpan=true;miniLayers=[];
 // Long greetings use a sufficient frame preset and plus/ampersand are real glyphs.
 check(glyphs('+')[0].join('/')==='000/010/111/010/000','plus glyph');check(glyphs('&')[0].join('/')!==glyphs('?')[0].join('/'),'ampersand glyph');
 textLayers=[{...newText(0),text:'FROH 2027',dir:'left'}, {...newText(1),text:'WÜNSCHEN ANNA + MAX',dir:'right'}];miniLayers=[];
 $('layoutCount').value='auto';let n=layoutFrameCount();check(n===160&&n>=requiredLayoutFrames(textLayers[1]),'auto long greeting '+n);
 for(let l of textLayers){let end=blank();pixelText(end,l,Math.ceil((textWidth(l.text,l.width)+textRegion(l).span)/l.speed),n);check(end.every(c=>c===black),'complete text exit')}
 $('layoutCount').value='40';check(layoutFrameCount()===40&&requiredLayoutFrames(textLayers[1])>40,'manual limit retained');
 let prior=JSON.parse(JSON.stringify(layoutSnapshot()));delete prior.countModeVersion;restoreLayout(prior);check($('layoutCount').value==='auto','legacy default 40 migrated');
 // Seamless repeating bands: both directions, 160 frames, no blank rows,
 // and the frame after the last is identical to frame 0, not a forced reset.
 $('layoutScrollLoop').value='seamless';$('layoutCount').value='160';textLayers[0].dir='left';textLayers[1].dir='right';
 let first=layoutFrameAt(0,160),next=layoutFrameAt(160,160);
 check(first.every((v,i)=>v===next[i]),'exact cycle closure');
 for(let i=0;i<160;i++){let frame=layoutFrameAt(i,160);check(frame.slice(0,200).some(c=>c!==black)&&frame.slice(280).some(c=>c!==black),'no dark row '+i)}
 for(let l of textLayers){let plan=scrollPlan(l,160),step=mod(seamlessPhase(plan,160,160)-seamlessPhase(plan,159,160),plan.period);check(step===Math.floor(plan.speed)||step===Math.ceil(plan.speed),'seam step within regular motion');check(seamlessPhase(plan,0,160)===seamlessPhase(plan,160,160),'phase closure')}
 let loopGif=decodeGIF(gifEncode(Array.from({length:160},(_,i)=>layoutFrameAt(i,160)),150,false));check(loopGif.pixels.length===160,'seamless GIF frames');
 for(let effect of ['rainbow','glint','snow','pulse']){textLayers[0].effect=effect;let x=layoutFrameAt(0,160),y=layoutFrameAt(160,160);check(x.every((v,i)=>v===y[i]),effect+' seam')};textLayers[0].effect='none';
 $('layoutScrollLoop').value='classic';check(layoutFrameAt(0,160).every(c=>c===black),'classic still starts dark');
 textLayers[0].x=0;
 $('layoutMode').value='split';$('splitHeight').value='12';$('splitHold').value='4';$('splitAction').value='both';textLayers[0].text='2027';textLayers[0].x=10;let blankStart=layoutFrameAt(0,40),center=layoutFrameAt(19,40);check(blankStart.every(c=>c===black)&&center.some(c=>c!==black),'split join');
 return {oldMotifs:BUILTIN.length,mini:MINIS.length,compressed:merged.length,uncompressed:raw.length,bytes160:bytes.length};
 });console.log(results);
 await page.selectOption('#layoutMode','dual');await page.evaluate(()=>{textLayers=[newText(0),newText(1)];miniLayers=[{id:1,color:'#2ee67a',x:30,y:0,width:10,height:5,dir:'static',speed:1,animate:true,flip:false,visible:true}];renderLayoutControls();drawLayoutPreview()});assert.match(await page.locator('#textArea0').textContent(),/29 LEDs/);
 await page.getByLabel('Symbol anzeigen',{exact:true}).uncheck();assert.match(await page.locator('#textArea0').textContent(),/40 LEDs/);
 await page.getByLabel('Symbol anzeigen',{exact:true}).check();assert.match(await page.locator('#textArea0').textContent(),/29 LEDs/);
 await page.locator('#miniLayers button').first().click();assert.match(await page.locator('#textArea0').textContent(),/40 LEDs/);
 await page.locator('#layoutTexts input[type=text]').nth(0).fill('FROH 2027');await page.locator('#layoutTexts input[type=text]').nth(1).fill('WÜNSCHEN ANNA + MAX');await page.selectOption('#layoutScrollLoop','seamless');await page.selectOption('#layoutCount','auto');assert.match(await page.locator('#layoutInfo').textContent(),/Automatisch: 160 Bilder/);await page.click('#applyLayout');assert.equal(await page.locator('#currentLabel').textContent(),'Bild 1 / 160');assert.ok(await page.evaluate(()=>frames[0].some(c=>c!==black)));await page.selectOption('#layoutCount','80');await page.click('#applyLayout');assert.equal(await page.locator('#currentLabel').textContent(),'Bild 1 / 80');
 await page.selectOption('#testFrames','160');await page.click('#makeTest');await page.waitForTimeout(150);assert.equal(await page.locator('#currentLabel').textContent(),'Bild 1 / 160');assert.match(await page.locator('#exportInfo').textContent(),/160 Bilder/);
 let downloading=page.waitForEvent('download');await page.click('#gif');let dl=await downloading;assert.ok(dl.suggestedFilename().endsWith('.gif'));
 await page.selectOption('#exportFrames','10');await page.waitForTimeout(150);assert.equal(await page.locator('#gif').isDisabled(),true);
 await page.selectOption('#layoutMode','split');await page.locator('#layoutTexts input[type=text]').fill('2027');await page.click('#addMini');assert.equal(await page.locator('#miniLayers .layoutlayer').count(),1);
 await page.setViewportSize({width:390,height:844});assert.ok(await page.locator('#appVersion').isVisible());let dims=await page.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);assert.ok(dims[0]<=dims[1]+1,'mobile overflow '+dims);
 assert.deepEqual(errors,[]);await browser.close();console.log('PASS browser integration');
})().catch(e=>{console.error(e);process.exit(1)});
