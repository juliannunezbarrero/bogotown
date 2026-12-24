export const medidas = { ancho: 21.4, fondo: 42.6, alto: 11.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8654a, BR2 = 0x9a5a42, TEJA = 0xb0694a, TEJA2 = 0x8a4c36, BL = 0xd6d2c6,
        NE = 0x2b2a2a, VI = 0x56636b, VC = 0x8d9a9e, OSC = 0x3a2f2a;
  const EH = 7.4, PH = 8.7;
  const mix = (a, b, t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t];
  const up = (p, d) => [p[0], p[1]+d, p[2]];

  // Tiled slope: a-b is the eave, d-c the upper edge
  function faldon(a, b, c, d, paso){
    cuad(a, b, c, d, 'liso', TEJA);
    cuad(up(a,-0.2), up(b,-0.2), b, a, 'liso', OSC);
    const L = Math.hypot(b[0]-a[0], b[2]-a[2]);
    const n = Math.max(2, Math.round(L/(paso || 0.42)));
    for (let i = 0; i < n; i++){
      const t0 = (i+0.32)/n, t1 = (i+0.68)/n;
      cuad(up(mix(a,b,t0),0.035), up(mix(a,b,t1),0.035), up(mix(d,c,t1),0.035), up(mix(d,c,t0),0.035), 'liso', TEJA2);
    }
  }
  // Brick volume with its ridge along x; ridge at depth zr
  function casaX(x0, x1, z0, z1, zr, ye, yp, vol){
    caja(x0, x1, 0, ye, z0, z1, 'ladrillo', BR);
    for (const x of [x0, x1])
      cuad([x,yp,zr], [x,ye,z0], [x,ye,zr], [x,ye,z1], 'ladrillo', BR);
    const xa = x0-0.15, xb = x1+0.15, o = vol, k = 0.06;
    const ya = ye+k-o*(yp-ye)/(zr-z0), yb = ye+k-o*(yp-ye)/(z1-zr);
    faldon([xa,ya,z0-o], [xb,ya,z0-o], [xb,yp+k,zr], [xa,yp+k,zr]);
    faldon([xa,yb,z1+o], [xb,yb,z1+o], [xb,yp+k,zr], [xa,yp+k,zr]);
    caja(xa, xb, yp-0.02, yp+0.14, zr-0.1, zr+0.1, 'liso', TEJA2);
    // dark verge on the visible gable
    cuad([xa,ya-0.18,z0-o], [xa,ya,z0-o], [xa,yp+k,zr], [xa,yp+k-0.18,zr], 'liso', OSC);
    cuad([xa,yb-0.18,z1+o], [xa,yb,z1+o], [xa,yp+k,zr], [xa,yp+k-0.18,zr], 'liso', OSC);
  }
  function tanque(cx, cz, y, r, h, col){
    const n = 10, pt = (i, rr, yy) => {
      const t = i*2*Math.PI/n;
      return [cx+rr*Math.cos(t), yy, cz+rr*Math.sin(t)];
    };
    for (let i = 0; i < n; i++)
      cuad(pt(i,r*0.84,y), pt(i+1,r*0.84,y), pt(i+1,r,y+h), pt(i,r,y+h), 'liso', col);
    for (let i = 0; i < n; i += 2)
      cuad([cx,y+h,cz], pt(i,r,y+h), pt(i+1,r,y+h), pt(i+2,r,y+h), 'liso', col);
  }
  function chimenea(cx, cz, y1, col){
    caja(cx-0.42, cx+0.42, 7.2, y1, cz-0.42, cz+0.42, 'ladrillo', BR2);
    caja(cx-0.5, cx+0.5, y1, y1+0.1, cz-0.5, cz+0.5, 'concreto', 0x7d6a5c);
    if (col) tanque(cx, cz, y1+0.1, 0.52, 1.0, col);
  }
  // Vertical strip: windows separated by white panels
  function franja(cara, a0, a1, p, vidrio){
    const q = p-0.03;
    pano(cara, a0, a1, 0.3, 7.0, q, 'liso', BL);
    ventana(cara, a0, a1, 5.3, 7.0, q, {vidrio: vidrio, marco: NE, ny: 3});
    ventana(cara, a0, a1, 2.7, 4.4, q, {vidrio: vidrio, marco: NE, ny: 3});
  }
  // White annex with tiled lean-to roofs, attached to a wall at depth zp
  function anexo(x0, x1, zp){
    const zf = zp-1.7;
    caja(x0, x1, 0, 5.2, zf, zp, 'liso', BL);
    cuad([x0,5.2,zf], [x0,5.2,zp], [x0,6.1,zp], [x0,5.21,zf], 'liso', BL);
    faldon([x0-0.2,5.1,zf-0.3], [x1,5.1,zf-0.3], [x1,6.15,zp], [x0-0.2,6.15,zp], 0.36);
    ventana('frente', x0+1.55, x0+3.05, 3.65, 4.95, zf, {vidrio: VI, marco: NE, nx: 3});
    // projecting ground floor
    caja(x0, x1, 0, 2.55, zf-1.0, zf, 'ladrillo', BR);
    faldon([x0-0.2,2.55,zf-1.25], [x1,2.55,zf-1.25], [x1,3.2,zf], [x0-0.2,3.2,zf], 0.36);
    cuad([x0,2.55,zf-1.0], [x0,2.55,zf], [x0,3.18,zf], [x0,2.68,zf-1.0], 'ladrillo', BR);
    ventana('frente', x0+1.3, x0+3.1, 0.8, 2.1, zf-1.0, {vidrio: VI, marco: NE, nx: 3});
  }

  // ---------- House A (centre left) ----------
  casaX(1.5, 12, 17.5, 25, 23.2, EH, PH, 0.2);
  casaX(12, 21.1, 17.5, 25, 22.2, EH-0.5, PH-0.6, 0.15);
  franja('izq', 21.5, 22.15, 1.5, VC);
  chimenea(2.3, 23.2, 9.1, 0x232826);
  ventana('frente', 2.5, 3.0, 4.3, 6.6, 17.5, {vidrio: VI, marco: NE, ny: 3});
  pano('frente', 2.3, 3.2, 0, 2.2, 17.46, 'liso', 0x4b3327);
  anexo(3.7, 7.5, 17.5);

  // ---------- House B (centre) ----------
  casaX(7.5, 15, 10, 17.5, 15.8, EH, PH, 0.2);
  casaX(15, 21.1, 10, 17.5, 14.8, EH-0.5, PH-0.6, 0.15);
  chimenea(8.4, 15.8, 9.0, 0x4d5340);
  caja(7.32, 7.5, 2.6, 7.0, 13.3, 13.52, 'metal', NE);
  ventana('frente', 8.4, 8.9, 4.3, 6.6, 10, {vidrio: VI, marco: NE, ny: 3});
  pano('frente', 8.3, 9.2, 0, 2.2, 9.96, 'liso', 0x4b3327);
  anexo(9.7, 13.5, 10);
  // antenna
  caja(9.2, 9.25, 8.2, 11.1, 15.6, 15.65, 'metal', 0x777777);
  caja(8.6, 9.7, 10.95, 11.0, 15.6, 15.65, 'metal', 0x777777);

  // ---------- Right wing: ridge perpendicular to the street ----------
  {
    const x0 = 13.5, x1 = 21.1, z0 = 0.3, z1 = 10, xr = 16.1;
    caja(x0, x1, 0, EH, z0, z1, 'ladrillo', BR);
    for (const z of [z0, z1])
      cuad([xr,PH,z], [x0,EH,z], [xr,EH,z], [x1,EH,z], 'ladrillo', BR);
    const za = 0.1, zb = 10.1;
    faldon([13.25,EH-0.06,za], [13.25,EH-0.06,zb], [xr,PH+0.06,zb], [xr,PH+0.06,za]);
    faldon([21.35,EH,za], [21.35,EH,zb], [xr,PH+0.06,zb], [xr,PH+0.06,za]);
    caja(xr-0.1, xr+0.1, PH-0.02, PH+0.14, za, zb, 'liso', TEJA2);
    cuad([13.25,EH-0.24,za], [13.25,EH-0.06,za], [xr,PH+0.06,za], [xr,PH-0.12,za], 'liso', OSC);
    cuad([21.35,EH-0.2,za], [21.35,EH,za], [xr,PH+0.06,za], [xr,PH-0.12,za], 'liso', OSC);
    // skylight near the front corner
    const s = x => EH-0.06+(x-13.25)*(PH+0.12-EH)/(xr-13.25)+0.08;
    cuad([14.0,s(14.0),1.2], [14.0,s(14.0),2.3], [15.2,s(15.2),2.3], [15.2,s(15.2),1.2], 'vidrio', 0xa9b6ba);
    chimenea(16.1, 1.3, 9.0, 0x232826);
    chimenea(16.1, 8.9, 8.9, 0x2a2d2a);
    // side facing the plaza
    franja('izq', 0.75, 1.75, x0, VI);
    for (const y of [2.7, 5.3]){
      ventana('izq', 3.2, 5.2, y, y+1.6, x0, {vidrio: VC, marco: NE, nx: 2});
      ventana('izq', 5.9, 7.7, y, y+1.6, x0, {vidrio: VC, marco: NE, nx: 2});
    }
    caja(x0-0.08, x0, 4.75, 4.95, 2.9, 8.0, 'metal', NE);
    caja(x0-0.08, x0, 2.3, 2.5, 2.9, 8.0, 'metal', NE);
    caja(x0-0.18, x0, 2.4, 7.0, 5.44, 5.66, 'metal', NE);
    // ground-floor glazed lean-to
    caja(x0-1.2, x0, 0, 1.9, 3.0, 6.6, 'ladrillo', BR);
    cuad([x0-1.3,1.9,2.9], [x0-1.3,1.9,6.7], [x0,2.45,6.7], [x0,2.45,2.9], 'vidrio', 0x9fb0b4);
    ventana('izq', 3.4, 6.2, 0.6, 1.7, x0-1.2, {vidrio: VI, marco: NE, nx: 4});
    // street gable
    franja('frente', 16.9, 17.6, z0, VI);
    ventana('frente', 14.4, 15.8, 0.7, 2.1, z0, {vidrio: VI, marco: NE, nx: 2});
    ventana('frente', 18.7, 20.3, 0.7, 2.1, z0, {vidrio: VI, marco: NE, nx: 2});
  }

  // ---------- Recessed link between A and the left house ----------
  caja(8, 21.1, 0, 6.7, 25, 28, 'ladrillo', BR2);
  techo(8, 21.1, 25, 28, 6.73, 'liso', TEJA);
  caja(7.85, 8.05, 6.55, 6.85, 25, 28, 'liso', TEJA2);
  for (const y of [0.7, 2.9, 4.9])
    ventana('izq', 25.6, 27.4, y, y+1.4, 8, {vidrio: VI, marco: NE, nx: 2});

  // ---------- Left house ----------
  casaX(0.3, 10, 28, 35, 32.2, EH, PH, 0.2);
  casaX(10, 21.1, 28, 35, 32.2, EH-0.5, PH-0.6, 0.15);
  franja('izq', 31.0, 31.6, 0.3, VI);
  chimenea(1.4, 32.2, 9.1, 0);
  franja('frente', 1.4, 2.2, 28, VI);
  ventana('frente', 4.0, 6.4, 5.0, 6.9, 28, {vidrio: VI, marco: NE, nx: 3});
  ventana('frente', 4.0, 6.4, 2.6, 4.3, 28, {vidrio: VI, marco: NE, nx: 3});
  ventana('frente', 4.0, 6.4, 0.2, 2.1, 28, {vidrio: VI, marco: NE, nx: 3});
  caja(3.7, 6.7, 2.3, 2.42, 27.2, 28, 'concreto', 0x8c7a6c);
  baranda('frente', 3.7, 6.7, 2.42, 27.25, {alto: 0.9, color: NE, cada: 0.2});

  // ---------- Rear house ----------
  casaX(2.6, 12, 35, 42.3, 39.8, EH, PH, 0.2);
  casaX(12, 21.1, 35, 42.3, 39.8, EH-0.5, PH-0.6, 0.15);
  franja('izq', 38.4, 39.05, 2.6, VI);
  chimenea(3.6, 39.8, 9.1, 0x232826);

  // ---------- Back facade ----------
  for (const x of [4.2, 7.0, 9.6, 13.4, 16.2, 18.8])
    for (const y of [0.8, 3.0, 5.2])
      ventana('fondo', x, x+1.4, y, y+1.3, 42.3, {vidrio: VI, marco: NE, nx: 2});

  // ---------- Right side ----------
  for (const z of [2.0, 6.2, 11.6, 14.8, 19.0, 22.2, 29.4, 32.4, 36.6, 39.6])
    for (const y of [0.8, 3.0, 5.2])
      ventana('der', z, z+1.2, y, y+1.3, 21.1, {vidrio: VI, marco: NE, nx: 2});
}
