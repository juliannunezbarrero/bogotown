export const medidas = { ancho: 11.4, fondo: 14.0, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694c, LADO = 0x8a4f3a, BLA = 0xdcdcd8, AZUL = 0x1f3f78, AZO = 0x22304a;
  const TEJA = 0x77706a, BORDE = 0x4a3a34, VID = 0x35424a, MAR = 0x2b2f33, GRIS = 0x9a9a96;
  const xL = 4.95, xR = 10.55, xA = 7.8, B = 14.0;
  const yB = 6.1, yE = 6.2, yA = 7.45;

  // ---------- Left volume: flat roof, white upper storey ----------
  caja(0, xL, 0, 4.2, 0, B, 'ladrillo', LAD);
  caja(0, xL, 4.2, 6.45, 0, B, 'liso', BLA);
  techo(0.12, xL - 0.12, 0.12, B - 0.12, 6.47, 'concreto', 0x8b8985);
  caja(0, xL, 6.45, 6.62, 0, 0.12, 'liso', 0xc9c9c5);
  caja(0, xL, 6.45, 6.62, B - 0.12, B, 'liso', 0xc9c9c5);
  caja(0, 0.12, 6.45, 6.62, 0.12, B - 0.12, 'liso', 0xc9c9c5);
  caja(xL - 0.12, xL, 6.45, 6.62, 0.12, B - 0.12, 'liso', 0xc9c9c5);
  // white wall drops down around the raised door
  caja(0, 2.0, 3.4, 4.2, -0.03, 0.02, 'liso', BLA);

  // Billboard
  caja(0.2, 4.9, 5.25, 6.55, -0.1, 0.02, 'metal', 0x9aa0a8);
  pano('frente', 0.24, 4.86, 5.29, 6.51, -0.11, 'liso', 0xc3cad6);
  aviso('frente', 0.4, 2.55, 6.02, 6.38, -0.125, '¡Un colegio', {fondo: 0xc3cad6, tinta: 0x24356e});
  aviso('frente', 0.4, 2.55, 5.76, 6.02, -0.125, 'para tus hijos', {fondo: 0xc3cad6, tinta: 0x24356e});
  aviso('frente', 0.4, 2.55, 5.36, 5.76, -0.125, 'cerca de ti!', {fondo: 0xc3cad6, tinta: 0x24356e});
  // round photo collage on the billboard
  const disco = (cx, cy, r, z, col) => {
    const n = 12;
    for (let i = 0; i < n / 2; i++) {
      const t0 = -Math.PI / 2 + Math.PI * i / (n / 2);
      const t1 = -Math.PI / 2 + Math.PI * (i + 1) / (n / 2);
      const c0 = Math.max(0.01, Math.cos(t0) * r), c1 = Math.max(0.01, Math.cos(t1) * r);
      const s0 = cy + Math.sin(t0) * r, s1 = cy + Math.sin(t1) * r;
      cuad([cx - c0, s0, z], [cx + c0, s0, z], [cx + c1, s1, z], [cx - c1, s1, z], 'liso', col);
    }
  };
  disco(3.8, 6.0, 0.42, -0.12, 0x8a6552);
  disco(4.35, 5.98, 0.45, -0.127, 0xe6e6e6);
  disco(4.35, 5.98, 0.39, -0.134, 0x9b705a);
  disco(4.15, 5.58, 0.23, -0.141, 0x2a4c98);

  // High strip window
  ventana('frente', 2.7, 4.8, 4.83, 5.19, 0, {vidrio: VID, marco: 0xb9bbb8, grosor: 0.05, nx: 7, ny: 1});

  // Raised blue door
  caja(0.6, 1.75, 3.4, 5.15, -0.08, 0.02, 'metal', 0x18284a);
  for (let i = 0; i < 4; i++) {
    caja(0.68 + i * 0.255, 0.9 + i * 0.255, 3.47, 5.07, -0.11, -0.07, 'metal', AZUL);
  }

  // Lower white band
  caja(2.4, 4.85, 3.05, 3.35, -0.08, 0.02, 'liso', BLA);

  // Outside brick stair to the raised door
  caja(0.3, 2.0, 0, 3.4, -1.3, 0, 'ladrillo', LADO);
  caja(0.3, 2.0, 3.4, 4.0, -1.3, -1.15, 'ladrillo', LADO);
  caja(0.3, 0.45, 3.4, 4.0, -1.15, 0, 'ladrillo', LADO);
  const N = 16, paso = 3.2 / N;
  for (let i = 0; i < N; i++) {
    const h = 3.4 * (N - i) / (N + 1);
    caja(2.0 + i * paso, 2.0 + (i + 1) * paso, 0, h, -1.15, 0, 'concreto', GRIS);
  }
  for (const z of [-1.3, -1.15]) {
    cuad([2.0, 0, z], [5.2, 0, z], [5.2, 0.75, z], [2.0, 4.0, z], 'ladrillo', LADO);
  }
  cuad([2.0, 4.0, -1.3], [5.2, 0.75, -1.3], [5.2, 0.75, -1.15], [2.0, 4.0, -1.15], 'concreto', 0x8d7468);
  pano('der', -1.3, -1.15, 0, 0.75, 5.2, 'ladrillo', LADO);

  // Satellite dish
  caja(1.7, 1.76, 6.45, 6.95, 1.0, 1.06, 'metal', 0x444444);
  cuad([1.35, 7.15, 0.95], [1.6, 6.8, 0.9], [2.05, 6.9, 1.05], [1.8, 7.3, 1.1], 'metal', 0x3c3f42);

  // ---------- Gabled brick hall ----------
  caja(xL, xR, 0, yB, 0, B, 'ladrillo', LAD);
  for (const z of [0, B]) {
    cuad([xL, yB, z], [xA, yB, z], [xA, yA, z], [xL, yE, z], 'ladrillo', LAD);
    cuad([xA, yB, z], [xR, yB, z], [xR, yE, z], [xA, yA, z], 'ladrillo', LAD);
  }
  pano('der', 0, B, yB, yE, xR, 'ladrillo', LAD);
  pano('izq', 0, B, yB, yE, xL, 'ladrillo', LAD);

  // Roof slopes, small front eave and dark verge
  const zF = -0.15, xO = xR + 0.18;
  const yO = yE - 0.18 * (yA - yE) / (xR - xA);
  const d = 0.06;
  cuad([xL, yE + d, zF], [xA, yA + d, zF], [xA, yA + d, B], [xL, yE + d, B], 'concreto', TEJA);
  cuad([xA, yA + d, zF], [xO, yO + d, zF], [xO, yO + d, B], [xA, yA + d, B], 'concreto', TEJA);
  for (const z of [zF, B]) {
    cuad([xL, yE - 0.07, z], [xA, yA - 0.07, z], [xA, yA + d, z], [xL, yE + d, z], 'liso', BORDE);
    cuad([xA, yA - 0.07, z], [xO, yO - 0.07, z], [xO, yO + d, z], [xA, yA + d, z], 'liso', BORDE);
  }
  // eave soffits
  cuad([xL, yE - 0.07, zF], [xA, yA - 0.07, zF], [xA, yA - 0.07, 0], [xL, yE - 0.07, 0], 'liso', BORDE);
  cuad([xA, yA - 0.07, zF], [xO, yO - 0.07, zF], [xO, yO - 0.07, 0], [xA, yA - 0.07, 0], 'liso', BORDE);
  // ridge and right gutter
  caja(xA - 0.1, xA + 0.1, yA, yA + 0.12, zF, B, 'concreto', 0x68615c);
  caja(xR, xO, yO - 0.1, yO + 0.05, zF, B, 'metal', AZO);

  // Three ventilation slits in the gable
  caja(6.31, 6.4, 5.98, 6.5, -0.02, 0.02, 'liso', 0x2a201d);
  caja(7.75, 7.84, 6.1, 6.85, -0.02, 0.02, 'liso', 0x2a201d);
  caja(9.2, 9.29, 5.98, 6.5, -0.02, 0.02, 'liso', 0x2a201d);

  // White lintel band running into the left volume
  caja(4.6, 7.85, 5.2, 5.58, -0.1, 0.02, 'liso', BLA);

  // Large steel multi-pane window
  ventana('frente', 5.5, 7.35, 3.35, 5.18, 0, {vidrio: VID, marco: MAR, grosor: 0.06, nx: 6, ny: 5});
  caja(5.42, 7.43, 3.25, 3.35, -0.1, 0.02, 'concreto', GRIS);

  // Ground floor (hidden behind the street wall, inferred)
  ventana('frente', 5.6, 7.35, 1.0, 2.5, 0, {vidrio: VID, marco: MAR, grosor: 0.06, nx: 6, ny: 4});
  caja(5.52, 7.43, 0.9, 1.0, -0.1, 0.02, 'concreto', GRIS);
  caja(8.2, 9.9, 0, 2.5, -0.06, 0.02, 'metal', AZO);
  caja(8.27, 9.02, 0.05, 2.42, -0.09, -0.05, 'metal', AZUL);
  caja(9.08, 9.83, 0.05, 2.42, -0.09, -0.05, 'metal', AZUL);
  caja(8.1, 10.0, 2.5, 2.68, -0.1, 0.02, 'liso', BLA);

  // ---------- Glazed blue steel gallery on the right ----------
  const g0 = 1.2, g1 = 13.9, gx = 11.3;
  caja(xR, gx, 0, 0.6, g0, g1, 'ladrillo', LAD);
  caja(xR, gx, 0.6, 4.75, g0, g1, 'vidrio', 0x4a5b62);
  cuad([xR, 5.3, g0], [gx + 0.05, 4.8, g0], [gx + 0.05, 4.8, g1], [xR, 5.3, g1], 'metal', 0x6f7c84);
  for (const z of [g0, g1]) {
    cuad([xR, 4.75, z], [gx, 4.75, z], [gx, 4.82, z], [xR, 5.3, z], 'vidrio', 0x4a5b62);
  }
  const nb = 7;
  for (let i = 0; i <= nb; i++) {
    const z = g0 + (g1 - g0 - 0.1) * i / nb;
    caja(gx - 0.02, gx + 0.08, 0, 4.8, z, z + 0.1, 'metal', AZUL);
  }
  for (const y of [0.6, 1.65, 2.7, 3.75, 4.7]) {
    caja(gx - 0.02, gx + 0.05, y, y + 0.07, g0, g1, 'metal', AZO);
    caja(xR, gx, y, y + 0.06, g0 - 0.04, g0 + 0.02, 'metal', AZO);
  }
  caja(xR, xR + 0.07, 0, 5.25, g0 - 0.05, g0 + 0.02, 'metal', AZUL);
  caja(10.92, 10.97, 0.6, 5.0, g0 - 0.04, g0 + 0.02, 'metal', AZO);

  // ---------- Left side ----------
  for (let i = 0; i < 4; i++) {
    const z = 1.6 + i * 3.1;
    ventana('izq', z, z + 1.7, 4.75, 5.5, 0.07, {vidrio: VID, marco: 0xb9bbb8, nx: 4, ny: 1});
    pano('izq', z, z + 1.7, 4.75, 5.5, -0.0, 'vidrio', VID);
  }

  // ---------- Back ----------
  ventana('fondo', 5.9, 7.4, 3.4, 5.0, B - 0.07, {vidrio: VID, marco: MAR, nx: 5, ny: 4});
  pano('fondo', 5.9, 7.4, 3.4, 5.0, B, 'vidrio', VID);
  pano('fondo', 8.2, 9.7, 3.4, 5.0, B, 'vidrio', VID);
  pano('fondo', 0.8, 2.0, 4.7, 5.5, B, 'vidrio', VID);
  pano('fondo', 2.9, 4.1, 4.7, 5.5, B, 'vidrio', VID);
  pano('fondo', 7.2, 8.3, 0, 2.3, B, 'metal', AZUL);
}
