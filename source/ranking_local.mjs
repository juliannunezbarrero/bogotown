// El servidor del ranking del tejo en este computador, sin Cloudflare: node source/ranking_local.mjs
// Guarda en memoria, así que al cerrarlo se borra. El juego lo busca solo cuando se abre en localhost.
import {readFileSync,readdirSync} from 'node:fs'
import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import {pathToFileURL} from 'node:url'
import servidor from '../servidor-tejo/src/index.js'
// Lo poco de D1 que usa el servidor, sobre SQLite.
export function base(){
 const db=new DatabaseSync(':memory:'),dir=new URL('../servidor-tejo/migrations/',import.meta.url)
 for(const f of readdirSync(dir).sort())db.exec(readFileSync(new URL(f,dir),'utf8'))
 const lista=(sql,v)=>({bind:(...w)=>lista(sql,w),first:async()=>{const r=db.prepare(sql).get(...v);return r?{...r}:null},all:async()=>({results:db.prepare(sql).all(...v)}),run:async()=>{db.prepare(sql).run(...v)}})
 return {prepare:sql=>lista(sql,[]),db}
}
export const PUERTO=8020
if(import.meta.url===pathToFileURL(process.argv[1]||'').href){
 const env={TEJO:base(),LOCAL:true}
 createServer(async(q,r)=>{
  const partes=[];for await(const p of q)partes.push(p)
  const s=await servidor.fetch(new Request('http://localhost'+q.url,{method:q.method,headers:q.headers,...(partes.length&&q.method!=='GET'?{body:Buffer.concat(partes)}:{})}),env)
  r.writeHead(s.status,Object.fromEntries(s.headers));r.end(Buffer.from(await s.arrayBuffer()))
 }).listen(PUERTO,'127.0.0.1',()=>console.log('Ranking del tejo en http://localhost:'+PUERTO))
}
