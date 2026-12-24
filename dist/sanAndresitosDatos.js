// San Andresitos de San José, de la Calle 13 y de la 38: qué predio se dibuja y qué se vio en cada uno (fotos de calle, sep de
// 2024 y abr de 2025). Lo que no se vio sale por familia, con los pisos del catastro.
const {floor,sin,max,round}=Math
// Predios por celda, sin los que tienen ficha propia abajo.
export const familia={
 '0_35':[2218587682],
 '0_36':[2218591758,2218591759,2218591760,2218591762,2218591777,2218591778,2218591779,2218591780,2218591781,2218591782,2218591783,2218591784,2218591785,2218591786,2218591790,2218591791,2218591792,2218591793,2218591794,2218591795,2218591826,2218591827,2218591828,2218591829,2218591830,2218591831,2218591851,2218591852,2218591853,2218591854,2218591855,2218591859,2218591860,2218591861,2218591862,2218591863],
 '1_35':[2218915427,2218915428,2218915429,2218915430,2218915431,2218915432,2218915433,2218915434,2218915435,2218915436,2218915386],
 '1_36':[2218919474,2218919475,2218919476,2218919477,2218919478,2218919511,2218919513,2218919514,2218919515,2218919516,2218919517,2218919520,2218919521,2218919522,2218919524,2218919525,2218919545,2218919548,2218919549],
 '0_33':[2218579526,2218579527],
 '1_33':[2218907240,2218907243,2218907244,2218907245,2218907246,2218907247],
 '-7_34':[2216052232,2216052235,2216052236,2216052237,2216052240,2216052241,2216052242,2216052243,2216052246,2216052247,2216052248,2216052249,2216052250,2216052251,2216052253,2216052256,2216052257,2216052258,2216052259,2216052262,2216052263,2216052255,2216052272,2216052273,2216052278,2216052279,2216052280,2216052281,2216052283],
 '-7_35':[2216056320,2216056321,2216056322,2216056323,2216056324,2216056325,2216056326,2216056327,2216056328,2216056329,2216056330,2216056331,2216056332,2216056333,2216056334,2216056335,2216056336,2216056337,2216056338,2216056339,2216056340,2216056341,2216056342,2216056349,2216056350,2216056351,2216056368,2216056369,2216056370,2216056371,2216056372,2216056373,2216056374,2216056375,2216056391,2216056392],
 '-6_34':[2216433192,2216433193,2216433194,2216433197,2216433198,2216433199,2216433200,2216433202,2216433203]
}
// Ficha: p pisos, h alto total, m piel del muro, c color, z segundo color, v ventanas (banda, vidrio, vanos, arcos, nada),
// a color de acento, V vidrio, k modelo propio, r huella corregida, mira [x,z] frente que el catastro no marca,
// b color de los locales, g hastial, t cubierta.
const blanco='#e9e8e3',azul='#2350b5',teja='#fbeee4'
export const vistos={
 // ---------- San José ----------
 '0_35':{2218587660:{p:4,h:16.5,m:'panete',c:'#c9942f',v:'nada',k:'principe',b:'#222326'}},
 '0_36':{
  2218591958:null,
  2218591761:{p:2,m:'tolete',c:teja,v:'vanos',a:'#c08a2e',k:'teo'},
  2218591832:{p:6,m:'panete',c:'#c4c9cc',v:'vidrio',a:'#cf4458',V:'#6f8894'},
  2218591833:{p:8,m:'panete',c:'#cfc8b4',v:'vidrio',a:'#a3323a',V:'#59666c',k:'balcones'},
  2218591823:{p:8,m:'panete',c:'#cbbfa6',v:'vidrio',a:'#a3323a',V:'#59666c'},
  2218591824:{p:8,m:'panete',c:'#b9b7ae',v:'banda',V:'#5d6a70'},
  2218591825:{p:5,m:'tolete',c:teja,v:'arcos',z:'#4067b4',a:'#d9cfae',k:'canada',b:'#d3c7a6'},
  2218591789:{p:4,m:'panete',c:'#e4e4df',v:'vidrio',a:'#d9dad6',V:'#3f8f78',k:'florida'},
  2218591788:{p:5,m:'panete',c:'#33363a',v:'vidrio',a:'#7a3f3c',V:'#3c464c'},
  2218591787:{p:4,m:'tolete',c:teja,v:'vidrio',a:'#b9b4a6',V:'#3d7f66'},
  2218591763:{p:6,m:'panete',c:'#e6e8e8',v:'banda',z:'#a9cfd6',V:'#5fa39a',k:'babilonia'}
 },
 '1_35':{2218915375:{p:9,m:'panete',c:'#b8b4a6',v:'banda',V:'#4c5558'}},
 '1_36':{
  2218919566:{p:1,h:6.3,m:'panete',c:blanco,z:azul,v:'nada',k:'azules',t:'#eceeec',r:[[126.8,8974],[149.1,8975.1],[147.4,9011.5],[120.4,9005.9]]},
  2218919567:{p:1,h:7.6,m:'panete',c:blanco,z:'#e0a51f',v:'nada',k:'amarillas',t:'#f0f1ef',r:[[149.05,8976.4],[202.4,8980.4],[200.3,9013.4],[147.6,9007]]},
  2218919568:null,2218919569:null,
  2218919570:{p:3,h:9.6,m:'panete',c:blanco,z:'#2f6b3f',v:'nada',k:'verdes',t:'#5a8f5e'},
  2218919571:{p:3,m:'panete',c:'#bab6aa',v:'banda',b:'#232426',k:'golden'},
  2218919572:{p:3,m:'panete',c:'#d8d6ce',v:'banda',b:'#2b2c2e'},
  2218919573:{p:2,h:8,m:'panete',c:'#2747a8',v:'nada',k:'inclinado',b:'#5c6168'},
  2218919574:{p:1,h:5.6,m:'panete',c:blanco,z:'#d2482a',v:'nada',k:'fundadores'},
  2218919575:{p:1,h:6.6,m:'panete',c:blanco,z:'#d2482a',v:'nada',k:'fundadores'},
  2218919519:{p:5,m:'panete',c:'#e4e5e6',v:'banda',z:'#2c4fae',k:'textil'},
  2218919518:{p:3,m:'tolete',c:'#ffd9d0',v:'arcos',k:'bury',b:'#2a2b2d'},
  2218919523:{p:3,m:'panete',c:'#bfe0d2',v:'banda',z:'#c0512f',k:'vallarta'},
  2218919546:{p:4,m:'panete',c:'#dfe3df',v:'vidrio',z:'#3f9a4c',a:'#3f9a4c',V:'#7d979b',k:'cintas'},
  2218919547:{p:2,m:'tolete',c:'#ffdcd6',v:'vanos'},
  2218919550:{p:3,m:'panete',c:'#e3aa2c',v:'vanos',z:'#e2643a',k:'cintas',b:'#d89f28'}
 },
 // ---------- Calle 13 ----------
 '0_33':{2218579525:{p:2,h:8.2,m:'zinc',c:'#3f6fae',v:'nada',k:'mina',b:'#234a80',mira:[0,1]}},
 '1_33':{
  2218907242:{p:1,h:6.4,m:'panete',c:'#59666e',v:'nada',k:'andresito',b:'#4f5b62'},
  2218907241:null,
  2218907259:{p:7,m:'panete',c:'#d5d5d1',v:'banda',z:'#d9616b',V:'#4b5256',k:'franjas',b:'#4a4c4f',mira:[0,1]}
 },
 // ---------- La 38 ----------
 '-7_34':{
  2216052261:{p:7,m:'panete',c:'#3f8fd8',v:'banda',z:'#3f8fd8',a:'#2f6fb8',V:'#5a5a55',k:'bahia',b:'#3a78b8'},
  2216052233:{p:3,h:11.5,m:'panete',c:'#6ab04a',v:'banda',a:'#4a5154',k:'caribe',b:'#3b4043'},
  2216052234:{p:4,h:13,m:'panete',c:'#8d9698',v:'vidrio',a:'#a7b4b8',z:'#c13a40',V:'#6f8f9b',k:'renovacion',b:'#54585b'},
  2216052271:{p:4,m:'panete',c:'#86ab57',v:'banda',z:'#86ab57',V:'#5f6a6c',k:'islas',b:'#5e7a45'},
  2216052274:{p:1,h:6.6,m:'tolete',c:'#ffc4b8',v:'nada',z:'#8d2b26',k:'cepocol'},
  2216052275:{p:1,h:6.2,g:2.6,m:'tolete',c:teja,v:'nada',z:'#3aa04a',k:'apecol'},
  2216052276:{p:1,h:6,g:2,m:'panete',c:'#e5d9b4',v:'nada',z:'#c8433f',k:'rosada'},
  2216052277:{p:1,h:6,g:1.8,m:'panete',c:'#4a6796',v:'nada',z:'#3c5884',k:'bacal'},
  2216052245:{p:2,h:8.2,m:'panete',c:'#2f5fd0',v:'nada',z:'#2f5fd0',k:'asocoin',b:'#2b50ad'},
  2216052244:{p:6,m:'panete',c:'#a7a8aa',v:'nada',z:'#b878b8',k:'marimar',b:'#4c5a72'},
  2216052254:{p:3,m:'panete',c:'#b9c46a',v:'banda',z:'#c8d08a',V:'#5a6468'},
  2216052238:{p:2,h:9,m:'panete',c:'#eceded',v:'nada',z:'#2a57b8',k:'providencia',b:'#8f8a6c',mira:[.2,-1]},
  2216052252:{p:2,h:8.6,m:'panete',c:'#d9d3c2',v:'banda',a:'#e2703a',V:'#7f979c',k:'provicentro',b:'#4a4d50'},
  2216052239:{p:4,m:'panete',c:'#3f6db4',v:'vidrio',a:'#6f9fd6',V:'#5f8fc4',b:'#222326'},
  2216052260:{p:7,m:'tolete',c:teja,v:'banda',a:'#b7b1a6',V:'#5a5f62',k:'torreon'}
 },
 '-7_35':{
  2216056348:{p:5,m:'tolete',c:teja,v:'vidrio',a:'#b7b9b4',V:'#8a9ba0',b:'#7d4a38',k:'ladrillo'},
  2216056343:{p:2,m:'panete',c:'#e2e2df',v:'vanos',z:'#b8323a',b:'#e2e2df'},
  2216056344:{p:2,m:'tolete',c:teja,v:'vanos',z:'#4f94d6',b:'#4f94d6',k:'cintas'},
  2216056345:{p:2,m:'tolete',c:teja,v:'vanos',z:'#4f94d6',b:'#4f94d6',k:'cintas'},
  2216056346:{p:4,m:'panete',c:'#d8d5ca',v:'banda',z:'#d8d5ca'},
  2216056347:{p:2,m:'panete',c:'#33363a',v:'vanos',b:'#33363a'}
 },
 '-6_34':{2216433201:{p:3,h:12.5,m:'panete',c:'#eeeeeb',v:'nada',k:'puertolibre',b:'#33363a',z:'#eeeeeb'}}
}
export const celdas=Object.keys(vistos)
export const ruido=(a,b)=>{const h=sin(a*12.9898+b*78.233)*43758.5453;return h-floor(h)}
// Colores de los vecinos que sí se vieron; con ellos se pinta lo que no.
const claros=['#e6e4dc','#d9d3c2','#c9c5b9','#dfe3df','#d5cdb6'],vivos=['#2f5fb0','#86ab57','#d8a432','#4a6796','#b8473c','#5f9fd0','#c9d08a'],vidrios=['#59666c','#3f8f78','#5f8fc4','#4c5558']
export function fichaDe(id,celda,pisos=1){
 const f=vistos[celda]?.[id];if(f!==undefined)return f
 if(!familia[celda]?.includes(+id))return
 const t=ruido(id%9973,3),q=ruido(id%9973,7),e=l=>l[floor(q*l.length)],p=max(1,round(pisos))
 if(p<2)return t<.45?{p:1,h:5.4+q*.8,g:q<.6?1.8:0,m:'tolete',c:teja,v:'nada',z:e(vivos)}:{p:1,h:5.2+q,g:q>.5?1.6:0,m:'pintado',c:t<.75?e(claros):e(vivos),v:'nada',z:e(vivos)}
 return {p,m:t<.35?'tolete':'panete',c:t<.35?teja:t<.8?e(claros):e(vivos),v:p>3?(q<.5?'vidrio':'banda'):q<.55?'vanos':'banda',V:e(vidrios),a:e(claros),z:t>.6&&p<6?e(vivos):undefined,b:q<.4?'#33363a':undefined}
}
// Avisos corrientes de las láminas, con lo que vende cada uno. Van en orden fijo según el sitio: dos locales de la misma
// cuadra y costado no repiten, y la vitrina y la mercancía de afuera corresponden al aviso.
const COMERCIO=[['ca_a_moda0','moda'],['ca_a_celulares0','celulares'],['ca_a_miscelanea0','cajas'],['ca_a_moda2','zapatos'],['a4','vitrina'],['ca_a_celulares1','cajas'],['ca_a_moda1','moda'],['ca_a_comida1','comida'],['a12','celulares'],['ca_a_tienda3','cajas'],['a11','moda'],['ca_a_papeleria1','vitrina'],['ca_a_miscelanea1','celulares'],['ca_a_drogueria1','vitrina'],['ca_a_tienda0','cajas'],['ca_a_comida3','comida'],['a6','cajas'],['ca_a_papeleria0','vitrina'],['ca_a_miscelanea2','cajas'],['ca_a_ferreteria0','celulares'],['ca_a_comida0','comida']]
export const comercioEn=(x,z,u,v)=>{const s=u*.33+v*.944<0?-1:1,q=floor((x*u+z*v)*s/2.3)+(s>0?10:0);return COMERCIO[(q%COMERCIO.length+COMERCIO.length)%COMERCIO.length]}
const PASO=3.15
/** Los locales del lado l de un predio: s y w, centro y ancho; rubro y aviso. */
export function localesDe(id,{i,L,x,z,u,v}){
 if(L<2.3)return []
 const m=max(1,round((L-.3)/PASO)),g=L/m,l=[]
 for(let j=0;j<m;j++){const s=(j+.5)*g,q=ruido(id%7919+i*13,j+1.7),[aviso,rubro]=comercioEn(x+u*s,z+v*s,u,v);l.push({s,w:Math.min(3,g-.28),q,aviso,rubro:q<.17?'cerrado':rubro})}
 return l
}
