// Lo escribe source/calle34/construir.mjs: no editar aquí. Puestos de la Calle 34 en la Séptima, la Trece y la Caracas,
// donde hay sombrillas en las fotos de 2024 a 2026; el sitio exacto es supuesto.
const {PI}=Math
export const puestos34=[[1245,6216.2,1],[1236,6215.6,1],[1284,6205.6,0],[1420,6202.6,0],[1427,6201.4,0],[1130,6198.6,0],[1146,6210.6,1]]
 .map(([x,z,sur],i)=>({x,z,fija:sur?PI:0,cat:i%3===2?'parque':'comercial',peso:4}))
