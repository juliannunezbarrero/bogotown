export const medidas = { ancho: 9.2, fondo: 24.5, alto: 5.98 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xeeece8, BLANCO2 = 0xe2e0dc, LAD = 0x5a3a33, BRONCE = 0x6b6050, BEIGE = 0xb3a585;
  const NEGRO = 0x1d1e20, VID = 0x27303c, MADERA = 0x5a2a1a, ORO = 0xc9b88a;
  const F = 4.0;      // house facade plane, behind the gated front yard
  const B = 4.16;     // back of the window recesses
  const XR = 9.1;

  // ---------- Volumes ----------
  caja(0.02, XR, 0, 5.2, B, 18.35, 'liso', BLANCO);
  caja(0.02, 2.98, 0, 2.8, 18.3, 24.3, 'liso', BLANCO2);
  caja(0.02, 3.0, 2.8, 2.92, 18.35, 24.35, 'concreto', 0x8b8880);

  // Front wall layer with real openings
  const muro = (a, b, y0, y1) => caja(a, b, y0, y1, F, B + 0.02, 'liso', BLANCO);
  muro(0.02, 0.2, 0, 2.5);
  muro(3.2, 3.55, 0, 2.5);
  muro(4.65, 5.15, 0, 2.5);
  muro(5.15, 8.4, 0, 0.45);
  muro(8.4, XR, 0, 2.5);
  muro(0.02, XR, 2.5, 3.35);
  muro(0.02, 0.55, 3.35, 5.05);
  muro(3.3, 5.0, 3.35, 5.05);
  muro(8.3, XR, 3.35, 5.05);
  muro(0.02, XR, 5.05, 5.2);
  caja(0.02, XR, 2.86, 2.88, F - 0.012, F + 0.02, 'liso', 0xcfccc6);

  // ---------- Projecting white fascia and brick coping ----------
  caja(0.02, XR, 5.12, 5.76, F - 0.45, B + 0.1, 'liso', BLANCO);
  caja(0.02, XR, 5.76, 5.93, F - 0.5, B + 0.12, 'ladrillo', LAD);
  for (let i = 0; i < 45; i++) {
    const x = 0.08 + i * 0.2;
    caja(x, x + 0.17, 5.77, 5.95, F - 0.515, F - 0.3, 'liso', i % 3 === 0 ? 0x4a302b : (i % 3 === 1 ? 0x60392f : 0x523530));
  }

  // ---------- Roof ----------
  caja(0.02, 0.2, 5.2, 5.78, B, 18.35, 'liso', BLANCO2);
  caja(XR - 0.18, XR, 5.2, 5.78, B, 18.35, 'liso', BLANCO2);
  inclinado(0.2, XR - 0.18, 5.26, 18.35, 5.7, B + 0.1, 'concreto', 0x86857f);
  cuad([0.2, 5.7, B + 0.1], [XR - 0.18, 5.7, B + 0.1], [XR - 0.18, 5.26, 18.33], [0.2, 5.26, 18.33], 'concreto', 0x86857f);
  caja(0.02, XR, 5.1, 5.28, 18.25, 18.38, 'metal', 0x77756f);
  caja(6.6, 7.2, 5.2, 5.95, 12.5, 13.1, 'liso', BLANCO2);

  // ---------- Upper windows ----------
  function ventanal(a, b, sa, sb) {
    const y0 = 3.35, ym = 3.75, y1 = 5.05, s = 0.4;
    const op = { vidrio: VID, marco: BRONCE, grosor: 0.05, saliente: 0.06 };
    ventana('frente', a, a + s, ym, y1, B, { ...op, nx: 2, ny: 4 });
    ventana('frente', a + s, b - s, ym, y1, B, op);
    ventana('frente', b - s, b, ym, y1, B, { ...op, nx: 2, ny: 4 });
    ventana('frente', a, b, y0, ym, B, { ...op, nx: 7, ny: 1 });
    // heavier structural frame
    caja(a + s - 0.035, a + s + 0.035, y0, y1, B - 0.09, B, 'metal', BRONCE);
    caja(b - s - 0.035, b - s + 0.035, y0, y1, B - 0.09, B, 'metal', BRONCE);
    caja(a, b, ym - 0.03, ym + 0.03, B - 0.09, B, 'metal', BRONCE);
    // brick sill
    caja(sa, sb, 3.2, 3.35, F - 0.14, B, 'ladrillo', LAD);
    const n = Math.round((sb - sa) / 0.1), w = (sb - sa) / n;
    for (let i = 0; i < n; i++) {
      pano('frente', sa + i * w + 0.008, sa + (i + 1) * w - 0.008, 3.21, 3.34, F - 0.148, 'liso', i % 2 ? 0x65433a : 0x543630);
    }
  }
  ventanal(0.55, 3.3, 0.38, 3.36);
  ventanal(5.0, 8.3, 5.03, 8.52);

  // ---------- Ground floor: garage door ----------
  caja(0.2, 3.2, 0, 2.5, B - 0.06, B + 0.02, 'liso', BEIGE);
  for (let i = 0; i < 4; i++) {
    const a = 0.24 + i * 0.735, b = a + 0.715;
    ventana('frente', a + 0.04, b - 0.04, 1.25, 2.42, B - 0.06, { vidrio: 0x3a4048, marco: BEIGE, grosor: 0.05, saliente: 0.04, nx: 3, ny: 3 });
    caja(a + 0.07, b - 0.07, 0.15, 1.12, B - 0.085, B - 0.05, 'liso', 0xbcae8e);
    if (i) caja(a - 0.018, a - 0.004, 0.02, 2.48, B - 0.07, B - 0.05, 'liso', 0x6f664f);
  }
  caja(1.76, 1.8, 1.0, 1.2, B - 0.12, B - 0.05, 'metal', 0x3a3528);

  // Wooden entrance door
  caja(3.55, 4.65, 0, 2.5, B - 0.05, B + 0.02, 'liso', 0x3d1c12);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) {
    const a = 3.65 + i * 0.46;
    caja(a, a + 0.4, 0.15 + j * 0.57, 0.63 + j * 0.57, B - 0.075, B - 0.04, 'liso', MADERA);
  }
  caja(4.42, 4.46, 0.95, 1.2, B - 0.12, B - 0.04, 'metal', ORO);
  caja(3.5, 4.7, 0, 0.12, F - 0.3, B, 'concreto', 0x8a5a4c);

  // Ground floor window
  ventana('frente', 5.15, 5.85, 0.45, 2.5, B, { vidrio: VID, marco: BEIGE, grosor: 0.05, nx: 3, ny: 5 });
  ventana('frente', 5.85, 7.7, 0.45, 2.5, B, { vidrio: VID, marco: BRONCE, grosor: 0.05, nx: 2 });
  ventana('frente', 7.7, 8.4, 0.45, 2.5, B, { vidrio: VID, marco: BEIGE, grosor: 0.05, nx: 3, ny: 5 });
  caja(5.1, 8.45, 0.38, 0.45, F - 0.08, B, 'ladrillo', LAD);

  // Downpipe at the right end
  caja(8.96, 9.04, 0, 5.15, F - 0.08, F + 0.01, 'metal', 0x4a443e);

  // ---------- Front yard floor and ornamental fence ----------
  caja(0.02, 9.12, 0, 0.06, 0.12, F + 0.05, 'liso', 0x7a4038);
  const Z0 = 0.16, Z1 = 0.26, ZM = 0.21;
  caja(0.02, 9.12, 2.2, 2.42, Z0 - 0.02, Z1 + 0.02, 'metal', NEGRO);
  caja(0.02, 9.12, 1.1, 1.2, Z0, Z1, 'metal', NEGRO);
  caja(0.02, 9.12, 0.12, 0.22, Z0, Z1, 'metal', NEGRO);
  const postes = [0.08, 0.75, 1.85, 2.98, 4.1, 5.3, 6.8, 8.1, 9.04];
  postes.forEach((x, i) => {
    const h = i === 5 ? 0.1 : 0.05;
    caja(x - h, x + h, 0, 2.42, Z0 - 0.01, Z1 + 0.01, 'metal', NEGRO);
  });
  // Bars
  for (let i = 0; i < 65; i++) {
    const x = 0.16 + i * 0.138;
    if (x < 9.0) caja(x - 0.009, x + 0.009, 0.15, 2.25, ZM - 0.009, ZM + 0.009, 'metal', NEGRO);
  }
  // Spikes
  const pica = (x, w, h) => cuad([x, 2.39, ZM], [x + w, 2.42 + h * 0.4, ZM], [x, 2.42 + h, ZM], [x - w, 2.42 + h * 0.4, ZM], 'metal', NEGRO);
  for (let i = 0; i < 69; i++) pica(0.1 + i * 0.131, 0.042, 0.11);
  pica(5.3, 0.09, 0.27);
  // Wrought iron scrolls
  const zo = Z0 + 0.025;
  function aro(cx, cy, r, n) {
    const t = 0.012;
    for (let k = 0; k < n; k++) {
      const a = k * 2 * Math.PI / n, b = (k + 1) * 2 * Math.PI / n;
      const p = (q, s) => [cx + Math.cos(q) * s, cy + Math.sin(q) * s, zo];
      cuad(p(a, r - t), p(b, r - t), p(b, r + t), p(a, r + t), 'metal', NEGRO);
    }
  }
  const nudo = (x, y) => caja(x - 0.028, x + 0.028, y - 0.028, y + 0.028, zo - 0.02, ZM + 0.01, 'metal', ORO);
  function flor(cx, cy) {
    aro(cx, cy, 0.34, 16);
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([u, v]) => {
      const x = cx + u * 0.17, y = cy + v * 0.17;
      aro(x, y, 0.12, 10);
      nudo(x, y);
      cuad([x + u * 0.07, y + v * 0.07, zo], [x + u * 0.2, y + v * 0.09, zo], [x + u * 0.23, y + v * 0.23, zo], [x + u * 0.09, y + v * 0.2, zo], 'metal', NEGRO);
    });
    caja(cx - 0.5, cx + 0.5, cy - 0.01, cy + 0.01, zo, ZM, 'metal', NEGRO);
  }
  function rizo(cx, cy) {
    aro(cx - 0.07, cy + 0.12, 0.085, 10);
    aro(cx + 0.07, cy - 0.12, 0.085, 10);
    nudo(cx, cy);
    nudo(cx, cy + 0.24);
    nudo(cx, cy - 0.24);
  }
  [2.42, 4.68, 8.55].forEach(x => flor(x, 1.7));
  [0.42, 1.3, 3.54, 6.05, 7.45].forEach(x => rizo(x, 1.7));
  [0.42, 1.1, 1.5, 2.2, 2.62, 3.35, 3.75, 4.5, 4.9, 5.8, 6.3, 7.2, 7.7, 8.57].forEach(x => rizo(x, 0.64));
  // Small security plate and lock box
  pano('frente', 5.42, 5.62, 0.92, 1.12, Z0 - 0.008, 'liso', 0xd8bd3c);
  caja(5.41, 5.63, 0.91, 1.13, Z0 - 0.006, ZM, 'liso', 0xe6e2d4);
  caja(5.44, 5.6, 0.68, 0.88, Z0 - 0.03, ZM + 0.01, 'metal', 0xb9b7b0);

  // Side fences of the front yard, on low walls
  [[0.03, 0.15], [8.99, 9.11]].forEach(([a, b]) => {
    const m = (a + b) / 2;
    caja(a, b, 0, 0.5, 0.2, F + 0.02, 'liso', BLANCO);
    caja(m - 0.04, m + 0.04, 2.2, 2.36, 0.2, F + 0.02, 'metal', NEGRO);
    caja(m - 0.03, m + 0.03, 1.15, 1.22, 0.2, F + 0.02, 'metal', NEGRO);
    for (let i = 0; i < 25; i++) {
      const z = 0.38 + i * 0.145;
      caja(m - 0.01, m + 0.01, 0.48, 2.22, z - 0.01, z + 0.01, 'metal', NEGRO);
    }
    caja(m - 0.04, m + 0.04, 0.45, 2.36, 2.05, 2.13, 'metal', NEGRO);
  });

  // ---------- Back facade ----------
  const op2 = { vidrio: VID, marco: BRONCE };
  ventana('fondo', 3.7, 5.7, 3.4, 4.8, 18.35, { ...op2, nx: 3 });
  ventana('fondo', 6.5, 8.5, 3.4, 4.8, 18.35, { ...op2, nx: 3 });
  ventana('fondo', 0.8, 2.2, 3.5, 4.8, 18.35, { ...op2, nx: 2 });
  ventana('fondo', 3.6, 6.2, 0.1, 2.3, 18.35, { ...op2, nx: 4 });
  ventana('fondo', 6.9, 8.5, 0.9, 2.2, 18.35, { ...op2, nx: 2 });
  ventana('fondo', 0.8, 2.2, 1.0, 2.2, 24.3, { ...op2, nx: 2 });
  ventana('der', 19.4, 21.0, 0.95, 2.2, 2.98, { ...op2, nx: 2 });
  caja(2.95, 3.01, 0, 2.15, 22.1, 23.0, 'liso', 0x6a5a48);
}
