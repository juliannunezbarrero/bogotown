export const medidas = { ancho: 38.5, fondo: 17.1, alto: 18.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0754a, BR2 = 0x95603c, AZ = 0x2b4279, AZ2 = 0x243866, COL = 0x4d5c6b;
  const BLANCO = 0xd9d9d4, MARCO = 0xb9bcba, NEGRO = 0x1c1d20, TEJA = 0x8b948b, TEJA2 = 0x7b857c;
  const VID = [0x9aa3a6, 0x6d7a82, 0xb3b5b0, 0x55626b, 0x87939a, 0xa6a8a2, 0x4a555e];
  const F = 1.3;            // brick facade plane
  const YB = 2.6, YT = 16;  // underside of the upper floors, top of the walls
  const ZG = 4.55;          // recessed ground floor wall
  const ZR = 7, YR = 17.7;  // ridge
  const W = 16.6, N = 5, H = 2.5;
  const mods = [{x: 0.4, r: 0.6}, {x: 19.8, r: 0.15}];
  const yAtras = z => YR - (z - ZR) * 0.183;
  const vid = k => VID[((k % 7) + 7) % 7];

  // ---------- ground floor ----------
  caja(0.4, 5.6, 0, YB, ZG, 13.9, 'ladrillo', BR);
  caja(5.6, 33.4, 0, YB, ZG, 16, 'ladrillo', BR);
  caja(33.4, 35.2, 0, YB, ZG, 7.4, 'ladrillo', BR);
  caja(33.4, 36.4, 0, YB, 7.4, 12.2, 'ladrillo', BR);

  // ---------- rear body and right rear block ----------
  caja(0.4, 5.6, YB, YT, 5.6, 13.9, 'ladrillo', BR);
  caja(5.6, 33.4, YB, YT, 5.6, 16, 'ladrillo', BR);
  caja(33.4, 36.4, YB, YT, 5.6, 12.2, 'ladrillo', BR);
  caja(36.4, 38.0, 0, 17.5, 7.4, 11.5, 'ladrillo', BR);
  caja(36.4, 38.05, 17.5, 17.6, 7.35, 11.5, 'concreto', 0x9a8a7a);

  // soffits over the arcade
  const sof = (x0, x1, z0, z1) =>
    cuad([x0, YB, z0], [x1, YB, z0], [x1, YB, z1], [x0, YB, z1], 'liso', 0x77797a);
  sof(0.4, 17, F - 0.1, ZG);
  sof(17, 19.8, 2.6, ZG);
  sof(19.8, 36.4, F - 0.1, ZG);
  sof(35.2, 36.4, ZG, 7.4);
  sof(36.4, 37.5, 2.6, 7.4);

  // diamond security grille on the front
  const reja = (a0, a1, y0, y1, p) => {
    const w = a1 - a0, h = y1 - y0, s = 0.32, g = 0.03, z = p - 0.065;
    for (let c = -h + s / 2; c < w - 0.05; c += s) {
      const t0 = Math.max(0, -c), t1 = Math.min(h, w - c - g);
      if (t1 - t0 < 0.08) continue;
      cuad([a0 + c + t0, y0 + t0, z], [a0 + c + t0 + g, y0 + t0, z],
           [a0 + c + t1 + g, y0 + t1, z], [a0 + c + t1, y0 + t1, z], 'metal', 0xc9c9c2);
      cuad([a1 - c - t0, y0 + t0, z], [a1 - c - t0 - g, y0 + t0, z],
           [a1 - c - t1 - g, y0 + t1, z], [a1 - c - t1, y0 + t1, z], 'metal', 0xc9c9c2);
    }
  };

  // sloping brick parapet at the end of a module
  const hastial = (x0, x1) => {
    const ya = 16.45, yb = 18.0, zm = 5.6;
    for (const x of [x0, x1]) {
      cuad([x, YT, F], [x, YT, zm], [x, yb, zm], [x, ya, F], 'ladrillo', BR);
      cuad([x, YT, zm], [x, YT, 9], [x, yb, 9], [x, yb, zm], 'ladrillo', BR);
    }
    pano('frente', x0, x1, YT, ya, F, 'ladrillo', BR);
    pano('fondo', x0, x1, YT, yb, 9, 'ladrillo', BR);
    cuad([x0, ya, F], [x1, ya, F], [x1, yb, zm], [x0, yb, zm], 'concreto', 0xa08a78);
    techo(x0, x1, zm, 9, yb, 'concreto', 0xa08a78);
  };

  mods.forEach((m, mi) => {
    const x0 = m.x, a = x0 + 5.3, b = x0 + 11.3, x1 = x0 + W, zb = F + m.r;

    // brick bays and blue central bay
    caja(x0, a, YB, YT, F, 5.6, 'ladrillo', BR);
    caja(b, x1, YB, YT, F, 5.6, 'ladrillo', BR);
    caja(a, b, YB, YT, zb, 5.6, 'liso', AZ);
    // continuous blue band above the arcade
    caja(x0 - 0.03, x1 + 0.06, YB, 3.5, F - 0.1, F + 0.75, 'liso', AZ);
    pano('der', F + 0.75, 5.6, YB, 3.5, x1 + 0.03, 'liso', AZ);
    pano('izq', F + 0.75, 5.6, YB, 3.5, x0 - 0.03, 'liso', AZ);
    // blue plinth below the first central windows
    caja(a + 0.15, b - 0.15, 3.5, 4.1, F - 0.03, zb, 'liso', AZ);

    // projecting top floor of the left module
    if (mi === 0) {
      caja(a, b, 13.2, YT, F, zb, 'liso', AZ);
      cuad([a, 13.2, F], [b, 13.2, F], [b, 13.2, zb], [a, 13.2, zb], 'liso', AZ2);
    }

    for (let k = 0; k < N; k++) {
      const y0 = 4.5 + k * H, y1 = y0 + 1.25;
      [x0 + 1.02, x0 + 2.74, b + 1.02, b + 2.74].forEach((wx, i) => {
        ventana('frente', wx, wx + 1.52, y0, y1, F,
          {vidrio: vid(k * 3 + i * 2 + mi), marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
        pano('frente', wx - 0.05, wx + 1.57, y0 - 0.2, y0, F - 0.012, 'ladrillo', BR2);
        if (k === 0 || (k === 1 && mi === 0 && i < 2)) reja(wx, wx + 1.52, y0, y1, F);
      });
      const p = (mi === 0 && k === N - 1) ? F : zb;
      const yy = 4.13 + k * H;
      [[a + 0.12, a + 2.94], [a + 3.06, b - 0.12]].forEach((w, i) => {
        ventana('frente', w[0], w[1], yy, yy + 1.62, p,
          {vidrio: vid(k * 2 + i * 3 + mi * 2 + 2), marco: MARCO, grosor: 0.06, nx: 3, ny: 1});
        if (k === 0) reja(w[0], w[1], yy, yy + 1.62, p);
      });
    }

    // downpipes on both sides of the central bay
    caja(a - 0.2, a - 0.09, 3.1, 15.98, F - 0.12, F, 'metal', BLANCO);
    caja(b + 0.08, b + 0.19, 3.7, 15.98, F - 0.12, F, 'metal', BLANCO);
    caja(b + 0.4, b + 0.51, 3.55, 15.98, F - 0.12, F, 'metal', BLANCO);
    caja(b + 0.53, b + 0.59, 3.5, 15.98, F - 0.07, F, 'metal', 0x5a2f28);
    caja(b + 0.08, b + 0.51, 3.55, 3.68, F - 0.12, F, 'metal', BLANCO);
    caja(b + 0.4, b + 0.52, 3.15, 3.55, F - 0.2, F - 0.08, 'metal', NEGRO);

    // gutter and corrugated sloping roof
    caja(x0, x1, 15.93, 16.12, F - 0.25, F + 0.02, 'metal', BLANCO);
    const n = 33, dx = (W - 0.4) / n;
    for (let i = 0; i < n; i++) {
      inclinado(x0 + 0.2 + i * dx, x0 + 0.2 + (i + 1) * dx, 16.12, F - 0.25, YR, ZR,
        'concreto', i % 2 ? TEJA : TEJA2);
    }
    hastial(x0, x0 + 0.22);
    hastial(x1 - 0.22, x1);
    // brick upstands beside the ridge
    caja(x0 + 2.6, x0 + 5.2, 16.5, 18.4, 6.2, 7.4, 'ladrillo', BR);
    caja(x0 + 2.55, x0 + 5.25, 18.4, 18.5, 6.15, 7.45, 'concreto', 0x9a8a7a);
    caja(b - 0.3, b + 1.3, 16.5, 18.1, 6.2, 7.4, 'ladrillo', BR);

    // arcade columns
    const cs = mi === 0 ? [0.35, 4.0, 8.2, 12.4, 16.2] : [-0.6, 3.8, 8.2, 12.5, 16.2];
    cs.forEach((c, i) => {
      const z = (mi === 1 && i === 0) ? 2.65 : F;
      caja(x0 + c - 0.3, x0 + c + 0.3, 0, YB, z, z + 0.65, 'liso', COL);
    });
  });
  caja(16.95, 17.5, 0, YB, 2.65, 3.3, 'liso', COL);

  // ---------- rear roof ----------
  [[0.4, 5.6, 13.9], [5.6, 33.4, 16], [33.4, 36.4, 12.2]].forEach(q => {
    inclinado(q[0], q[1], yAtras(q[2]), q[2], YR, ZR, 'concreto', TEJA);
    cuad([q[0], yAtras(q[2]), q[2]], [q[1], yAtras(q[2]), q[2]], [q[1], YR, ZR], [q[0], YR, ZR], 'concreto', TEJA);
    pano('fondo', q[0], q[1], YT, yAtras(q[2]), q[2], 'ladrillo', BR);
  });
  [[0.4, ZR, 13.9], [5.6, 13.9, 16], [33.4, 12.2, 16], [36.4, ZR, 12.2]].forEach(q => {
    cuad([q[0], YT, q[1]], [q[0], YT, q[2]], [q[0], yAtras(q[2]), q[2]], [q[0], yAtras(q[1]), q[1]], 'ladrillo', BR);
  });
  caja(17, 19.8, YT, 17.75, 5.6, 7.2, 'ladrillo', BR);

  // ---------- recess between the two modules ----------
  caja(17, 19.8, YB, 3.5, 2.6, 5.6, 'liso', AZ);
  caja(17, 19.8, 3.5, 4.0, 2.6, 2.8, 'ladrillo', BR);
  baranda('frente', 17.03, 19.77, 4.0, 2.7, {alto: 1.35, color: NEGRO, cada: 0.16});
  pano('frente', 17.1, 18.6, 3.5, 15.9, 5.58, 'liso', AZ);
  for (let k = 0; k < N; k++) {
    ventana('frente', 17.2, 18.5, 4.2 + k * H, 5.75 + k * H, 5.58,
      {vidrio: vid(k * 2 + 1), marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
  }

  // ---------- right side: terrace and stair window strip ----------
  caja(36.4, 37.5, YB, 3.5, 2.6, 7.4, 'liso', AZ);
  caja(37.32, 37.5, 3.5, 3.75, 2.6, 7.4, 'ladrillo', BR);
  caja(36.4, 37.32, 3.5, 3.75, 2.6, 2.78, 'ladrillo', BR);
  baranda('der', 2.65, 7.38, 3.75, 37.41, {alto: 1.6, color: NEGRO, cada: 0.16});
  baranda('frente', 36.42, 37.4, 3.75, 2.69, {alto: 1.6, color: NEGRO, cada: 0.16});
  caja(36.85, 37.45, 0, YB, 5.2, 5.85, 'liso', COL);
  pano('der', 7.4, 11.5, YB, 3.5, 38.015, 'liso', AZ);
  pano('frente', 36.4, 38.0, YB, 3.5, 7.385, 'liso', AZ);
  pano('der', 6.0, 7.38, 3.5, 15.9, 36.42, 'liso', AZ);
  // left side: matching stair strip
  pano('izq', 6.0, 7.4, 3.5, 15.9, 0.38, 'liso', AZ);
  for (let k = 0; k < N; k++) {
    const y0 = 4.2 + k * H;
    ventana('der', 6.1, 7.28, y0, y0 + 1.5, 36.42, {vidrio: vid(k + 3), marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
    ventana('izq', 6.1, 7.3, y0, y0 + 1.5, 0.38, {vidrio: vid(k + 1), marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
  }

  // ---------- ground floor fronts ----------
  const cortina = (x0, x1, y0, y1) => {
    caja(x0, x1, y0, y1, ZG - 0.06, ZG, 'metal', NEGRO);
    for (let y = y0 + 0.25; y < y1 - 0.05; y += 0.25)
      pano('frente', x0 + 0.04, x1 - 0.04, y, y + 0.03, ZG - 0.07, 'metal', 0x3a3c40);
  };
  // left module: shutters, doors and dark windows
  cortina(1.0, 3.5, 0.05, 2.4);
  cortina(3.7, 5.2, 0.8, 2.4);
  caja(8.0, 8.9, 0, 2.3, ZG - 0.06, ZG, 'metal', 0x292b2f);
  cortina(9.3, 12.0, 0.75, 2.4);
  ventana('frente', 13.0, 15.8, 0.75, 2.35, ZG, {vidrio: 0x30383d, marco: 0x24262a, nx: 3, ny: 1});
  // centre: access below the recess
  cortina(17.4, 19.2, 0.75, 2.4);
  // right module: glazed shop, then shutters
  ventana('frente', 21.2, 23.7, 0.75, 2.35, ZG, {vidrio: 0x46545a, marco: 0x1f2124, nx: 2, ny: 1});
  pano('frente', 23.05, 23.6, 0.85, 1.75, ZG - 0.08, 'liso', 0x7fae58);
  ventana('frente', 24.0, 25.5, 0.75, 2.35, ZG, {vidrio: 0x46545a, marco: 0x1f2124, nx: 2, ny: 1});
  ventana('frente', 25.65, 26.6, 0.05, 2.35, ZG, {vidrio: 0x394449, marco: 0x1f2124, nx: 1, ny: 1});
  cortina(29.3, 30.9, 0.75, 2.4);
  caja(31.0, 31.85, 0, 2.35, ZG - 0.06, ZG, 'metal', 0x25272b);
  cortina(31.95, 34.6, 0.75, 2.4);
  // dark vent on the right side
  pano('der', 5.0, 7.0, 0.8, 2.4, 35.22, 'metal', NEGRO);

  // ---------- rear facade ----------
  pano('fondo', 0.4, 5.6, YB, 3.5, 13.915, 'liso', AZ);
  pano('fondo', 5.6, 33.4, YB, 3.5, 16.015, 'liso', AZ);
  pano('fondo', 33.4, 36.4, YB, 3.5, 12.215, 'liso', AZ);
  for (let k = 0; k < N; k++) {
    const y0 = 4.5 + k * H, y1 = y0 + 1.25;
    rejilla(6.2, 32.8, y0, y1, 12, 1, (a0, a1, b0, b1, i) => {
      ventana('fondo', a0, a1, b0, b1, 16,
        {vidrio: vid(i * 2 + k), marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
    }, {margenX: 0.32, margenY: 0});
    ventana('fondo', 1.3, 2.8, y0, y1, 13.9, {vidrio: vid(k), marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
    ventana('fondo', 3.0, 4.5, y0, y1, 13.9, {vidrio: vid(k + 2), marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
    ventana('fondo', 34.0, 35.6, y0, y1, 12.2, {vidrio: vid(k + 4), marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
  }
  for (let i = 0; i < 6; i++) {
    const x = 7.2 + i * 4.4;
    ventana('fondo', x, x + 1.8, 1.0, 2.2, 16, {vidrio: 0x55626b, marco: MARCO, nx: 2, ny: 1});
  }
}
