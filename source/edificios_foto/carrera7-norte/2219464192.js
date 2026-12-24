export const medidas = { ancho: 22.6, fondo: 12.1, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcdbd8e, CREMA2 = 0xd9cfae, VERDE = 0x24483c, TEJA = 0xb0694a, TEJA2 = 0x8a4c36;
  const LAD = 0xa35f45, BLANCO = 0xe9e7df, VID = 0x51626a, OSC = 0x2a2725;

  // ---------- patio slab (ties everything together) ----------
  caja(0.2, 14.7, 0, 0.06, 3.75, 7.4, 'concreto', 0x8d8a82);
  caja(2.95, 20.4, 0, 0.06, 7.4, 11.95, 'concreto', 0x8d8a82);
  caja(14.7, 18.95, 0, 0.06, 0.7, 7.4, 'concreto', 0x8d8a82);

  // ---------- helpers ----------
  // wall between two plan points; thickness grows towards the inside of the lot
  function muro(ax, az, bx, bz, t, y0, y1, mat, col){
    const dx = bx - ax, dz = bz - az, L = Math.sqrt(dx*dx + dz*dz);
    const nx = -dz / L * t, nz = dx / L * t;
    cuad([ax,y0,az],[bx,y0,bz],[bx,y1,bz],[ax,y1,az], mat, col);
    cuad([ax+nx,y0,az+nz],[bx+nx,y0,bz+nz],[bx+nx,y1,bz+nz],[ax+nx,y1,az+nz], mat, col);
    cuad([ax,y1,az],[bx,y1,bz],[bx+nx,y1,bz+nz],[ax+nx,y1,az+nz], mat, col);
    cuad([ax,y0,az],[ax+nx,y0,az+nz],[ax+nx,y1,az+nz],[ax,y1,az], mat, col);
    cuad([bx,y0,bz],[bx+nx,y0,bz+nz],[bx+nx,y1,bz+nz],[bx,y1,bz], mat, col);
  }
  // green picket panel, centred in a wall 0.24 thick
  function rejas(ax, az, bx, bz, y0, y1){
    const dx = bx - ax, dz = bz - az, L = Math.sqrt(dx*dx + dz*dz);
    const ux = dx / L, uz = dz / L, ox = -uz * 0.12, oz = ux * 0.12;
    const n = Math.max(2, Math.round(L / 0.19));
    for (let i = 0; i < n; i++){
      const s = (i + 0.5) * L / n;
      const x = ax + ux*s + ox, z = az + uz*s + oz;
      caja(x-0.03, x+0.03, y0, y1, z-0.03, z+0.03, 'metal', VERDE);
    }
    const rx = -uz * 0.1, rz = ux * 0.1;
    muro(ax+rx, az+rz, bx+rx, bz+rz, 0.04, y0+0.14, y0+0.2, 'metal', VERDE);
    muro(ax+rx, az+rz, bx+rx, bz+rz, 0.04, y1-0.24, y1-0.18, 'metal', VERDE);
  }
  // low wall + pickets + flared haunches at the pillars
  function tramo(ax, az, bx, bz, h){
    muro(ax, az, bx, bz, 0.24, 0, h, 'concreto', CREMA);
    rejas(ax, az, bx, bz, h, 2.42);
    const dx = bx - ax, dz = bz - az, L = Math.sqrt(dx*dx + dz*dz);
    const ux = dx / L, uz = dz / L;
    const pasos = [[0.16, 0.34], [0.3, 0.2], [0.48, 0.09]];
    for (const [w, a] of pasos){
      muro(ax, az, ax+ux*w, az+uz*w, 0.24, h, h+a, 'concreto', CREMA);
      muro(bx-ux*w, bz-uz*w, bx, bz, 0.24, h, h+a, 'concreto', CREMA);
    }
  }
  function pilar(x0, x1, z0, z1){
    caja(x0, x1, 0, 2.5, z0, z1, 'concreto', CREMA);
    caja(x0-0.02, x1+0.02, 2.5, 2.56, z0, z1, 'concreto', 0xb9aa80);
  }
  function trazo(x0, y0, x1, y1, w, z, col){
    cuad([x0,y0-w,z],[x1,y1-w,z],[x1,y1+w,z],[x0,y0+w,z], 'liso', col);
  }

  // ---------- street enclosure, main facade ----------
  pilar(0.14, 0.48, 3.65, 3.97);
  tramo(0.48, 3.68, 5.1, 3.68, 0.95);
  pilar(5.1, 5.45, 3.65, 3.97);
  tramo(5.45, 3.68, 10.5, 3.68, 0.92);
  pilar(10.5, 10.9, 3.65, 3.97);
  // gate, two leaves
  rejas(10.9, 3.68, 12.55, 3.68, 0.05, 2.5);
  rejas(12.65, 3.68, 14.32, 3.68, 0.05, 2.5);
  caja(12.54, 12.66, 0.05, 2.5, 3.76, 3.84, 'metal', VERDE);
  muro(10.9, 3.77, 14.32, 3.77, 0.05, 1.15, 1.25, 'metal', VERDE);
  pilar(14.3, 14.62, 3.65, 3.97);

  // advanced right part (oblique front)
  const zf = x => 0.05 + (x - 14.6) * 0.6 / 4.5;
  tramo(14.64, 3.65, 14.66, 0.4, 0.95);
  pilar(14.64, 14.98, 0.1, 0.42);
  tramo(14.98, zf(14.98), 17.1, zf(17.1), 1.05);
  pilar(17.1, 17.35, 0.42, 0.72);
  tramo(17.35, zf(17.35), 18.5, zf(18.5), 1.05);
  muro(18.5, zf(18.5), 19.05, zf(19.05), 0.3, 0, 2.5, 'concreto', CREMA);
  // clay tile coping at the right end
  for (let i = 0; i < 8; i++){
    const x = 17.36 + i * 0.205;
    caja(x, x+0.18, 2.42, 2.58, zf(x+0.2)+0.02, zf(x)+0.36, 'liso', i % 2 ? TEJA : TEJA2);
  }

  // side and rear enclosure
  muro(19.08, 0.68, 22.45, 11.95, 0.24, 0, 2.5, 'concreto', CREMA);
  muro(22.4, 12.04, 2.85, 12.04, 0.15, 0, 2.4, 'concreto', CREMA);
  muro(2.85, 12.0, 2.85, 7.45, 0.18, 0, 2.4, 'concreto', CREMA);
  tramo(2.85, 7.44, 0.12, 7.5, 0.95);
  tramo(0.12, 7.45, 0.15, 3.95, 0.95);

  // ---------- murals and graffiti on the low wall ----------
  const zg = 3.665;
  pano('frente', 3.3, 5.05, 0.12, 0.88, zg, 'liso', 0x9a625b);
  pano('frente', 5.5, 6.55, 0.12, 0.86, zg, 'liso', 0x9a625b);
  pano('frente', 7.05, 8.15, 0.15, 0.84, zg, 'liso', 0x3a65a5);
  pano('frente', 8.3, 9.65, 0.15, 0.84, zg, 'liso', 0x3a65a5);
  pano('frente', 1.0, 2.9, 0.15, 0.85, zg, 'liso', 0x4b4a48);
  for (let i = 0; i < 6; i++){
    trazo(3.35+i*0.28, i%2 ? 0.75 : 0.25, 3.63+i*0.28, i%2 ? 0.25 : 0.75, 0.025, zg-0.01, OSC);
    trazo(1.1+i*0.28, i%2 ? 0.7 : 0.3, 1.38+i*0.28, i%2 ? 0.3 : 0.7, 0.018, zg-0.01, 0xd8d8d4);
    trazo(8.4+i*0.19, i%2 ? 0.7 : 0.3, 8.59+i*0.19, i%2 ? 0.3 : 0.7, 0.016, zg-0.01, 0xa9c3de);
  }
  for (let i = 0; i < 4; i++){
    trazo(5.55+i*0.24, i%2 ? 0.7 : 0.3, 5.79+i*0.24, i%2 ? 0.3 : 0.7, 0.025, zg-0.01, OSC);
    trazo(7.15+i*0.23, i%2 ? 0.7 : 0.3, 7.38+i*0.23, i%2 ? 0.3 : 0.7, 0.016, zg-0.01, 0xa9c3de);
    pano('frente', 10.56, 10.84, 0.55+i*0.22, 0.6+i*0.22, 3.64, 'liso', 0x3b78a8);
  }
  pano('frente', 10.6, 10.64, 0.45, 1.4, 3.638, 'liso', 0x3b78a8);
  pano('frente', 10.76, 10.8, 0.45, 1.4, 3.638, 'liso', 0x3b78a8);
  for (let i = 0; i < 9; i++){
    const xa = 15.1 + i*0.2, xb = xa + 0.17, a = i%2 ? 0.85 : 0.5, b = i%2 ? 0.5 : 0.85;
    cuad([xa,a-0.03,zf(xa)-0.012],[xb,b-0.03,zf(xb)-0.012],[xb,b+0.03,zf(xb)-0.012],[xa,a+0.03,zf(xa)-0.012],'liso',OSC);
  }

  // ---------- gabled tile roof, ridge parallel to the street ----------
  function tejado(x0, x1, z0, z1, ye, yr, ov){
    const zm = (z0 + z1) / 2, m = (yr - ye) / (zm - z0);
    const zb = Math.min(z1 + ov, 12.05), za = z0 - ov;
    const ya = ye - m * ov, yb = ye - m * (zb - z1);
    const xa = x0 - 0.25, xb = x1 + 0.25;
    // gable walls
    for (const x of [x0, x1])
      cuad([x,ye,z0],[x,ye,z1],[x,yr,zm],[x,(ye+yr)/2,(z0+zm)/2], 'concreto', CREMA2);
    const e = 0.05;
    cuad([xa,ya+e,za],[xb,ya+e,za],[xb,yr+e,zm],[xa,yr+e,zm], 'liso', TEJA);
    cuad([xa,yb+e,zb],[xb,yb+e,zb],[xb,yr+e,zm],[xa,yr+e,zm], 'liso', TEJA);
    const n = Math.round((xb - xa) / 0.3);
    for (let i = 0; i < n; i++){
      const u = xa + (i + 0.1) * (xb - xa) / n, v = u + 0.1, f = e + 0.025;
      cuad([u,ya+f,za],[v,ya+f,za],[v,yr+f,zm],[u,yr+f,zm], 'liso', TEJA2);
      cuad([u,yb+f,zb],[v,yb+f,zb],[v,yr+f,zm],[u,yr+f,zm], 'liso', TEJA2);
    }
    caja(xa, xb, yr-0.05, yr+0.13, zm-0.12, zm+0.12, 'liso', TEJA2);
    caja(xa, xb, ya-0.08, ya+0.06, za, za+0.07, 'liso', 0x6b4a38);
  }

  // ---------- low wing (left) ----------
  caja(2.95, 8.5, 0, 2.9, 5.2, 11.85, 'concreto', CREMA2);
  pano('frente', 2.95, 8.5, 0.06, 2.75, 5.185, 'ladrillo', LAD);
  tejado(2.95, 8.5, 5.2, 11.85, 2.9, 4.5, 0.35);
  ventana('frente', 3.4, 5.0, 0.9, 2.3, 5.18, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
  ventana('frente', 6.0, 7.8, 0.9, 2.3, 5.18, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
  ventana('izq', 8.3, 9.6, 1.0, 2.2, 2.95, {vidrio: VID, marco: BLANCO, nx: 2});
  // brick chimney
  caja(4.1, 4.85, 2.9, 5.1, 6.9, 7.5, 'ladrillo', LAD);
  caja(4.02, 4.93, 5.1, 5.22, 6.82, 7.58, 'concreto', 0x8f7768);
  caja(4.25, 4.7, 5.22, 5.36, 7.0, 7.4, 'liso', TEJA2);

  // small lean-to at the left end
  caja(0.85, 2.95, 0, 2.2, 5.3, 7.1, 'ladrillo', LAD);
  cuad([0.6,2.2,5.05],[0.6,2.2,7.2],[2.95,2.85,7.2],[2.95,2.85,5.05], 'liso', TEJA);
  for (const z of [5.3, 7.1])
    cuad([0.85,2.2,z],[2.95,2.2,z],[2.95,2.84,z],[0.85,2.26,z], 'concreto', CREMA2);
  cuad([0.85,2.2,5.3],[0.85,2.2,7.1],[0.85,2.27,7.1],[0.85,2.27,5.3], 'concreto', CREMA2);
  for (let i = 0; i < 7; i++){
    const z = 5.1 + i * 0.3;
    cuad([0.6,2.225,z],[0.6,2.225,z+0.1],[2.95,2.875,z+0.1],[2.95,2.875,z], 'liso', TEJA2);
  }
  ventana('frente', 1.2, 2.5, 0.9, 1.95, 5.3, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('izq', 5.6, 6.8, 0.9, 1.95, 0.85, {vidrio: VID, marco: BLANCO, nx: 2});

  // ---------- two-storey block ----------
  caja(8.5, 19.6, 0, 5.3, 5.7, 11.85, 'concreto', CREMA2);
  tejado(8.5, 19.6, 5.7, 11.85, 5.3, 6.9, 0.35);
  caja(8.5, 19.6, 2.75, 2.87, 5.63, 5.7, 'concreto', 0xb9aa80);
  rejilla(8.8, 19.3, 3.45, 4.75, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5.7, {vidrio: VID, marco: BLANCO, nx: 2});
    caja(a0-0.08, a1+0.08, y0-0.1, y0, 5.58, 5.7, 'concreto', 0xb9aa80);
  }, {margenX: 0.35, margenY: 0});
  ventana('frente', 9.1, 10.9, 0.9, 2.3, 5.7, {vidrio: VID, marco: BLANCO, nx: 3});
  // entrance
  caja(11.9, 12.95, 0.06, 2.3, 5.62, 5.7, 'liso', 0x5a3b28);
  ventana('frente', 12.98, 13.4, 0.1, 2.3, 5.7, {vidrio: VID, marco: BLANCO});
  inclinado(11.6, 13.7, 2.42, 4.95, 2.75, 5.7, 'liso', TEJA);
  caja(11.6, 13.7, 2.34, 2.42, 4.95, 5.7, 'liso', 0x6b4a38);
  // sides and back
  ventana('izq', 6.3, 7.4, 3.75, 4.75, 8.5, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('der', 7.0, 8.3, 3.5, 4.7, 19.6, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('der', 9.4, 10.7, 3.5, 4.7, 19.6, {vidrio: VID, marco: BLANCO, nx: 2});
  for (let i = 0; i < 4; i++)
    ventana('fondo', 9.4+i*2.6, 10.7+i*2.6, 3.5, 4.7, 11.85, {vidrio: VID, marco: BLANCO, nx: 2});
  // second chimney
  caja(16.6, 17.3, 5.3, 7.4, 9.3, 9.9, 'ladrillo', LAD);
  caja(16.5, 17.4, 7.4, 7.55, 9.2, 10.0, 'concreto', 0x8f7768);

  // ---------- single-storey annex in the advanced part ----------
  caja(15.1, 18.7, 0, 2.3, 1.7, 5.7, 'concreto', CREMA2);
  inclinado(15.0, 18.8, 2.3, 1.4, 2.95, 5.7, 'liso', TEJA);
  caja(15.0, 18.8, 2.2, 2.3, 1.4, 1.7, 'liso', 0x6b4a38);
  for (const x of [15.1, 18.7])
    cuad([x,2.3,1.7],[x,2.3,5.7],[x,2.94,5.7],[x,2.34,1.7], 'concreto', CREMA2);
  for (let i = 0; i < 13; i++){
    const x = 15.03 + i * 0.29;
    inclinado(x, x+0.1, 2.325, 1.4, 2.975, 5.7, 'liso', TEJA2);
  }
  ventana('frente', 15.5, 16.8, 1.0, 2.0, 1.7, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('frente', 17.2, 18.4, 1.0, 2.0, 1.7, {vidrio: VID, marco: BLANCO, nx: 2});
}
