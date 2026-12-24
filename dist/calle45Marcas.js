// Avisos de la Calle 45 que se leen desde la calle, trazados en vector mirando cada letrero (fotos de calle, jul de 2024 a
// feb de 2025; El Carmelo, feb de 2016). Se suman al registro de chapineroTreceMarcas.js, con las letras de calle63Marcas.js.
import {bajas,letras,marcas} from './calle63Marcas.js'
const {cos,sin,PI}=Math,BLANCO='#f4f3ee',NEGRO='#1b1c1e'
const mover=(l,x,y=0,e=1)=>l.map(([g,c,p])=>[g*e,c,p.map(([a,b])=>[a*e+x,b*e+y])]),inclinar=(l,k)=>l.map(([g,c,p])=>[g,c,p.map(([a,b])=>[a+b*k,b])])
const arco=(x,y,rx,ry,a,b,n=8)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return [x+rx*cos(t),y+ry*sin(t)]})
const melodia=bajas('melodia',{g:.23,aire:.16,color:'#c23a2c'}),bordeI=Math.max(...melodia.flatMap(([,,p])=>p.map(q=>q[0])))
Object.assign(marcas,{
 // Radio Melodía: minúsculas rojas, con la tilde en vez del punto de la i.
 melodia:[...melodia.filter(([,,p])=>!(p.length===2&&p[0][1]===.9&&p[1][1]===1.02)),[.18,'#c23a2c',[[bordeI-1.05,.92],[bordeI-.83,1.16]]]],
 kodak:[...mover(bajas('Kodak',{g:.25,aire:.16,color:'#d8261c'}),-2.6),...mover(bajas('multimagen',{g:.14,aire:.12,color:'#7a5a1c'}),3.1,.02,.86)],
 interfisica:[...inclinar(letras('INTERFISICA',{g:.2,aire:.17,color:'#2a5fb4'}),.2),[.24,'#e8623a',[[-3.9,-.42],[4.1,-.42]]],[.2,'#2a5fb4',[[-5.3,.9],[-5.6,0],[-4.6,0]]],[.22,'#2a5fb4',arco(-5.15,1.28,.06,.06,0,360,6)]],
 caldog:[...mover(letras('CALDOG',{g:.27,aire:.14,color:'#e8d23a'}),0,.2),[.13,'#8a2a1c',arco(0,1.35,1.35,.42,5,175)],[.14,'#8a2a1c',[[-2.1,-.12],[2.1,-.12]]]],
 pincar:[[.1,BLANCO,arco(0,.5,2.7,.95,20,160)],[.1,BLANCO,arco(0,.5,2.7,.95,200,340)],...inclinar(letras('PINCAR',{g:.18,aire:.16,color:BLANCO}),.15)],
 // Jolly Roger: letra de patas anchas; la calavera va aparte, sobre la esquina.
 jolly:letras('JOLLY ROGER',{g:.24,aire:.26,color:'#e4e4e0',remates:.17}),
 calavera:[[.2,BLANCO,[[-1,-.1],[1,.62]]],[.2,BLANCO,[[-1,.62],[1,-.1]]],[.72,BLANCO,[[-.12,.72],[.12,.72]]],[.4,BLANCO,[[-.12,.3],[.12,.3]]],[.2,NEGRO,arco(-.2,.68,.04,.04,0,360,5)],[.2,NEGRO,arco(.2,.68,.04,.04,0,360,5)]],
 cedros:[...mover(letras('SUPERMERCADO',{g:.16,aire:.16,color:BLANCO}),-1.2,1.2,.5),...letras('LOS CEDROS',{g:.24,aire:.18,color:BLANCO})],
 cedrosCafe:letras('LOS CEDROS',{g:.13,aire:.2,color:'#d9b25a',remates:.05}),
 carmelo:letras('COLEGIO EL CARMELO',{g:.23,aire:.2,color:'#6a3a34'}),
 perrote:[...mover(letras('EL PERROTE',{g:.24,aire:.16,color:'#e8552c'}),0,1.15),...mover(letras('HOT DOG',{g:.24,aire:.16,color:BLANCO}),.6,.12,.72)],
 college:letras('COLLEGE',{g:.15,aire:.2,color:'#ece6e2',remates:.07}),
 vinos:[...mover(letras('TIENDA DE VINOS',{g:.2,aire:.18,color:'#e8c98a'}),0,.7,.7),[.1,'#e8c98a',[[-3,.35],[3,.35]]]]
})
