// Piso de adoquín de arcilla que recibe charcos de luz de noche sin luces en el sombreador: el largo de la normal, menos
// uno, dice cuánta luz de postes, faroles y puestos cae en cada vértice. Lo usan la Zona T (zonaT.js) y Guadalupe.
export function adoquinDeNoche(T,mats,suerte){
 if(mats.baldosaT)return
// Adoquín de arcilla a soga, en tono neutro: el rojo del carril y el habano de los lados van en el vértice.
 const c=document.createElement('canvas');c.width=c.height=512
 const g=c.getContext('2d')
 g.fillStyle='#8d8379';g.fillRect(0,0,512,512)
 for(let j=0;j<16;j++)for(let k=-1;k<8;k++){
  const x=k*64+32*(j%2),y=j*32,r=suerte(j,(k+8)%8)
  g.fillStyle=r<.09?'#a79d95':r<.2?'#cbb5a5':r<.45?'#dcc7b8':r<.75?'#e6d3c6':'#efdfd3'
  g.fillRect(x+1.5,y+1.5,61,29)
  g.fillStyle='rgba(255,250,240,.28)';g.fillRect(x+2,y+2,60,1.6)
  g.fillStyle='rgba(50,36,28,.26)';g.fillRect(x+2,y+28.6,60,1.9)
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=8
 const m=mats.baldosaT=new T.MeshLambertMaterial({map,vertexColors:true})
 // Charcos de luz de la noche: el largo de la normal, menos uno, dice cuánta luz de bares y postes cae en cada punto.
 m.onBeforeCompile=q=>{
  q.uniforms.timeOfDay=mats.noche
  q.fragmentShader='uniform float timeOfDay;\n'+q.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=timeOfDay*diffuseColor.rgb*max(0.,length(vNormal)-1.)*vec3(1.,.72,.43);\n#include <opaque_fragment>')
 }
 m.customProgramCacheKey=()=>'baldosaT'
}
// Luz que cae en un punto. focos: [x,z,fuerza,radio].
export const charcos=(focos,base=.1,tope=1.5)=>(x,z)=>{let l=base;for(const [X,Z,f,r] of focos){const d=((x-X)**2+(z-Z)**2)/(r*r);if(d<9)l+=f*Math.exp(-d*.5)}return Math.min(tope,l)}
