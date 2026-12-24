export const medidas = { ancho: 27.7, fondo: 21.1, alto: 26.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 27.7, D = 21.0, H = 2.6, Y0 = 5.4, YS = 21.0, YP = 21.6, YC = 23.6, YT = 24.3;
  const GRIS = 0xb4b7ba, BEIGE = 0x96968a, LAD = 0xc0a474, AMA = 0xdcb040, LOSA = 0xa3a49e,
        MAD = 0x65432f, RAYA = 0x3b271c, BANDA = 0xc9ccce, OSC = 0x2f3336, VID = 0x5d6c76, MURO = 0xcfd0cc;
  const op = (nx, ny) => ({ vidrio: VID, marco: OSC, nx: nx || 1, ny: ny || 1 });

  // mirrored helpers: mx mirrors left/right, mz mirrors front/back
  const B = (mx, mz, x0, x1, y0, y1, z0, z1, m, c) => caja(
    mx ? W - x1 : x0, mx ? W - x0 : x1, y0, y1,
    mz ? D - z1 : z0, mz ? D - z0 : z1, m, c);
  const VF = (mx, mz, a0, a1, y0, y1, p, o) => ventana(mz ? 'fondo' : 'frente',
    mx ? W - a1 : a0, mx ? W - a0 : a1, y0, y1, mz ? D - p : p, o);
  const VL = (mx, mz, a0, a1, y0, y1, p, o) => ventana(mx ? 'der' : 'izq',
    mz ? D - a1 : a0, mz ? D - a0 : a1, y0, y1, mx ? W - p : p, o);

  // horizontal-bar railings
  const railF = (mx, mz, x0, x1, y, z, n, posts) => {
    for (let i = 0; i < n; i++) {
      const h = 1.0 - i * (0.85 / n);
      B(mx, mz, x0, x1, y + h - 0.035, y + h, z, z + 0.035, 'metal', OSC);
    }
    for (let i = 0; i < posts; i++) {
      const x = x0 + (x1 - x0 - 0.05) * i / (posts - 1);
      B(mx, mz, x, x + 0.05, y, y + 1.0, z, z + 0.05, 'metal', OSC);
    }
  };
  const railL = (mx, z0, z1, y, x, n, posts) => {
    for (let i = 0; i < n; i++) {
      const h = 1.0 - i * (0.85 / n);
      B(mx, 0, x, x + 0.035, y + h - 0.035, y + h, z0, z1, 'metal', OSC);
    }
    for (let i = 0; i < posts; i++) {
      const z = z0 + (z1 - z0 - 0.05) * i / (posts - 1);
      B(mx, 0, x, x + 0.05, y, y + 1.0, z, z + 0.05, 'metal', OSC);
    }
  };

  // ---------- main masses ----------
  caja(0.8, 26.9, 0, 5.0, 1.1, 19.9, 'concreto', BEIGE);
  caja(0.6, 27.1, 5.0, Y0, 0.9, 20.1, 'concreto', GRIS);
  caja(2.0, 25.7, Y0, YS, 2.6, 18.4, 'liso', MURO);
  caja(9.55, 18.15, YS, YC, 2.6, 18.4, 'concreto', GRIS);

  // ---------- corner blocks ----------
  for (let mx = 0; mx < 2; mx++) for (let mz = 0; mz < 2; mz++) {
    B(mx, mz, 0.6, 3.5, Y0, YP, 0.9, 5.7, 'concreto', GRIS);
    B(mx, mz, 3.5, 6.1, Y0, YS, 0.9, 5.7, 'ladrillo', LAD);
    B(mx, mz, 3.5, 6.1, YS, YP, 0.9, 5.7, 'concreto', GRIS);
    B(mx, mz, 0.56, 0.7, Y0, YS, 3.3, 5.7, 'ladrillo', LAD);
    if (!mz) B(mx, mz, 2.7, 3.45, Y0 + 0.1, YS - 0.05, 0.87, 0.95, 'liso', 0xd5d8d9);
    for (let i = 0; i < 6; i++) {
      const y = Y0 + i * H;
      if (!mz) VF(mx, mz, 2.76, 3.39, y + 0.3, y + 2.4, 0.87, op(1, 2));
      VF(mx, mz, 4.2, 4.85, y + 1.2, y + 1.85, 0.9, op());
      VL(mx, mz, 1.5, 2.3, y + 0.7, y + 2.2, 0.6, op());
      VL(mx, mz, 4.1, 4.8, y + 1.0, y + 2.0, 0.56, op());
    }
  }

  // ---------- front and back: yellow frame and balconies ----------
  for (let mz = 0; mz < 2; mz++) {
    const n = mz ? 3 : 5, ps = mz ? 3 : 4;
    B(0, mz, 9.55, 10.3, 4.9, YC, 0.1, 2.6, 'liso', AMA);
    B(1, mz, 9.55, 10.3, 4.9, YC, 0.1, 2.6, 'liso', AMA);
    B(0, mz, 9.55, 18.15, YC, YT, 0.1, 2.9, 'liso', AMA);
    B(0, mz, 10.3, 17.4, 4.9, 6.0, 0.1, 0.45, 'liso', AMA);
    B(0, mz, 10.3, 17.4, 4.9, Y0, 0.45, 0.95, 'concreto', LOSA);
    for (let i = 0; i < 7; i++) {
      const y = Y0 + i * H;
      if (i > 0) B(0, mz, 10.3, 17.4, y - 0.28, y, 0.4, 2.6, 'concreto', LOSA);
      VF(0, mz, 10.4, 12.4, y + 0.08, y + 2.25, 2.6, op(mz ? 1 : 2));
      VF(0, mz, 12.95, 17.3, y + 0.08, y + 2.25, 2.6, op(mz ? 2 : 4));
      railF(0, mz, 10.3, 17.4, y, 0.47, n, ps);
    }
    for (let mx = 0; mx < 2; mx++) {
      for (let i = 0; i < 6; i++) {
        const y = Y0 + i * H;
        if (i > 0) B(mx, mz, 6.1, 9.55, y - 0.26, y, 0.8, 2.6, 'concreto', LOSA);
        VF(mx, mz, 6.35, 9.35, y + 0.08, y + 2.25, 2.6, op(mz ? 1 : 3));
        railF(mx, mz, 6.1, 9.55, y, 0.92, n, 3);
      }
      B(mx, mz, 6.1, 9.55, YS - 0.26, YS + 0.12, 0.75, 2.7, 'concreto', LOSA);
    }
  }

  // ---------- left and right: projecting yellow frames ----------
  for (let mx = 0; mx < 2; mx++) {
    B(mx, 0, 0.1, 2.0, 4.9, YS, 5.7, 6.4, 'liso', AMA);
    B(mx, 0, 0.1, 2.0, 4.9, YS, 14.6, 15.3, 'liso', AMA);
    B(mx, 0, 0.1, 2.2, YS, YP, 5.7, 15.3, 'liso', AMA);
    B(mx, 0, 0.1, 0.45, 4.9, 6.0, 6.4, 14.6, 'liso', AMA);
    B(mx, 0, 0.45, 0.65, 4.9, Y0, 6.4, 14.6, 'concreto', LOSA);
    B(mx, 0, 0.6, 2.0, Y0, YS, 9.9, 11.1, 'ladrillo', LAD);
    for (let i = 0; i < 6; i++) {
      const y = Y0 + i * H;
      if (i > 0) B(mx, 0, 0.4, 2.0, y - 0.26, y, 6.4, 14.6, 'concreto', LOSA);
      VL(mx, 0, 6.6, 9.7, y + 0.08, y + 2.25, 2.0, op(2));
      VL(mx, 0, 11.3, 14.4, y + 0.08, y + 2.25, 2.0, op(2));
      railL(mx, 6.4, 14.6, y, 0.47, 3, 4);
    }
  }

  // ---------- podium: timber slats, white bands, joints ----------
  const maderaF = (x0, x1, y0, y1) => {
    caja(x0, x1, y0, y1, 1.03, 1.15, 'liso', MAD);
    for (let y = y0 + 0.18; y < y1 - 0.05; y += 0.2)
      pano('frente', x0, x1, y, y + 0.045, 1.02, 'liso', RAYA);
  };
  const maderaL = (mx, z0, z1, y0, y1) => {
    B(mx, 0, 0.73, 0.85, y0, y1, z0, z1, 'liso', MAD);
    for (let y = y0 + 0.18; y < y1 - 0.05; y += 0.2)
      pano(mx ? 'der' : 'izq', z0, z1, y, y + 0.045, mx ? W - 0.72 : 0.72, 'liso', RAYA);
  };
  for (const y of [1.25, 2.5, 3.75]) {
    pano('frente', 0.8, 26.9, y, y + 0.035, 1.09, 'liso', 0x74746b);
    pano('fondo', 0.8, 26.9, y, y + 0.035, 19.91, 'liso', 0x74746b);
    pano('izq', 1.1, 19.9, y, y + 0.035, 0.79, 'liso', 0x74746b);
    pano('der', 1.1, 19.9, y, y + 0.035, 26.91, 'liso', 0x74746b);
  }
  maderaF(2.3, 6.6, 0.12, 2.2);
  maderaF(0.8, 6.6, 3.2, 5.0);
  caja(0.55, 6.5, 2.2, 3.2, 0.75, 1.15, 'liso', BANDA);
  maderaF(14.0, 23.1, 0.12, 2.2);
  maderaF(14.0, 23.0, 3.2, 5.0);
  caja(13.9, 23.2, 2.2, 3.2, 0.75, 1.15, 'liso', BANDA);

  // left side: slats and band wrap the corner, then garage and entrance
  maderaL(0, 1.1, 6.0, 3.2, 5.0);
  caja(0.55, 0.85, 2.2, 3.2, 1.15, 6.0, 'liso', BANDA);
  caja(0.74, 0.85, 0, 2.9, 6.6, 9.8, 'metal', 0x35393b);
  for (let i = 1; i < 7; i++)
    pano('izq', 6.6, 9.8, i * 0.4, i * 0.4 + 0.04, 0.73, 'metal', 0x202325);
  ventana('izq', 11.0, 13.6, 0.05, 2.7, 0.8, op(3, 1));
  caja(0.35, 0.85, 2.8, 3.0, 10.7, 13.9, 'concreto', GRIS);
  maderaL(0, 6.4, 14.6, 3.3, 4.9);
  ventana('izq', 16.0, 18.5, 1.2, 2.4, 0.8, op(2));

  // right side: consistent timber panels
  maderaL(1, 3.0, 9.0, 0.12, 2.2);
  maderaL(1, 3.0, 9.0, 3.2, 5.0);
  B(1, 0, 0.55, 0.85, 2.2, 3.2, 2.9, 9.1, 'liso', BANDA);
  ventana('der', 12.0, 14.5, 1.2, 2.4, 26.9, op(2));

  // back podium
  for (const x of [2.5, 6.5, 18.7, 22.7])
    ventana('fondo', x, x + 2.5, 1.2, 2.4, 19.9, op(2));
  ventana('fondo', 12.5, 15.2, 0.05, 2.6, 19.9, op(2));

  // ---------- roof ----------
  techo(6.1, 9.55, 2.7, 18.3, YS + 0.02, 'concreto', 0x85867f);
  techo(18.15, 21.6, 2.7, 18.3, YS + 0.02, 'concreto', 0x85867f);
  techo(9.75, 17.95, 2.9, 18.1, YC + 0.02, 'concreto', 0x85867f);
  for (let mx = 0; mx < 2; mx++) {
    B(mx, 0, 9.55, 9.75, YC, 24.0, 2.9, 18.1, 'concreto', GRIS);
    B(mx, 0, 2.0, 2.2, YS, YP, 5.7, 15.3, 'concreto', GRIS);
  }
  caja(11.6, 16.0, YC, 25.2, 6.0, 10.5, 'concreto', GRIS);
  caja(11.45, 16.15, 25.2, 25.35, 5.85, 10.65, 'concreto', LOSA);
  // antenna
  caja(13.8, 13.86, 25.35, 26.4, 7.0, 7.06, 'metal', 0x777b7e);
  caja(13.2, 14.46, 26.1, 26.14, 7.0, 7.06, 'metal', 0x777b7e);
  caja(13.4, 14.26, 25.85, 25.89, 7.0, 7.06, 'metal', 0x777b7e);
}
