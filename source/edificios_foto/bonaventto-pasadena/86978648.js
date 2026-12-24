export const medidas = { ancho: 9.0, fondo: 23.6, alto: 6.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e4, REJA = 0xf1f1ef, LADR = 0x9a5a45, GRIS = 0x9c9c97, OCRE = 0xb3a67f;
  const VID = 0x5d6a72, ZOC = 0xd8d6d0;
  const tejas = [0xb5785a, 0xa8694e, 0xc49a7c, 0xb98566, 0x9c6550, 0xc9a98e];

  // ---------- house volumes ----------
  caja(0, 9, 0, 2.7, 4.75, 15.0, 'ladrillo', LADR);
  caja(4, 9, 2.7, 5.1, 5.3, 15.0, 'ladrillo', LADR);
  caja(0, 4, 2.7, 5.1, 10, 15.0, 'ladrillo', LADR);
  // rear single-storey wing
  caja(6.05, 9, 0, 2.7, 15.0, 23.5, 'ladrillo', LADR);
  caja(6.05, 9, 2.7, 2.85, 15.0, 23.55, 'concreto', GRIS);

  // ---------- corrugated roofs ----------
  function ondulado(x0, x1, ya, za, yb, zb, colorDe) {
    const n = Math.round((x1 - x0) / 0.2), w = (x1 - x0) / n, h = 0.05;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, m = a + w / 2, b = a + w, c = colorDe(a, i);
      cuad([a, ya, za], [m, ya + h, za], [m, yb + h, zb], [a, yb, zb], 'concreto', c);
      cuad([m, ya + h, za], [b, ya, za], [b, yb, zb], [m, yb + h, zb], 'concreto', c);
    }
  }
  const colorIzq = (x, i) => x < 2.7 ? (i % 5 === 0 ? 0xa3976f : OCRE) : (i % 4 === 0 ? 0x8d8d88 : GRIS);
  const colorDer = (x, i) => i % 5 === 0 ? 0x8b8c88 : (i % 3 === 0 ? 0xa8a8a2 : GRIS);
  // long front slope on the left, going down to the ground floor
  ondulado(0, 4, 2.76, 4.5, 6.1, 10, colorIzq);
  // shallow roof over the upper storey
  ondulado(3.9, 9, 5.28, 4.85, 6.1, 10, colorDer);
  // back slope
  ondulado(0, 9, 6.1, 10, 5.12, 15.04, colorDer);
  // small lower roof in front of the upper storey
  ondulado(4, 9, 2.74, 4.74, 3.1, 5.32, colorDer);
  // ridge cap
  caja(0, 9, 6.02, 6.18, 9.88, 10.12, 'concreto', 0x8f8f8a);

  // gable infills
  cuad([0, 2.7, 4.75], [0, 2.7, 10], [0, 6.1, 10], [0, 2.9, 4.75], 'concreto', ZOC);
  cuad([0, 5.1, 10], [0, 5.1, 15], [0, 5.13, 15], [0, 6.1, 10], 'concreto', ZOC);
  for (const x of [4, 9]) {
    cuad([x, 5.1, 5.3], [x, 5.1, 10], [x, 6.1, 10], [x, 5.35, 5.3], 'liso', BLANCO);
  }
  cuad([9, 5.1, 10], [9, 5.1, 15], [9, 5.13, 15], [9, 6.1, 10], 'concreto', ZOC);
  cuad([9, 2.7, 4.75], [9, 2.7, 5.3], [9, 3.1, 5.3], [9, 2.74, 4.75], 'liso', BLANCO);

  // white eaves and gutters
  caja(3.9, 9, 5.08, 5.27, 4.85, 5.32, 'liso', BLANCO);
  caja(0, 4, 2.58, 2.76, 4.46, 4.78, 'liso', BLANCO);
  caja(0, 9, 5.0, 5.12, 15.0, 15.06, 'liso', BLANCO);

  // ---------- chimney ----------
  caja(0.85, 1.85, 3.2, 4.55, 6.0, 6.9, 'concreto', BLANCO);
  caja(0.78, 1.92, 4.5, 4.62, 5.93, 6.97, 'concreto', 0xdedcd6);
  pano('frente', 1.38, 1.62, 4.15, 4.35, 5.985, 'liso', 0x55524e);
  caja(1.22, 1.48, 4.62, 5.35, 6.32, 6.58, 'metal', 0x4b4a4a);
  caja(1.12, 1.58, 5.35, 5.5, 6.22, 6.68, 'concreto', 0x8a5847);
  caja(1.16, 1.54, 5.5, 5.68, 6.26, 6.64, 'concreto', 0x9c6550);
  caja(1.1, 1.6, 5.68, 5.75, 6.2, 6.7, 'concreto', 0x7d5042);

  // ---------- upper storey windows ----------
  ventana('frente', 4.3, 5.0, 4.4, 4.98, 5.3, {vidrio: VID, marco: BLANCO, nx: 2});
  caja(4.24, 5.06, 4.28, 4.4, 5.18, 5.3, 'liso', BLANCO);
  ventana('frente', 5.3, 7.1, 4.0, 5.0, 5.3, {vidrio: 0x8b949a, marco: BLANCO, nx: 4});
  caja(6.13, 6.27, 4.0, 5.0, 5.22, 5.3, 'liso', BLANCO);
  caja(5.24, 7.16, 3.84, 4.0, 5.16, 5.3, 'liso', BLANCO);

  // ---------- ground floor of the house ----------
  ventana('frente', 0.7, 1.75, 0.65, 2.3, 4.75, {vidrio: 0x7d888e, marco: BLANCO, nx: 3, ny: 2});
  caja(0.62, 1.83, 0.45, 0.65, 4.62, 4.75, 'liso', BLANCO);
  ventana('frente', 2.85, 3.3, 0.75, 2.3, 4.75, {vidrio: VID, marco: BLANCO, ny: 2});
  caja(2.78, 3.37, 0.6, 0.75, 4.62, 4.75, 'liso', BLANCO);
  caja(3.5, 4.3, 0, 2.3, 4.69, 4.75, 'liso', BLANCO);
  pano('frente', 3.58, 4.22, 0.08, 2.22, 4.68, 'liso', 0xdcdcd8);
  caja(4.1, 4.16, 1.0, 1.14, 4.64, 4.69, 'metal', 0x77736a);
  ventana('frente', 5.2, 6.8, 0.8, 2.25, 4.8, {vidrio: VID, marco: BLANCO, nx: 3, saliente: 0.1});
  ventana('frente', 7.35, 8.6, 0.8, 2.25, 4.8, {vidrio: VID, marco: BLANCO, nx: 2, saliente: 0.1});

  // ---------- front yard ----------
  caja(0.2, 4.35, 0, 0.05, 0.3, 4.75, 'ladrillo', 0xa8705c);
  caja(0.2, 1.5, 0.05, 0.09, 0.6, 4.6, 'concreto', 0x6f8449);
  caja(1.5, 1.85, 0.05, 0.1, 0.4, 4.75, 'concreto', 0xd9d7d0);
  for (let i = 0; i < 3; i++) {
    caja(1.95 + i * 0.32, 2.17 + i * 0.32, 0.05, 0.32, 4.4, 4.62, 'concreto', 0xa55f45);
  }
  caja(0, 0.2, 0, 2.5, 0.3, 4.75, 'concreto', BLANCO);
  caja(4.32, 4.5, 0, 2.5, 0.3, 4.75, 'concreto', BLANCO);

  // ---------- street wall with gate opening ----------
  caja(0, 0.6, 0, 2.65, 0, 0.4, 'concreto', BLANCO);
  caja(4.05, 4.55, 0, 2.65, 0, 0.4, 'concreto', BLANCO);
  caja(0, 4.55, 2.6, 2.95, 0, 0.4, 'concreto', BLANCO);
  caja(0, 4.55, 2.9, 3.0, -0.12, 0.45, 'concreto', 0xcfc6ba);
  cuad([0, 3.0, -0.12], [0, 3.0, 0.45], [0, 3.2, 0.2], [0, 3.2, 0.2], 'concreto', ZOC);
  cuad([4.55, 3.0, -0.12], [4.55, 3.0, 0.45], [4.55, 3.2, 0.2], [4.55, 3.2, 0.2], 'concreto', ZOC);

  // clay barrel tiles
  const nt = 22, wt = 4.55 / nt;
  function faldon(ya, za, yb, zb, k) {
    for (let i = 0; i < nt; i++) {
      const a = i * wt, b = a + wt * 0.28, c = a + wt * 0.72, d = a + wt, h = 0.075;
      for (let j = 0; j < 2; j++) {
        const t0 = j / 2, t1 = (j + 1) / 2, s = j * 0.02;
        const y0 = ya + (yb - ya) * t0 + s, y1 = ya + (yb - ya) * t1 + s;
        const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
        const col = tejas[(i * 5 + j * 3 + k + (i % 4) * (j + 1)) % tejas.length];
        cuad([a, y0, z0], [b, y0 + h, z0], [b, y1 + h, z1], [a, y1, z1], 'concreto', col);
        cuad([b, y0 + h, z0], [c, y0 + h, z0], [c, y1 + h, z1], [b, y1 + h, z1], 'concreto', col);
        cuad([c, y0 + h, z0], [d, y0, z0], [d, y1, z1], [c, y1 + h, z1], 'concreto', col);
        if (j === 0) cuad([a, y0, z0], [d, y0, z0], [c, y0 + h, z0], [b, y0 + h, z0], 'concreto', 0x6e483a);
      }
    }
  }
  faldon(2.93, -0.28, 3.2, 0.2, 0);
  faldon(2.97, 0.58, 3.2, 0.2, 2);
  caja(0, 4.55, 3.18, 3.31, 0.13, 0.27, 'concreto', 0xb07a5e);

  // ---------- white metal gate ----------
  const g0 = 0.14, g1 = 0.2;
  caja(0.6, 0.68, 0, 2.25, g0 - 0.02, g1 + 0.02, 'metal', REJA);
  caja(3.97, 4.05, 0, 2.25, g0 - 0.02, g1 + 0.02, 'metal', REJA);
  caja(1.68, 1.84, 0, 2.25, g0 - 0.02, g1 + 0.02, 'metal', REJA);
  caja(0.6, 4.05, 2.17, 2.25, g0, g1, 'metal', REJA);
  caja(0.6, 4.05, 1.36, 1.41, g0, g1, 'metal', REJA);
  caja(0.6, 4.05, 0.88, 0.95, g0, g1, 'metal', REJA);
  caja(0.68, 1.68, 0.05, 0.9, g0 + 0.01, g1 - 0.01, 'liso', REJA);
  caja(1.84, 3.97, 0.05, 0.9, g0 + 0.01, g1 - 0.01, 'liso', REJA);
  caja(2.88, 2.92, 0.05, 0.9, g0 - 0.01, g1, 'metal', 0xdededb);
  function barrotes(a, b, n, y0, y1, e) {
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - e, x + e, y0, y1, 0.16, 0.18, 'metal', REJA);
    }
  }
  barrotes(0.68, 1.68, 6, 0.92, 2.36, 0.011);
  barrotes(1.84, 3.97, 12, 0.92, 2.36, 0.011);
  barrotes(0.68, 1.68, 12, 0.92, 1.38, 0.009);
  barrotes(1.84, 3.97, 24, 0.92, 1.38, 0.009);
  caja(1.88, 1.96, 1.1, 1.26, 0.1, 0.2, 'metal', 0x8a8984);

  // ---------- back facades (inferred) ----------
  for (const [a, b] of [[0.9, 2.5], [3.4, 5.0], [6.6, 8.2]]) {
    ventana('fondo', a, b, 3.7, 4.8, 15.0, {vidrio: VID, marco: BLANCO, nx: 3});
  }
  ventana('fondo', 0.8, 2.4, 0.9, 2.2, 15.0, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 3.4, 5.2, 0.05, 2.25, 15.0, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 6.7, 8.3, 0.9, 2.2, 23.5, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('izq', 16.5, 18.0, 0.9, 2.2, 6.05, {vidrio: VID, marco: BLANCO, nx: 2, saliente: 0.04});
  ventana('izq', 20.0, 21.5, 0.9, 2.2, 6.05, {vidrio: VID, marco: BLANCO, nx: 2, saliente: 0.04});
}
