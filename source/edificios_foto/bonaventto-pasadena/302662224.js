export const medidas = { ancho: 12, fondo: 33.8, alto: 19 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8634a, LAD2 = 0x94533d, CON = 0xa9a398, VID = 0x46525a, VIDC = 0x7d8890;
  const MAR = 0xc9ccca, OSC = 0x3a3432, TEC = 0x807b74, MET = 0x9aa0a6;

  // ---------- main volumes ----------
  caja(0.05, 5.5, 0, 13.7, 0, 9, 'ladrillo', LAD);            // left tower
  caja(0.05, 5.5, 0, 11.8, 9, 23.1, 'ladrillo', LAD);         // left rear body
  caja(5.5, 9.2, 0, 9.2, 2.5, 3.4, 'ladrillo', LAD);          // behind the curved wall
  caja(5.5, 9.2, 0, 11.8, 3.4, 23.1, 'ladrillo', LAD);        // middle body
  caja(9.2, 12, 0, 12.1, 1.0, 8, 'ladrillo', LAD);            // right tower
  caja(9.2, 12, 0, 11.8, 8, 23.1, 'ladrillo', LAD);           // right rear body
  caja(5.05, 12, 0, 11.8, 23.1, 33.7, 'ladrillo', LAD);       // back wing

  // ---------- parapets and roofs ----------
  const g = 0.2;
  function pretil(x0, x1, z0, z1, y0, y1){
    caja(x0, x1, y0, y1, z0, z0 + g, 'ladrillo', LAD);
    caja(x0, x1, y0, y1, z1 - g, z1, 'ladrillo', LAD);
    caja(x0, x0 + g, y0, y1, z0 + g, z1 - g, 'ladrillo', LAD);
    caja(x1 - g, x1, y0, y1, z0 + g, z1 - g, 'ladrillo', LAD);
    techo(x0 + g, x1 - g, z0 + g, z1 - g, y0 + 0.02, 'concreto', TEC);
  }
  pretil(0.05, 5.5, 0, 9, 13.7, 14.2);
  pretil(9.2, 12, 1.0, 8, 12.1, 12.6);
  caja(5.5, 9.2, 11.8, 12.2, 3.4, 3.6, 'ladrillo', LAD);
  caja(5.5, 9.2, 12.2, 12.27, 3.36, 3.64, 'concreto', CON);
  caja(0.05, 0.25, 11.8, 12.2, 9, 23.1, 'ladrillo', LAD);
  caja(0.05, 5.05, 11.8, 12.2, 22.9, 23.1, 'ladrillo', LAD);
  caja(5.05, 5.25, 11.8, 12.2, 23.1, 33.7, 'ladrillo', LAD);
  caja(5.05, 12, 11.8, 12.2, 33.5, 33.7, 'ladrillo', LAD);
  caja(11.8, 12, 11.8, 12.2, 8, 33.5, 'ladrillo', LAD);
  techo(0.25, 5.5, 9, 22.9, 11.82, 'concreto', TEC);
  techo(5.5, 9.2, 3.6, 23.1, 11.82, 'concreto', TEC);
  techo(9.2, 11.8, 8, 23.1, 11.82, 'concreto', TEC);
  techo(5.25, 11.8, 23.1, 33.5, 11.82, 'concreto', TEC);
  // stair head
  caja(5.6, 8.2, 11.8, 13.9, 17, 20.5, 'ladrillo', LAD);
  techo(5.6, 8.2, 17, 20.5, 13.92, 'concreto', TEC);

  // exposed concrete beam on the left party wall
  caja(0, 0.05, 12.75, 13.3, 1.4, 7.4, 'concreto', CON);

  // ---------- glazed strips of the two towers ----------
  function vano(x0, x1, y0, y1, p, cortes, vid){
    ventana('frente', x0, x1, y0, y1, p, { vidrio: vid, marco: MAR, nx: 2, ny: 1, grosor: 0.07 });
    for (const f of cortes){
      const y = y0 + (y1 - y0) * f;
      caja(x0, x1, y - 0.03, y + 0.03, p - 0.05, p, 'metal', MAR);
    }
  }
  caja(1.2, 4.55, 3.4, 13.3, -0.04, 0, 'concreto', CON);
  vano(1.25, 4.5, 3.5, 6.65, -0.04, [0.38, 0.72], VID);
  vano(1.25, 4.5, 7.1, 10.1, -0.04, [0.27, 0.66], VID);
  vano(1.25, 4.5, 10.55, 12.95, -0.04, [0.3], VIDC);

  caja(9.85, 11.75, 3.2, 12.0, 0.96, 1.0, 'concreto', CON);
  vano(9.9, 11.7, 3.3, 5.9, 0.96, [0.36, 0.7], VID);
  vano(9.9, 11.7, 6.35, 8.95, 0.96, [0.36, 0.7], VID);
  vano(9.9, 11.7, 9.4, 11.6, 0.96, [0.3], VIDC);

  // ---------- curved central wall ----------
  const C = [[5.5, 2.3], [5.85, 2.06], [6.2, 1.9], [6.55, 1.8], [6.95, 1.75], [8.5, 1.75], [8.72, 1.84], [8.9, 1.97], [9.05, 2.14], [9.2, 2.4]];
  function curva(y0, y1, d, mat, col, tapas){
    for (let i = 0; i < C.length - 1; i++){
      const a = C[i], b = C[i + 1];
      cuad([a[0], y0, a[1] - d], [b[0], y0, b[1] - d], [b[0], y1, b[1] - d], [a[0], y1, a[1] - d], mat, col);
      if (tapas){
        cuad([a[0], y1, a[1] - d], [b[0], y1, b[1] - d], [b[0], y1, 2.5], [a[0], y1, 2.5], mat, col);
        cuad([a[0], y0, a[1] - d], [b[0], y0, b[1] - d], [b[0], y0, 2.5], [a[0], y0, 2.5], mat, col);
      }
    }
  }
  curva(3.25, 9.0, 0, 'ladrillo', LAD, false);
  curva(2.85, 3.25, 0.06, 'concreto', CON, true);
  curva(9.0, 9.35, 0.08, 'concreto', CON, true);
  caja(5.5, 9.2, 9.2, 9.35, 2.5, 3.4, 'concreto', TEC);

  // curved terrace railing
  for (const y of [9.52, 9.72, 9.92, 10.16]) curva(y, y + 0.045, 0, 'metal', OSC, false);
  for (const c of C){
    const x = Math.min(Math.max(c[0], 5.53), 9.17);
    caja(x - 0.025, x + 0.025, 9.33, 10.21, c[1], c[1] + 0.05, 'metal', OSC);
  }
  for (const x of [7.33, 7.72, 8.11]) caja(x - 0.025, x + 0.025, 9.33, 10.21, 1.75, 1.8, 'metal', OSC);

  // tall window with projecting brick surround
  caja(6.97, 7.09, 4.4, 8.22, 1.66, 1.76, 'ladrillo', LAD2);
  caja(8.37, 8.49, 4.4, 8.22, 1.66, 1.76, 'ladrillo', LAD2);
  caja(7.09, 8.37, 8.1, 8.22, 1.66, 1.76, 'ladrillo', LAD2);
  caja(7.09, 8.37, 4.4, 4.52, 1.66, 1.76, 'ladrillo', LAD2);
  ventana('frente', 7.09, 8.37, 4.52, 8.1, 1.74, { vidrio: VID, marco: 0x59605f, nx: 3, ny: 4, grosor: 0.05, saliente: 0.04 });

  // black sign (lettering only partly legible in the photos)
  caja(6.98, 8.48, 3.5, 4.12, 1.7, 1.76, 'liso', 0x17171a);
  aviso('frente', 6.98, 8.48, 3.5, 4.12, 1.69, '1005', { fondo: 0x17171a, tinta: 0xc9b98c });

  // set-back top floor
  ventana('frente', 6.1, 7.3, 9.4, 11.25, 3.4, { vidrio: VIDC, marco: MAR, nx: 2, ny: 1 });
  caja(6.0, 7.4, 11.25, 11.5, 3.32, 3.4, 'concreto', CON);
  ventana('frente', 8.2, 9.0, 9.4, 11.25, 3.4, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  caja(8.1, 9.1, 11.25, 11.5, 3.32, 3.4, 'concreto', CON);

  // ---------- ground floor ----------
  function persiana(x0, x1, y1, p){
    pano('frente', x0, x1, 0, y1, p - 0.02, 'metal', 0x85868a);
    for (let y = 0.2; y < y1 - 0.05; y += 0.2) caja(x0, x1, y, y + 0.035, p - 0.05, p, 'metal', 0x5f6166);
    caja(x0 - 0.07, x0, 0, y1 + 0.07, p - 0.07, p, 'metal', OSC);
    caja(x1, x1 + 0.07, 0, y1 + 0.07, p - 0.07, p, 'metal', OSC);
    caja(x0, x1, y1, y1 + 0.07, p - 0.07, p, 'metal', OSC);
  }
  ventana('frente', 5.65, 6.7, 0.05, 2.5, 2.5, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
  persiana(6.95, 9.05, 2.6, 2.5);
  persiana(9.95, 11.6, 2.45, 1.0);
  caja(9.75, 11.8, 2.55, 2.8, 0.94, 1.0, 'concreto', CON);
  ventana('frente', 1.4, 4.35, 0.9, 2.4, 0, { vidrio: VID, marco: OSC, nx: 4, ny: 1 });
  caja(1.3, 4.45, 2.4, 2.6, -0.06, 0, 'concreto', CON);
  caja(0.05, 5.5, 0, 0.35, -0.05, 0, 'concreto', 0x8c867c);

  // ---------- rear facades (inferred) ----------
  const opV = { vidrio: VID, marco: MAR, nx: 2, ny: 1 };
  for (let k = 0; k < 4; k++){
    const y = 0.95 + k * 2.9;
    ventana('fondo', 0.7, 2.2, y, y + 1.5, 23.1, opV);
    ventana('fondo', 2.9, 4.4, y, y + 1.5, 23.1, opV);
    for (let i = 0; i < 3; i++){
      const x = 5.7 + i * 2.1;
      ventana('fondo', x, x + 1.5, y, y + 1.5, 33.7, opV);
      const z = 24.6 + i * 3;
      ventana('izq', z, z + 1.6, y, y + 1.5, 5.05, opV);
    }
    if (k > 0){
      caja(0.05, 5.05, y - 0.95, y - 0.75, 23.1, 23.15, 'concreto', CON);
      caja(5.05, 12, y - 0.95, y - 0.75, 33.7, 33.75, 'concreto', CON);
    }
  }

  // ---------- telecom mast on the roof ----------
  const mx = 9, mz = 14, r = 0.45, t = 0.05;
  caja(mx - 0.8, mx + 0.8, 11.8, 12.05, mz - 0.8, mz + 0.8, 'concreto', CON);
  for (const sx of [-1, 1]) for (const sz of [-1, 1])
    caja(mx + sx * r - t, mx + sx * r + t, 12.05, 18.4, mz + sz * r - t, mz + sz * r + t, 'metal', MET);
  for (let i = 0; i < 6; i++){
    const y = 12.9 + i * 1.05;
    for (const s of [-1, 1]){
      caja(mx - r, mx + r, y, y + 0.06, mz + s * r - 0.03, mz + s * r + 0.03, 'metal', MET);
      caja(mx + s * r - 0.03, mx + s * r + 0.03, y, y + 0.06, mz - r, mz + r, 'metal', MET);
      if (i < 5){
        const d = i % 2 ? 1 : -1;
        const xa = mx - d * r, xb = mx + d * r, za = mz - d * r, zb = mz + d * r;
        cuad([xa, y, mz + s * r], [xb, y + 1.05, mz + s * r], [xb, y + 1.12, mz + s * r], [xa, y + 0.07, mz + s * r], 'metal', MET);
        cuad([mx + s * r, y, za], [mx + s * r, y + 1.05, zb], [mx + s * r, y + 1.12, zb], [mx + s * r, y + 0.07, za], 'metal', MET);
      }
    }
  }
  const R = 1.2;
  for (const y of [16.6, 17.9]){
    for (const s of [-1, 1]){
      caja(mx - R, mx + R, y, y + 0.07, mz + s * r - 0.04, mz + s * r + 0.04, 'metal', MET);
      caja(mx + s * r - 0.04, mx + s * r + 0.04, y, y + 0.07, mz - R, mz + R, 'metal', MET);
    }
  }
  for (const s of [-1, 1]) for (const q of [-1, 1]){
    caja(mx + s * R - 0.08, mx + s * R + 0.08, 16.3, 18.5, mz + q * r - 0.14, mz + q * r + 0.14, 'liso', 0xc4c8ca);
    caja(mx + q * r - 0.14, mx + q * r + 0.14, 16.3, 18.5, mz + s * R - 0.08, mz + s * R + 0.08, 'liso', 0xc4c8ca);
  }
  caja(mx + r - 0.03, mx + r + 0.03, 18.4, 19, mz + r - 0.03, mz + r + 0.03, 'metal', MET);
}
