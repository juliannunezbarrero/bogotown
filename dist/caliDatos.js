// Avenida Ciudad de Cali: pasarelas, barandas de los puentes y torres que el catastro no trae. Se edita a mano.
// Trazas de las pasarelas: © colaboradores de OpenStreetMap (ODbL).
const {hypot}=Math,red=v=>Math.round(v*1e4)/1e4
// Puntos intermedios para que la malla y el choque sigan la recta; f sube o baja por longitud entre fa y fb.
function tira(puntos,fa,fb,paso=6){
 const d=[0];for(let i=1;i<puntos.length;i++)d.push(d[i-1]+hypot(puntos[i][0]-puntos[i-1][0],puntos[i][1]-puntos[i-1][1]))
 const L=d.at(-1),q=[];puntos.forEach((p,i)=>{if(i){const a=puntos[i-1],l=d[i]-d[i-1],n=Math.ceil(l/paso);for(let k=1;k<n;k++)q.push([red(a[0]+(p[0]-a[0])*k/n),red(a[1]+(p[1]-a[1])*k/n),red(fa+(fb-fa)*(d[i-1]+l*k/n)/L)])}q.push([p[0],p[1],red(fa+(fb-fa)*d[i]/L)])})
 return q
}
const plano=(p,paso)=>tira(p,1,1,paso),baja=p=>tira(p,1,0),ALTO=5.72
// La del Portal: rampas de ida y vuelta a cada lado (OSM 500223640 y 500223641).
const S1=[-7846.8,-4810.9],S2=[-7779.4,-4796.6]
// La de la Calle 17 (OSM 161622042): una sola curva larga; el tramo del medio va plano.
const curva=[[-7369,5832],[-7363.5,5824.9],[-7357.4,5818.8],[-7344.6,5811],[-7333.5,5806.6],[-7321.5,5803.1],[-7305.6,5801.1]],medio=[[-7305.6,5801.1],[-7296.8,5801.8],[-7278.6,5803.5],[-7245.4,5809.5],[-7233,5811.4]],curva2=[[-7233,5811.4],[-7230.1,5810.8],[-7227.6,5809.3],[-7225.7,5806.7],[-7224.8,5803],[-7226.6,5788.4],[-7226.3,5780.6],[-7225.3,5773],[-7223.5,5766.1],[-7221.2,5759],[-7218.1,5752.1],[-7213.4,5745.4]]
export const pasarelasCali=[
 ['Avenida Cali · pasarela del Portal de Suba',false,[[-7826,-4806.5,ALTO,1],[-7802,-4801.4,ALTO,1]],[
  ['footway',2.8,plano([S1,[-7836,-4808.6],[-7806.4,-4802.3],[-7790,-4798.8],S2],20),[1,2,3]],
  ['footway',2.4,baja([S1,[-7851,-4811.8],[-7851,-4782.3],[-7897.3,-4782.8]]),[]],
  ['footway',2.4,[...plano([S1,[-7841.8,-4836.3]],8),...baja([[-7841.8,-4836.3],[-7839.7,-4871.8],[-7843.6,-4872.1],[-7843.6,-4832.5]]).slice(1)],[]],
  ['footway',2.4,baja([S2,[-7779.2,-4785.5],[-7775,-4785],[-7774.9,-4809.4],[-7769.4,-4808.7],[-7769.4,-4783.2]]),[]]]],
 ['Avenida Cali · pasarela de la Calle 17',false,[[-7289,5802.5,ALTO,1],[-7266,5805.8,ALTO,1],[-7253,5808.1,ALTO,1]],[
  ['footway',2.8,plano(medio,40),[1,2,3]],['footway',2.8,baja([...curva].reverse()),[]],['footway',2.8,baja(curva2),[]]]],
 ['Avenida Cali · pasarela del Tintal',false,[[-8221.5,8428,ALTO,1],[-8209,8432.8,ALTO,1]],[
  ['footway',3.2,plano([[-8237.4,8422.1],[-8207.2,8433.4],[-8184.5,8441.9]],40),[0,1,2]],
  ['footway',3.2,baja([[-8237.4,8422.1],[-8287.2,8391.8]]),[]],['footway',3.2,baja([[-8184.5,8441.9],[-8161.4,8466.2],[-8144,8484.5]]),[]]]]
]
// OSM trae esos pasos también como sendero a ras: se quita lo que queda debajo.
export const sobraSendero=[[[-7897.3,-4782.8],[-7851,-4782.3],[-7851,-4811.8],S1,S2,[-7779.2,-4785.5]],[S1,[-7841.8,-4836.3],[-7839.7,-4871.8]],[[-7775,-4785],[-7774.9,-4809.4]],[[-7769.4,-4808.7],[-7769.4,-4783.2]],[...curva,...medio,...curva2],[[-8287.2,8391.8],[-8237.4,8422.1],[-8184.5,8441.9],[-8161.4,8466.2]]]
// Barandas: [desde s, hasta s, o al comienzo, o al final, color]. Las del humedal Juan Amarillo son amarillas, de dos tubos.
export const barandas=[[3722,3812,-18.4,-18.4,'#d99a1c'],[3722,3800,18.4,18.4,'#d99a1c'],[3736,3801,-1.15,-2.1,'#d99a1c'],[3736,3801,1.2,2.2,'#d99a1c']]
// Tres torres nuevas entre el Tunjuelito y la Carrera 80: [id, pisos, esquinas en (s, o)]. En la aérea se ven terminadas; en la calle, feb 2025.
export const torres=[[990130001,20,[[21322,23],[21376,23],[21376,39],[21322,39]]],[990130002,20,[[21382,25],[21433,36],[21429,52],[21378,41]]],[990130003,20,[[21438,42],[21476,74],[21465,87],[21427,55]]]]
