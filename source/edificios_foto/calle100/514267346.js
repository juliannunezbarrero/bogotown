export const medidas = { ancho: 11, fondo: 20.6, alto: 15.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb4b5b1, GRIS2 = 0xa6a7a3, BLANCO = 0xc9c9c4, LADR = 0xa04a2c, OSC = 0x3b3935;
  const MARCO = 0xcfd0cb, CORT = 0xa3aba9, PERS = 0x8f9896, CAFE = 0x665b50, NEGRO = 0x2b3033;
  const MURO = 0xb9b19c, ZF = 15.5, YB = 2.45, YR = 13.55, YT = 13.85;
  const X0 = 0.1, X1 = 10.97;

  // box with a visible underside
  const bloque = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };

  // ---------- Massing ----------
  caja(X0, X1, 0, YB, 1.3, ZF, 'concreto', 0xa39c90);
  const bays = [
    { a: X0, b: 3.4, p: 0.7 },
    { a: 3.4, b: 6.7, p: 0.35 },
    { a: 6.7, b: X1, p: 0 }
  ];
  for (const b of bays) {
    bloque(b.a, b.b, YB, YR, b.p, ZF, 'concreto', GRIS);
    // front parapet and dark coping
    caja(b.a, b.b, YR, YT - 0.08, b.p, b.p + 0.18, 'concreto', GRIS);
    bloque(b.a, b.b, YT - 0.08, YT, b.p - 0.08, b.p + 0.22, 'metal', 0x4a4d4c);
    techo(b.a, b.b, b.p + 0.18, ZF, YR + 0.01, 'concreto', 0x77736b);
  }
  // side and rear parapets
  caja(X0, X0 + 0.18, YR, YT, 0.9, ZF, 'concreto', 0x8c897f);
  caja(X1 - 0.2, X1, YR, YT, 0.22, ZF, 'concreto', 0x77736a);
  caja(X0, X1, YR, YT, ZF - 0.18, ZF, 'concreto', 0x8c897f);
  // low rear volume
  caja(X0, X1, 0, 2.9, ZF, 20.5, 'concreto', 0xa39c90);
  techo(X0, X1, ZF, 20.5, 2.91, 'concreto', 0x7d786f);

  // ---------- Left and middle bays ----------
  // four-part window: narrow, wide, wide, narrow
  const tira = (a, b, y0, y1, p, col, lat) => {
    const n = 0.36, m = (a + b) / 2;
    ventana('frente', a, a + n, y0, y1, p, { vidrio: lat, marco: MARCO, grosor: 0.05 });
    ventana('frente', a + n, m, y0, y1, p, { vidrio: col, marco: MARCO, grosor: 0.05 });
    ventana('frente', m, b - n, y0, y1, p, { vidrio: col, marco: MARCO, grosor: 0.05 });
    ventana('frente', b - n, b, y0, y1, p, { vidrio: lat, marco: MARCO, grosor: 0.05 });
  };
  const pisos = [
    { s: 3.6, t: 5.05, br: 2.75, c: 0xa9aea8 },
    { s: 6.35, t: 7.8, br: 5.5, c: 0xb4bbb9 },
    { s: 9.1, t: 10.55, br: 8.25, c: 0x8b918e },
    { s: 11.9, t: 13.3, br: 0, c: PERS }
  ];
  for (let k = 0; k < 2; k++) {
    const b = bays[k], q = b.p - 0.13;
    const xa = k === 0 ? 0.02 : b.a;
    const zb = b.p + 0.6;
    bloque(xa, b.b, YB, 2.75, q, zb, 'concreto', BLANCO);
    for (let i = 0; i < 4; i++) {
      const f = pisos[i];
      if (f.br) {
        bloque(xa, b.b, f.br, f.s - 0.07, q, zb, 'ladrillo', LADR);
        // dark joint at the base of the brick
        caja(xa, b.b, f.br - 0.03, f.br + 0.03, q - 0.02, q + 0.05, 'liso', OSC);
      } else {
        // flared concrete apron under the top windows
        cuad([xa, 10.65, b.p], [b.b, 10.65, b.p], [b.b, 11.2, q], [xa, 11.2, q], 'concreto', GRIS2);
        bloque(xa, b.b, 11.2, f.s - 0.07, q, zb, 'concreto', GRIS2);
      }
      bloque(xa, b.b, f.s - 0.07, f.s, q - 0.04, zb, 'liso', OSC);
      tira(b.a + 0.05, b.b - 0.05, f.s, f.t, b.p, f.c, k === 0 ? 0x747c7c : 0x838b8a);
      // shadow line on window head
      caja(b.a, b.b, f.t, f.t + 0.06, b.p - 0.07, b.p + 0.02, 'liso', 0x85867f);
      if (k === 0)
        ventana('izq', b.p + 0.05, b.p + 0.6, f.s, f.t, X0, { vidrio: NEGRO, marco: MARCO, grosor: 0.05 });
    }
  }
  // open curtain in the third-storey middle bay
  pano('frente', 5.35, 5.8, 6.42, 7.73, 0.27, 'vidrio', NEGRO);
  aviso('frente', 0.5, 1.7, 6.42, 6.95, 0.61, 'SE ARRIENDA', { fondo: 0xe6e3dc, tinta: 0xb3262b });
  aviso('frente', 4.0, 6.45, 3.02, 3.32, 0.2, 'EDIFICIO LUCERNA', { fondo: LADR, tinta: 0xd0c8bc });

  // ---------- Right bay: smooth frame with four large windows ----------
  const der = [
    { s: 3.5, t: 5.2, c: 0xa8aaa2 },
    { s: 6.25, t: 7.95, c: 0xb0b7b5 },
    { s: 9.0, t: 10.7, c: CAFE },
    { s: 11.85, t: 13.3, c: CORT }
  ];
  for (let i = 0; i < 4; i++) {
    const f = der[i];
    tira(7.0, 10.42, f.s, f.t, 0, f.c, i === 0 ? 0x596060 : 0x7f8786);
    bloque(6.95, 10.47, f.s - 0.09, f.s, -0.12, 0.02, 'liso', OSC);
    caja(6.95, 10.47, f.t, f.t + 0.06, -0.09, 0.02, 'liso', 0x6c6c66);
    // water stain under the sill
    pano('frente', 7.0, 10.42, f.s - 0.22, f.s - 0.09, -0.012, 'concreto', 0x97978f);
  }
  // first upper floor: blinds half down, dark glass beneath, pale bundle at sill
  pano('frente', 7.42, 8.66, 3.56, 4.08, -0.075, 'vidrio', NEGRO);
  pano('frente', 8.76, 10.0, 3.56, 4.08, -0.075, 'vidrio', NEGRO);
  pano('frente', 7.75, 8.66, 3.58, 3.82, -0.085, 'liso', 0xc9cccb);
  pano('frente', 8.76, 9.7, 3.58, 3.86, -0.085, 'liso', 0xc9cccb);

  // ---------- Ground floor ----------
  const porton = (a, b, hojas) => {
    const y1 = 2.25, z = 1.2;
    caja(a, b, 0.04, y1, z, 1.32, 'metal', 0xd6d3ca);
    pano('frente', a, b, 0, 0.06, z - 0.005, 'liso', OSC);
    const filas = [[0.3, 0.62], [0.8, 1.12], [1.3, 1.62], [1.78, 2.1]];
    const w = (b - a) / hojas;
    for (let h = 0; h < hojas; h++) {
      const x = a + h * w;
      if (h > 0) caja(x - 0.02, x + 0.02, 0.05, y1, z - 0.03, z + 0.01, 'metal', 0xbab7ae);
      const n = 5, s = (w - 0.12) / n;
      for (let c = 0; c < n; c++) {
        const cx = x + 0.06 + s * (c + 0.5);
        for (const r of filas) {
          pano('frente', cx - 0.055, cx - 0.015, r[0], r[1], z - 0.008, 'liso', 0x35332f);
          pano('frente', cx + 0.015, cx + 0.055, r[0], r[1], z - 0.008, 'liso', 0x35332f);
          pano('frente', cx - 0.08, cx + 0.08, (r[0] + r[1]) / 2 - 0.04, (r[0] + r[1]) / 2 + 0.04, z - 0.012, 'liso', 0x55514b);
        }
      }
    }
    caja(a - 0.07, a, 0, y1 + 0.07, z - 0.05, 1.32, 'metal', 0xc4c1b8);
    caja(b, b + 0.07, 0, y1 + 0.07, z - 0.05, 1.32, 'metal', 0xc4c1b8);
    caja(a, b, y1, y1 + 0.07, z - 0.05, 1.32, 'metal', 0xc4c1b8);
  };
  caja(X0, 0.5, 0, YB, 1.12, 1.35, 'concreto', 0xa89c8b);
  porton(0.6, 6.2, 6);
  caja(6.3, 6.8, 0, YB, 1.05, 1.35, 'ladrillo', 0x8a5b45);
  porton(6.9, 8.95, 2);
  // pedestrian entrance with white ironwork
  ventana('frente', 9.08, 9.68, 0.05, 2.25, 1.3, { vidrio: NEGRO, marco: 0xd6d3ca, grosor: 0.08, nx: 2, ny: 4 });
  ventana('frente', 9.68, 10.12, 0.05, 2.25, 1.3, { vidrio: NEGRO, marco: 0xd6d3ca, grosor: 0.07, nx: 2, ny: 4 });
  caja(9.6, 9.65, 0.95, 1.2, 1.18, 1.3, 'metal', 0x8b8a85);
  caja(10.18, X1, 0, YB, 1.05, 1.35, 'ladrillo', 0x85583f);
  pano('frente', 10.42, 10.68, 1.3, 1.6, 1.04, 'metal', 0xc0beb7);

  // ---------- Right side: weathered party wall ----------
  const P = 10.98;
  pano('der', 0.75, ZF, YB, YR, P, 'concreto', MURO);
  pano('der', 1.3, ZF, 0, YB, P, 'concreto', 0x9c968a);
  pano('der', 0.75, ZF, 13.1, YT, P + 0.004, 'concreto', 0x716d62);
  pano('der', 5.2, 12.6, YB, 6.6, P + 0.004, 'concreto', 0x918e86);
  for (let i = 0; i < 24; i++) {
    const z = 0.95 + i * 0.6;
    const l = 0.5 + ((i * 7) % 11) * 0.17;
    pano('der', z, z + 0.16 + (i % 3) * 0.09, 13.1 - l, 13.1, P + 0.007, 'concreto', i % 2 ? 0x8d8572 : 0x9b937f);
  }
  for (let i = 0; i < 14; i++) {
    const z = 1.2 + ((i * 5) % 14) * 0.98;
    const y = 6.9 + ((i * 3) % 7) * 0.65;
    pano('der', z, z + 0.35, y, y + 0.75, P + 0.007, 'concreto', i % 2 ? 0xa79f8a : 0xc6c0ae);
  }

  // ---------- Left side (party wall) ----------
  pano('izq', 1.5, ZF, 0, YR, X0 - 0.01, 'concreto', 0xa19c90);

  // ---------- Back ----------
  for (let i = 0; i < 4; i++) {
    const y = 3.7 + i * 2.75;
    rejilla(0.6, 10.4, y, y + 1.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZF, { vidrio: 0x7d8786, marco: MARCO, nx: 2 });
    }, { margenX: 0.35, margenY: 0 });
  }
  ventana('fondo', 1.2, 4.2, 0.9, 2.2, 20.5, { vidrio: 0x7d8786, marco: MARCO, nx: 3 });
  ventana('fondo', 6.5, 7.5, 0.05, 2.2, 20.5, { vidrio: NEGRO, marco: MARCO });

  // ---------- Roof: stair head, blue tank, aerials ----------
  caja(4.6, 7.0, YR, 14.35, 9, 12, 'concreto', 0x99958b);
  techo(4.6, 7.0, 9, 12, 14.36, 'concreto', 0x77736b);
  const tx = 10.1, tz = 7.2, r = 0.58, ty0 = 13.85, ty1 = 15.05;
  caja(tx - 0.6, tx + 0.6, YR, ty0, tz - 0.6, tz + 0.6, 'concreto', 0x7d796f);
  const N = 12;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const ax = Math.cos(a), az = Math.sin(a), bx = Math.cos(b), bz = Math.sin(b);
    cuad([tx + r * ax, ty0, tz + r * az], [tx + r * bx, ty0, tz + r * bz],
         [tx + r * bx, ty1, tz + r * bz], [tx + r * ax, ty1, tz + r * az], 'liso', 0x1f55b5);
    cuad([tx + r * ax, ty1, tz + r * az], [tx + r * bx, ty1, tz + r * bz],
         [tx + 0.2 * bx, ty1 + 0.18, tz + 0.2 * bz], [tx + 0.2 * ax, ty1 + 0.18, tz + 0.2 * az], 'liso', 0x2a63c4);
  }
  techo(tx - 0.17, tx + 0.17, tz - 0.17, tz + 0.17, ty1 + 0.18, 'liso', 0x1c4a9c);
  // metal frame beside the tank
  const MET = 0x55534e;
  for (const x of [9.6, 10.6]) for (const z of [8.0, 8.9])
    caja(x - 0.025, x + 0.025, YR, 14.9, z - 0.025, z + 0.025, 'metal', MET);
  for (const y of [14.3, 14.85]) {
    caja(9.6, 10.6, y, y + 0.05, 7.98, 8.02, 'metal', MET);
    caja(9.6, 10.6, y, y + 0.05, 8.88, 8.92, 'metal', MET);
    caja(9.58, 9.62, y, y + 0.05, 8, 8.9, 'metal', MET);
    caja(10.58, 10.62, y, y + 0.05, 8, 8.9, 'metal', MET);
  }
  const antena = (x, z, h) => {
    caja(x - 0.025, x + 0.025, YR, h, z - 0.025, z + 0.025, 'metal', MET);
    caja(x - 0.75, x + 0.75, h - 0.14, h - 0.1, z - 0.02, z + 0.02, 'metal', MET);
    for (let i = 0; i < 6; i++) {
      const u = x - 0.7 + i * 0.28, l = 0.16 + i * 0.035;
      caja(u - 0.012, u + 0.012, h - 0.13, h - 0.105, z - l, z + l, 'metal', MET);
    }
  };
  antena(10.1, 5.6, 15.7);
  antena(10.1, 14.3, 15.9);
  caja(10.82, 10.88, YR, 14.6, 1.6, 1.66, 'metal', MET);
  caja(10.5, 10.85, YR, 14.15, 3.0, 3.4, 'concreto', 0x6f6b62);
}
