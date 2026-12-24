export const medidas = { ancho: 8.6, fondo: 16.4, alto: 12.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.6, F = 16.4;
  const NEGRO = 0x1d1e21, NEGRO2 = 0x2a2b2f, BLANCO = 0xe6e8e8, CREMA = 0xd6d5cd;
  const LAD = 0xa8694c, CONC = 0xa39d92, VID = 0x35424c, VIDC = 0x7d8d98;
  const AZUL = 0x2b7fc4, CELESTE = 0xbfdcec, PALIDO = 0xdcebf2, TEAL = 0x3fa7a5;

  // ---------- Massing ----------
  caja(0, W, 0, 8.2, 0, 1.3, 'liso', NEGRO);
  caja(0, W, 0, 8.2, 1.3, F, 'ladrillo', LAD);
  caja(0, W, 8.2, 9.85, 1.3, 2.6, 'liso', CREMA);
  caja(0, W, 8.2, 9.85, 2.6, F, 'ladrillo', LAD);
  // taller rear volume
  caja(3.2, W, 9.8, 11.9, 8.2, F, 'concreto', CONC);
  caja(3.1, W, 11.9, 12.05, 8.1, F, 'liso', 0xc9c9c4);
  ventana('frente', 3.7, 5.6, 10.75, 11.6, 8.2, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('frente', 6.2, 8.1, 10.75, 11.6, 8.2, {vidrio: VID, marco: BLANCO, nx: 3});
  // water tank
  caja(6.7, 7.8, 12.05, 12.7, 10.2, 11.3, 'liso', 0x202124);
  caja(6.6, 7.9, 12.7, 12.9, 10.1, 11.4, 'liso', 0x292a2d);

  // ---------- Ground floor and first-floor frame ----------
  const pil = [[0, 0.45], [4.42, 4.8], [8.42, W]];
  for (const q of pil) caja(q[0], q[1], 0, 5.4, -0.18, 0, 'liso', NEGRO);
  caja(0.45, 8.42, 2.58, 2.74, -0.16, 0, 'liso', NEGRO2);
  caja(0.45, 8.42, 0, 0.12, -0.12, 0, 'concreto', 0x6d6c69);

  // white geometric grille doors
  const reja = (a0, a1, nx) => {
    pano('frente', a0, a1, 0.12, 2.5, -0.02, 'vidrio', 0x20272c);
    const ny = 6, y0 = 0.15, y1 = 2.05, t = 0.022;
    const dx = (a1 - a0) / nx, dy = (y1 - y0) / ny;
    for (let i = 0; i <= nx; i++) {
      const x = Math.min(Math.max(a0 + i * dx, a0 + t), a1 - t);
      caja(x - t, x + t, y0, y1, -0.08, 0, 'metal', BLANCO);
    }
    for (let j = 0; j <= ny; j++)
      caja(a0, a1, y0 + j * dy - t, y0 + j * dy + t, -0.08, 0, 'metal', BLANCO);
    rejilla(a0, a1, y0, y1, nx, ny, (b0, b1, c0, c1, i, j) => {
      if ((i + j) % 2 === 0) {
        const m = (b0 + b1) / 2, n = (c0 + c1) / 2;
        pano('frente', b0, b1, n - 0.018, n + 0.018, -0.07, 'metal', BLANCO);
        pano('frente', m - 0.018, m + 0.018, c0, c1, -0.07, 'metal', BLANCO);
      }
    }, {margenX: 0, margenY: 0});
    ventana('frente', a0, a1, 2.1, 2.52, 0, {vidrio: VID, marco: BLANCO, grosor: 0.05, nx: nx});
  };
  reja(0.5, 1.6, 4);
  reja(4.88, 5.75, 3);

  // printed shopfront panels
  const cartel = (a0, a1, lineas, tono) => {
    const y0 = 0.25, y1 = 2.5;
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: AZUL, marco: BLANCO, grosor: 0.05});
    pano('frente', a0 + 0.06, a1 - 0.06, y0 + 0.06, y1 - 0.06, -0.075, 'liso', tono);
    const w = a1 - a0;
    cuad([a0 + 0.06, y0 + 0.06, -0.09], [a1 - 0.06, y0 + 0.06, -0.09],
         [a1 - 0.06, y0 + 0.75, -0.09], [a0 + 0.06, y0 + 0.35, -0.09], 'liso', AZUL);
    // figure
    pano('frente', a0 + w * 0.34, a0 + w * 0.68, 0.55, 1.2, -0.105, 'liso', 0xe9eef0);
    pano('frente', a0 + w * 0.42, a0 + w * 0.6, 1.2, 1.45, -0.105, 'liso', 0xc99a7c);
    aviso('frente', a0 + 0.12, a1 - 0.12, 1.98, 2.3, -0.1, lineas[0], {fondo: tono, tinta: 0x1c5c9c});
    aviso('frente', a0 + 0.12, a1 - 0.12, 1.65, 1.93, -0.1, lineas[1], {fondo: tono, tinta: 0x1c5c9c});
  };
  cartel(1.72, 3.0, ['PODOLOGIA', 'LASER'], 0x8fc3e2);
  cartel(3.06, 4.36, ['CUIDADO', 'DE TUS PIES'], 0xc4d6dd);
  cartel(5.85, 6.98, ['LASER', 'PARA HONGOS'], 0x78b4dc);
  cartel(7.04, 8.0, ['PODO', 'LASER'], 0xc4d6dd);

  // ---------- Second storey: window strip and large banners ----------
  ventana('frente', 0.47, 1.45, 2.78, 5.32, 0, {vidrio: VIDC, marco: BLANCO, grosor: 0.07, ny: 3});
  // left banner: woman over blue waves
  const yb = 2.78, yt = 5.32;
  caja(1.47, 4.42, yb, yt, -0.06, 0, 'liso', 0xe3edf2);
  cuad([1.47, yb, -0.075], [4.42, yb, -0.075], [4.42, 3.05, -0.075], [1.47, 4.45, -0.075], 'liso', 0x79bbe3);
  cuad([1.47, yb, -0.09], [3.9, yb, -0.09], [2.8, 3.3, -0.09], [1.47, 3.95, -0.09], 'liso', AZUL);
  cuad([1.47, 3.55, -0.105], [2.8, 3.0, -0.105], [2.85, 3.08, -0.105], [1.47, 3.68, -0.105], 'liso', 0xf4f8fa);
  cuad([2.75, yb, -0.105], [4.3, yb, -0.105], [4.1, 3.75, -0.105], [3.15, 3.95, -0.105], 'liso', 0xf0f1f0);
  cuad([3.2, 3.85, -0.12], [3.75, 3.75, -0.12], [3.85, 4.75, -0.12], [3.25, 4.95, -0.12], 'liso', 0x3b2b26);
  cuad([2.95, 4.1, -0.135], [3.42, 4.0, -0.135], [3.45, 4.62, -0.135], [3.0, 4.72, -0.135], 'liso', 0xd0a184);
  cuad([2.3, 3.55, -0.135], [2.55, 3.35, -0.135], [3.2, 3.95, -0.135], [3.05, 4.12, -0.135], 'liso', 0xd0a184);
  // right banner: PODO LASER logo
  caja(4.8, 8.42, yb, yt, -0.06, 0, 'liso', PALIDO);
  cuad([4.8, yb, -0.075], [8.42, yb, -0.075], [8.42, 3.7, -0.075], [4.8, 3.05, -0.075], 'liso', CELESTE);
  cuad([6.0, yb, -0.09], [8.42, yb, -0.09], [8.42, 3.3, -0.09], [7.4, 2.95, -0.09], 'liso', 0x6fb2dc);
  const S = [[5.75, 4.95], [5.45, 5.0], [5.25, 4.75], [5.35, 4.45], [5.65, 4.15], [5.72, 3.8], [5.5, 3.5], [5.2, 3.5], [5.08, 3.75]];
  for (let i = 0; i < S.length - 1; i++) {
    const a = S[i], b = S[i + 1];
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
    const u = -dy / l * 0.04, v = dx / l * 0.04;
    cuad([a[0] - u, a[1] - v, -0.1], [b[0] - u, b[1] - v, -0.1],
         [b[0] + u, b[1] + v, -0.1], [a[0] + u, a[1] + v, -0.1], 'liso', TEAL);
  }
  aviso('frente', 5.85, 8.3, 3.95, 4.5, -0.1, 'PODO LASER', {fondo: PALIDO, tinta: 0x3b8fae});
  // banner seams
  for (const x of [2.95, 6.6]) caja(x - 0.012, x + 0.012, yb, yt, -0.068, 0, 'metal', 0xc2ced4);

  // ---------- Third storey: projecting black band ----------
  const P = -0.65;
  caja(0, W, 5.38, 5.85, P, 0, 'liso', NEGRO);
  caja(0, W, 7.65, 8.2, P, 0, 'liso', NEGRO);
  caja(0, 0.16, 5.85, 7.65, P, 0, 'liso', NEGRO);
  caja(W - 0.16, W, 5.85, 7.65, P, 0, 'liso', NEGRO);
  caja(0.16, W - 0.16, 5.85, 7.65, -0.3, 0, 'liso', NEGRO2);
  ventana('frente', 0.18, 4.28, 5.87, 7.63, -0.3, {vidrio: VID, marco: NEGRO2, grosor: 0.05, nx: 4});
  ventana('frente', 4.32, 8.42, 5.87, 7.63, -0.3, {vidrio: VID, marco: NEGRO2, grosor: 0.05, nx: 4});
  for (const y of [6.38, 7.02]) caja(0.1, W - 0.1, y, y + 0.08, P - 0.03, P + 0.05, 'metal', BLANCO);
  caja(0, W, 5.84, 5.89, P - 0.03, P + 0.05, 'metal', 0xb9bdbf);
  for (const x of [2.2, 4.3, 6.4]) caja(x - 0.025, x + 0.025, 5.85, 7.65, P + 0.02, -0.3, 'metal', NEGRO2);
  aviso('frente', 2.35, 3.3, 6.5, 6.98, -0.38, 'SE ARRIENDA', {fondo: 0xc9b637, tinta: 0x2a2a22});
  aviso('frente', 5.2, 6.15, 6.5, 6.98, -0.38, 'SE ARRIENDA', {fondo: 0xc9b637, tinta: 0x2a2a22});

  // ---------- Fourth storey: recessed terrace ----------
  techo(0, W, P, 1.3, 8.215, 'concreto', 0x8d8b86);
  caja(0, 0.16, 8.2, 9.85, P, 1.3, 'liso', NEGRO2);
  caja(W - 0.16, W, 8.2, 9.85, P, 1.3, 'liso', NEGRO2);
  caja(4.42, 4.58, 8.2, 9.85, -0.45, 1.3, 'liso', BLANCO);
  ventana('frente', 0.55, 3.5, 8.45, 9.65, 1.3, {vidrio: VIDC, marco: BLANCO, nx: 5});
  ventana('frente', 3.6, 4.36, 8.22, 9.65, 1.3, {vidrio: 0x23292e, marco: NEGRO2});
  ventana('frente', 4.68, 5.4, 8.22, 9.65, 1.3, {vidrio: VIDC, marco: BLANCO});
  ventana('frente', 5.6, 8.3, 8.45, 9.65, 1.3, {vidrio: VIDC, marco: BLANCO, nx: 5});
  // white railing with irregular horizontal pattern
  baranda('frente', 0.05, W - 0.05, 8.2, P + 0.06, {alto: 0.85, color: BLANCO, cada: 0.72});
  for (const y of [8.42, 8.68]) caja(0.05, W - 0.05, y, y + 0.045, P + 0.03, P + 0.08, 'metal', BLANCO);
  for (let i = 0; i < 11; i++) {
    const x = 0.25 + i * 0.75, y = i % 2 ? 8.55 : 8.81;
    caja(x, x + 0.6, y, y + 0.04, P + 0.03, P + 0.08, 'metal', BLANCO);
  }

  // ---------- Shallow gable roof ----------
  caja(0, W, 9.82, 10.0, P - 0.05, F, 'liso', CREMA);
  const pk = 4.1, yr = 10.42, zf = P - 0.05;
  cuad([0, 10.0, zf], [pk, 9.95, zf], [W, 10.0, zf], [pk, yr, zf], 'liso', BLANCO);
  cuad([0, 10.0, F], [pk, 9.95, F], [W, 10.0, F], [pk, yr, F], 'liso', CREMA);
  cuad([0, 10.01, zf], [pk, yr, zf], [pk, yr, F], [0, 10.01, F], 'metal', 0x9a9c9b);
  cuad([pk, yr, zf], [W, 10.01, zf], [W, 10.01, F], [pk, yr, F], 'metal', 0x9a9c9b);
  // dark roof edge
  cuad([0, 10.0, zf - 0.01], [pk, yr - 0.02, zf - 0.01], [pk, yr + 0.05, zf - 0.01], [0, 10.07, zf - 0.01], 'metal', 0x4a4c4e);
  cuad([pk, yr - 0.02, zf - 0.01], [W, 10.0, zf - 0.01], [W, 10.07, zf - 0.01], [pk, yr + 0.05, zf - 0.01], 'metal', 0x4a4c4e);

  // ---------- Back (inferred) ----------
  for (let k = 0; k < 3; k++) {
    const y = 3.4 + k * 2.6;
    // recessed-looking flush glazing kept inside the lot
    for (const x of [1.0, 5.2]) {
      cuad([x, y, F - 0.001 + 0.001], [x + 2.2, y, F], [x + 2.2, y + 1.2, F], [x, y + 1.2, F], 'vidrio', VID);
    }
  }
}
