export const medidas = { ancho: 4.1, fondo: 17.5, alto: 3.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc3cbcf, NARANJA = 0xdf9a2b, AMARILLO = 0xd9a032;
  const TEJA = 0x8f8c84, TEJA2 = 0x77746d, OSCURO = 0x23272b, LADRILLO = 0x95604a;
  const NEGRO = 0x17171a, PLATA = 0xa9abad, MADERA = 0x4b4038;
  const VID = 0x2b3338, ZOCALO = 0x8a857b;

  // corrugated sheet roof, waves running down the slope (along x)
  function cubierta(xa, ya, xb, yb, z0, z1){
    const n = Math.round((z1 - z0) / 0.26), d = (z1 - z0) / n, h = 0.05;
    for (let i = 0; i < n; i++){
      const a = z0 + i * d, m = a + d / 2, b = a + d;
      cuad([xa, ya, a], [xb, yb, a], [xb, yb + h, m], [xa, ya + h, m], 'concreto', TEJA);
      cuad([xa, ya + h, m], [xb, yb + h, m], [xb, yb, b], [xa, ya, b], 'concreto', TEJA2);
    }
  }

  // ---------- 1. Front volume: orange street wall and lean-to roof ----------
  caja(0, 4.1, 0, 2.45, 0, 0.15, 'liso', NARANJA);
  for (const z of [0, 0.15])
    cuad([0, 2.45, z], [4.1, 2.45, z], [4.1, 3.0, z], [0, 2.5, z], 'liso', NARANJA);
  pano('der', 0, 0.15, 2.45, 3.0, 4.1, 'liso', NARANJA);
  caja(0.3, 4.0, 0, 2.45, 0.15, 6, 'liso', BLANCO);
  pano('izq', 0.15, 6, 2.45, 2.54, 0.3, 'liso', BLANCO);
  pano('der', 0.15, 6, 0, 2.98, 4.02, 'ladrillo', LADRILLO);
  cubierta(0, 2.5, 4.1, 3.0, -0.14, 6);
  // shaded roof edge, corner post and stained base
  cuad([0, 2.42, -0.03], [4.1, 2.92, -0.03], [4.1, 3.0, -0.03], [0, 2.5, -0.03], 'liso', 0x5d5a54);
  caja(0, 0.1, 0, 2.45, -0.06, 0, 'concreto', 0x77736a);
  caja(0.1, 4.1, 0, 0.2, -0.04, 0, 'concreto', ZOCALO);

  // ---------- CRESPO graffiti: silver letters with black outline ----------
  const letras = [
    [[1, 0.85, 0.7, 1], [0.7, 1, 0.1, 0.85], [0.1, 0.85, 0, 0.2], [0, 0.2, 0.4, 0], [0.4, 0, 1, 0.15]],
    [[0, 0, 0, 1], [0, 1, 0.9, 0.9], [0.9, 0.9, 0.9, 0.6], [0.9, 0.6, 0.1, 0.45], [0.3, 0.45, 1, 0]],
    [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0.5, 0.8, 0.52], [0, 0, 1, 0]],
    [[1, 0.95, 0.1, 0.95], [0.1, 0.95, 0.1, 0.58], [0.1, 0.58, 0.95, 0.45], [0.95, 0.45, 0.9, 0.05], [0.9, 0.05, 0, 0.03]],
    [[0, 0, 0, 1], [0, 1, 0.9, 0.95], [0.9, 0.95, 0.9, 0.5], [0.9, 0.5, 0, 0.42]],
    [[0, 0.1, 0, 0.9], [0, 0.9, 0.9, 1], [0.9, 1, 1, 0.1], [1, 0.1, 0, 0.05]]
  ];
  function trazo(xa, ya, xb, yb, g, z, color){
    const l = Math.sqrt((xb - xa) * (xb - xa) + (yb - ya) * (yb - ya));
    const ux = (xb - xa) / l * g, uy = (yb - ya) / l * g;
    const ax = xa - ux, ay = ya - uy, bx = xb + ux, by = yb + uy;
    cuad([ax + uy, ay - ux, z], [bx + uy, by - ux, z], [bx - uy, by + ux, z], [ax - uy, ay + ux, z], 'liso', color);
  }
  letras.forEach((segs, i) => {
    const X = (u, v) => 0.34 + i * 0.6 + u * 0.42 + v * 0.07;
    const Y = (v) => 0.5 + i * 0.05 + v * 1.55;
    for (const [u0, v0, u1, v1] of segs){
      trazo(X(u0, v0), Y(v0), X(u1, v1), Y(v1), 0.145, -0.012, NEGRO);
      trazo(X(u0, v0), Y(v0), X(u1, v1), Y(v1), 0.08, -0.024, PLATA);
    }
  });

  // ---------- 2. Middle volume: taller, gabled, ridge running to the back ----------
  caja(0.3, 4.0, 0, 2.6, 6, 13.5, 'liso', BLANCO);
  for (const z of [6, 13.5]){
    cuad([0.3, 2.6, z], [2.6, 2.6, z], [2.6, 3.9, z], [0.3, 2.84, z], 'liso', 0x6d6b67);
    cuad([2.6, 2.6, z], [4.0, 2.6, z], [4.0, 3.34, z], [2.6, 3.9, z], 'liso', 0x6d6b67);
  }
  pano('izq', 6, 13.5, 2.6, 2.84, 0.3, 'liso', BLANCO);
  pano('der', 6, 13.5, 0, 3.34, 4.02, 'ladrillo', LADRILLO);
  cubierta(0, 2.7, 2.6, 3.9, 5.75, 13.7);
  cubierta(2.6, 3.9, 4.1, 3.3, 5.75, 13.7);
  // dark gable opening above the front roof, read as a glazed clerestory
  ventana('frente', 1.7, 3.6, 3.03, 3.4, 6, {vidrio: VID, marco: MADERA, grosor: 0.05, nx: 4});
  // timber verge boards
  cuad([0, 2.6, 5.74], [2.6, 3.8, 5.74], [2.6, 3.9, 5.74], [0, 2.7, 5.74], 'liso', MADERA);
  cuad([2.6, 3.8, 5.74], [4.1, 3.2, 5.74], [4.1, 3.3, 5.74], [2.6, 3.9, 5.74], 'liso', MADERA);

  // ---------- 3. Rear volume with yellow fascia ----------
  caja(0.3, 4.0, 0, 2.9, 13.5, 17.4, 'liso', BLANCO);
  pano('der', 13.5, 17.4, 0, 2.95, 4.02, 'ladrillo', LADRILLO);
  caja(0.05, 0.3, 2.35, 2.9, 13.7, 17.4, 'liso', AMARILLO);
  cubierta(0, 2.9, 4.1, 3.04, 13.7, 17.5);

  // ---------- Left side: windows and doors facing the yard ----------
  const m = {vidrio: VID, marco: 0xe2e4e2, grosor: 0.06};
  ventana('izq', 0.7, 2.1, 1.05, 2.1, 0.3, {...m, nx: 3});
  ventana('izq', 3.2, 4.1, 1.35, 2.05, 0.3, {...m, nx: 2});
  caja(0.25, 0.3, 0, 2.1, 4.75, 5.6, 'metal', 0x59636a);
  // wide dark doorway with frame and canopy
  pano('izq', 8.6, 10.4, 0, 2.2, 0.285, 'liso', OSCURO);
  caja(0.22, 0.3, 0, 2.3, 8.5, 8.6, 'liso', MADERA);
  caja(0.22, 0.3, 0, 2.3, 10.4, 10.5, 'liso', MADERA);
  caja(0.02, 0.3, 2.3, 2.38, 8.3, 10.7, 'liso', MADERA);
  ventana('izq', 6.7, 7.7, 1.0, 2.0, 0.3, {...m, nx: 2});
  ventana('izq', 11.5, 12.2, 1.0, 2.1, 0.3, m);
  ventana('izq', 13.9, 15.4, 0.95, 2.1, 0.3, {...m, nx: 3});
  caja(0.25, 0.3, 0, 2.1, 16.1, 17.0, 'metal', 0x59636a);
  // grey base course between the doors
  for (const [a, b] of [[0.15, 4.75], [5.6, 8.5], [10.5, 16.1], [17.0, 17.4]])
    caja(0.26, 0.3, 0, 0.3, a, b, 'concreto', ZOCALO);

  // ---------- Back ----------
  ventana('fondo', 0.9, 2.0, 1.1, 2.0, 17.4, {...m, nx: 2, saliente: 0.05});
  caja(2.6, 3.5, 0, 2.1, 17.4, 17.45, 'metal', 0x59636a);
}
