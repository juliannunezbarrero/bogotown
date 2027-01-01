// La entrada a la cancha de tejo en la calle: un aviso de andén. Va aparte para no traer el juego de tejo hasta que alguien entre.
import {iconoMini} from './cartografia.js'
// entrada: a dónde se llega al viajar desde el mapa.
const DORADO='#f2b81c',ENTRADA=['Avenida Carrera 24',-644,1640,0,.13]
const LUGAR={x:-643.7,z:1635.9,a:.15},CERCA=4.6,VISTA=110
export function puertaTejo({T,scene,altura}){
 let aviso=null
 function armar(){
  const c=document.createElement('canvas');c.width=256;c.height=384
  const g=c.getContext('2d'),letra=(t,y,n,color)=>{g.font='900 '+n+'px "Arial Narrow",Arial';g.fillStyle=color;g.fillText(t,128,y)}
  g.fillStyle='#17181a';g.fillRect(0,0,256,384);g.strokeStyle='#e8b21f';g.lineWidth=8;g.strokeRect(12,12,232,360);g.textAlign='center'
  letra('TEJO',112,92,'#e8b21f');letra('LA EMBAJADA',158,34,'#f3efe2')
  // Bocín con sus cuatro mechas.
  g.strokeStyle='#b9bdc0';g.lineWidth=12;g.beginPath();g.arc(128,246,42,0,7);g.stroke()
  g.fillStyle='#d9487a';for(let i=0;i<4;i++){g.save();g.translate(128,246);g.rotate(i*Math.PI/2);g.beginPath();g.moveTo(0,-62);g.lineTo(18,-30);g.lineTo(-18,-30);g.fill();g.restore()}
  letra('ENTRE',348,38,'#f3efe2')
  const mapa=new T.CanvasTexture(c);mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=8
  aviso=new T.Group();aviso.name='Aviso de tejo'
  const cara=new T.MeshLambertMaterial({map:mapa,emissive:0xffffff,emissiveMap:mapa,emissiveIntensity:.25}),canto=new T.MeshLambertMaterial({color:0x2a2b2d}),hoja=new T.BoxGeometry(.72,1.08,.03)
  for(const s of [1,-1]){const m=new T.Mesh(hoja,s>0?[canto,canto,canto,canto,cara,canto]:[canto,canto,canto,canto,canto,cara]);m.position.set(0,.55,s*.14);m.rotation.x=-s*.2;m.castShadow=true;aviso.add(m)}
  aviso.position.set(LUGAR.x,altura(LUGAR.x,LUGAR.z),LUGAR.z);aviso.rotation.y=LUGAR.a;scene.add(aviso)
 }
 return {
  actualizar(p){const ve=Math.hypot(p.x-LUGAR.x,p.z-LUGAR.z)<VISTA;if(ve&&!aviso)armar();if(aviso)aviso.visible=ve},
  mini(map,p,scale){iconoMini(map,p,LUGAR.x,LUGAR.z,scale,DORADO,'tejo')},
  puntos:()=>[{x:LUGAR.x,z:LUGAR.z,nombre:'Tejo La Embajada',color:DORADO,icono:'tejo',buscar:'tejo cancha mecha',entrada:ENTRADA}],
  cerca:p=>!p.seat&&Math.hypot(p.x-LUGAR.x,p.z-LUGAR.z)<CERCA
 }
}
