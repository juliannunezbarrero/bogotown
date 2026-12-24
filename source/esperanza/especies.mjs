// Hábito y perfil de copa de cada especie: las mismas tablas de source/arbolado.py y source/perfiles_arbolado.py.
const perfiles={1:['urapan'],2:['eucalipto'],3:['sauce'],4:['roble','nogal','cedro'],5:['caucho'],6:['acacia','leucaena','carbonero'],7:['liquidambar','estoraque'],
 8:['guayacan'],9:['magnolio','magnolia','eugenia','holly'],10:['yarumo','schefflera','pategallina'],11:['sangregao','higuerillo','drago'],
 12:['cerezo','aliso','arrayan','laurel','jazmin'],13:['cipres','tuya'],15:['araucaria','pino candelabro'],14:['pino','romeron'],16:['palma de cera','palma blanca'],
 17:['palma yuca','palmiche'],18:['chicala','chirlobirlo'],19:['fucsia','cayeno','siete cueros','abutilon'],20:['cajeto'],21:['falso pimiento'],22:['alcaparro','canafistula'],23:['sauco']}
// En el orden del original: un nombre con dos especies toma la primera que aparece.
const orden=[1,2,3,4,5,6,7,8,9,10,11,12,13,15,14,16,17,18,19,20,21,22,23]
const llano=n=>n.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'')
export const perfil=n=>orden.find(k=>perfiles[k].some(t=>llano(n).includes(t)))??0
export function forma(h,nombre){
 const n=nombre.toLowerCase(),es=(...t)=>t.some(q=>n.includes(q))
 if(h<3)return 8
 if(es('palma','palmiche'))return 6
 if(es('ciprés','pino','araucaria','conífera'))return 7
 if(es('eucalipto','urapán','sauce','chopo','álamo'))return 4
 if(es('caucho','roble','guayacan','acacia','flamboyan','nogal'))return 5
 return 3
}
