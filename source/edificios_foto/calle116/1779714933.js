export const medidas = { ancho: 14.5, fondo: 24.7, alto: 18.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5642, BR2 = 0x87493a, CON = 0xbab19d, MAR = 0x3b322e;
  const CUR = 0xb3b5c0, GAR = 0x3d322b, GRIS = 0x8f8b82, BLA = 0xd2cfc6, OSC = 0x25282a;
  const VID = 0x59626b, REJ = 0xd8d5cc;

  // diamond security grille on the front
  function rombos(a0, a1, y0, y1, p, paso, color){
    const k = 1.6, H = y1 - y0, t = 0.018;
    for (let c = a0 - H / k + paso / 2; c < a1 - 0.03; c += paso){
      const xa = Math.max(a0, c), xb = Math.min(a1 - t, c + H / k);
      if (xb - xa < 0.03) continue;
      const ya = y0 + k * (xa - c), yb = y0 + k * (xb - c);
      cuad([xa, ya, p], [xa + t, ya, p], [xb + t, yb, p], [xb, yb, p], 'liso', color);
      const ma = a0 + a1 - xa, mb = a0 + a1 - xb;
      cuad([ma, ya, p], [ma - t, ya, p], [mb - t, yb, p], [mb, yb, p], 'liso', color);
    }
  }
  function pliegues(a0, a1, y0, y1, p){
    const n = Math.max(2, Math.round((a1 - a0) / 0.15)), w = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      pano('frente', a0 + (i + 0.35) * w, a0 + (i + 0.65) * w, y0, y1, p, 'liso', i % 2 ? 0x9294a0 : 0xc6c7ce);
  }

  // ---------- LOWER BODY ----------
  caja(0.15, 14.0, 0, 5.9, 0.35, 8.7, 'ladrillo', BR);
  caja(2.7, 14.0, 0, 5.9, 8.7, 13.1, 'ladrillo', BR);
  caja(0.65, 14.0, 0, 5.9, 13.1, 21.1, 'ladrillo', BR);
  caja(0.7, 12.2, 0, 5.9, 21.1, 24.4, 'ladrillo', BR);
  // front skin, leaving the garage openings recessed
  caja(0.15, 0.35, 0, 2.8, 0, 0.35, 'ladrillo', BR);
  caja(3.85, 4.7, 0, 2.8, 0, 0.35, 'ladrillo', BR);
  caja(8.6, 14.0, 0, 2.8, 0, 0.35, 'ladrillo', BR);
  caja(0.15, 14.0, 2.8, 5.9, 0, 0.35, 'ladrillo', BR);

  // ---------- GARAGES ----------
  // left: horizontal slats
  caja(0.35, 3.85, 0, 2.8, 0.27, 0.36, 'metal', GAR);
  caja(0.35, 3.85, 2.45, 2.8, 0.05, 0.3, 'metal', 0x2e2622);
  caja(0.35, 0.47, 0, 2.45, 0.1, 0.3, 'metal', 0x2e2622);
  caja(3.73, 3.85, 0, 2.45, 0.1, 0.3, 'metal', 0x2e2622);
  for (let i = 0; i < 9; i++)
    caja(0.47, 3.73, 0.05 + i * 0.265, 0.27 + i * 0.265, 0.22, 0.28, 'metal', 0x46392f);
  // right: raised panels
  caja(4.7, 8.6, 0, 2.8, 0.27, 0.36, 'metal', GAR);
  caja(4.7, 8.6, 2.58, 2.8, 0.05, 0.3, 'metal', 0x2e2622);
  caja(4.7, 4.84, 0, 2.58, 0.1, 0.3, 'metal', 0x2e2622);
  caja(8.46, 8.6, 0, 2.58, 0.1, 0.3, 'metal', 0x2e2622);
  rejilla(4.86, 8.44, 0.05, 2.55, 5, 6, (a0, a1, y0, y1) => {
    caja(a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.05, 0.22, 0.28, 'metal', 0x4a3c32);
  }, {margenX: 0, margenY: 0});
  caja(6.55, 6.68, 2.63, 2.75, 0.02, 0.06, 'liso', 0xc9c5ba);

  // ---------- GROUND FLOOR WINDOWS ----------
  ventana('frente', 1.45, 3.05, 4.25, 5.6, 0, {vidrio: 0x77786f, marco: MAR, nx: 2, ny: 1});
  rombos(1.52, 2.98, 4.32, 5.53, -0.08, 0.21, REJ);
  ventana('frente', 4.6, 8.3, 3.7, 5.75, 0, {vidrio: 0x34383a, marco: GRIS, grosor: 0.08});
  pano('frente', 4.7, 5.05, 3.8, 5.66, -0.045, 'liso', 0xb5b1a6);
  pano('frente', 7.88, 8.2, 3.8, 5.66, -0.045, 'liso', 0xb5b1a6);
  caja(5.05, 5.11, 3.75, 5.7, -0.06, 0, 'metal', GRIS);
  caja(7.82, 7.88, 3.75, 5.7, -0.06, 0, 'metal', GRIS);
  rombos(5.11, 7.82, 3.78, 5.67, -0.08, 0.23, REJ);
  ventana('frente', 10.2, 13.2, 4.3, 5.75, 0, {vidrio: 0x9c9e9a, marco: MAR});
  for (const x of [10.6, 11.65, 12.72]) caja(x, x + 0.06, 4.35, 5.7, -0.06, 0, 'metal', MAR);
  rombos(10.28, 13.12, 4.37, 5.68, -0.08, 0.21, REJ);
  caja(1.4, 3.1, 4.17, 4.25, -0.08, 0, 'ladrillo', BR2);
  caja(4.55, 8.35, 3.62, 3.7, -0.08, 0, 'ladrillo', BR2);
  caja(10.15, 13.25, 4.22, 4.3, -0.08, 0, 'ladrillo', BR2);
  caja(3.8, 4.0, 4.55, 4.7, -0.14, 0, 'metal', OSC);

  // ---------- UPPER BODY (overhanging front and right) ----------
  caja(0.15, 14.35, 5.9, 14.9, -0.5, 8.7, 'ladrillo', BR);
  caja(2.7, 14.35, 5.9, 14.9, 8.7, 13.1, 'ladrillo', BR);
  caja(0.65, 14.35, 5.9, 14.9, 13.1, 21.1, 'ladrillo', BR);
  caja(0.7, 12.2, 5.9, 14.9, 21.1, 24.4, 'ladrillo', BR);
  // dark shadow joint under the overhang
  caja(0.15, 4.3, 5.86, 5.98, -0.53, 0, 'concreto', 0x6d5147);

  const pisos = [7.0, 9.6, 12.2];
  pisos.forEach((y, f) => {
    // concrete spandrel band
    const yb = f === 0 ? 5.85 : y - 1.0;
    caja(4.25, 13.9, yb, y, -0.85, -0.5, 'concreto', CON);
    caja(4.25, 13.8, y, y + 0.05, -0.87, -0.5, 'metal', MAR);
    // ribbon window box
    caja(4.3, 13.65, y, y + 1.6, -0.66, -0.5, 'metal', MAR);
    const n = 0.37, w = 1.4;
    let x = 4.33;
    for (const t of ['n', 'w', 'n', 'w', 'n', 'p', 'n', 'w', 'n', 'w', 'n', 'w']){
      if (t === 'p'){
        caja(x, x + 0.2, y, y + 1.6, -0.76, -0.6, 'metal', 0x4a3a33);
        x += 0.2;
        continue;
      }
      const a = t === 'n' ? n : w;
      ventana('frente', x, x + a, y + 0.05, y + 1.58, -0.66,
        {vidrio: t === 'n' ? 0x8b8d98 : CUR, marco: MAR, grosor: 0.045});
      if (t === 'w') pliegues(x + 0.06, x + a - 0.06, y + 0.11, y + 1.52, -0.7);
      else if (f === 0) rombos(x + 0.05, x + a - 0.05, y + 0.1, y + 1.53, -0.73, 0.16, REJ);
      x += a;
    }
    // small window on the brick part
    ventana('frente', 1.5, 2.88, y + 0.05, y + 1.3, -0.5,
      {vidrio: f === 1 ? 0x9a9dab : 0x3f4855, marco: MAR, grosor: 0.06});
    caja(1.97, 2.02, y + 0.08, y + 1.27, -0.56, -0.5, 'metal', MAR);
    if (f === 0) rombos(1.56, 1.97, y + 0.11, y + 1.24, -0.58, 0.17, REJ);
    if (f === 1) pliegues(2.05, 2.8, y + 0.12, y + 1.23, -0.545);
    caja(1.45, 2.93, y - 0.03, y + 0.05, -0.57, -0.5, 'ladrillo', BR2);
  });

  // ---------- CORNICE / PARAPET ----------
  caja(0.1, 4.25, 13.8, 13.95, -0.74, -0.5, 'concreto', CON);
  caja(0.1, 4.25, 13.95, 15.5, -0.78, -0.4, 'ladrillo', BR2);
  caja(4.25, 13.95, 13.8, 13.92, -0.92, -0.5, 'concreto', CON);
  caja(4.25, 13.95, 13.92, 15.6, -0.97, -0.4, 'ladrillo', BR2);
  caja(13.95, 14.45, 13.65, 13.8, -0.66, 0.3, 'concreto', CON);
  caja(13.95, 14.48, 13.8, 15.4, -0.7, 0.3, 'ladrillo', BR2);
  caja(14.1, 14.42, 13.8, 15.4, 0.3, 21.1, 'ladrillo', BR2);
  caja(4.25, 13.95, 15.6, 15.65, -0.99, -0.38, 'concreto', 0x74493d);
  // remaining parapets
  caja(0.15, 0.4, 14.9, 15.5, -0.4, 8.7, 'ladrillo', BR2);
  caja(0.15, 2.95, 14.9, 15.5, 8.45, 8.7, 'ladrillo', BR2);
  caja(2.7, 2.95, 14.9, 15.5, 8.7, 13.1, 'ladrillo', BR2);
  caja(0.65, 2.95, 14.9, 15.5, 13.1, 13.35, 'ladrillo', BR2);
  caja(0.65, 0.9, 14.9, 15.5, 13.35, 24.4, 'ladrillo', BR2);
  caja(0.9, 12.2, 14.9, 15.5, 24.15, 24.4, 'ladrillo', BR2);
  caja(11.95, 12.2, 14.9, 15.5, 20.85, 24.15, 'ladrillo', BR2);
  caja(12.2, 14.1, 14.9, 15.5, 20.85, 21.1, 'ladrillo', BR2);
  // roof decks
  techo(0.4, 14.1, -0.4, 8.45, 14.93, 'concreto', 0x8b8780);
  techo(2.95, 14.1, 8.45, 13.35, 14.93, 'concreto', 0x8b8780);
  techo(0.9, 14.1, 13.35, 20.85, 14.93, 'concreto', 0x8b8780);
  techo(0.9, 11.95, 20.85, 24.15, 14.93, 'concreto', 0x8b8780);

  // ---------- LEFT TOP VOLUME WITH SLANTED GLAZING ----------
  caja(0.2, 4.25, 14.9, 16.85, 0.2, 5.0, 'ladrillo', BR2);
  caja(0.2, 0.42, 15.4, 16.85, -0.62, 0.2, 'ladrillo', BR2);
  caja(3.85, 4.25, 15.4, 16.85, -0.62, 0.2, 'ladrillo', BR2);
  inclinado(0.42, 3.85, 15.5, -0.6, 16.75, 0.0, 'vidrio', 0xc3cbc4);
  caja(0.2, 4.25, 16.75, 16.88, -0.12, 0.3, 'metal', 0x9b9a94);
  for (let i = 0; i <= 4; i++){
    const x = 0.42 + i * 0.8425;
    const a = Math.max(0.42, x - 0.03), b = Math.min(3.85, x + 0.03);
    inclinado(a, b, 15.5, -0.64, 16.77, -0.04, 'metal', 0x5b534c);
  }
  caja(0.42, 3.85, 15.48, 15.56, -0.66, -0.5, 'metal', 0x5b534c);

  // ---------- SET-BACK PENTHOUSE ----------
  caja(4.25, 8.8, 14.9, 17.85, 1.3, 13.0, 'liso', BLA);
  caja(8.8, 13.2, 14.9, 17.65, 1.6, 13.0, 'liso', BLA);
  caja(4.2, 8.85, 17.85, 18.1, 0.95, 13.1, 'metal', OSC);
  caja(8.85, 13.45, 17.65, 17.88, 1.15, 13.1, 'metal', OSC);
  ventana('frente', 4.6, 8.5, 15.1, 17.45, 1.3, {vidrio: VID, marco: MAR, nx: 4, ny: 1});
  ventana('frente', 9.1, 12.9, 15.1, 17.35, 1.6, {vidrio: VID, marco: MAR, nx: 4, ny: 1});
  ventana('der', 3.0, 6.0, 15.4, 17.2, 13.2, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  ventana('der', 8.0, 11.0, 15.4, 17.2, 13.2, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  ventana('fondo', 5.0, 8.2, 15.1, 17.3, 13.0, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  ventana('fondo', 9.4, 12.6, 15.1, 17.3, 13.0, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  // stair / tank block at the rear
  caja(4.0, 7.2, 14.9, 17.2, 15.5, 18.8, 'ladrillo', BR2);
  caja(3.9, 7.3, 17.2, 17.35, 15.4, 18.9, 'concreto', CON);

  // ---------- RIGHT SIDE (inferred) ----------
  for (const y of pisos){
    for (const [a, b] of [[4.0, 5.4], [8.2, 10.6], [13.4, 14.8], [17.2, 19.4]]){
      ventana('der', a, b, y + 0.05, y + 1.4, 14.35, {vidrio: 0x7c818c, marco: MAR, nx: b - a > 2 ? 3 : 2, ny: 1});
      caja(14.35, 14.43, y - 0.05, y + 0.05, a - 0.05, b + 0.05, 'concreto', CON);
    }
  }
  for (const [a, b] of [[4.0, 5.4], [8.2, 10.6], [13.4, 14.8], [17.2, 19.4]])
    ventana('der', a, b, 4.25, 5.6, 14.0, {vidrio: 0x7c818c, marco: MAR, nx: b - a > 2 ? 3 : 2, ny: 1});

  // ---------- BACK AND LIGHT WELL (inferred) ----------
  for (const y of [4.2, ...pisos]){
    for (const [a, b] of [[1.6, 4.0], [5.2, 7.6], [8.8, 11.2]]){
      ventana('fondo', a, b, y + 0.05, y + 1.45, 24.4, {vidrio: 0x7c818c, marco: MAR, nx: 3, ny: 1});
      caja(a - 0.05, b + 0.05, y - 0.05, y + 0.05, 24.4, 24.47, 'concreto', CON);
    }
    ventana('fondo', 12.6, 13.7, y + 0.05, y + 1.3, 21.1, {vidrio: 0x7c818c, marco: MAR, nx: 2, ny: 1});
    ventana('izq', 9.4, 10.6, y + 0.05, y + 1.3, 2.7, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('izq', 11.3, 12.5, y + 0.05, y + 1.3, 2.7, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }
  // rear service door
  caja(5.8, 6.8, 0, 2.2, 24.4, 24.46, 'metal', GAR);
}
