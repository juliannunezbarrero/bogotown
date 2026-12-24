export const medidas = { ancho: 12.2, fondo: 23.3, alto: 6.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694c, LADO = 0x8f553c, BLA = 0xe9e8e4, TEJ = 0x6f4a3b, GRIS = 0x8b8984;
  const VID = 0x59646a, CORT = 0xb4bcbd, MAR = 0xe6e6e2, REJ = 0xdcdcd8;

  // diamond security grille on a front-facing plane
  function rombos(a0, a1, y0, y1, p, paso, col){
    const w = 0.022, h = y1 - y0, m = 0.62; // m = horizontal run per metre of height
    const b1 = a1 - w;
    for (let s = -1; s <= 1; s += 2){
      const ini = s > 0 ? a0 - h * m : a0;
      const fin = s > 0 ? b1 : b1 + h * m;
      for (let c = ini + paso / 2; c < fin; c += paso){
        // u = c + s*m*t, with t in 0..h
        const tA = (a0 - c) / (s * m), tB = (b1 - c) / (s * m);
        const t0 = Math.max(0, Math.min(tA, tB));
        const t1 = Math.min(h, Math.max(tA, tB));
        if (t1 - t0 < 0.06) continue;
        const u0 = c + s * m * t0, u1 = c + s * m * t1;
        cuad([u0, y0 + t0, p], [u0 + w, y0 + t0, p], [u1 + w, y0 + t1, p], [u1, y0 + t1, p], 'liso', col);
      }
    }
  }

  // ---------- LEFT WING (set back about 4 m) ----------
  caja(0, 4.5, 0, 5.3, 4.9, 10, 'ladrillo', LAD);
  caja(0, 4.5, 5.3, 5.55, 4.9, 5.1, 'ladrillo', LAD);
  caja(0, 0.18, 5.3, 5.55, 5.1, 10, 'ladrillo', LAD);
  caja(0, 4.5, 5.55, 5.62, 4.9, 5.14, 'liso', TEJ);
  caja(0, 0.2, 5.55, 5.62, 5.14, 10, 'liso', TEJ);

  // projecting white box on the upper floor
  caja(0.35, 3.45, 2.45, 5.65, 4.12, 4.95, 'liso', BLA);
  caja(0.35, 3.45, 5.65, 5.7, 4.12, 5.0, 'liso', TEJ);
  ventana('frente', 0.62, 3.2, 3.42, 4.85, 4.12, {vidrio: VID, marco: 0xb9bbb8, nx: 3, ny: 1});
  rombos(0.7, 3.12, 3.5, 4.78, 4.07, 0.24, REJ);
  aviso('frente', 1.08, 1.86, 4.02, 4.66, 4.04, 'VENDO ARRIENDO 3108549779', {fondo: 0xf4f4f2, tinta: 0x1c1c1c});
  aviso('frente', 2.3, 2.98, 4.06, 4.6, 4.04, 'SE VENDE', {fondo: 0xf0eeee, tinta: 0xc8323a});

  // ground floor window beneath the box
  ventana('frente', 0.55, 3.25, 0.72, 2.36, 4.9, {vidrio: 0x4d565a, marco: MAR, nx: 3, ny: 1});
  rombos(0.63, 3.17, 0.8, 2.28, 4.85, 0.24, REJ);
  caja(0.5, 3.3, 0.64, 0.72, 4.8, 4.92, 'concreto', 0xb9b2a6);

  // main entrance with white grille
  pano('frente', 3.58, 4.42, 0.05, 2.25, 4.88, 'vidrio', 0x4a4f50);
  caja(3.55, 3.61, 0, 2.3, 4.82, 4.92, 'metal', MAR);
  caja(4.39, 4.45, 0, 2.3, 4.82, 4.92, 'metal', MAR);
  caja(3.55, 4.45, 2.24, 2.3, 4.82, 4.92, 'metal', MAR);
  for (let i = 1; i < 8; i++){
    const x = 3.6 + i * 0.1;
    caja(x - 0.012, x + 0.012, 0, 2.26, 4.84, 4.89, 'metal', MAR);
  }
  for (let j = 0; j < 5; j++){
    const y = 0.1 + j * 0.5;
    caja(3.58, 4.42, y, y + 0.035, 4.83, 4.89, 'metal', MAR);
  }
  caja(3.5, 4.5, 0, 0.06, 4.7, 4.95, 'concreto', GRIS);
  // wall lamp by the box
  caja(3.5, 3.6, 2.42, 2.58, 4.78, 4.92, 'metal', 0x3a3532);

  // ---------- CENTRAL RECESS ----------
  caja(4.5, 6.9, 0, 5.35, 6.45, 10, 'ladrillo', LAD);
  caja(4.5, 6.9, 5.35, 5.6, 6.45, 6.65, 'ladrillo', LAD);
  caja(4.5, 6.9, 5.6, 5.67, 6.45, 6.69, 'liso', TEJ);
  // small arched window
  ventana('frente', 5.2, 5.66, 3.55, 4.1, 6.45, {vidrio: VID, marco: MAR, grosor: 0.05, nx: 2, ny: 2});
  for (let k = 0; k < 8; k++){
    const a = Math.PI * k / 8, b = Math.PI * (k + 1) / 8, cx = 5.43, cy = 4.1;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    cuad([cx, cy, 6.43], [cx + 0.19 * ca, cy + 0.19 * sa, 6.43], [cx + 0.19 * cb, cy + 0.19 * sb, 6.43], [cx, cy, 6.43], 'vidrio', VID);
    cuad([cx + 0.18 * ca, cy + 0.18 * sa, 6.4], [cx + 0.23 * ca, cy + 0.23 * sa, 6.4], [cx + 0.23 * cb, cy + 0.23 * sb, 6.4], [cx + 0.18 * cb, cy + 0.18 * sb, 6.4], 'liso', MAR);
  }
  // wall lantern
  caja(5.3, 5.36, 1.95, 2.2, 6.38, 6.47, 'metal', 0x2f2c2a);
  caja(5.25, 5.41, 1.65, 1.97, 6.28, 6.46, 'metal', 0xc9c4b4);

  // ---------- RIGHT WING (front volume) ----------
  caja(6.9, 12.2, 0, 3.95, 0.22, 10, 'ladrillo', LAD);
  caja(6.9, 12.2, 3.95, 5.75, 0.9, 10, 'ladrillo', LAD);
  // upper piers framing the recessed window
  caja(6.9, 7.65, 3.95, 6.08, 0.55, 0.92, 'ladrillo', LAD);
  caja(11.1, 12.2, 3.95, 6.08, 0.4, 0.92, 'ladrillo', LAD);
  // white fascia above the window
  caja(7.65, 11.1, 5.22, 6.0, 0.62, 0.92, 'liso', BLA);
  // parapets
  caja(6.9, 7.08, 5.75, 6.08, 0.92, 10, 'ladrillo', LAD);
  caja(12.02, 12.2, 5.75, 6.08, 0.92, 10, 'ladrillo', LAD);
  caja(7.08, 12.02, 5.75, 6.08, 9.82, 10, 'ladrillo', LAD);
  // copings
  caja(6.9, 7.65, 6.08, 6.15, 0.55, 0.96, 'liso', TEJ);
  caja(11.1, 12.2, 6.08, 6.15, 0.4, 0.96, 'liso', TEJ);
  caja(7.65, 11.1, 6.0, 6.06, 0.62, 0.96, 'liso', TEJ);
  caja(6.9, 7.1, 6.08, 6.15, 0.96, 10, 'liso', TEJ);
  caja(12.0, 12.2, 6.08, 6.15, 0.96, 10, 'liso', TEJ);
  // ledges where the upper storey steps back
  caja(6.9, 7.65, 3.95, 4.01, 0.22, 0.56, 'liso', TEJ);
  caja(11.1, 12.2, 3.95, 4.01, 0.22, 0.42, 'liso', TEJ);

  // white band between storeys
  caja(7.65, 11.12, 2.98, 3.97, 0.12, 0.9, 'liso', BLA);
  caja(8.6, 8.72, 3.12, 3.24, 0.1, 0.14, 'metal', 0x6b6862);
  caja(10.2, 10.32, 3.12, 3.24, 0.1, 0.14, 'metal', 0x6b6862);

  // upper window, pale curtains behind the glass
  ventana('frente', 7.67, 11.08, 3.99, 5.21, 0.9, {vidrio: CORT, marco: MAR, nx: 3, ny: 1});
  rombos(10.02, 11.0, 4.07, 5.13, 0.85, 0.3, REJ);

  // ground floor window with white horizontal slats
  ventana('frente', 7.85, 11.08, 1.22, 2.95, 0.22, {vidrio: 0x4b5254, marco: MAR});
  for (let j = 0; j < 11; j++){
    const y = 1.33 + j * 0.142;
    caja(7.9, 11.03, y, y + 0.082, 0.17, 0.215, 'liso', 0xe2e2de);
  }
  for (let i = 1; i < 9; i++){
    const x = 7.85 + i * 3.23 / 9;
    caja(x - 0.012, x + 0.012, 1.27, 2.9, 0.155, 0.2, 'metal', 0xc4c5c1);
  }
  caja(7.8, 11.12, 1.14, 1.22, 0.13, 0.24, 'concreto', 0xc9c4ba);

  // number plaques on the left pier
  aviso('frente', 7.16, 7.6, 2.0, 2.24, 0.2, '105-40', {fondo: 0x35373a, tinta: 0xd9d9d4});
  caja(7.2, 7.34, 2.3, 2.42, 0.19, 0.23, 'liso', 0x4c6b57);
  // security light at the corner
  caja(7.05, 7.18, 5.0, 5.13, 0.43, 0.56, 'metal', 0xd8d8d4);

  // courtyard side of the right wing
  ventana('izq', 2.3, 3.4, 3.98, 5.2, 6.9, {vidrio: CORT, marco: MAR, nx: 2, ny: 1});
  pano('izq', 5.2, 6.1, 0.05, 2.2, 6.88, 'vidrio', 0x3d4040);
  for (let i = 0; i <= 7; i++){
    const z = 5.2 + i * 0.9 / 7;
    caja(6.84, 6.91, 0, 2.2, z - 0.014, z + 0.014, 'metal', MAR);
  }
  for (let j = 0; j < 4; j++){
    caja(6.84, 6.91, 0.1 + j * 0.68, 0.14 + j * 0.68, 5.19, 6.11, 'metal', MAR);
  }

  // ---------- REAR BODY (inferred) ----------
  caja(0, 12.2, 0, 5.3, 10, 18.75, 'ladrillo', LADO);
  caja(0, 0.18, 5.3, 5.55, 10, 18.75, 'ladrillo', LADO);
  caja(12.02, 12.2, 5.3, 5.55, 10, 18.75, 'ladrillo', LADO);
  caja(0.18, 12.02, 5.3, 5.55, 18.57, 18.75, 'ladrillo', LADO);
  caja(0, 12.2, 5.55, 5.61, 18.53, 18.75, 'liso', TEJ);
  // single-storey rear annexes following the lot
  caja(0, 9.25, 0, 2.9, 18.75, 23.0, 'ladrillo', LADO);
  caja(9.25, 10.85, 0, 2.9, 18.75, 20.0, 'ladrillo', LADO);
  techo(0, 9.25, 18.75, 23.0, 2.92, 'concreto', GRIS);
  techo(9.25, 10.85, 18.75, 20.0, 2.92, 'concreto', GRIS);

  // roof finishes
  techo(0.18, 4.5, 5.1, 10, 5.32, 'concreto', GRIS);
  techo(4.5, 6.9, 6.65, 10, 5.37, 'concreto', GRIS);
  techo(7.08, 12.02, 0.96, 9.82, 5.77, 'concreto', GRIS);
  techo(0.18, 12.02, 10, 18.57, 5.32, 'concreto', GRIS);
  // skylight over the stairs
  caja(4.9, 6.5, 5.3, 5.6, 11.5, 13.3, 'liso', BLA);
  techo(5.0, 6.4, 11.6, 13.2, 5.62, 'vidrio', 0x7f8f96);

  // back windows
  ventana('fondo', 1.0, 3.2, 3.6, 4.85, 18.75, {vidrio: VID, marco: MAR, nx: 3});
  ventana('fondo', 5.0, 7.2, 3.6, 4.85, 18.75, {vidrio: VID, marco: MAR, nx: 3});
  ventana('fondo', 9.2, 11.2, 3.6, 4.85, 18.75, {vidrio: VID, marco: MAR, nx: 3});
  ventana('fondo', 1.2, 3.6, 0.9, 2.3, 23.0, {vidrio: VID, marco: MAR, nx: 3});
  ventana('fondo', 5.6, 7.8, 0.06, 2.3, 23.0, {vidrio: VID, marco: MAR, nx: 2});
}
