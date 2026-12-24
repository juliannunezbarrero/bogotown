export const medidas = { ancho: 15.7, fondo: 29.2, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0.6, R = 15.7, F = 29.2;
  const BR = 0xa9684a, BR2 = 0x8f5239, BR3 = 0xb5755a, DARK = 0x25282b, FR = 0x33302e;
  const GL = 0x5d6d78, GLC = 0x9fb0b4, CON = 0x9b958a;
  const yb = 3.5, yt = 12.7;
  const sills = [4.9, 7.6, 10.3];
  const H = 1.4;

  // ---------- main volumes ----------
  caja(1.6, R, 0, yb, 1.0, F, 'ladrillo', BR2);           // recessed ground floor
  caja(L, R, yb, yt, 1.3, F, 'ladrillo', BR);             // upper body
  caja(L, 4.8, yb, yt, 0, 1.3, 'ladrillo', BR);           // front skin, solid parts
  caja(6.9, 8.1, yb, yt, -0.12, 1.3, 'ladrillo', BR);
  caja(10.0, R, yb, yt, 0, 1.3, 'ladrillo', BR);

  // ---------- recessed balconies ----------
  const recesos = [[4.8, 6.9], [8.1, 10.0]];
  for (const [a, b] of recesos) {
    let y = yb;
    for (let f = 0; f < 3; f++) {
      const s = sills[f];
      caja(a, b, y, s - 0.15, 0, 1.3, 'ladrillo', BR);
      y = s + 1.55;
      // stepped projecting planter
      caja(a, b, s - 0.95, s - 0.75, -0.12, 0, 'ladrillo', BR2);
      caja(a, b, s - 0.75, s - 0.55, -0.24, 0, 'ladrillo', BR2);
      caja(a, b, s - 0.55, s - 0.1, -0.36, 0, 'ladrillo', BR3);
      caja(a, b, s - 0.1, s - 0.04, -0.4, 0, 'ladrillo', BR2);
      ventana('frente', a + 0.12, b - 0.12, s - 0.1, s + H, 1.3, {vidrio: GL, marco: FR, nx: 2, ny: 1});
      if (f === 0) {
        baranda('frente', a + 0.03, b - 0.03, s - 0.04, -0.08, {alto: 1.58, color: DARK, cada: 0.14});
      } else {
        for (let k = 0; k < 4; k++) {
          const px = a + 0.25 + k * 0.43;
          caja(px, px + 0.3, s - 0.04, s + 0.1 + 0.05 * ((k + f) % 3), -0.28, -0.08, 'liso', 0x65703f);
        }
      }
    }
    caja(a, b, y, yt, 0, 1.3, 'ladrillo', BR);
  }

  // ---------- flush front windows ----------
  const rombos = (a, b, y0, y1, z) => {
    const n = 5, w = (b - a) / n, t = 0.025;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < 4; j++) {
        const h = (y1 - y0) / 4, xa = a + i * w, ya = y0 + j * h;
        cuad([xa, ya, z], [xa + t, ya, z], [xa + w, ya + h, z], [xa + w - t, ya + h, z], 'metal', 0xb9b9b2);
        cuad([xa + w - t, ya, z], [xa + w, ya, z], [xa + t, ya + h, z], [xa, ya + h, z], 'metal', 0xb9b9b2);
      }
    }
  };
  for (let f = 0; f < 3; f++) {
    const s = sills[f];
    for (const [a, b] of [[2.9, 4.75], [10.05, 11.6], [13.1, 14.8]]) {
      ventana('frente', a, b, s, s + H, 0, {vidrio: a < 4 ? GLC : GL, marco: FR, nx: 2, ny: 1});
      caja(a - 0.08, b, s - 0.12, s - 0.02, -0.07, 0, 'ladrillo', BR2);
      pano('frente', a - 0.1, b, s + H + 0.03, s + H + 0.28, -0.012, 'ladrillo', BR3);
      if (f === 0) rombos(a + 0.05, b - 0.05, s + 0.04, s + H - 0.04, -0.065);
    }
    // glazed return of the corner window into the balcony
    ventana('izq', 0.08, 1.2, s, s + H, 10.0, {vidrio: GL, marco: FR});
  }
  aviso('frente', 3.9, 4.65, 5.45, 5.95, -0.075, 'SE ARRIENDA 321 417 8126', {fondo: 0xf0eeee, tinta: 0xc02a2a});

  // ---------- left facade ----------
  const bahias = [6.3, 16.1, 25.2];
  for (let f = 0; f < 3; f++) {
    const s = sills[f];
    ventana('izq', 1.2, 1.65, s + 0.3, s + 1.05, L, {vidrio: 0x2e3338, marco: FR, grosor: 0.05});
    for (const c of [3.7, 10.2, 12.5, 19.6, 21.9]) {
      const w = (c === 10.2 || c === 21.9) ? 0.5 : 0.72;
      ventana('izq', c - w, c + w, s, s + H, L, {vidrio: GL, marco: FR, nx: 2, ny: 1});
      caja(L - 0.07, L, s - 0.12, s - 0.02, c - w - 0.08, c + w + 0.08, 'ladrillo', BR2);
      pano('izq', c - w - 0.1, c + w + 0.1, s + H + 0.03, s + H + 0.28, L - 0.012, 'ladrillo', BR3);
    }
    for (const c of bahias) {
      const z0 = c - 1.1, z1 = c + 1.1;
      const top = f === 2 ? yt : s + H + 0.2;
      caja(0.08, L, s - 0.5, top, z0, z1, 'ladrillo', BR);
      caja(0.22, L, s - 0.68, s - 0.5, z0 + 0.08, z1 - 0.08, 'ladrillo', BR2);
      caja(0.36, L, s - 0.86, s - 0.68, z0 + 0.16, z1 - 0.16, 'ladrillo', BR2);
      caja(0.02, L, s - 0.14, s - 0.04, z0 - 0.05, z1 + 0.05, 'ladrillo', BR2);
      ventana('izq', z0 + 0.06, z1 - 0.06, s, s + H, 0.08, {vidrio: GL, marco: DARK, nx: 3, ny: 1});
      ventana('frente', 0.13, L - 0.02, s, s + H, z0, {vidrio: GL, marco: DARK, grosor: 0.05});
      ventana('fondo', 0.13, L - 0.02, s, s + H, z1, {vidrio: GL, marco: DARK, grosor: 0.05});
    }
  }

  // ---------- back facade ----------
  for (let f = 0; f < 3; f++) {
    const s = sills[f];
    rejilla(1.6, 14.8, s, s + H, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.7, a1 - 0.7, y0, y1, F, {vidrio: GL, marco: FR, nx: 2, ny: 1});
    }, {margenX: 0, margenY: 0});
  }
  ventana('fondo', 3, 5, 1.2, 2.5, F, {vidrio: GL, marco: FR, nx: 2});
  ventana('fondo', 11, 13, 1.2, 2.5, F, {vidrio: GL, marco: FR, nx: 2});

  // ---------- roof, cornices, glazed terrace screen ----------
  techo(L, R, 0, F, yt + 0.02, 'concreto', 0x8d8880);
  const vidrioTerraza = (cara, a0, a1, p) => {
    const y0 = 12.95, y1 = 14.15, n = Math.max(2, Math.round((a1 - a0) / 1.15));
    const bar = (u0, u1, v0, v1, t) => {
      if (cara === 'frente') caja(u0, u1, v0, v1, p - t, p + t, 'metal', DARK);
      else caja(p - t, p + t, v0, v1, u0, u1, 'metal', DARK);
    };
    if (cara === 'frente') caja(a0, a1, y0, y1, p - 0.02, p + 0.02, 'vidrio', 0x6b7a80);
    else caja(p - 0.02, p + 0.02, y0, y1, a0, a1, 'vidrio', 0x6b7a80);
    bar(a0, a1, y1 - 0.06, y1 + 0.02, 0.05);
    bar(a0, a1, y0 - 0.02, y0 + 0.05, 0.05);
    for (let i = 0; i <= n; i++) {
      const u = a0 + (a1 - a0 - 0.06) * i / n;
      bar(u, u + 0.06, y0, y1, 0.045);
    }
  };
  for (const [a, b] of [[2.2, 6.9], [8.1, 14.2]]) {
    caja(a, b, 12.35, 12.55, -0.1, 0, 'ladrillo', BR2);
    caja(a, b, 12.55, 12.75, -0.2, 0, 'ladrillo', BR2);
    caja(a, b, 12.7, 12.95, -0.28, 0.4, 'ladrillo', BR2);
    vidrioTerraza('frente', a, b, 0.15);
  }
  // front piers with vents
  for (const [a, b] of [[L, 2.2], [6.9, 8.1], [14.2, R]]) {
    caja(a, b, yt, 14.3, -0.12, 1.2, 'ladrillo', BR);
    caja(Math.max(0.5, a - 0.08), Math.min(R, b + 0.08), 14.3, 14.5, -0.2, 1.28, 'ladrillo', BR2);
    pano('frente', a + 0.3, b - 0.3, 13.85, 14.15, -0.13, 'liso', 0x1d1a19);
  }
  caja(L, 2.2, 12.35, yt, -0.12, 0, 'ladrillo', BR);
  caja(14.2, R, 12.35, yt, -0.12, 0, 'ladrillo', BR);
  // left side: cornice, piers and screens
  const pil = [1.2, 9.0, 18.4, 27.9];
  for (let i = 0; i < 3; i++) {
    const a = i === 0 ? 1.2 : pil[i] + 0.9, b = pil[i + 1];
    caja(0.45, L, 12.4, 12.6, a, b, 'ladrillo', BR2);
    caja(0.3, 1.0, 12.6, 12.95, a, b, 'ladrillo', BR2);
    vidrioTerraza('izq', a, b, 0.8);
  }
  for (let i = 1; i < 4; i++) {
    const a = pil[i], b = i === 3 ? F : a + 0.9;
    caja(0.5, 1.6, 12.4, 14.3, a, b, 'ladrillo', BR);
    caja(0.42, 1.68, 14.3, 14.5, a - 0.06, Math.min(F, b + 0.06), 'ladrillo', BR2);
  }
  for (const c of bahias) caja(0.02, L, yt, 12.95, c - 1.15, c + 1.15, 'ladrillo', BR2);
  // back and party wall parapets
  caja(1.6, R, yt, 13.6, F - 0.2, F, 'ladrillo', BR);
  caja(R - 0.2, R, yt, 13.8, 1.2, F - 0.2, 'ladrillo', BR);
  // set-back rooftop volume with strip windows
  caja(3.4, 13.2, yt, 14.7, 12, 26.5, 'ladrillo', BR);
  caja(3.25, 13.35, 14.7, 14.9, 11.85, 26.65, 'ladrillo', BR2);
  techo(3.45, 13.15, 12.05, 26.45, 14.9, 'concreto', 0x858078);
  ventana('izq', 13, 25.5, 13.3, 14.4, 3.4, {vidrio: GL, marco: FR, nx: 10});
  ventana('frente', 4.2, 12.4, 13.0, 14.4, 12, {vidrio: GL, marco: FR, nx: 7});

  // ---------- ground floor ----------
  caja(0, 8.1, 0, 0.5, -1.4, 1.0, 'ladrillo', BR2);
  techo(0, 8.1, -1.4, 1.0, 0.51, 'concreto', CON);
  caja(8.1, R, 0, 0.15, -1.4, 1.0, 'concreto', CON);
  caja(8.1, 10.0, 0.15, 0.32, 0.4, 1.0, 'concreto', CON);
  caja(0, 1.6, 0, 0.5, 1.0, F, 'ladrillo', BR2);
  techo(0, 1.6, 1.0, F, 0.51, 'concreto', CON);
  // columns carrying the overhang
  caja(L, 1.3, 0.5, yb, 0, 0.7, 'ladrillo', BR);
  caja(6.9, 8.1, 0, yb, 0, 1.0, 'ladrillo', BR);
  caja(14.9, R, 0, yb, 0, 1.0, 'ladrillo', BR);
  for (let i = 1; i <= 9; i++) {
    const z = i * 3.15;
    caja(L, 1.1, 0.5, yb, z, z + 0.5, 'ladrillo', BR);
  }
  caja(L, 1.1, 3.2, yb, 0.7, F, 'ladrillo', BR2);
  // left side: dark gate and windows
  caja(1.54, 1.6, 0.5, 2.9, 1.5, 2.9, 'metal', DARK);
  for (let i = 1; i < 9; i++) {
    const z = i * 3.15 + 1.0;
    ventana('izq', z, z + 1.6, 1.3, 2.9, 1.6, {vidrio: 0x3c464d, marco: DARK, nx: 2});
  }
  // shopfront
  ventana('frente', 1.9, 6.7, 0.55, 3.2, 1.0, {vidrio: 0x3f5260, marco: DARK, nx: 5, ny: 2});
  pano('frente', 2.1, 4.6, 1.0, 1.9, 0.92, 'liso', 0x2874a8);
  aviso('frente', 4.85, 6.5, 1.0, 1.9, 0.92, 'EXAMEN MÉDICO', {fondo: 0x2f86bd, tinta: 0xffffff});
  // entrance
  ventana('frente', 8.3, 9.9, 0.32, 3.1, 1.0, {vidrio: 0x2f373c, marco: DARK, nx: 4, ny: 1});
  caja(10.15, 10.95, 1.1, 2.7, 0.94, 1.0, 'liso', 0x262b55);
  aviso('frente', 10.18, 10.92, 1.15, 2.65, 0.93, 'COLOMBIA', {fondo: 0x2b3163, tinta: 0xf0c63a});
  // barred windows, right side
  for (const [a, b] of [[11.3, 12.8], [13.1, 14.6]]) {
    ventana('frente', a, b, 1.6, 2.9, 1.0, {vidrio: 0x3c464d, marco: 0x5a3527, nx: 3, ny: 2});
    baranda('frente', a, b, 1.6, 0.93, {alto: 1.3, color: DARK, cada: 0.16});
  }

  // ---------- main yellow sign with hazard border ----------
  const sx0 = 0.5, sx1 = 4.95, sy0 = 3.45, sy1 = 4.65;
  caja(sx0, sx1, sy0, sy1, -0.16, 0, 'liso', 0x1e1d1a);
  for (let i = 0; i < 18; i++) {
    const x = sx0 + 0.03 + i * 0.245;
    for (const y of [sy0, sy1 - 0.08]) {
      cuad([x, y, -0.17], [x + 0.12, y, -0.17], [x + 0.18, y + 0.08, -0.17], [x + 0.06, y + 0.08, -0.17], 'liso', 0xf0dc3c);
    }
  }
  aviso('frente', sx0 + 0.06, sx1 - 0.06, sy0 + 0.09, sy1 - 0.09, -0.175, 'EXAMEN MÉDICO PARA EL PASE', {fondo: 0xf2e04a, tinta: 0x1c1c1c});

  // ---------- forecourt wall and railings ----------
  caja(0, 8.1, 0.5, 0.8, -1.4, -1.2, 'ladrillo', BR);
  baranda('frente', 0.1, 8.05, 0.8, -1.3, {alto: 1.3, color: DARK, cada: 0.17});
  baranda('frente', 10.2, 15.5, 0.15, -1.3, {alto: 1.6, color: DARK, cada: 0.17});
  caja(0, 0.2, 0.5, 0.8, -1.2, F, 'ladrillo', BR);
  baranda('izq', -1.2, F - 0.1, 0.8, 0.1, {alto: 1.2, color: DARK, cada: 0.2});
}
