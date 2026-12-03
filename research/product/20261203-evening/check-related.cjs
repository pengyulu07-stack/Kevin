const {chromium}=require('/Users/kevinlu/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs/promises');
const path=require('node:path');
const base=process.env.AILLEURS_TEST_URL||'http://127.0.0.1:8766/';
const out=path.dirname(__filename);
(async()=>{
 let browser,page;const result={base,kind:'real-provider/native-browser',events:[],requests:[]};
 try{
  browser=await chromium.launch({channel:'chrome',headless:true,timeout:15000});
  page=await browser.newPage({viewport:{width:1440,height:1000}});
  page.on('response',r=>{if(/audio-ssl\.itunes\.apple\.com/.test(r.url()))result.requests.push({url:r.url(),status:r.status(),type:r.headers()['content-type']});});
  page.on('requestfailed',r=>{if(/itunes\.apple\.com/.test(r.url()))result.requests.push({url:r.url(),failure:r.failure()?.errorText});});
  await page.goto(base+'?page=explore',{waitUntil:'domcontentloaded',timeout:20000});
  await page.getByRole('button',{name:'All shares',exact:true}).click();
  await page.getByRole('button',{name:/Tomorrow Is Today/}).first().click({timeout:20000});
  await page.getByRole('button',{name:'Apple Music 30-second preview: We Didn\'t Start the Fire',exact:true,includeHidden:true}).waitFor({state:'attached',timeout:20000});
  result.related=await page.locator('.song-connection-item').allTextContents();
  const btn=page.getByRole('button',{name:'Apple Music 30-second preview: We Didn\'t Start the Fire',exact:true,includeHidden:true});
  await btn.locator('..').hover();
  await btn.focus();
  result.layout=await btn.evaluate(el=>{const b=el.getBoundingClientRect(),s=el.parentElement.getBoundingClientRect(),art=el.parentElement.querySelector('.song-connection-art').getBoundingClientRect();return{button:{x:b.x,y:b.y,width:b.width,height:b.height},sleeve:{x:s.x,y:s.y,width:s.width,height:s.height},art:{x:art.x,y:art.y,width:art.width,height:art.height}};});
  await btn.click();
  await page.waitForTimeout(6000);
  result.media=await page.locator('#player-dock-content audio').evaluateAll(nodes=>nodes.map(a=>({src:a.currentSrc,time:a.currentTime,duration:Number.isFinite(a.duration)?a.duration:null,paused:a.paused,ready:a.readyState,network:a.networkState,error:a.error?.code||null})));
  result.dock=await page.locator('#daytone-player-dock').innerText();
  await page.screenshot({path:path.join(out,'related-'+(process.env.AILLEURS_PHASE||'baseline')+'.jpg'),fullPage:false});
  await page.waitForTimeout(2500);
  result.progress=await page.locator('#player-dock-content audio').evaluateAll(nodes=>nodes.map(a=>({time:a.currentTime,paused:a.paused,ready:a.readyState})));
  if(process.env.AILLEURS_PHASE){await page.waitForTimeout(5500);result.afterDeadline={state:await page.locator('#daytone-player-dock').getAttribute('data-audio-state'),text:await page.locator('#daytone-player-dock').innerText(),controls:await page.locator('#player-dock-content audio').evaluateAll(ns=>ns.map(a=>({hidden:a.hidden,controls:a.controls,time:a.currentTime})))};await page.screenshot({path:path.join(out,'related-final-state.jpg')});}
  await page.getByRole('button',{name:'Stop and close player',exact:true}).click();
 }catch(e){result.error=e.message;if(page){result.visibleText=(await page.locator('body').innerText()).slice(-5500);await page.screenshot({path:path.join(out,'related-failure.jpg')});}process.exitCode=1;}
 finally{await fs.writeFile(path.join(out,'related-'+(process.env.AILLEURS_PHASE||'baseline')+'.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));await browser?.close();}
})();
