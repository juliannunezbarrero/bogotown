export const medidas = { ancho: 23.6, fondo: 9.0, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e8e4, W2 = 0xdcdbd6, GR = 0x77797a, TEJA = 0x55565a;
  const VID = 0x46525a, MAR = 0xd9d9d4, OSC = 0x34383b, PUERTA = 0x5b3a2c;
  const B = 8.8;   // back wall
  const H1 = 2.65; // underside of upper storey
  const H2 = 5.6;  // top of walls

  // ---------- Volumes ----------
  // left body
  caja(0, 7, 0, H1, 0.8, B, 'liso', W);
  caja(0, 7, H1, H2, 0.05, B, 'liso', W);
  // set-back link
  caja(7, 9.35, 0, 5.2, 3.05, B, 'liso', W2);
  // right body: recessed ground floor, overhanging upper floor
  caja(9.35, 21.2, 0, H1, 1.0, B, 'liso', W);
  caja(21.2, 22.7, 0, H1, 5.1, B, 'liso', W);
  caja(9.35, 22.0, H1, H2, 0.22, B, 'liso', W);
  caja(22.0, 23.45, H1, H2, 4.85, B, 'liso', W);

  // soffits of the overhangs
  const soffit = (x0, x1, z0, z1) =>
    cuad([x0, H1, z0], [x1, H1, z0], [x1, H1, z1], [x0, H1, z1], 'liso', W2);
  soffit(0, 7, 0.05, 0.8);
  soffit(9.35, 22.0, 0.22, 1.0);
  soffit(21.2, 22.0, 1.0, 5.1);
  soffit(22.0, 22.7, 4.85, 5.1);
  soffit(22.7, 23.45, 4.85, B);

  // dark plinths
  pano('frente', 0, 7, 0, 0.25, 0.78, 'concreto', 0x9b9992);
  pano('frente', 9.35, 21.2, 0, 0.25, 0.98, 'concreto', 0x9b9992);
  pano('der', 1.0, 5.1, 0, 0.25, 21.22, 'concreto', 0x9b9992);
  pano('der', 5.1, B, 0, 0.25, 22.72, 'concreto', 0x9b9992);

  // ---------- Grey flashing along the roof edge ----------
  const f0 = H2 - 0.02, f1 = H2 + 0.12;
  caja(0, 7.04, f0, f1, 0.01, 0.25, 'metal', GR);
  caja(0, 0.2, f0, f1, 0.25, B, 'metal', GR);
  caja(6.84, 7.04, f0, f1, 0.25, B, 'metal', GR);
  caja(0.2, 6.84, f0, f1, B - 0.2, B + 0.03, 'metal', GR);
  caja(9.31, 22.04, f0, f1, 0.2, 0.42, 'metal', GR);
  caja(9.31, 9.51, f0, f1, 0.42, B, 'metal', GR);
  caja(21.84, 22.04, f0, f1, 0.42, 4.85, 'metal', GR);
  caja(21.84, 23.5, f0, f1, 4.82, 5.02, 'metal', GR);
  caja(23.3, 23.5, f0, f1, 5.02, B, 'metal', GR);
  caja(9.51, 23.3, f0, f1, B - 0.2, B + 0.03, 'metal', GR);
  caja(7.04, 9.31, 5.18, 5.28, 3.0, 3.2, 'metal', GR);

  // ---------- Low hipped roofs ----------
  function cubierta(x0, x1, z0, z1, y0, y1, r) {
    const zm = (z0 + z1) / 2;
    inclinado(x0 + 0.001, x0 + 0.002, y0, z0, y0 + 0.001, z0 + 0.01, 'liso', TEJA);
    cuad([x0, y0, z0], [x1, y0, z0], [x1 - r, y1, zm], [x0 + r, y1, zm], 'liso', TEJA);
    cuad([x1, y0, z1], [x0, y0, z1], [x0 + r, y1, zm], [x1 - r, y1, zm], 'liso', TEJA);
    cuad([x0, y0, z1], [x0, y0, z0], [x0 + r, y1, zm], [x0 + r, y1, zm], 'liso', 0x4e4f53);
    cuad([x1, y0, z0], [x1, y0, z1], [x1 - r, y1, zm], [x1 - r, y1, zm], 'liso', 0x5d5e62);
    caja(x0 + r - 0.08, x1 - r + 0.08, y1 - 0.08, y1 + 0.05, zm - 0.1, zm + 0.1, 'liso', 0x66676a);
  }
  cubierta(0.15, 6.9, 0.2, B - 0.15, H2 + 0.05, 6.4, 2.4);
  cubierta(9.45, 21.95, 0.35, B - 0.15, H2 + 0.05, 6.45, 3.0);
  techo(21.95, 23.35, 4.95, B - 0.1, H2 + 0.06, 'liso', TEJA);
  techo(7.0, 9.35, 3.2, B, 5.22, 'concreto', 0x8a8984);

  // chimney
  caja(20.9, 21.7, H2 - 0.1, 6.75, 6.3, 7.2, 'concreto', 0x8f8d7c);
  caja(20.8, 21.8, 6.75, 6.87, 6.2, 7.3, 'concreto', 0x77766a);
  caja(22.2, 22.8, H2, 6.15, 7.3, 7.9, 'concreto', 0x9a988c);

  // TV antenna
  caja(21.68, 21.73, H2 - 0.1, 8.45, 5.48, 5.53, 'metal', 0x6d6f70);
  caja(21.69, 21.72, 8.3, 8.34, 4.7, 6.3, 'metal', 0x6d6f70);
  for (let i = 0; i < 6; i++) {
    const z = 4.75 + i * 0.29, l = 0.5 - i * 0.045;
    caja(21.705 - l, 21.705 + l, 8.31, 8.335, z, z + 0.025, 'metal', 0x6d6f70);
  }

  // ---------- Window with a projecting white surround ----------
  function vent(cara, a0, a1, y0, y1, p, nx) {
    const t = 0.1, d = 0.12;
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const q0 = Math.min(p, p + s * d), q1 = Math.max(p, p + s * d);
    const c = (u0, u1, v0, v1) => {
      if (cara === 'frente' || cara === 'fondo') caja(u0, u1, v0, v1, q0, q1, 'liso', W);
      else caja(q0, q1, v0, v1, u0, u1, 'liso', W);
    };
    c(a0 - t, a1 + t, y1, y1 + t);
    c(a0 - t, a1 + t, y0 - t, y0);
    c(a0 - t, a0, y0, y1);
    c(a1, a1 + t, y0, y1);
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: MAR, grosor: 0.05, saliente: 0.04, nx: nx, ny: 1 });
  }
  function rejas(cara, a0, a1, y0, y1, p) {
    const n = Math.round((a1 - a0) / 0.16);
    for (let i = 0; i <= n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      if (cara === 'der') caja(p, p + 0.07, y0, y1, a - 0.012, a + 0.012, 'metal', 0xb9bab6);
      else caja(a - 0.012, a + 0.012, y0, y1, p - 0.07, p, 'metal', 0xb9bab6);
    }
  }

  // ---------- Right side, facing the small park (the best documented) ----------
  vent('der', 1.5, 3.0, 3.45, 4.85, 22.0, 2);
  vent('der', 5.75, 8.0, 3.45, 4.85, 23.45, 4);
  rejas('der', 5.8, 7.95, 3.5, 4.8, 23.46);
  ventana('der', 2.0, 4.6, 0.55, 2.3, 21.2, { vidrio: 0x353d40, marco: OSC, nx: 4, ny: 1 });
  rejas('der', 2.05, 4.55, 0.6, 2.25, 21.21);
  ventana('der', 5.7, 7.3, 0.7, 2.25, 22.7, { vidrio: 0x353d40, marco: OSC, nx: 3, ny: 1 });

  // ---------- Main facade: right body ----------
  vent('frente', 10.3, 12.3, 3.45, 4.85, 0.22, 3);
  vent('frente', 13.6, 15.0, 3.45, 4.85, 0.22, 2);
  vent('frente', 16.3, 18.3, 3.45, 4.85, 0.22, 3);
  vent('frente', 19.5, 21.0, 3.45, 4.85, 0.22, 2);

  function garaje(x0, x1, p) {
    caja(x0 - 0.08, x1 + 0.08, 0, 2.4, p - 0.06, p, 'metal', 0x3f2a21);
    const n = Math.round((x1 - x0) / 0.3);
    for (let i = 0; i < n; i++) {
      const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n;
      caja(a + 0.02, b - 0.02, 0.05, 2.32, p - 0.1, p - 0.06, 'metal', PUERTA);
    }
  }
  function puerta(x0, x1, p) {
    caja(x0 - 0.07, x1 + 0.07, 0, 2.3, p - 0.05, p, 'liso', W2);
    caja(x0, x1, 0.04, 2.22, p - 0.09, p - 0.05, 'liso', PUERTA);
    caja(x1 - 0.16, x1 - 0.1, 0.95, 1.15, p - 0.13, p - 0.09, 'metal', 0xb8b09a);
    caja(x0 - 0.15, x1 + 0.15, 0, 0.1, p - 0.5, p, 'concreto', 0xa5a29a);
  }
  garaje(10.0, 12.7, 1.0);
  puerta(13.7, 14.7, 1.0);
  ventana('frente', 15.7, 17.9, 0.7, 2.25, 1.0, { vidrio: 0x3b4549, marco: MAR, nx: 4, ny: 1 });
  rejas('frente', 15.75, 17.85, 0.75, 2.2, 0.99);
  ventana('frente', 18.9, 20.6, 0.7, 2.25, 1.0, { vidrio: 0x3b4549, marco: MAR, nx: 3, ny: 1 });
  rejas('frente', 18.95, 20.55, 0.75, 2.2, 0.99);

  // ---------- Main facade: left body ----------
  vent('frente', 0.9, 2.9, 3.45, 4.85, 0.05, 3);
  vent('frente', 4.3, 6.1, 3.45, 4.85, 0.05, 3);
  garaje(0.6, 3.2, 0.8);
  puerta(3.8, 4.7, 0.8);
  ventana('frente', 5.3, 6.6, 0.9, 2.25, 0.8, { vidrio: 0x3b4549, marco: MAR, nx: 2, ny: 1 });

  // ---------- Link ----------
  ventana('frente', 7.6, 8.8, 3.3, 4.5, 3.05, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  ventana('frente', 7.6, 8.8, 0.8, 2.2, 3.05, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });

  // ---------- Back ----------
  const atras = [1.0, 4.4, 10.4, 13.7, 17.0, 20.3];
  for (const x of atras) {
    ventana('fondo', x, x + 1.5, 3.5, 4.8, B, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    ventana('fondo', x, x + 1.5, 0.9, 2.2, B, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  }
}
