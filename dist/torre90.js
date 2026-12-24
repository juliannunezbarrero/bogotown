// Calle 90 con carrera 17. Una lámina generada en memoria comparte los
// rótulos y las placas grises con calado en L que rodean las ventanas.
function atlas(T,mats){
 if(mats.panel90)return
 const c=document.createElement('canvas')
 c.width=c.height=512
 const g=c.getContext('2d')
 g.fillStyle='#77757b';g.fillRect(0,0,256,256)
 g.fillStyle='#56565c'
 for(let k=0;k<4;k++)g.fillRect(k*64,0,1,256)
 for(let k=0;k<6;k++)g.fillRect(0,k*256/6,256,1.16)
 g.fillStyle='#272932';g.fillRect(45,47,164,151)
 // Patrón en L del calado, con sombra interior y tapajuntas de aluminio.
 g.save();g.beginPath();g.rect(45,47,164,151);g.clip()
 g.strokeStyle='#62636a';g.lineWidth=2.1
 for(let j=0;j<16;j++)for(let i=0;i<17;i++){
  if(i>3&&i<14&&j>1&&j<11)continue
  g.save();g.translate(49+i*10.6,49+j*10.6);g.rotate((i+3*j)*Math.PI/2)
  g.beginPath();g.moveTo(-3,-4);g.lineTo(-3,3);g.lineTo(4,3);g.stroke();g.restore()
 }
 g.restore()
 g.strokeStyle='#181d23';g.lineWidth=6;g.strokeRect(73,54,131,118)
 g.fillStyle='#878992';g.fillRect(73,174,131,2)
 g.clearRect(73,54,131,118)
 const avisos=['BODYTECH','Residence Inn','BY MARRIOTT','CONCENTRIX','MERCADO DEL CHICÓ','TORRE 90']
 g.textAlign='center';g.textBaseline='middle'
 avisos.forEach((t,j)=>{
  g.font=j===1?'italic bold 37px Georgia':j===4?'bold 33px Georgia':j?'bold 35px Arial':'italic 900 36px Arial'
  g.fillStyle=j===4?'#efbf63':'#ffffff'
  g.shadowBlur=3;g.shadowColor='#09090a';g.shadowOffsetY=3
  g.save();g.translate(j?256:285,282+40*j);g.scale((j?470:419)/g.measureText(t).width,1);g.fillText(t,0,0);g.restore()
  if(!j){
   g.fillStyle='#fb7e31'
   for(let i=0;i<3;i++){
    const x=14+19*i,y=298-(i===1?6:0)
    g.beginPath();g.moveTo(x,y);g.lineTo(x+14,y-26);g.lineTo(x+27,y-26);g.lineTo(x+13,y);g.fill()
   }
  }
 })
 const m=new T.CanvasTexture(c)
 m.colorSpace=T.SRGBColorSpace;m.anisotropy=4
 mats.panel90=new T.MeshPhongMaterial({map:m,alphaTest:.205,specular:0x18191c})
}
export function torre90({id,portal,T,b,mats,i,L,p,pieza,cara,bajo,alto,paso,altura,desde,hasta,nivel}){
 if(id!==577342218)return false
 const negro=0x22252b,gris=0x5e6068,hueso=0xd7d4cc
 const oeste=i===0,sur=i===7,ochava=i===9
 if(!oeste&&!sur&&!ochava&&i!==6)return true
 const punto=(s,y,d)=>{const [x,z]=p(s,d);return [x,y,z]}
 const placa=(s,w,y,h,d)=>[punto(s,y,d),punto(s,y+h,d),punto(s+w,y+h,d),punto(s+w,y,d)]
 const vidrio=(s,w,y,h,d,n,pisos=1,offset=2,tipo=10)=>{
  const a=1+tipo*256,c=a+n,t=-16-offset
  cara(placa(s,w,y,h,d),0x465161,[a,t,a,t-pisos,c,t-pisos,c,t])
 }
 const impreso=!!(nivel&&mats&&typeof document!=='undefined')
 if(impreso)atlas(T,mats)
 const aviso=(j,s,y,w,h,d)=>{
  if(!impreso)return
  const v=1-(263+40*j)/512,u=v-39/512
  b.face('panel90',placa(s-w/2,w,y,h,d),0xffffff,[1,u,1,v,0,v,0,u])
 }
 // Las dos plantas panorámicas vuelan más allá del paramento del hotel.
 if(desde===10||desde>=16){
  const d=desde===10?(sur?3.76:oeste?2.78:1.03):.55
  const h=alto-bajo
  pieza(L/2,d/2,L,d,bajo,.25,negro)
  vidrio(0,L,bajo+.225,h-.39,d,Math.round(L/1.47),hasta-desde)
  pieza(L/2,d/2,L,d,alto-.19,.194,gris)
  if(nivel)for(let s of [0,L]){
   const a=punto(s,bajo+.18,.01),c=punto(s,bajo+.18,d)
   const pts=[a,[a[0],alto,a[2]],[c[0],alto,c[2]],c]
   cara(s?pts:pts.reverse(),0x40444a)
  }
  if(nivel&&hasta<19){
   pieza(L/2,d-.04,L,.073,alto+.69,.067,gris)
   if(nivel===2){
    const m=Math.ceil(L/2.31)
    for(let j=0;j<m;j++)cara(placa(.085+(L-.17)*j/m,.052,alto,.69,d-.037),negro)
   }
  }
  if(nivel&&hasta===19){
   pieza(L/2,d-.046,L,.18,alto+.009,.141,0x606366)
   for(let j=1;j<4;j++)cara(placa(0,L,bajo+j*h/4,.046,d+.018),0x6b7377)
  }
  return true
 }
 const y=desde?bajo:altura(2.55),h=alto-y
 const n=Math.max(1,Math.round(L/4.34)),filas=desde?4:6
 if(impreso){
  vidrio(0,L,y,h,.061,n,filas)
  for(let f=0;f<filas;f++)for(let j=0;j<n;j++){
   const y0=y+h*f/filas
   b.face('panel90',placa(j*L/n,L/n,y0,h/filas,.126),0xffffff,[.499,.501,.499,.999,.001,.999,.001,.501])
  }
 }
 if(desde){
  if(oeste)aviso(3,L*.428,altura(13)+.131,L*.768,1.39,.237)
  return true
 }
 if(oeste){
  if(nivel){
   pieza(4.51,.48,8.513,.975,y+.004,1.214,0x2a292c)
   cara(placa(.241,9.386,y+h/6-.293,1.582,.202),0x343339)
  }
  aviso(0,4.47,y+.112,8.17,1.032,.992)
  aviso(1,4.95,y+h/6+.057,9.13,1.156,.222)
  aviso(2,3.52,y+h/6-.23,4.72,.396,.222)
  if(nivel===2){
   cara(placa(.14,7.689,3.423,.766,1.778),0x262526)
   aviso(0,3.971,3.475,6.89,.666,1.806)
  }
 }
 if(sur&&nivel){
  for(let [s,w] of [[L-5.79,9.83],[10.56,10.63]]){
   cara(placa(s-w/2,w,5.493,1.253,1.018),0x262628)
   cara(placa(s-w/2,w,5.517,.035,1.032),0x878478)
  }
  aviso(0,L-5.79,5.584,9.41,.98,1.046)
  aviso(4,10.56,5.683,10.18,.791,1.046)
 }
 const y2=altura(1.63)
 vidrio(0,L,y2,y-y2,.914,Math.ceil(L/1.47))
 pieza(L/2,.47,L,.955,y2-.37,.403,gris)
 pieza(L/2,.47,L,.959,y-.099,.11,negro)
 const centro=26.74
 if(sur&&nivel===2){
  const izq=centro-5.071,der=centro+5.071
  for(const [s,w] of [[0,izq],[der,L-der]])vidrio(s,w,.27,y2-.625,.157,Math.ceil(w/1.58),1,0)
 }else vidrio(0,L,.27,y2-.625,.157,Math.ceil(L/1.58),1,0)
 pieza(L/2,.119,L,.294,.167,.256,negro)
 if(!nivel)return true
 const modulos=Math.max(1,Math.floor(L/6))
 for(let j=0;j<=modulos;j++){
  const s=j*L/modulos
  if(!sur||nivel<2||Math.abs(s-centro)>5.071)pieza(s,.184,.143,.332,.227,y2-.58,negro)
 }
 if(nivel<2)return true
 // Jardineras metálicas de los locales. El césped usa el follaje de la ciudad.
 const matera=(s,d,w)=>{
  pieza(s,d,w,.62,.495,.604,negro)
  // El marco ya cierra la jardinera. La cara de tierra queda entre los bordes.
  const a=s-(w-.069)*.5,e=s+(w-.069)*.5
  cara([punto(a,1.115,d+.29),punto(a,1.115,d-.29),punto(e,1.115,d-.29),punto(e,1.115,d+.29)],0x43372d)
  for(let j=.274;j<w;j+=.47){
   const x=s-w/2+j
   for(let k of [-1,1]){
    const m=d+.179*k
    b.face('ash',[punto(x-.37,1.04,m),punto(x-.384,1.723+.099*Math.sin(j),d-.21*k),punto(x+.379,1.75,d-.21*k),punto(x+.368,1.04,m)],k<0?0x739552:0x99b165)
   }
  }
 }
 if(oeste||sur){
  pieza(L*.5,.856,L,1.729,.183,.262,0x7c7266)
  const tramo=(a,w)=>{
   pieza(a+w*.5,.86,w,1.746,3.469,.157,negro)
   for(let j=a+.051;j<a+w;j+=3.23)pieza(j,1.652,.093,.094,.401,3.1,negro)
   for(let j=a+1.51;j<a+w-1.36;j+=3.19)matera(j,1.376,Math.min(3.04,2*(a+w-j)))
   // Dos cantos de remate, sin duplicar la cara inferior del voladizo.
   cara(placa(a,w,3.501,.049,1.76),0x535052)
   for(let j=a+.38;j<a+w-.42;j+=1.72){
    const y=3.452
    cara([punto(j,y,1.09),punto(j+.2,y,1.09),punto(j+.2,y,.958),punto(j,y,.958)],0xe1c694,[.69,-14,.69,-14,.69,-14,.69,-14])
   }
  }
  if(oeste)tramo(.14,L-.28)
  else{
   tramo(.24,19.81)
   tramo(34.91,L-35.04)
  }
 }
 if(ochava){
  // En la esquina queda libre la terraza del café.
  pieza(L/2,1.13,L,2.31,.179,.301,0x776c64)
  pieza(L/2,1.15,L,2.38,3.474,.154,negro)
  matera(1.43,2.04,2.62)
  for(let s of [3.42,4.41]){
   pieza(s,1.87,.93,.87,.46,2.62,0xdaa136)
   pieza(s,2.137,.949,1.397,2.55,.92,0xedac31)
   for(let j=0;j<8;j++)cara(placa(s-.39,.781,2.701+j*.086,.036,2.858),0x81542c)
  }
 }
 if(!sur)return true
 // Dos vestíbulos independientes. La marquesina y el núcleo estructural
 // rematan en el mismo plano que las puertas pero dejan libre el interior.
 const entrada=(s,hotel)=>{
  const lo=s-2.526,hi=s+2.526,f=hotel?3.94:3.41
  const {pared,losa}=portal(lo,hi,.618,4.784,.371,f,
    hotel?0x6b655e:0x515357,hotel?0x493831:0x373d42,0x887e70)
  const madera=hotel?0x8c6a49:0x515359
  pared(lo+.05,hi-.05,.649,3.302,-f+.07,madera)
  // Acceso a ascensores con jambas ranuradas y botonera.
  const x=s+(hotel?.978:-.934)
  pared(x-.864,x+.864,.638,2.796,-f+.12,0x242529)
  for(const k of [-1,1]){
   const a=x+k*.38
   pared(a-.369,a+.369,.646,2.661,-f+.147,hotel?0x877e72:0x74797d)
   pared(a+.141,a+.243,.65,2.649,-f+.154,hotel?0x978e7e:0x7f8589)
  }
  pared(x-.167,x+.167,3.356,.099,-f+.161,0xb4d2be)
  pared(x+.94,x+1.08,1.585,.325,-f+.172,0xbabcb5)
  const c=s+(hotel?-1.238:1.212)
  if(hotel){
   // Banco bajo, panel de listones y cilindros de luz sobre la mesa auxiliar.
   for(let k=0;k<15;k++)pared(lo+.051+k*.14,lo+.117+k*.14,.655,3.232,-f+.118,0x553d30)
   pieza(c,-2.28,1.692,.783,.735,.282,0x3c3936)
   pieza(c,-2.26,1.763,.82,1.02,.26,0x9c856f)
   pieza(c,-2.583,1.764,.193,1.279,.571,0x86715c)
   for(let k=0;k<3;k++){
    const x=c+(k-1)*.492,y=3.31-.439*k
    pared(x-.011,x+.011,y,5.4-y,-2.717,0x191d20)
    pieza(x,-2.714,.202,.189,y-.43,.469,0xffdb9a)
   }
  }else{
   pieza(c,-1.95,1.89,.763,.684,.952,0x484646)
   pieza(c,-1.94,1.987,.839,1.638,.09,0xb4aa9c)
   pared(c-.847,c+.847,.782,.701,-1.554,0x8b8c85)
   pieza(c-.111,-2.03,.557,.071,1.73,.316,0x222428)
   for(const k of [-1,0,1])pared(c-.73,c+.77,2.37+k*.296,.124,-f+.091,0x737776)
  }
  for(let j=0;j<3;j++){
   const d=-.22-j*1.254
   losa(lo+.22,hi-.22,d-.075,d,5.369,0xffdfb0,.81)
  }
  // Felpudo y líneas enrasadas de las guías sobre el umbral.
  losa(s-1.292,s+1.292,.285,-.989,.632,0x21242a)
  for(const d of [.488,.544])losa(s-.88,s+.88,d,d-.025,.638,0xafa999)
 }
 for(let j=0;j<3;j++)pieza(centro,.852-j*.149,15.48,1.747-j*.299,.312+j*.101,.107,0x766658)
 for(let s of [centro-2.565,centro+2.565]){
  entrada(s,s>centro)
  for(let j=0;j<=3;j++)pieza(s-2.51+j*1.674,.433,.066,.14,.623,4.816,negro)
  for(let j of [.649,2.621,3.985,5.386])pieza(s,.446,4.999,.147,j,.069,negro)
  for(let j of [1.324,1.586])cara(placa(s-2.47,4.94,j,.117,.53),0x898e8a)
  for(let j of [-1,1]){
   pieza(s+j*.149,.567,.038,.096,1.208,.712,hueso)
   for(let h of [1.225,1.851])pieza(s+j*.149,.45,.048,.149,h,.04,gris)
  }
  cara(placa(s-.0155,.031,.682,1.915,.416),gris)
  aviso(5,s,2.771,1.254,.174,.546)
 }
 for(let j of [-1,0,1])pieza(centro+j*5.146,.369,.334,.772,.564,4.891,0x5b5753)
 pieza(centro,.586,11.066,1.197,5.211,.219,0x272627)
 pieza(32.952,1.029,2.445,.567,.619,.223,0x766756)
 pieza(32.952,1.019,2.566,.312,.837,.829,0x41454a)
 aviso(1,32.952,1.146,2.293,.358,1.186)
 aviso(2,32.51,.971,1.223,.139,1.186)
 pieza(35.02,1.079,1.276,.319,.477,2.579,negro)
 for(let j=0;j<6;j++)cara(placa(34.512,1.016,1.045+.231*j,.121,1.256),0xbebbb1)
 // Farol de doble brazo y jardinera que dividen el acceso a las oficinas y el hotel.
 const f=27.17
 pieza(f,1.344,.071,.071,.615,4.177,negro)
 for(const k of [-1,1]){
  const a=f+k*.779
  const pts=[punto(f,4.54,1.34),punto(f,4.636,1.34),punto(a,4.905,1.34),punto(a,4.82,1.34)]
  cara(k>0?pts:pts.reverse(),negro)
  pieza(a,1.361,.361,.184,4.778,.074,gris)
 }
 matera(f,1.29,.711)
 for(let j=0;j<10;j++){
  const y=1.338+j*.195,d=1.423,x=f+.189*Math.sin(j*1.81)
  const w=.229+.074*Math.cos(j)
  b.face('ash',[punto(x-w,y,d),punto(x+w,y,d),punto(x+w,y+.518,d-.131),punto(x-w,y+.538,d-.14)],j%2?0xbbb080:0x96a260)
 }
 for(let j=0;j<3;j++){
  const w=.31+j*.362
  cara(placa(f-w/2,w,1.25+j*.989,.022,1.385),negro)
 }
 for(let j=-2;j<=2;j++){
  const a=f+j*.089,c=f+j*.297
  cara([punto(a,1.062,1.361),punto(c,3.866,1.361),punto(c+.021,3.866,1.361),punto(a+.021,1.062,1.361)],negro)
 }
 return true
}
