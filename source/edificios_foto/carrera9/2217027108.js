export const medidas = { ancho: 8.6, fondo: 16.3, alto: 12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8674a, LAD2 = 0xb8683f, CON = 0x85877c, CON2 = 0x74776d;
  const BLA = 0xd3d6d4, VID = 0x5d6b73, VOS = 0x39434a, NEG = 0x24262a, ROOF = 0x8d9090;
  const W = 8.6;
  const DECK = 6.1, PAR = 6.8;
  // mirrored box: coordinates given for the right side; s=1 right, s=0 left
  const cj = (s, x0, x1, y0, y1, z0, z1, m, c) =>
    s ? caja(x0, x1, y0, y1, z0, z1, m, c) : caja(W - x1, W - x0, y0, y1, z0, z1, m, c);
  const X = (s, x) => s ? x : W - x;

  // ---------- main volumes ----------
  caja(0.35, 3.1, 0, DECK, 0, 4.3, 'ladrillo', LAD);
  caja(5.5, 8.25, 0, DECK, 0, 4.3, 'ladrillo', LAD);
  caja(3.1, 5.5, 0, DECK, 0.5, 4.3, 'concreto', CON);
  caja(0.6, 8.0, 0, 5.95, 4.3, 10.6, 'concreto', CON);
  caja(0.35, 8.25, 0, DECK, 10.6, 16.3, 'ladrillo', LAD);

  // front parapets
  caja(0.35, 3.1, DECK, PAR, 0, 0.22, 'ladrillo', LAD);
  caja(5.5, 8.25, DECK, PAR, 0, 0.22, 'ladrillo', LAD);
  caja(3.1, 5.5, DECK, 6.6, 0.5, 0.72, 'concreto', CON);
  caja(2.9, 3.1, DECK, PAR, 0.22, 0.75, 'ladrillo', LAD);
  caja(5.5, 5.7, DECK, PAR, 0.22, 0.75, 'ladrillo', LAD);

  // front brighter lower brick coat
  pano('frente', 0.35, 3.1, 0, 2.4, -0.01, 'ladrillo', LAD2);
  pano('frente', 5.5, 8.25, 0, 2.4, -0.01, 'ladrillo', LAD2);

  // front central recessed bay: tall window over glazed ground floor
  ventana('frente', 3.3, 5.3, 2.95, 5.35, 0.5, {vidrio: VID, marco: BLA, nx: 2, ny: 1});
  ventana('frente', 3.3, 5.3, 0.12, 2.5, 0.5, {vidrio: VOS, marco: BLA, nx: 2, ny: 1});
  caja(3.1, 5.5, 2.55, 2.85, 0.38, 0.5, 'concreto', CON2);
  caja(3.1, 5.5, 0, 0.1, 0.05, 0.5, 'concreto', CON2);

  // ---------- both long sides ----------
  const finW = 0.42, z0F = 4.3, z1F = 10.6;
  const paso = (z1F - z0F - finW) / 3;
  for (let s = 0; s < 2; s++) {
    const cara = s ? 'der' : 'izq';
    // brick parapets
    cj(s, 8.03, 8.25, DECK, PAR, 0.22, 4.3, 'ladrillo', LAD);
    cj(s, 8.03, 8.25, DECK, PAR, 10.6, s ? 13.4 : 16.3, 'ladrillo', LAD);
    cj(s, 7.3, 8.03, DECK, PAR, 4.1, 4.3, 'ladrillo', LAD);
    // lower brick coat and plinth
    pano(cara, 0, 4.3, 0, 2.4, X(s, 8.26), 'ladrillo', LAD2);
    pano(cara, 10.6, 16.3, 0, 2.4, X(s, 8.26), 'ladrillo', LAD2);
    cj(s, 8.25, 8.4, 0, 0.18, 0.1, 4.3, 'concreto', CON);

    // concrete fins, slightly deeper at the base
    for (let i = 0; i < 4; i++) {
      const z = z0F + i * paso;
      cj(s, 7.8, 8.47, 0, 6.72, z, z + finW, 'concreto', CON);
      const xa = X(s, 8.47), xb = X(s, 8.6);
      cuad([xb, 0, z], [xb, 0, z + finW], [xa, 6.72, z + finW], [xa, 6.72, z], 'concreto', 0x8f9186);
      cuad([xa, 0, z], [xb, 0, z], [xa, 6.72, z], [xa, 6.72, z], 'concreto', CON);
      cuad([xa, 0, z + finW], [xb, 0, z + finW], [xa, 6.72, z + finW], [xa, 6.72, z + finW], 'concreto', CON);
    }
    // three bays
    for (let i = 0; i < 3; i++) {
      const a = z0F + i * paso + finW, b = z0F + (i + 1) * paso;
      const p = X(s, 8.0);
      ventana(cara, a + 0.06, b - 0.06, 3.85, 5.3, p, {vidrio: VOS, marco: BLA, nx: 1, ny: 1});
      ventana(cara, a + 0.06, b - 0.06, 3.35, 3.85, p, {vidrio: VID, marco: BLA, nx: 2, ny: 1, saliente: 0.12});
      cj(s, 8.0, 8.15, 3.23, 3.35, a, b, 'concreto', CON2);
      // white security lattice on the ground floor
      ventana(cara, a + 0.1, b - 0.1, 0.65, 2.2, p, {vidrio: 0x7f8b92, marco: 0xd9dddd, grosor: 0.04, nx: 6, ny: 7});
      cj(s, 8.0, 8.1, 0.53, 0.65, a, b, 'concreto', CON2);
      // terrace edge and railing
      cj(s, 7.85, 8.08, 5.75, 6.0, a, b, 'concreto', CON);
      baranda(cara, a, b, 6.0, X(s, 7.95), {alto: 0.6, color: NEG, cada: 0.3});
    }
  }

  // ---------- set-back upper storey ----------
  const ux0 = 1.2, ux1 = 7.4, uz0 = 1.6, uzG = 5.2, uz1 = 13.4, BR = 7.5;
  const rz0 = 0.75, rz1 = 13.4, ry0 = 9.6, ry1 = 8.0, esp = 0.32;
  const top = z => ry0 + (ry1 - ry0) * (z - rz0) / (rz1 - rz0);
  const sof = z => top(z) - esp;

  caja(ux0, ux1, 5.9, BR, uzG, uz1, 'ladrillo', LAD);
  // front glazing
  pano('frente', ux0, ux1, DECK, sof(uz0), uz0, 'vidrio', VID);
  const nF = 4;
  for (let i = 0; i <= nF; i++) {
    const x = ux0 + (ux1 - ux0 - 0.1) * i / nF;
    caja(x, x + 0.1, DECK, sof(uz0 + 0.06), uz0 - 0.06, uz0 + 0.06, 'metal', BLA);
  }
  caja(ux0, ux1, DECK, DECK + 0.12, uz0 - 0.05, uz0 + 0.05, 'metal', BLA);
  caja(ux0, ux1, BR + 0.25, BR + 0.35, uz0 - 0.05, uz0 + 0.05, 'metal', BLA);
  caja(ux0, ux1, sof(uz0) - 0.12, sof(uz0 + 0.05), uz0 - 0.05, uz0 + 0.05, 'metal', BLA);

  for (let s = 0; s < 2; s++) {
    const x = X(s, s ? ux1 : W - ux0);
    const m = (y0, y1, z0, z1, c) => caja(x - 0.05, x + 0.05, y0, y1, z0, z1, 'metal', c);
    // glazed corner
    cuad([x, DECK, uz0], [x, DECK, uzG], [x, sof(uzG), uzG], [x, sof(uz0), uz0], 'vidrio', VID);
    for (let i = 1; i <= 2; i++) {
      const z = uz0 + (uzG - uz0) * i / 2;
      m(DECK, sof(z + 0.05), z - 0.05, z + 0.05, BLA);
    }
    m(BR + 0.25, BR + 0.35, uz0, uzG, BLA);
    m(DECK, DECK + 0.12, uz0, uzG, BLA);
    // tapering clerestory above the brick
    cuad([x, BR, uzG], [x, BR, uz1], [x, sof(uz1), uz1], [x, sof(uzG), uzG], 'vidrio', VOS);
    m(BR, BR + 0.07, uzG, uz1, CON2);
    for (let i = 1; i <= 5; i++) {
      const z = uzG + (uz1 - uzG) * i / 6;
      m(BR, sof(z + 0.04), z - 0.04, z + 0.04, CON2);
    }
  }
  pano('fondo', ux0, ux1, DECK, sof(uz1), uz1, 'ladrillo', LAD);

  // ---------- sloping roof slab, high at the street ----------
  const rx0 = 0.7, rx1 = 7.9;
  inclinado(rx0, rx1, ry0, rz0, ry1, rz1, 'metal', ROOF);
  cuad([rx0, ry0 - esp, rz0], [rx1, ry0 - esp, rz0], [rx1, ry1 - esp, rz1], [rx0, ry1 - esp, rz1], 'liso', 0x62655f);
  cuad([rx0, ry0 - esp, rz0], [rx1, ry0 - esp, rz0], [rx1, ry0, rz0], [rx0, ry0, rz0], 'concreto', 0x9a9c96);
  cuad([rx0, ry1 - esp, rz1], [rx1, ry1 - esp, rz1], [rx1, ry1, rz1], [rx0, ry1, rz1], 'concreto', 0x9a9c96);
  for (const x of [rx0, rx1]) {
    cuad([x, ry0 - esp, rz0], [x, ry1 - esp, rz1], [x, ry1, rz1], [x, ry0, rz0], 'concreto', 0x9a9c96);
  }
  // metal flashing strips along the roof edge
  for (const x of [rx0, rx1 - 0.12]) {
    cuad([x, ry0 + 0.02, rz0], [x + 0.12, ry0 + 0.02, rz0], [x + 0.12, ry1 + 0.02, rz1], [x, ry1 + 0.02, rz1], 'metal', 0xb4b7b5);
  }

  // ---------- rear concrete tower ----------
  caja(3.6, 8.25, DECK, 8.3, 13.4, 16.3, 'concreto', CON);
  caja(3.55, 8.3, 8.3, 8.4, 13.4, 16.3, 'concreto', 0x94968c);
  pano('der', 13.4, 16.3, 0, DECK, 8.27, 'concreto', CON);
  caja(0.35, 3.6, DECK, PAR, 16.08, 16.3, 'ladrillo', LAD);

  // antenna on the tower
  caja(6.47, 6.53, 8.4, 12, 14.0, 14.06, 'metal', 0x55585a);
  caja(6.67, 6.71, 8.4, 10.4, 14.0, 14.04, 'metal', 0x55585a);
  caja(6.47, 6.71, 10.2, 10.25, 14.0, 14.05, 'metal', 0x55585a);
  caja(5.6, 7.5, 10.38, 10.42, 14.0, 14.04, 'metal', 0x777a7c);
  for (let i = 0; i < 8; i++) {
    const x = 5.65 + i * 0.25, l = 0.35 + i * 0.05;
    caja(x, x + 0.025, 10.38, 10.41, 14.02 - l, 14.02 + l, 'metal', 0x777a7c);
  }

  // white banner on the right-hand brick wall
  caja(8.25, 8.29, 4.2, 6.2, 11.3, 12.4, 'liso', 0xe4e6e6);
  pano('der', 11.42, 11.72, 5.75, 6.05, 8.3, 'liso', 0x4b6478);
  pano('der', 11.95, 12.25, 5.75, 6.05, 8.3, 'liso', 0x4b6478);
  for (let i = 0; i < 5; i++) {
    pano('der', 11.45, 12.25 - (i % 2) * 0.15, 5.45 - i * 0.16, 5.51 - i * 0.16, 8.3, 'liso', 0x777d82);
  }
  pano('der', 11.42, 11.75, 4.32, 4.6, 8.3, 'liso', 0x33383c);
  pano('der', 11.95, 12.28, 4.32, 4.6, 8.3, 'liso', 0x33383c);

  // security camera at the front right corner
  caja(8.05, 8.13, 4.3, 4.38, -0.35, 0, 'metal', NEG);
  caja(8.0, 8.18, 4.38, 4.52, -0.5, -0.12, 'metal', 0xd5d5d0);

  // ---------- rear facade (inferred) ----------
  rejilla(0.8, 7.8, 0.5, 5.9, 3, 2, (a0, a1, y0, y1, i, j) => {
    if (i === 1 && j === 0) return;
    ventana('fondo', a0, a1, y0, y1, 16.3, {vidrio: VOS, marco: BLA, nx: 2, ny: 1, saliente: 0});
  }, {margenX: 0.45, margenY: 0.6});
  pano('fondo', 3.75, 4.85, 0, 2.2, 16.3, 'metal', 0x4a4d4d);
}
