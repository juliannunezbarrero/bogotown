// Costo por cuadro de varias versiones o llaves de URL, intercaladas por rondas.
//   node source/medir_variantes.mjs "main=<url>" "rama=<url>" "sinAO=<url>&ao=0" [--rondas 3] [--cuadros 240] [--win 1728,1000] [--escala 2]
// Tras cada cuadro lee un píxel para esperar a la GPU: el tiempo es hilo + GPU y
// no depende del refresco. Repetir la misma URL con otro nombre da el ruido.
import {spawn} from 'node:child_process'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
const arg=process.argv.slice(2),op=(k,d)=>{const i=arg.indexOf('--'+k);return i<0?d:arg[i+1]}
const variantes=arg.filter(a=>/^\w+=http/.test(a)).map(a=>[a.slice(0,a.indexOf('=')),a.slice(a.indexOf('=')+1)])
const rondas=+op('rondas',3),cuadros=+op('cuadros',240),sleep=ms=>new Promise(r=>setTimeout(r,ms))
const puerto=20000+Math.floor(Math.random()*20000),perfil=mkdtempSync(tmpdir()+'/variantes-')
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+puerto,'--user-data-dir='+perfil,'--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist',
 '--window-size='+op('win','1728,1000'),'--force-device-scale-factor='+op('escala','2'),'--disable-frame-rate-limit','--disable-gpu-vsync','--no-first-run','about:blank'],{stdio:'ignore'})
const q=(a,p)=>a.slice().sort((x,y)=>x-y)[Math.min(a.length-1,Math.floor(a.length*p))]
const medir=`new Promise(fin=>{
 const c=document.querySelector('#game'),gl=c.getContext('webgl2'),px=new Uint8Array(4),T=[],J=[],D=[],raf=window.requestAnimationFrame
 window.requestAnimationFrame=cb=>raf.call(window,t=>{
  const a=performance.now();cb(t);J.push(performance.now()-a)
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)
  T.push(performance.now()-a);if(T.length===${cuadros}+20){window.requestAnimationFrame=raf;fin({t:T.slice(20),j:J.slice(20),lienzo:c.width+'x'+c.height})}
 })})`
try{
 let info;for(let i=0;i<80;i++){await sleep(250);try{info=await (await fetch(`http://127.0.0.1:${puerto}/json`)).json();if(info.find(t=>t.type==='page'))break}catch{}}
 const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
 let id=0;const espera=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);espera.get(m.id)?.(m);espera.delete(m.id)}
 const send=(method,params={})=>new Promise(r=>{espera.set(++id,r);ws.send(JSON.stringify({id,method,params}))})
 const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result?.result?.value
 await send('Page.enable')
 const R={}
 for(let r=0;r<rondas;r++)for(const [n,u] of r%2?variantes.slice().reverse():variantes){
  await send('Page.navigate',{url:u});await sleep(500)
  for(let i=0;i<200;i++){await sleep(300);if(await ev(`document.querySelector('#loading')?.hidden===true`))break}
  await sleep(+op('espera','6000'))
  const m=await ev(medir);(R[n]??=[]).push([q(m.t,.2),q(m.t,.5),q(m.t,.95),q(m.j,.5)]);R.lienzo=m.lienzo
 }
 const base=R[variantes[0][0]].map(x=>x[1]).sort((a,b)=>a-b)[rondas>>1]
 console.log(R.lienzo)
 for(const [n] of variantes){const m=k=>R[n].map(x=>x[k]).sort((a,b)=>a-b)[rondas>>1]
  console.log(n.padEnd(12),'p20',m(0).toFixed(1),'p50',m(1).toFixed(1),'p95',m(2).toFixed(1),((m(1)/base-1)*100).toFixed(1)+'%','hilo',m(3).toFixed(1),'rondas p50:',R[n].map(x=>x[1].toFixed(1)).join(' '))}
 ws.close()
}finally{chrome.kill();await sleep(300);try{rmSync(perfil,{recursive:true,force:true})}catch{}}
