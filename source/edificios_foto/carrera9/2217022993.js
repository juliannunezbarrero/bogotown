export const medidas = { ancho: 12.1, fondo: 8.3, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb8a47c, BEIGE2 = 0xad9870, BLANCO = 0xe9e7e0, VID = 0x39434b;
  const GRIS = 0x8f8b84, LAD = 0xa2583f, OSC = 0x4a4a4a;
  const X0 = 0.2, XS = 7.45, X1 = 11.86, ZF = 0.1, ZR = 1.0, ZG = 1.7, ZB = 8.25;
  const YL = 2.5, YR = 5.6, H = 5.85;

  // ---------- main volumes ----------
  caja(X0, X1, 0, YL, ZG, ZB, 'liso', BEIGE2);
  caja(X0, XS, YL, YR, ZF, ZB, 'liso', BEIGE);
  caja(XS, X1, YL, YR, ZR, ZB, 'liso', BEIGE);
  // party wall closing the recess on the left
  caja(X0, X0 + 0.15, 0, YL, ZF, ZG, 'liso', BEIGE);

  // ---------- roof and parapets ----------
  techo(X0, XS, ZF, ZB, YR + 0.02, 'concreto', GRIS);
  techo(XS, X1, ZR, ZB, YR + 0.02, 'concreto', GRIS);
  caja(X0, XS, YR, H, ZF, ZF + 0.15, 'liso', BEIGE);
  caja(XS - 0.15, XS, YR, H, ZF + 0.15, ZR + 0.15, 'liso', BEIGE);
  caja(XS, X1, YR, H, ZR, ZR + 0.15, 'liso', BEIGE);
  caja(X0, X0 + 0.15, YR, H, ZF + 0.15, ZB, 'concreto', GRIS);
  caja(X1 - 0.15, X1, YR, H, ZR + 0.15, ZB, 'ladrillo', LAD);
  caja(X0 + 0.15, X1 - 0.15, YR, H, ZB - 0.15, ZB, 'concreto', GRIS);
  // thin weathered cap
  caja(X0, XS, H, H + 0.025, ZF, ZF + 0.16, 'concreto', 0x8d8168);
  caja(XS, X1, H, H + 0.025, ZR, ZR + 0.16, 'concreto', 0x8d8168);

  // ---------- party walls ----------
  pano('der', ZR + 0.12, ZB, 0, H, X1 + 0.02, 'ladrillo', LAD);
  pano('izq', ZF + 0.12, ZB, 0, H, X0 - 0.02, 'concreto', 0x9a9285);
  // concrete frame visible on the brick side
  caja(X1, X1 + 0.03, YL - 0.15, YL + 0.1, ZR + 0.12, ZB, 'concreto', GRIS);
  caja(X1, X1 + 0.03, 0, H, 4.6, 4.85, 'concreto', GRIS);

  // ---------- upper floor windows ----------
  const marco = { vidrio: VID, marco: BLANCO, grosor: 0.1, saliente: 0.07, ny: 1 };
  ventana('frente', 0.95, 2.5, 3.4, 4.85, ZF, { ...marco, nx: 3 });
  ventana('frente', 5.15, 6.7, 3.4, 4.85, ZF, { ...marco, nx: 3 });
  ventana('frente', 7.85, 9.5, 3.4, 4.85, ZR, { ...marco, nx: 2 });

  // small arched niche window above the large one
  const nx = 6.3, ny = 5.3;
  const arco = (r, yb, z, mat, col) => {
    cuad([nx - r, yb, z], [nx + r, yb, z], [nx + r, ny, z], [nx - r, ny, z], mat, col);
    const n = 5;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 1.45, b = ((i + 1) / n) * 1.45;
      const ca = r * Math.cos(a), cb = r * Math.cos(b);
      const ya = ny + r * Math.sin(a), yb2 = ny + r * Math.sin(b);
      cuad([nx - ca, ya, z], [nx + ca, ya, z], [nx + cb, yb2, z], [nx - cb, yb2, z], mat, col);
    }
  };
  arco(0.18, 5.03, ZF - 0.02, 'liso', BLANCO);
  arco(0.11, 5.1, ZF - 0.035, 'vidrio', VID);
  caja(nx - 0.2, nx + 0.2, 5.0, 5.05, ZF - 0.07, ZF, 'liso', BLANCO);

  // ---------- recessed ground floor ----------
  const reja = (a0, a1, y0, y1, cols, filas) => {
    const z = ZG - 0.075, t = 0.018;
    rejilla(a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.05, cols, filas, (p, q, r, s) => {
      cuad([p, r, z], [p + 2 * t, r, z], [q, s, z], [q - 2 * t, s, z], 'metal', BLANCO);
      cuad([p, s, z], [p + 2 * t, s, z], [q, r, z], [q - 2 * t, r, z], 'metal', BLANCO);
    });
  };
  const vg = { vidrio: 0x2f363a, marco: BLANCO, grosor: 0.06, saliente: 0.06, ny: 1 };
  const bajos = [
    [1.1, 2.7, 0.95, 2.35, 2, 4, 3],
    [5.75, 6.55, 0.95, 2.35, 1, 2, 3],
    [6.95, 7.6, 0.95, 2.35, 1, 2, 3],
    [7.66, 8.9, 0.1, 2.35, 2, 4, 5],
    [9.35, 10.2, 0.95, 2.35, 1, 2, 3]
  ];
  for (const [a, b, c, d, n, co, fi] of bajos) {
    ventana('frente', a, b, c, d, ZG, { ...vg, nx: n });
    reja(a, b, c, d, co, fi);
  }
  // pilasters between openings
  for (const x of [6.62, 9.0]) caja(x, x + 0.26, 0, YL, ZG - 0.14, ZG, 'liso', BEIGE);
  // main door (behind the bush)
  caja(3.6, 4.6, 0, 2.2, ZG - 0.05, ZG, 'metal', BLANCO);
  caja(3.68, 4.52, 0.05, 2.12, ZG - 0.08, ZG - 0.04, 'metal', 0xcfcabc);
  // white metal side door with glazed top
  caja(10.55, 11.35, 0, 2.25, ZG - 0.05, ZG, 'metal', BLANCO);
  ventana('frente', 10.68, 11.22, 1.35, 2.1, ZG - 0.05, { ...vg, nx: 1 });
  // house number plate
  caja(5.35, 5.6, 2.1, 2.25, ZG - 0.03, ZG, 'liso', 0x3a3a38);
  caja(5.38, 5.58, 1.85, 2.0, ZG - 0.03, ZG, 'liso', 0x55524a);

  // ---------- front garden wall, with barred opening ----------
  const FA = -1.2, FB = -1.05, HM = 1.7, GA = 8.9;
  caja(X0, 6.45, 0, HM, FA, FB, 'liso', BEIGE);
  caja(7.55, GA, 0, HM, FA, FB, 'liso', BEIGE);
  caja(6.45, 7.55, 0, 0.5, FA, FB, 'liso', BEIGE);
  caja(6.45, 7.55, 1.42, HM, FA, FB, 'liso', BEIGE);
  for (let i = 1; i < 9; i++) {
    const x = 6.45 + i * 1.1 / 9;
    caja(x - 0.01, x + 0.01, 0.5, 1.42, -1.14, -1.12, 'metal', BLANCO);
  }
  for (const y of [0.62, 1.28]) caja(6.45, 7.55, y, y + 0.025, -1.14, -1.115, 'metal', BLANCO);
  // side returns tie the wall to the house
  caja(X0, X0 + 0.15, 0, HM, FB, ZF, 'liso', BEIGE);
  caja(X1 - 0.15, X1, 0, HM, FA, ZG, 'liso', BEIGE);
  // white spikes along the top
  for (let x = 3.2; x < GA; x += 0.17) {
    caja(x - 0.01, x + 0.01, HM, HM + 0.2, -1.135, -1.115, 'metal', BLANCO);
  }
  caja(3.15, GA, HM + 0.07, HM + 0.09, -1.135, -1.115, 'metal', BLANCO);

  // ---------- white barred gate ----------
  const GB = X1 - 0.15;
  for (const y of [0.08, 0.85, 1.65]) caja(GA, GB, y, y + 0.04, -1.15, -1.11, 'metal', BLANCO);
  const nb = 22;
  for (let i = 0; i <= nb; i++) {
    const x = GA + 0.02 + i * (GB - GA - 0.04) / nb;
    const w = (i === 0 || i === nb || i === nb / 2) ? 0.02 : 0.01;
    caja(x - w, x + w, 0, 1.82, -1.14, -1.12, 'metal', BLANCO);
  }

  // ---------- downpipes ----------
  caja(0.36, 0.46, 0, 4.95, ZF - 0.1, ZF, 'liso', 0xc9b78f);
  caja(11.68, 11.79, 0, 4.9, ZR - 0.11, ZR, 'liso', 0xc9b78f);

  // ---------- rooftop: satellite dishes and rebar ----------
  const antena = (cx, cz, r, s) => {
    const cy = H + r + 0.08, n = 12;
    caja(cx - 0.025, cx + 0.025, YR, cy, cz, cz + 0.05, 'metal', OSC);
    const pt = (k, f, dz) => {
      const a = k * 2 * Math.PI / n;
      const u = Math.cos(a) * r * f, v = Math.sin(a) * r * f;
      return [cx + u * 0.94, cy + v * 0.92, cz - dz + v * 0.35 + s * u * 0.3];
    };
    for (let k = 0; k < n; k++) {
      cuad(pt(k, 0.4, 0.02), pt(k + 1, 0.4, 0.02), pt(k + 1, 1, 0.12), pt(k, 1, 0.12), 'metal', 0x77756f);
    }
    for (let k = 0; k < n; k += 2) {
      cuad([cx, cy, cz], pt(k, 0.4, 0.02), pt(k + 1, 0.4, 0.02), pt(k + 2, 0.4, 0.02), 'metal', 0x6d6b66);
    }
    caja(cx - 0.015, cx + 0.015, cy - 0.02, cy + 0.01, cz - 0.35, cz + 0.02, 'metal', OSC);
  };
  antena(0.75, 0.75, 0.32, 1);
  antena(6.85, 0.75, 0.3, -1);

  const varillas = [
    [4.5, 0.17, 6.2], [4.62, 0.2, 6.45], [4.72, 0.17, 6.6],
    [9.7, 1.07, 6.35], [9.8, 1.1, 6.45], [9.9, 1.07, 6.4],
    [1.9, 0.17, 5.98], [2.4, 0.17, 5.97]
  ];
  for (const [x, z, y] of varillas) caja(x - 0.01, x + 0.01, YR, y, z - 0.01, z + 0.01, 'metal', 0x54463c);

  // ---------- back facade ----------
  const vf = { vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.04, nx: 2, ny: 1 };
  for (const x of [1.6, 5.2, 8.9]) {
    ventana('fondo', x, x + 1.3, 3.5, 4.7, ZB, vf);
  }
  ventana('fondo', 1.6, 2.9, 1.0, 2.1, ZB, vf);
  ventana('fondo', 8.9, 10.2, 1.0, 2.1, ZB, vf);
  caja(5.4, 6.3, 0, 2.1, ZB, ZB + 0.04, 'metal', 0xcfcabc);
}
