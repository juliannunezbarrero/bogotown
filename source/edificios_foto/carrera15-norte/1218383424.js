export const medidas = { ancho: 16.2, fondo: 13.2, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OCRE = 0xc98b50, OCRE2 = 0xbd7f47, MADERA = 0x3b2a22, MARCO = 0xe2dacb;
  const VID = 0x2b3136, LADR = 0x8a5644, BASE = 0x8f6f58;
  const TEJAS = [0xb08c70, 0xa27c62, 0xbb9a7e, 0x98715a, 0xab8468];
  const ROJAS = [0x9c4f42, 0x8c4438, 0xa65a4a];

  // One row of barrel tiles from the eave (p) to the top (q); w = half-width vector
  function fila(p, q, w, paso, k, cols, alto){
    const dx = q[0]-p[0], dy = q[1]-p[1], dz = q[2]-p[2];
    const L = Math.sqrt(dx*dx + dy*dy + dz*dz);
    if (L < 0.12) return;
    const n = Math.max(1, Math.round(L / paso));
    for (let i = 0; i < n; i++){
      const t0 = i/n, t1 = (i+1)/n;
      const a = [p[0]+dx*t0, p[1]+dy*t0, p[2]+dz*t0];
      const b = [p[0]+dx*t1, p[1]+dy*t1, p[2]+dz*t1];
      const c = cols[(k*7 + i*3 + ((k*i) % 4)) % cols.length];
      const am = [a[0], a[1]+alto, a[2]], bm = [b[0], b[1]+alto*0.65, b[2]];
      cuad([a[0]-w[0], a[1]-w[1], a[2]-w[2]], am, bm, [b[0]-w[0], b[1]-w[1], b[2]-w[2]], 'liso', c);
      cuad(am, [a[0]+w[0], a[1]+w[1], a[2]+w[2]], [b[0]+w[0], b[1]+w[1], b[2]+w[2]], bm, 'liso', c);
    }
  }

  // ---------- LEFT WING (one storey) ----------
  caja(0, 5, 0, 3.05, 0, 13, 'liso', OCRE);
  const RZ = 6.4, RY = 4.0;
  inclinado(0, 5, 3.08, -0.2, RY, RZ, 'liso', BASE);
  inclinado(0, 5, RY, RZ, 3.08, 13.1, 'liso', BASE);
  cuad([0.02,3.0,0], [0.02,3.0,13], [0.02,3.08,13], [0.02,RY-0.02,RZ], 'liso', OCRE);
  cuad([0.02,3.0,0], [0.02,3.1,0], [0.02,RY-0.02,RZ], [0.02,3.0,RZ], 'liso', OCRE);
  caja(0, 5, 2.98, 3.07, -0.16, 0, 'liso', MADERA);
  for (let i = 0; i < 20; i++){
    const x = 0.125 + i*0.25;
    fila([x,3.08,-0.2], [x,RY,RZ], [0.11,0,0], 0.8, i, TEJAS, 0.09);
    fila([x,3.08,13.1], [x,RY,RZ], [0.11,0,0], 2.4, i+3, TEJAS, 0.09);
  }
  fila([0.02,RY+0.03,RZ], [5,RY+0.03,RZ], [0,0,0.16], 0.5, 2, TEJAS, 0.1);

  // Left wing windows
  caja(0.12, 2.35, 0.5, 0.58, -0.09, 0, 'liso', MARCO);
  ventana('frente', 0.17, 1.28, 0.58, 2.22, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 2, grosor: 0.08});
  ventana('frente', 1.28, 2.3, 0.58, 2.22, 0, {vidrio: VID, marco: MARCO, grosor: 0.08});
  caja(0.2, 2.27, 2.06, 2.2, -0.1, 0, 'metal', 0x2d2623);
  caja(2.45, 4.98, 0.5, 0.58, -0.09, 0, 'liso', MARCO);
  ventana('frente', 2.48, 4.95, 0.58, 2.25, 0, {vidrio: VID, marco: MARCO, grosor: 0.08});
  caja(2.56, 4.87, 2.06, 2.2, -0.1, 0, 'metal', 0x2d2623);
  aviso('frente', 2.8, 4.1, 0.95, 1.65, -0.05, 'Halal', {fondo: VID, tinta: 0xd8d8d4});
  // Ventilation grilles under the first window
  for (const x of [0.3, 0.95]){
    caja(x, x+0.42, 0.24, 0.37, -0.02, 0, 'liso', 0x4a372b);
    pano('frente', x+0.2, x+0.22, 0.24, 0.37, -0.025, 'liso', OCRE2);
  }

  // Kitchen exhaust duct
  caja(3.7, 4.1, 3.3, 4.55, 2.6, 3.0, 'metal', 0xaab2b8);
  caja(3.6, 4.2, 4.0, 4.1, 2.5, 3.1, 'metal', 0x8b9398);
  caja(3.75, 4.15, 4.5, 4.85, 2.3, 3.0, 'metal', 0xb9c2c8);
  pano('frente', 3.8, 4.1, 4.55, 4.8, 2.29, 'liso', 0x33383c);

  // ---------- CENTRAL VOLUME ----------
  caja(5, 12.6, 0, 3.1, 0.6, 8, 'liso', OCRE);
  caja(5, 7.5, 0, 3.1, 0, 0.6, 'liso', OCRE);
  caja(9.2, 12.6, 0, 3.1, 0, 0.6, 'liso', OCRE);
  caja(7.5, 9.2, 2.15, 3.1, 0, 0.6, 'liso', OCRE);
  pano('frente', 7.5, 9.2, 2.15, 2.2, -0.01, 'liso', MADERA);
  caja(5, 9.9, 3.1, 4.45, 0, 8, 'liso', OCRE);
  for (const z of [0, 8]){
    cuad([9.9,3.1,z], [12.6,3.1,z], [12.6,3.13,z], [9.9,4.47,z], 'liso', OCRE);
  }
  cuad([4.6,4.45,7.99], [7.9,4.45,7.99], [7.9,5.48,7.99], [4.6,4.5,7.99], 'liso', OCRE);

  // Hipped roof: peak at (7.9, 5.5, 2.3), ridge running to the back
  const PX = 7.9, PY = 5.5, PZ = 2.3, EY = 4.5, EZ = -0.35;
  const AX = 4.5, BX = 9.9, DX = 13, DY = 2.95, FZ = 8;
  cuad([AX,EY,EZ], [BX,EY,EZ], [PX,PY,PZ], [PX-0.01,PY,PZ], 'liso', BASE);
  cuad([AX,EY,EZ], [PX,PY,PZ], [PX,PY,FZ], [AX,EY,FZ], 'liso', BASE);
  cuad([BX,EY,EZ], [DX,DY,EZ], [DX,DY,PZ], [PX,PY,PZ], 'liso', BASE);
  cuad([PX,PY,PZ], [DX,DY,PZ], [DX,DY,FZ], [PX,PY,FZ], 'liso', BASE);
  for (let i = 0; i < 21; i++){
    const x = AX + 0.2 + i*0.25;
    const t = x < PX ? (x-AX)/(PX-AX) : (BX-x)/(BX-PX);
    if (t > 0.03) fila([x,EY,EZ], [x,EY+(PY-EY)*t,EZ+(PZ-EZ)*t], [0.11,0,0], 0.5, i, TEJAS, 0.09);
  }
  for (let i = 0; i < 33; i++){
    const z = EZ + 0.125 + i*0.25;
    const f = z < PZ ? (PZ-z)/(PZ-EZ) : 0;
    const xd = PX + (BX-PX)*f, xi = PX - (PX-AX)*f;
    fila([DX,DY,z], [xd,PY-0.5*(xd-PX),z], [0,0,0.11], 0.6, i, TEJAS, 0.09);
    fila([AX,EY,z], [xi,PY-(PX-xi)/(PX-AX),z], [0,0,0.11], 0.65, i+2, TEJAS, 0.09);
  }
  // Ridge and hip caps
  fila([PX,PY+0.03,PZ], [PX,PY+0.03,FZ], [0.16,0,0], 0.45, 1, TEJAS, 0.11);
  fila([AX,EY+0.03,EZ], [PX,PY+0.03,PZ], [0.09,0,-0.12], 0.45, 2, TEJAS, 0.11);
  fila([BX,EY+0.03,EZ], [PX,PY+0.03,PZ], [0.12,0,0.09], 0.45, 3, TEJAS, 0.11);
  // Eaves, fascias and rafter ends
  caja(AX, BX, 4.38, 4.46, -0.33, 0, 'liso', MADERA);
  caja(AX, 5, 4.38, 4.46, 0, FZ, 'liso', MADERA);
  for (let i = 0; i < 9; i++) caja(5.05+i*0.58, 5.14+i*0.58, 4.27, 4.39, -0.28, 0, 'liso', MADERA);
  cuad([BX,EY,EZ], [DX,DY,EZ], [DX,DY-0.16,EZ], [BX,EY-0.16,EZ], 'liso', MADERA);
  cuad([BX,EY-0.12,EZ], [DX,DY-0.12,EZ], [DX,DY-0.12,0.02], [BX,EY-0.12,0.02], 'liso', MADERA);
  cuad([DX,DY,EZ], [DX,DY,FZ], [DX,DY-0.12,FZ], [DX,DY-0.12,EZ], 'liso', MADERA);

  // Main sign: dark frame and wooden panel
  caja(5.1, 7.1, 3.05, 4.1, -0.1, 0, 'liso', 0x2c211c);
  pano('frente', 5.18, 7.02, 3.13, 4.02, -0.11, 'liso', 0xa87c55);
  aviso('frente', 5.25, 6.95, 3.36, 3.97, -0.12, 'Halal', {fondo: 0xa87c55, tinta: 0x1d1816});
  aviso('frente', 5.55, 6.9, 3.17, 3.34, -0.12, 'CARNES Y RESTAURANTE', {fondo: 0xa87c55, tinta: 0x33241c});

  // Small upper window with bars
  ventana('frente', 8.3, 8.95, 3.4, 4.13, 0, {vidrio: 0x66757c, marco: 0xa9743f, nx: 4, ny: 3, grosor: 0.06});

  // Recessed entrance
  caja(7.5, 9.2, 0, 0.14, -0.3, 0.6, 'ladrillo', LADR);
  ventana('frente', 7.55, 9.15, 0.14, 2.13, 0.6, {vidrio: 0x1d2226, marco: 0x2a2523, nx: 4, ny: 2, grosor: 0.08});
  caja(8.32, 8.38, 0.14, 2.13, 0.5, 0.6, 'metal', 0x2a2523);
  // Tiled canopy over the entrance
  inclinado(7.2, 9.4, 2.36, -0.8, 2.82, 0, 'liso', 0x7d3e34);
  for (let i = 0; i < 10; i++){
    const x = 7.31 + i*0.22;
    fila([x,2.36,-0.8], [x,2.82,0], [0.1,0,0], 0.32, i, ROJAS, 0.07);
  }
  caja(7.2, 9.4, 2.26, 2.36, -0.8, -0.72, 'liso', MARCO);
  for (const x of [7.22, 9.3]){
    caja(x, x+0.08, 2.26, 2.34, -0.76, 0, 'liso', MADERA);
    cuad([x+0.04,2.3,-0.78], [x+0.04,2.3,0], [x+0.04,2.81,0], [x+0.04,2.37,-0.78], 'liso', OCRE2);
  }

  // Large right window
  caja(9.5, 12.4, 0.5, 0.58, -0.09, 0, 'liso', MARCO);
  ventana('frente', 9.55, 12.36, 0.58, 2.32, 0, {vidrio: VID, marco: MARCO, nx: 3, grosor: 0.08});
  caja(9.63, 12.28, 2.12, 2.26, -0.1, 0, 'metal', 0x2d2623);
  aviso('frente', 9.75, 10.95, 1.15, 1.8, -0.07, 'Halal', {fondo: VID, tinta: 0xd8d8d4});
  aviso('frente', 10.0, 11.75, 0.85, 1.08, -0.07, 'RESTAURANTE', {fondo: VID, tinta: 0xc9c9c4});
  // Street plate
  caja(11.95, 12.38, 2.46, 2.68, -0.03, 0, 'metal', 0x1f4a3e);

  // Brick planter and plinth
  caja(4.9, 7.2, 0, 0.42, -0.5, 0, 'ladrillo', LADR);
  techo(4.98, 7.12, -0.42, 0, 0.43, 'liso', 0x4b5a30);
  caja(0, 4.9, 0, 0.12, -0.06, 0, 'concreto', 0x8e7a68);
  caja(9.2, 12.6, 0, 0.12, -0.06, 0, 'concreto', 0x8e7a68);

  // ---------- RIGHT ENCLOSED TERRACE ----------
  const TX = 16.05, TZ = 7.5;
  caja(12.6, TX, 0, 1.12, 0, TZ, 'liso', OCRE2);
  caja(12.6, TX-0.08, 1.12, 2.15, 0.08, TZ, 'liso', 0x40332c);
  for (const z of [0, TZ]){
    cuad([12.6,2.13,z], [TX,2.13,z], [TX,2.24,z], [12.6,2.84,z], 'liso', OCRE);
  }
  pano('der', 0, TZ, 2.12, 2.26, TX, 'liso', MADERA);
  const post = [12.6, 13.78, 14.96, TX];
  for (let i = 0; i < 3; i++){
    ventana('frente', post[i]+0.06, post[i+1]-0.04, 1.14, 2.12, 0.08, {vidrio: 0x5e6264, marco: 0x4a2f28, nx: 5, grosor: 0.05});
  }
  for (const x of [12.62, 13.73, 14.91, TX-0.1]) caja(x, x+0.1, 1.12, 2.2, -0.03, 0.1, 'liso', 0x4a2f28);
  caja(12.6, TX, 1.08, 1.16, -0.05, 0.1, 'liso', 0x4a2f28);
  caja(12.6, TX, 2.08, 2.17, -0.03, 0.1, 'liso', 0x4a2f28);
  for (let i = 0; i < 5; i++){
    const z = i*1.5;
    ventana('der', z+0.1, z+1.45, 1.14, 2.12, TX-0.08, {vidrio: 0x5e6264, marco: 0x4a2f28, nx: 4, grosor: 0.05});
    caja(TX-0.1, TX+0.03, 1.12, 2.2, z, z+0.1, 'liso', 0x4a2f28);
  }
  caja(TX-0.1, TX+0.04, 1.08, 1.16, 0, TZ, 'liso', 0x4a2f28);
  // Light corrugated sheet roof
  const y0 = 2.88, y1 = 2.24, zA = -0.3;
  cuad([12.6,y0,zA], [16.18,y1,zA], [16.18,y1,TZ], [12.6,y0,TZ], 'metal', 0xb9bab6);
  cuad([12.6,y0,zA], [16.18,y1,zA], [16.18,y1-0.08,zA], [12.6,y0-0.08,zA], 'metal', 0x4b4a4a);
  cuad([16.18,y1,zA], [16.18,y1,TZ], [16.18,y1-0.07,TZ], [16.18,y1-0.07,zA], 'metal', 0xd2d2cd);
  for (let i = 0; i < 25; i++){
    const z = zA + 0.15 + i*0.31;
    fila([16.18,y1,z], [12.6,y0,z], [0,0,0.06], 4, i, [0xc9cac6, 0xb4b5b1], 0.035);
  }

  // ---------- REAR SECOND-STOREY VOLUME ----------
  const VX0 = 7.5, VX1 = 12.4, VZ0 = 7, VZ1 = 13;
  caja(VX0, VX1, 0, 5.4, VZ0, VZ1, 'liso', OCRE);
  for (const z of [VZ0, VZ1]){
    cuad([VX0,5.4,z], [VX1,5.4,z], [VX1,5.46,z], [VX0,5.84,z], 'liso', OCRE);
  }
  pano('izq', VZ0, VZ1, 5.4, 5.84, VX0, 'liso', OCRE);
  cuad([7.3,5.86,6.8], [12.7,5.44,6.8], [12.7,5.44,13.15], [7.3,5.86,13.15], 'liso', BASE);
  cuad([7.3,5.86,6.8], [12.7,5.44,6.8], [12.7,5.32,6.8], [7.3,5.74,6.8], 'liso', MADERA);
  cuad([12.7,5.44,6.8], [12.7,5.44,13.15], [12.7,5.32,13.15], [12.7,5.32,6.8], 'liso', MADERA);
  for (let i = 0; i < 25; i++){
    const z = 6.93 + i*0.25;
    fila([12.7,5.44,z], [7.3,5.86,z], [0,0,0.11], 1.1, i, TEJAS, 0.09);
  }
  ventana('der', 8.6, 11.4, 4.05, 5.05, VX1, {vidrio: 0x39434a, marco: 0x5a4334, nx: 4, grosor: 0.08});
  ventana('fondo', 8.4, 9.8, 3.9, 5.0, VZ1, {vidrio: 0x39434a, marco: MARCO, nx: 2});
  ventana('fondo', 10.4, 11.8, 3.9, 5.0, VZ1, {vidrio: 0x39434a, marco: MARCO, nx: 2});
  ventana('fondo', 8.4, 9.8, 1.0, 2.2, VZ1, {vidrio: 0x39434a, marco: MARCO, nx: 2});
  caja(10.6, 11.5, 0, 2.1, VZ1, VZ1+0.05, 'metal', 0x4a3a30);

  // Rear low infill between the left wing and the two-storey volume
  caja(5, VX0, 0, 3.05, 8, 13, 'concreto', 0xb58a62);
  ventana('fondo', 5.6, 6.9, 1.1, 2.2, 13, {vidrio: 0x39434a, marco: MARCO, nx: 2});
  ventana('fondo', 1.6, 3.2, 1.1, 2.2, 13, {vidrio: 0x39434a, marco: MARCO, nx: 2});

  // Low tiled annex at the back right
  caja(VX1, 15.6, 0, 2.5, TZ, 13, 'liso', OCRE);
  for (const z of [TZ, 13]){
    cuad([VX1,2.5,z], [15.6,2.5,z], [15.6,2.54,z], [VX1,3.4,z], 'liso', OCRE);
  }
  cuad([VX1,3.45,TZ-0.05], [15.9,2.48,TZ-0.05], [15.9,2.48,13.1], [VX1,3.45,13.1], 'liso', BASE);
  for (let i = 0; i < 22; i++){
    const z = 7.6 + i*0.25;
    fila([15.9,2.48,z], [VX1,3.45,z], [0,0,0.11], 0.9, i, TEJAS, 0.09);
  }
  ventana('der', 8.2, 9.8, 0.95, 2.1, 15.6, {vidrio: VID, marco: MARCO, nx: 2});
  caja(15.6, 15.65, 0, 2.1, 10.3, 11.2, 'metal', 0x4a3a30);
  ventana('der', 11.6, 12.7, 0.95, 2.1, 15.6, {vidrio: VID, marco: MARCO, nx: 2});
}
