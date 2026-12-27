// Mapas lineales de Poly Haven. El canal R guarda la oclusión y G la
// rugosidad. No se usa B porque los acabados son minerales, no metálicos.
const acabados=[
 ['concrete_wall_004',['cement','concretoFoto'],.52],
 ['red_brick',['clay'],.56],
 ['red_bricks_04',['brick','ladrilloFoto'],0],
 ['red_brick_pavers',['pavers'],.44],
 ['concrete_pavement_02',['paving'],0]
]
export async function detalleMaterial(T,loader,anisotropia){
 async function textura(archivo){
  try{
   const t=await loader.loadAsync(archivo+'.jpg')
   t.wrapS=t.wrapT=T.RepeatWrapping
   t.anisotropy=Math.min(4,anisotropia)
   return t
  }catch(e){console.warn('Se conserva el acabado base de '+archivo,e);return null}
 }
 const grupos=await Promise.all(acabados.map(async([archivo,claves,relieve])=>{
  const [arm,normal]=await Promise.all([textura(archivo+'_arm'),relieve?textura(archivo+'_nor_gl'):null])
  return {claves,relieve,arm,normal}
 }))
 return (mats,clima,ao,fisico)=>{
  for(const {claves,relieve,arm,normal} of grupos)for(const clave of claves){
   const mat=mats[clave]
   if(!mat?.map)continue
   if(normal){mat.normalMap=normal;mat.normalScale.setScalar(relieve)}
   if(!arm)continue
   const compilar=mat.onBeforeCompile
   mat.onBeforeCompile=(s,renderer)=>{
    // sombras.js expande el bloque de luces, por eso se reserva el punto
    // de inserción antes de que brillo.js y las sombras preparen el material.
    s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_begin>','// detalle mineral\n#include <lights_fragment_begin>')
    compilar(s,renderer)
    s.uniforms.microMaterial={value:arm}
    s.uniforms.oclusionMaterial=ao
    s.uniforms.lluviaMaterial=clima
    const piso=clave==='paving'||clave==='pavers'
    // Los andenes especiales tienen UV de construcción en vez de UV de foto.
    const zona=clave==='paving'?'step(abs(vMapUv.y),12287.)':'1.'
    s.fragmentShader=`uniform sampler2D microMaterial;
uniform float oclusionMaterial,lluviaMaterial;
`+s.fragmentShader.replace('// detalle mineral',`
     vec2 microAR=texture2D(microMaterial,vMapUv).rg;
     float pesoAR=(1.-smoothstep(24.,96.,length(vViewPosition)))*${zona};
     // Variación continua por paño sin añadir otra textura ni ruido temporal.
     vec2 celdaAR=floor(vMapUv*2.7),fAR=fract(vMapUv*2.7);
     fAR=fAR*fAR*(3.-2.*fAR);
     vec4 semillasAR=dot(celdaAR,vec2(37.,91.))+vec4(0.,37.,91.,128.);
     vec4 ruidoAR=fract(sin(semillasAR)*4375.85);
     float poroAR=mix(mix(ruidoAR.x,ruidoAR.y,fAR.x),mix(ruidoAR.z,ruidoAR.w,fAR.x),fAR.y)-.5;
     microAR.g=clamp(microAR.g+.13*poroAR,0.,1.);
     float mojadoAR=lluviaMaterial*${piso?'0.46':'0.12'};
     ${fisico?`rugosidadB=mix(rugosidadB,clamp(.18+.75*microAR.g-mojadoAR,.24,.96),pesoAR);`:
       'material.specularShininess*=mix(1.,1.7-.95*microAR.g,pesoAR);'}
    `)
     .replace('#include <aomap_fragment>',`
     float sombraAR=mix(1.,microAR.r,.74*pesoAR*oclusionMaterial);
     reflectedLight.indirectDiffuse*=sombraAR;
     reflectedLight.indirectSpecular*=sombraAR;
     #include <aomap_fragment>`)
   }
  }
 }
}
