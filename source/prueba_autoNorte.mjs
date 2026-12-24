import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {autoNorte} from '../dist/autoNorte.js'

// La medición vertical incluye el zócalo enterrado y el tótem del restaurante.
const casos=new Map([
 [994648653,{nombre:'Sapiencia',minY:33,maxY:36,minFaces:100,minGlass:40}],
 [1978850512,{nombre:'Cuerpo contiguo',minY:33,maxY:36,minFaces:100,minGlass:40}],
 [1824078781,{nombre:'McDonald’s',minY:8.9,maxY:9.1,minFaces:30,minGlass:1}],
 [699055957,{nombre:'kiosco McDonald’s',minY:2,maxY:4,minFaces:10,minGlass:1}]
])
const {T,mats,cargar,limpiar}=await preparar()
try{
 const {abrir}=await cargar('ciudad')
 const raw=JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/-6_-10.bin',import.meta.url))))
 const d=abrir(raw,'-6_-10')
 for(const [id,caso] of casos){
  const predio=d[1].find(p=>p[0]===id)
  assert(predio,`${caso.nombre} está en el sector esperado`)
  for(const nivel of [0,1,2]){
   let faces=0,glass=0,maxY=-Infinity,minY=Infinity
   const b={face(m,pts,c){
    assert(mats[m]?.isMaterial,`material ${m}`)
    assert((pts.length===3||pts.length===4)&&pts.flat().every(Number.isFinite))
    assert(Number.isInteger(c)&&c>=0&&c<=0xffffff)
    minY=Math.min(minY,...pts.map(p=>p[1]));maxY=Math.max(maxY,...pts.map(p=>p[1]))
    faces++
    if(m==='glass')glass++
   }}
   assert.equal(autoNorte(T,mats,b,id,nivel,predio[3]),true,caso.nombre)
   assert(faces>=caso.minFaces&&faces<3000,`${caso.nombre}: ${faces} caras`)
   assert(glass>=caso.minGlass,`${caso.nombre}: paños de vidrio`)
   assert(minY>=-.41&&maxY>caso.minY&&maxY<caso.maxY,`${caso.nombre}: alturas ${minY}–${maxY}`)
   if(nivel===2)console.log({id,nivel,faces,glass,maxY})
  }
 }
 assert.equal(autoNorte(T,mats,{face(){}},0,2,[]),false)
 assert.equal(autoNorte(T,mats,{face(){}},994648653,2,[]),false)
}finally{await limpiar()}
