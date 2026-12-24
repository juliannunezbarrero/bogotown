// Estación Museo Nacional. Las bocas quedan en el bulevar entre las dos calzadas.
const ejeX=.1643989873053573, ejeZ=.9863939238321437
export const descensos=[
 {id:'6_27',x:1486.4,z:6828.5,ux:ejeX,uz:ejeZ,ancho:7.2,largo:13.2},
 {id:'6_28',x:1525.5,z:7034.3,ux:-ejeX,uz:-ejeZ,ancho:7.2,largo:13.2}
]
export const celdasMuseoTM=['6_27','6_28']
const descanso=10.2, peldaños=28, caida=4.15
const tramo=descanso/peldaños
const punto=(e,s,v)=>[e.x+s*e.ux+v*e.uz,e.z+s*e.uz-v*e.ux]
const rampa=s=>-caida*Math.min(s/descanso,1)
const cota=(s,v)=>Math.abs(v)>=1.79?rampa(s):-caida*Math.min(Math.floor(s/tramo)+1,peldaños)/peldaños

export function arboladoOnce(id,d){
 const e=descensos.find(descenso=>descenso.id===id)
 if(!e)return
 d[3]=d[3].filter(([x,z])=>{
  const dx=x-e.x,dz=z-e.z
  const s=dx*e.ux+dz*e.uz,v=dx*e.uz-dz*e.ux
  return s<=-5||s>=e.largo+2.75||Math.abs(v)>=7
 })
}

export function murosInstitucionales(id,rect){
 const e=descensos.find(descenso=>descenso.id===id)
 if(!e)return
 const a=Math.atan2(e.uz,e.ux)
 for(const v of [-e.ancho/2,e.ancho/2])rect(...punto(e,e.largo/2,v),e.largo,.24,a)
 rect(...punto(e,e.largo+.07,0),e.ancho+.12,.24,a+Math.PI/2)
}

export function nivelMuseo(x,z){
 for(const e of descensos){
  const dx=x-e.x,dz=z-e.z
  const s=dx*e.ux+dz*e.uz,v=dx*e.uz-dz*e.ux
  if(s>0&&s<e.largo&&Math.abs(v)<e.ancho/2)return cota(s,v)
 }
 return null
}

const cemento='#747b7d', marco='#455359', plata='#848e91', baranda='#b8c2c4'
const letras={
 A:[14,17,17,31,17,17,17],C:[14,17,16,16,16,17,14],
 E:[31,16,16,30,16,16,31],I:[31,4,4,4,4,4,31],
 L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],
 N:[17,25,21,19,17,17,17],O:[14,17,17,17,17,17,14],
 Q:[14,17,17,17,21,18,13],S:[15,16,16,14,1,1,30],
 T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14]
}

// Un atlas compartido por ambas bocas. Rótulos opacos sobre sus dinteles,
// con la misma orientación local al cambiar de extremo de la estación.
const rotulos=['MUSEO NACIONAL','TM','TAQUILLA','ENTRADA']
function letreros(T,mats){
 if(!mats||typeof document==='undefined')return false
 if(mats.avisosMuseo)return true
 const c=document.createElement('canvas')
 c.width=1024;c.height=256
 const dibujo=c.getContext('2d')
 if(!dibujo)return false
 dibujo.fillStyle='#fff'
 dibujo.textAlign='center';dibujo.textBaseline='middle'
 for(const [i,t] of rotulos.entries()){
  dibujo.font=(i===1?'bold italic ':'bold ')+'54px Arial, sans-serif'
  const ancho=Math.min(980,t.length*48)
  dibujo.save()
  dibujo.translate(512,32+64*i)
  dibujo.scale(ancho/Math.max(1,dibujo.measureText(t).width),1)
  dibujo.fillText(t,0,0)
  dibujo.restore()
 }
 const mapa=new T.CanvasTexture(c)
 mapa.anisotropy=4;mapa.colorSpace=T.SRGBColorSpace
 mats.avisosMuseo=new T.MeshBasicMaterial({map:mapa,alphaTest:.39,side:T.DoubleSide})
 return true
}
function herramientas(e,b,avisos){
 const p=(s,v,h)=>{const [x,z]=punto(e,s,v);return [x,h+.19,z]}
 function cara(m,c,a,d,f,g){
  b.face(m,[p(...a),p(...d),p(...f),p(...g)],c,[0,0,1,0,1,1,0,1])
 }
 function piso(m,c,a,d,v,w,ya,yd=ya){
  cara(m,c,[a,v,ya],[d,v,yd],[d,w,yd],[a,w,ya])
 }
 function caja(c,s,v,h,l,w,k,m='solid'){
  const [x,z]=punto(e,s,v)
  b.box(m,c,x,h+k/2+.19,z,w,k,l,Math.atan2(-e.ux,e.uz))
 }
 function rod(c,a,d,r){
  b.rod('steel',c,p(...a),p(...d),r,r,5)
 }
 function* texto(frase,s,centro,h,r){
  if(avisos){
   const i=rotulos.indexOf(frase)
   const y=1-i*.25,w=frase.length*r*(i===1?3.8:3.1)
   const du=(Math.min(980,frase.length*48)+14)/2048
   const centroV=.5*r+centro,alto=r*8.7,arriba=h+r*.9
   const q=(v,k)=>p(s,centroV+v,arriba-k)
   b.face('avisosMuseo',[q(w,0),q(-w,0),q(-w,alto),q(w,alto)],0xffffff,[.5-du,y,.5+du,y,.5+du,y-.25,.5-du,y-.25])
   return
  }
  for(const [i,letra] of [...frase].entries()){
   if(letra===' ')continue
   for(const [j,fila] of letras[letra].entries()){
    for(let k=0;k<5;k++){
     if(!(fila&(16>>k)))continue
     let fin=k+1
     while(fin<5&&(fila&(16>>fin)))fin++
     const a=centro-(i*6+k-frase.length*3)*r
     const d=a-r*(fin-k-.07)
     const y=h-j*r
     cara('solid','#faf6e6',[s,d,y],[s,a,y],[s,a,y-r*.9],[s,d,y-r*.9])
     k=fin-1
    }
   }
   if(i%4===0)yield
  }
 }
 return {cara,piso,caja,rod,texto,avisos}
}

function* foso(e,g,n){
 const {cara,caja,piso,rod}=g
 const w=e.ancho/2
 // Laterales de hormigón. Sus coronaciones delimitan el hueco desde el bulevar.
 for(const v of [-w,w]){
  cara('solid',cemento,[0,v,0],[e.largo,v,0],[e.largo,v,-caida],[0,v,-caida])
  caja(plata,e.largo/2,v,.0,e.largo,.22,.48)
  rod(baranda,[0,v,1.15],[e.largo,v,1.15],.039)
  for(let s=.36;s<e.largo;s+=n===2?.93:2.45){
   rod(marco,[s,v,.37],[s,v,1.17],.039)
  }
  rod(baranda,[0,v,.96],[descanso,v,rampa(descanso)+.96],.031)
  rod(baranda,[descanso,v,rampa(descanso)+.96],[e.largo,v,rampa(descanso)+.96],.031)
  yield
 }
 const saltos=n===0?4:n===1?2:1
 // El nivel cercano dibuja los mismos 28 peldaños que usa la altura peatonal.
 for(let i=0;i<peldaños;i+=saltos){
  const a=i*tramo,d=(i+saltos)*tramo
  const y=-caida*(i+saltos)/peldaños, antes=-caida*i/peldaños
  piso('solid',i%2?'#a1a19b':'#94958f',a,d,-1.79,1.79,y)
  cara('solid','#6b6d67',[a,-1.79,antes],[a,1.79,antes],[a,1.79,y],[a,-1.79,y])
  if(n===2) piso('solid','#c6c2ad',a,a+.046,-1.79,1.79,y+.006)
  if(i%4===0)yield
 }
 for(const signo of [-1,1]){
  const v=signo*1.79,w2=signo*w
  piso('solid','#8b9693',0,descanso,Math.min(v,w2),Math.max(v,w2),0,-caida)
  rod(baranda,[0,v,.9],[descanso,v,.9-caida],.037)
  for(let s=.15;s<descanso;s+=n===2?1.36:3.8){
   const y=cota(s,2)
   rod(marco,[s,v,y],[s,v,y+.91],.037)
  }
  yield
 }
 caja('#9b9b93',(descanso+e.largo)/2,0,-caida-.09,e.largo-descanso,w*2,.09)
 // Vano encastrado al pie del descenso, con antepecho de seguridad al nivel de calle.
 const l=e.largo
 caja('#384245',l+.09,0,-caida,.19,w*2,4.95)
 caja('#262e32',l-.025,0,-caida,.07,3.7,2.53)
 caja('#d0cdbd',l-.07,0,-caida+2.56,.10,4.0,.15)
 for(const v of [-1.96,1.96])caja('#a2a49e',l-.055,v,-caida,.15,.16,2.69)
 if(n){
  bocaInferior(g,l,n)
  if(g.avisos)yield* g.texto('ENTRADA',l-.247,0,-caida+2.0,.042)
  yield
 }
}

function bocaInferior({caja,rod},l,n){
 caja('#64757b',l-.15,0,-caida+1.46,.16,2.5,.64)
 for(const v of [-.83,0,.83])caja('#263239',l-.42,v,-caida,.55,.23,1.07)
 if(n<2)return
 for(const v of [-.83,0,.83]){
  caja('#7b9a82',l-.53,v,-caida+1.052,.11,.125,.035)
  rod(baranda,[l-.7,v,-caida+.93],[l-1.04,v+.37,-caida+.76],.032)
 }
}

function* pabellon(e,g,n){
 const {cara,caja,piso,rod,texto}=g
 const w=e.ancho/2+.92
 const h=(s,v)=>2.75+.87*(1-(v/w)**2)+.39*Math.cos(s/16*Math.PI)
 const divisiones=n===2?12:n===1?8:5
 const vanos=n===2?9:n===1?5:3
 const color=['#95a8af','#9eafb7','#a4b1b4','#91a3ac']
 const inicio=-2.9,fin=e.largo+.85
 for(let i=0;i<divisiones;i++){
  const a=inicio+(fin-inicio)*i/divisiones,d=inicio+(fin-inicio)*(i+1)/divisiones
  for(let j=0;j<vanos;j++){
   const v=-w+2*w*j/vanos,w2=-w+2*w*(j+1)/vanos
   cara('glass',color[(j+i%2)%color.length],[a,v,h(a,v)],[d,v,h(d,v)],[d,w2,h(d,w2)],[a,w2,h(a,w2)])
   if(n||j%2===0)cara('solid','#849b9f',[a,v,h(a,v)-.055],[a,w2,h(a,w2)-.055],[d,w2,h(d,w2)-.055],[d,v,h(d,v)-.055])
   if(n===2&&j%2===0)rod(plata,[a,v,h(a,v)],[d,v,h(d,v)],.027)
   if(i===0||i===divisiones-1){
    const s=i===0?a:d
    cara('solid','#839197',[s,v,h(s,v)+.016],[s,w2,h(s,w2)+.016],[s,w2,h(s,w2)-.105],[s,v,h(s,v)-.105])
   }
   if(n)rod(plata,[a,v,h(a,v)-.073],[a,w2,h(a,w2)-.073],.047)
  }
  for(const lado of [-1,1]){
   const v=lado*w
   const onda=s=>.23+.17*Math.sin((s-inicio)*.91)
   cara('solid','#7b898f',[a,v,h(a,v)],[d,v,h(d,v)],[d,v,h(d,v)-onda(d)],[a,v,h(a,v)-onda(a)])
  }
  yield
 }
 for(const v of [-w+.24,w-.24]){
  for(const s of [-1.9,2.85,7.35,12.6]){
   caja(plata,s,v,-.08,.14,.17,h(s,v)-.1)
   caja(marco,s,v,0,.27,.28,.14)
  }
  for(const s of [4.3,8.7,11.8]){
   const a=s-1.36,d=s+1.36
   cara('glass','#72858d',[a,v,.57],[d,v,.57],[d,v,2.15],[a,v,2.15])
   if(n)rod(plata,[a,v,.57],[d,v,.57],.044)
  }
  yield
 }
 // Dintel abierto y taquilla junto al desembarco de la alameda.
 caja('#404c50',-2.55,0,2.12,.25,7.8,.62)
 caja('#a62031',-2.69,0,2.15,.035,7.58,.065)
 caja('#a62031',-2.7,3.26,2.24,.06,.85,.44)
 caja('#bbc3c0',-1.32,-3.93,0,1.65,1.04,2.03)
 caja('#3b555b',-2.16,-3.93,.89,.07,.84,.87,'glass')
 if(n){
  yield* texto('MUSEO NACIONAL',-2.705,-.28,2.629,.068)
  yield* texto('TM',-2.736,3.26,2.61,.046)
  if(n===2)yield* texto('TAQUILLA',-2.213,-3.93,1.91,.02)
 }
 // Losetas táctiles en el umbral, dejando ambos laterales de circulación libres.
 piso('solid','#b29b62',-.91,-.22,-3.4,3.4,.027)
 if(n===2)for(let v=-3.28;v<3.3;v+=.21){
  caja('#c2ab70',-.57,v,.027,.49,.051,.018)
  if(Math.round((v+3.28)/.21)%8===0)yield
 }
}

function* bulevar(e,g,n){
 const {caja,piso,rod}=g
 piso('paving','#999e9d',-9.7,-3.1,-2.76,2.76,.032)
 for(const v of [-1,1]){
  const a=v*2.78,d=v*4.86
  piso('pavers','#85a8af',-9.7,-3.1,Math.min(a,d),Math.max(a,d),.031)
 }
 for(const v of [-4.07,4.07]){
  const costado=v+Math.sign(v)*.53
  for(const s of [-12.6,-7.65,16.6]){
   caja('#757c7d',s,costado,.02,2.02,.91,.55)
   caja('#515447',s,costado,.57,1.84,.74,.07)
   for(let i=0;i<(n===2?9:n===1?5:3);i++){
    const l=s-.79+i*(n===2?.197:n===1?.39:.79)
    caja(i%2?'#666d43':'#556347',l,costado+(i%3-1)*.16,.58,.34,.35,.15+i%3*.058)
   }
   if(n&&s===-7.65){
    caja('#737673',s+2.12,costado,.04,.31,.52,.43)
    caja('#a09f96',s+2.12,costado,.44,1.51,.55,.092)
   }
   yield
  }
 }
 if(n)for(const s of [-14.8,-10.25,-5.2,18.8,23.5]){
  const v=e.ux>0?-5.7:5.7
  rod('#666e71',[s,v,0],[s,v,.68],.079)
  if(n===2)rod('#c5b89b',[s,v,.56],[s,v,.624],.08)
  yield
 }
}

export function* dibujar(b,t,n,d,altura,T,mats){
 const e=descensos.find(({id})=>id===t.id)
 if(!e)return
 const g=herramientas(e,b,n&&letreros(T,mats))
 yield* foso(e,g,n)
 yield* pabellon(e,g,n)
 yield* bulevar(e,g,n)
}
