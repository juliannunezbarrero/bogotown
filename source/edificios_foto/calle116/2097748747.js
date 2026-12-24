export const medidas = { ancho: 10.0, fondo: 24.2, alto: 11.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, B = 24.1;
  const BLANCO = 0xd6d5d0, CONC = 0xaaa79d, GRIS = 0x8d9190;
  const MARCO = 0x7d8a89, VERDE = 0x718986, CLARO = 0x87aaa9, ESMER = 0x7fb0b5;
  const OSCURO = 0x1b2326, ALU = 0xd5dadb;
  const YS = 6.3;   // underside of the projecting upper volume
  const YR = 10.0;  // roof slab
  const YP = 10.45; // parapet
  const ZF = -0.9;  // upper facade plane

  // ---------- Massing ----------
  caja(0, W, 0, YS, 0.9, B, 'liso', BLANCO);
  caja(0, 4.1, 0, YS, 0, 0.9, 'liso', GRIS);
  caja(6.4, W, 0, YS, 0, 0.9, 'liso', GRIS);
  caja(4.1, 6.4, 2.75, YS, 0, 0.9, 'liso', GRIS);
  caja(0, W, YS, YR, ZF, B, 'liso', BLANCO);

  // ---------- Parapet and roof ----------
  caja(0, W, 9.8, YP, ZF - 0.06, ZF + 0.25, 'concreto', CONC);
  caja(0, 0.2, YR, YP, ZF + 0.25, B, 'liso', BLANCO);
  caja(W - 0.2, W, YR, YP, ZF + 0.25, B, 'liso', BLANCO);
  caja(0.2, W - 0.2, YR, YP, B - 0.2, B, 'liso', BLANCO);
  techo(0.2, W - 0.2, ZF + 0.25, B - 0.2, YR + 0.02, 'concreto', 0x8b8a85);
  caja(W - 0.24, W, YP, YP + 0.05, ZF, B, 'metal', 0x9a9c9a);
  caja(0, 0.24, YP, YP + 0.05, ZF, B, 'metal', 0x9a9c9a);

  // Water tanks on the roof
  const tanque = (cx, cz, r, h) => {
    const n = 10, y0 = YR, y1 = YR + h * 0.82, y2 = YR + h;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + r * ca, y0, cz + r * sa], [cx + r * cb, y0, cz + r * sb],
           [cx + r * cb, y1, cz + r * sb], [cx + r * ca, y1, cz + r * sa], 'liso', 0x24282a);
      const q = r * 0.35;
      cuad([cx + r * ca, y1, cz + r * sa], [cx + r * cb, y1, cz + r * sb],
           [cx + q * cb, y2, cz + q * sb], [cx + q * ca, y2, cz + q * sa], 'liso', 0x303537);
    }
    caja(cx - r * 0.34, cx + r * 0.34, y1, y2 + 0.03, cz - r * 0.34, cz + r * 0.34, 'liso', 0x24282a);
  };
  tanque(8.6, 15.2, 0.75, 1.25);
  tanque(8.6, 17.0, 0.75, 1.25);
  tanque(8.6, 18.8, 0.75, 1.25);
  caja(2.2, 4.4, YR, YR + 0.5, 9, 12, 'metal', 0x9da2a3);

  // ---------- Projecting upper volume: greenish glass skin ----------
  pano('frente', 0, W, YS, 9.8, ZF - 0.01, 'liso', 0x7c8785);
  const cortes = [0.12, 1.2, 2.1, 3.3, 4.25, 5.35, 6.3, 7.4, 8.65, 9.88];
  for (let i = 0; i < cortes.length - 1; i++) {
    const a = cortes[i], b = cortes[i + 1];
    ventana('frente', a, b, 6.55, 7.1, ZF - 0.02, {vidrio: 0x7c9390, marco: MARCO, grosor: 0.03, saliente: 0.03});
    ventana('frente', a, b, 7.1, 9.35, ZF - 0.02, {vidrio: i % 3 === 1 ? 0x6b807e : VERDE, marco: MARCO, grosor: 0.03, saliente: 0.03});
    ventana('frente', a, b, 9.35, 9.78, ZF - 0.02, {vidrio: 0x7c9390, marco: MARCO, grosor: 0.03, saliente: 0.03});
    // vertical slats seen behind the translucent glass
    for (let k = 1; k < 4; k++) {
      const x = a + (b - a) * k / 4;
      pano('frente', x - 0.012, x + 0.012, 7.15, 9.3, ZF - 0.035, 'liso', 0x82918f);
    }
  }
  caja(0, W, YS, 6.53, ZF - 0.07, ZF, 'concreto', CONC);
  caja(4.55, 4.95, 9.98, 10.2, ZF - 0.09, ZF - 0.06, 'liso', 0xd8d8d2);

  // ---------- Second storey glazing, below the overhang ----------
  const xs = [0.3, 1.45, 2.75, 4.1, 5.25, 6.4, 7.95, 9.4];
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1];
    ventana('frente', a, b, 5.25, 6.25, 0, {vidrio: 0x6f918f, marco: MARCO, grosor: 0.035, saliente: 0.04});
    ventana('frente', a, b, 4.15, 5.25, 0, {vidrio: 0x5d7c7d, marco: MARCO, grosor: 0.035, saliente: 0.04});
    ventana('frente', a, b, 3.35, 4.15, 0, {vidrio: CLARO, marco: MARCO, grosor: 0.035, saliente: 0.04});
  }
  caja(0.3, 9.4, 4.5, 4.55, -0.07, 0, 'metal', 0xa5b1b0);
  aviso('frente', 2.9, 5.9, 3.45, 3.7, -0.06, 'Av. Carrera 19 No 120 - 65', {fondo: CLARO, tinta: 0xf2f5f4});

  // Side piers and slab line
  caja(9.4, W, 0, YS, -0.12, 0, 'concreto', CONC);
  caja(0, 0.3, 0, YS, -0.12, 0, 'concreto', 0x969997);
  caja(0.3, 9.4, 3.27, 3.36, -0.08, 0, 'metal', 0x9eabaa);

  // ---------- Ground floor ----------
  const frente = (a, b) => {
    ventana('frente', a, b, 0.12, 2.75, 0, {vidrio: CLARO, marco: MARCO, grosor: 0.04, saliente: 0.05});
    pano('frente', a + 0.05, b - 0.05, 0.35, 1.95, -0.025, 'vidrio', ESMER);
    pano('frente', a + 0.05, b - 0.05, 1.1, 1.16, -0.035, 'liso', 0xb9d3d5);
    ventana('frente', a, b, 2.75, 3.27, 0, {vidrio: 0x7a9d9c, marco: MARCO, grosor: 0.035, saliente: 0.05});
  };
  frente(0.3, 1.45);
  frente(1.45, 2.75);
  frente(2.75, 4.1);
  frente(6.4, 7.95);
  frente(7.95, 9.4);
  ventana('frente', 4.1, 6.4, 2.75, 3.27, 0, {vidrio: 0x7a9d9c, marco: MARCO, grosor: 0.035, saliente: 0.05, nx: 2});
  caja(0.3, 4.1, 0, 0.12, -0.05, 0, 'concreto', 0x85877f);
  caja(6.4, 9.4, 0, 0.12, -0.05, 0, 'concreto', 0x85877f);

  // Recessed entrance: dark opening on the left, white-framed leaf on the right
  pano('frente', 4.1, 6.4, 0, 2.75, 0.88, 'vidrio', OSCURO);
  caja(4.1, 6.4, 0, 0.05, 0, 0.9, 'concreto', 0x8c8b85);
  caja(4.1, 4.18, 0, 2.75, -0.07, 0.05, 'metal', ALU);
  caja(5.12, 5.22, 0, 2.75, -0.07, 0.05, 'metal', ALU);
  caja(6.3, 6.4, 0, 2.75, -0.07, 0.05, 'metal', ALU);
  caja(4.18, 6.3, 2.65, 2.75, -0.07, 0.05, 'metal', ALU);
  caja(5.22, 6.3, 0.05, 0.16, -0.04, 0.05, 'metal', ALU);
  pano('frente', 5.22, 6.3, 0.16, 2.65, 0.02, 'vidrio', 0x62878c);
  pano('frente', 5.3, 6.22, 0.4, 1.7, 0.0, 'vidrio', ESMER);
  pano('frente', 5.95, 6.2, 1.75, 2.0, -0.01, 'liso', 0xeef0ee);
  caja(5.3, 5.34, 0.9, 1.6, -0.08, 0.02, 'metal', 0xe4e7e7);

  // ---------- Blue rounded "cayre" sign ----------
  const sx0 = 2.75, sx1 = 7.55, sy0 = 5.2, sy1 = 6.2, zs = -0.32;
  const capsula = (x0, x1, y0, y1, z, color) => {
    const r = (y1 - y0) / 2, cy = (y0 + y1) / 2, n = 8;
    pano('frente', x0 + r, x1 - r, y0, y1, z, 'liso', color);
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + Math.PI * i / n, b = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const ya = cy + r * Math.sin(a), yb = cy + r * Math.sin(b);
      const da = r * Math.cos(a), db = r * Math.cos(b);
      cuad([x1 - r, ya, z], [x1 - r + da, ya, z], [x1 - r + db, yb, z], [x1 - r, yb, z], 'liso', color);
      cuad([x0 + r, ya, z], [x0 + r - da, ya, z], [x0 + r - db, yb, z], [x0 + r, yb, z], 'liso', color);
    }
  };
  caja(sx0 + 0.4, sx1 - 0.4, sy0 + 0.04, sy1 - 0.04, zs + 0.01, 0, 'liso', 0x17305f);
  capsula(sx0, sx1, sy0, sy1, zs, 0x4f79b8);
  capsula(sx0 + 0.06, sx1 - 0.06, sy0 + 0.06, sy1 - 0.06, zs - 0.015, 0x173f86);
  aviso('frente', 4.2, 6.95, 5.29, 6.11, zs - 0.03, 'cayre', {fondo: 0x173f86, tinta: 0xf4f7fa});
  // green and white star-like X
  const ix = 3.78, iy = 5.7, zi = zs - 0.035;
  const brazo = (dx, dy, g, color) => {
    const l = Math.sqrt(dx * dx + dy * dy), nx = -dy / l * g, ny = dx / l * g;
    cuad([ix - nx, iy - ny, zi], [ix + dx - nx * 0.3, iy + dy - ny * 0.3, zi],
         [ix + dx + nx * 0.3, iy + dy + ny * 0.3, zi], [ix + nx, iy + ny, zi], 'liso', color);
  };
  brazo(0.36, 0.27, 0.08, 0xf4f7fa);
  brazo(0.3, -0.3, 0.08, 0x79bd45);
  brazo(-0.32, -0.27, 0.08, 0x79bd45);
  brazo(-0.28, 0.29, 0.08, 0x79bd45);

  // ---------- Right side: long, blank white wall ----------
  pano('der', ZF, B, 0, 0.5, W + 0.0, 'concreto', 0xb5b3ac);
  // ---------- Back facade ----------
  for (let f = 0; f < 3; f++) {
    const y = [0, 3.35, 6.6][f];
    rejilla(0.7, 9.3, y + 1.0, y + 2.6, 4, 1, (a0, a1, y0, y1, i) => {
      if (f === 0 && i === 0) return;
      ventana('fondo', a0, a1, y0, y1, B, {vidrio: 0x5f787b, marco: 0x8b9392, nx: 2});
    }, {margenX: 0.25, margenY: 0});
  }
  pano('fondo', 1.0, 2.1, 0, 2.3, B + 0.02, 'metal', 0x747b7c);
}
