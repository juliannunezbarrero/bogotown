export const medidas = { ancho: 13.3, fondo: 5.0, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.3, D = 5.0;
  const H = 3.3;                       // top of the stone retaining wall / terrace
  const BX0 = 0.15, BX1 = 13.15;       // brick volume
  const BZ0 = 0.7, BZ1 = 4.7;
  const EY = 6.15, RY = 7.2;           // eave and ridge
  const EZ0 = 0.4, EZ1 = 5.0, RZ = 2.7;
  const slope = (RY - EY) / (RZ - EZ0);
  const wallTop = EY + slope * (BZ0 - EZ0);
  const LAD = 0x9a6248, LAD2 = 0x84503b, TEJA = 0x99694f, BLANCO = 0xdcdad0, VID = 0x46525a;

  // ---------- stone base ----------
  caja(0.06, W - 0.06, 0, H, 0, D - 0.06, 'concreto', 0x6f675a);
  const piedra = [0x8f8573, 0xa3967e, 0x7c7466, 0x968a78, 0xab9a7c, 0x857a69, 0x9c8a70, 0x746d62];
  const azar = (n) => { const s = Math.sin(n * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); };
  const filas = [0.02, 0.46, 0.86, 1.3, 1.68, 2.1, 2.46, 2.84, 3.14];
  let n = 1;
  for (let r = 0; r < filas.length - 1; r++) {
    const y0 = filas[r] + 0.02, y1 = filas[r + 1] - 0.02;
    let x = 0.06;
    while (x < W - 0.1) {
      let x1 = x + 0.4 + azar(n) * 0.55;
      if (x1 > W - 0.4) x1 = W - 0.06;
      const c = piedra[Math.floor(azar(n + 500) * piedra.length)];
      caja(x + 0.02, x1 - 0.02, y0, y1, -0.03 - azar(n + 900) * 0.05, 0.01, 'concreto', c);
      x = x1;
      n++;
    }
    for (let s = 0; s < 3; s++) {
      const cara = ['izq', 'der', 'fondo'][s];
      const p = [0.03, W - 0.03, D - 0.03][s];
      const fin = s === 2 ? W - 0.08 : D - 0.08;
      let a = 0.04;
      while (a < fin - 0.05) {
        let a1 = a + 0.45 + azar(n) * 0.6;
        if (a1 > fin - 0.35) a1 = fin;
        const c = piedra[Math.floor(azar(n + 500) * piedra.length)];
        pano(cara, a + 0.02, a1 - 0.02, y0, y1, p, 'concreto', c);
        a = a1;
        n++;
      }
    }
  }
  // irregular coping stones and planted terrace strip
  for (let i = 0; i < 19; i++) {
    const a = i * W / 19, b = (i + 1) * W / 19;
    caja(a + 0.01, b - 0.01, 3.14, H + 0.03 + azar(i + 40) * 0.05, -0.08, 0.3, 'concreto', piedra[(i * 3) % 8]);
  }
  techo(0.06, W - 0.06, 0.3, BZ0, H + 0.01, 'liso', 0x55683a);

  // ---------- brick volume ----------
  caja(BX0, BX1, H, wallTop, BZ0, BZ1, 'ladrillo', LAD);
  caja(BX0 - 0.04, BX1 + 0.04, H, H + 0.3, BZ0 - 0.04, BZ1 + 0.04, 'ladrillo', LAD2);
  caja(BX0 - 0.03, BX1 + 0.03, wallTop - 0.3, wallTop - 0.14, BZ0 - 0.05, BZ1 + 0.05, 'ladrillo', LAD2);
  // gables
  cuad([BX0, wallTop, BZ0], [BX0, RY, RZ], [BX0, wallTop, BZ1], [BX0, wallTop, RZ], 'ladrillo', LAD);
  cuad([BX1, wallTop, BZ0], [BX1, RY, RZ], [BX1, wallTop, BZ1], [BX1, wallTop, RZ], 'ladrillo', LAD);
  // brick pier at the right front corner
  caja(BX1 - 0.4, BX1 + 0.07, H, wallTop - 0.14, BZ0 - 0.07, BZ0 + 0.4, 'ladrillo', 0x8d4f3a);

  // ---------- windows ----------
  const hueco = (cara, a0, a1, y0, y1, nx, ny) => {
    const p = cara === 'frente' ? BZ0 : cara === 'fondo' ? BZ1 : cara === 'izq' ? BX0 : BX1;
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.05, nx, ny });
    // brick sill and lintel
    const partes = [[y0 - 0.1, y0, 0.1, LAD2], [y1, y1 + 0.16, 0.025, 0x8a523c]];
    for (const [b0, b1, s, c] of partes) {
      if (cara === 'frente') caja(a0 - 0.1, a1 + 0.1, b0, b1, p - s, p + 0.02, 'ladrillo', c);
      else if (cara === 'fondo') caja(a0 - 0.1, a1 + 0.1, b0, b1, p - 0.02, p + s, 'ladrillo', c);
      else if (cara === 'izq') caja(p - s, p + 0.02, b0, b1, a0 - 0.1, a1 + 0.1, 'ladrillo', c);
      else caja(p - 0.02, p + s, b0, b1, a0 - 0.1, a1 + 0.1, 'ladrillo', c);
    }
  };
  hueco('frente', 1.8, 3.5, 4.4, 5.6, 5, 4);
  hueco('frente', 7.0, 9.1, 4.65, 5.6, 6, 3);
  hueco('frente', 10.3, 11.2, 4.95, 5.6, 3, 2);
  hueco('der', 1.6, 3.8, 4.3, 5.6, 5, 4);
  hueco('izq', 2.2, 3.2, 4.8, 5.6, 3, 2);
  hueco('fondo', 1.8, 3.5, 4.4, 5.6, 5, 4);
  hueco('fondo', 9.0, 11.1, 4.4, 5.6, 6, 4);
  // rear door onto the garden terrace
  caja(5.9, 7.0, H, 5.5, BZ1 - 0.02, BZ1 + 0.06, 'liso', BLANCO);
  pano('fondo', 5.98, 6.92, H + 0.04, 5.42, BZ1 + 0.07, 'liso', 0x5a4030);

  // ---------- clay tile roof ----------
  inclinado(0, W, EY, EZ0, RY, RZ, 'liso', 0x75483a);
  inclinado(0, W, RY, RZ, EY, EZ1, 'liso', 0x75483a);
  const g = 0.1;
  cuad([0, EY - g, EZ0], [W, EY - g, EZ0], [W, RY - g, RZ], [0, RY - g, RZ], 'liso', 0x5b4032);
  cuad([0, EY - g, EZ1], [W, EY - g, EZ1], [W, RY - g, RZ], [0, RY - g, RZ], 'liso', 0x5b4032);
  pano('frente', 0, W, EY - g, EY, EZ0, 'liso', 0x6a4636);
  pano('fondo', 0, W, EY - g, EY, EZ1, 'liso', 0x6a4636);
  for (const x of [0, W]) {
    cuad([x, EY - g, EZ0], [x, EY, EZ0], [x, RY, RZ], [x, RY - g, RZ], 'liso', 0x8a5a45);
    cuad([x, EY - g, EZ1], [x, EY, EZ1], [x, RY, RZ], [x, RY - g, RZ], 'liso', 0x8a5a45);
  }
  // barrel tile ribs
  const tonos = [TEJA, 0xa87a5e, 0x8c5d47, 0xa0705a, 0x92705c];
  const N = 54, paso = W / N, alt = 0.085;
  for (let i = 0; i < N; i++) {
    const c = (i + 0.5) * paso, a = c - 0.095, b = c + 0.095;
    const t = tonos[Math.floor(azar(i + 70) * tonos.length)];
    for (const ez of [EZ0, EZ1]) {
      cuad([a, EY, ez], [c, EY + alt, ez], [c, RY + alt, RZ], [a, RY, RZ], 'liso', t);
      cuad([c, EY + alt, ez], [b, EY, ez], [b, RY, RZ], [c, RY + alt, RZ], 'liso', t);
      // rounded tile mouth at the eave
      const z0 = ez === EZ0 ? ez : ez - 0.06;
      caja(c - 0.06, c + 0.06, EY - 0.03, EY + 0.06, z0, z0 + 0.06, 'liso', 0xb08a6e);
    }
  }
  // ridge caps
  for (let i = 0; i < 30; i++) {
    const a = i * W / 30, b = (i + 1) * W / 30;
    caja(a, b - 0.015, RY - 0.06, RY + (i % 2 ? 0.15 : 0.18), RZ - 0.13, RZ + 0.13, 'liso', tonos[i % 5]);
  }
}
