// Posturas de quien lanza y de quien espera su turno, hueso por hueso. Sirven para el jugador y para el rival: comparten esqueleto.
const {sin,abs,min,max,exp,PI}=Math
const HUESOS=['Hips','Spine','Chest','Neck','Head','UpperArm_L','LowerArm_L','UpperArm_R','LowerArm_R','Hand_R','UpperLeg_L','LowerLeg_L','Foot_L','UpperLeg_R','LowerLeg_R','Foot_R']
// figura: la raíz con los huesos adentro. null si todavía no están.
export function cuerpoDe(T,figura){
 const h={};for(const n of HUESOS)h[n]=figura.getObjectByName(n)
 if(!h.Hips||!h.UpperArm_R||!h.Hand_R)return null
 const y=h.Hips.position.y,giros=HUESOS.map(n=>h[n]?.quaternion.clone()),vira=new T.Quaternion(),Y=new T.Vector3(0,1,0)
 const r=(n,x,y=0,z=0)=>h[n]?.rotation.set(x,y,z,'XZY')
 let planta=0
 return {
  figura,brazo:0,
  mano(o){figura.updateMatrixWorld(true);return h.Hand_R.getWorldPosition(o)},
  // Deja los huesos como estaban.
  soltar(){h.Hips.position.y=y;HUESOS.forEach((n,i)=>{if(giros[i])h[n].quaternion.copy(giros[i])});planta=0;this.brazo=0},
  // Lanzador: pie izquierdo adelante, rodillas flojas, tronco inclinado y la vista en la caja.
  // meta: ángulo del brazo; directo: seguirlo sin suavizar; firme: 1 en posición, menos al descansar.
  lanzar(dt,meta,directo,vivo,firme){
   const brazo=this.brazo=directo?meta:this.brazo+(meta-this.brazo)*(1-exp(-dt*9))
   planta+=(firme-planta)*(1-exp(-dt*6))
   // El tronco acompaña: se recoge al llevar el brazo atrás y se levanta al soltar.
   const k=planta,va=max(-1,min(1,brazo)),resp=.012*sin(vivo*1.7),flex=k*(.8+.45*max(0,va))
   h.Hips.position.y=y-.045*flex;r('Hips',.06*k,-.34*k-.10*va)
   r('Spine',k*(.17+.13*va)+resp,-.10*va);r('Chest',k*(.10+.06*va),-.16*va)
   r('Neck',-.10*k,.12*k+.16*va);r('Head',-.10*k-.12*va,.10*k+.14*va)
   r('UpperLeg_L',-.50*flex,0,.03);r('LowerLeg_L',.42*flex);r('Foot_L',.02*flex,.06)
   r('UpperLeg_R',.14*flex,0,-.05);r('LowerLeg_R',.34*flex);r('Foot_R',-.34*flex,-.25*k)
   r('UpperArm_L',-.30*k+.25*va,0,-.66);r('LowerArm_L',-.50*k,0,-.12)
   // El brazo cuelga suelto y el codo se dobla apenas; así se ve el péndulo.
   r('UpperArm_R',brazo-.06*k,0,.45)
   // Va y viene en línea con la caja aunque el cuerpo esté de medio lado.
   h.UpperArm_R.quaternion.premultiply(vira.setFromAxisAngle(Y,.34*k+.36*va+.10))
   r('LowerArm_R',-.10-.16*max(0,-va));r('Hand_R',0,0,.10)
  },
  // Caminar: paso en radianes.
  andar(paso){
   const s=sin(paso);planta=0;this.brazo=0
   h.Hips.position.y=y-.02+.022*abs(sin(paso+PI/2));r('Hips',.03,.06*s);r('Spine',.05);r('Chest',.02,-.12*s);r('Neck',0);r('Head',0,.06*s)
   for(const [l,k] of [['L',1],['R',-1]]){const a=k*s,flota=max(0,k*sin(paso+PI/2))
    r('UpperLeg_'+l,-.46*a-.12*flota,0,k*.03);r('LowerLeg_'+l,.12+.75*flota);r('Foot_'+l,.1*a,k*.08)
    r('UpperArm_'+l,.42*a,0,-k*.62);r('LowerArm_'+l,-.28)}
  },
  // Esperar de pie. fiesta 0..1: brazos arriba y saltitos; giro: hacia dónde mira la cabeza.
  esperar(vivo,fiesta=0,giro=0){
   const b=abs(sin(vivo*8))*fiesta,w=.03*sin(vivo*.6),resp=.014*sin(vivo*1.6);planta=0;this.brazo=0
   h.Hips.position.y=y-.008+.06*b;r('Hips',0,0,w);r('Spine',.02+resp,0,-w);r('Chest',resp-.06*fiesta);r('Neck',0,giro*.35);r('Head',.03-.16*fiesta,giro*.65)
   for(const [l,k] of [['L',1],['R',-1]]){
    r('UpperLeg_'+l,-.10*b,0,k*.05-w);r('LowerLeg_'+l,.16*b);r('Foot_'+l,-.06*b,k*.14)
    r('UpperArm_'+l,.03*sin(vivo*.9+k)-.15*fiesta,0,k*(-.60+(2.15+.12*sin(vivo*10+k))*fiesta));r('LowerArm_'+l,-.14-.12*fiesta)}
  }
 }
}
