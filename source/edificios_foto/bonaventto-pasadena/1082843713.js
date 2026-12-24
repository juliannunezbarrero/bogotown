export const medidas = { ancho: 9.0, fondo: 12.5, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaec, BLANCO2 = 0xdcdee0, FASCIA = 0xc9c5ba, NEGRO = 0x2b2d33;
  const GRIS = 0x8b9095, VID = 0x55626c, TUBO = 0x9a9ea2, ALU = 0xb4b8bb;
  const F = 4.2;      // house facade, set back behind the gate
  const XI = 0.25;    // left wall
  const XD = 8.98;    // right party wall

  // ---------- main volumes (L-shaped plan) ----------
  caja(XI, XD, 0, 5.7, F, 9.38, 'liso', BLANCO);
  caja(3.62, XD, 0, 5.7, 9.38, 12.38, 'liso', BLANCO);

  // roof surface
  techo(XI, XD, F, 9.38, 5.72, 'concreto', 0x8f8d88);
  techo(3.62, XD, 9.38, 12.38, 5.72, 'concreto', 0x8f8d88);

  // parapets
  caja(XI, XI + 0.15, 5.7, 5.95, F, 9.38, 'liso', BLANCO);
  caja(XD - 0.15, XD, 5.7, 5.95, F, 12.38, 'liso', BLANCO);
  caja(XI, 3.77, 5.7, 5.95, 9.23, 9.38, 'liso', BLANCO);
  caja(3.62, 3.77, 5.7, 5.95, 9.38, 12.38, 'liso', BLANCO);
  caja(3.62, XD, 5.7, 5.95, 12.23, 12.38, 'liso', BLANCO);

  // projecting concrete fascia
  caja(0.02, XD, 5.36, 5.96, 3.65, F + 0.25, 'concreto', FASCIA);
  caja(0.01, 8.99, 5.93, 6.0, 3.62, F + 0.25, 'concreto', 0xaaa69b);
  // rain stains on the fascia
  for (let i = 0; i < 26; i++) {
    const x = 0.2 + i * 0.335 + ((i * 7) % 5) * 0.03;
    const h = 0.14 + ((i * 11) % 7) * 0.045;
    pano('frente', x, x + 0.05 + ((i * 3) % 4) * 0.02, 5.93 - h, 5.93, 3.643, 'concreto', 0xb5b0a3);
  }

  // skylight on the roof
  caja(5.2, 6.6, 5.7, 5.88, 7.4, 8.6, 'concreto', 0xb9b6ae);
  techo(5.28, 6.52, 7.48, 8.52, 5.9, 'vidrio', 0x7f929c);

  // ---------- upper floor: window band behind the grille ----------
  pano('frente', 2.1, 7.55, 3.98, 5.26, F - 0.01, 'liso', 0xa3a7aa);
  ventana('frente', 2.35, 4.12, 4.02, 5.2, F - 0.02, {vidrio: VID, marco: ALU, grosor: 0.06, nx: 2, ny: 1});
  ventana('frente', 5.95, 7.45, 4.02, 5.2, F - 0.02, {vidrio: VID, marco: ALU, grosor: 0.06, nx: 2, ny: 1});
  // security grille with horizontal bars
  for (const x of [2.1, 4.16, 5.85, 7.51]) {
    caja(x, x + 0.04, 3.95, 5.28, F - 0.2, F, 'metal', GRIS);
  }
  for (let i = 0; i < 15; i++) {
    const y = 3.96 + i * 0.092;
    caja(2.06, 7.59, y, y + 0.026, F - 0.23, F - 0.195, 'metal', GRIS);
  }
  // floodlights hanging from the fascia
  for (const x of [4.0, 5.95]) {
    caja(x + 0.07, x + 0.11, 5.28, 5.37, F - 0.36, F - 0.32, 'metal', NEGRO);
    caja(x, x + 0.18, 5.2, 5.29, F - 0.42, F - 0.28, 'metal', 0x35373b);
  }

  // address lettering on the white wall
  aviso('frente', 3.35, 5.95, 3.24, 3.54, F - 0.015, 'Calle 104 A # 47 A-24', {fondo: BLANCO, tinta: 0x6c7476});

  // ---------- ground floor behind the gate ----------
  ventana('frente', 0.8, 3.4, 0.9, 2.4, F, {vidrio: VID, marco: ALU, nx: 3, ny: 1});
  caja(3.95, 4.95, 0, 2.35, F - 0.05, F, 'metal', 0x4a4d52);
  ventana('frente', 5.3, 8.3, 0.1, 2.45, F, {vidrio: VID, marco: ALU, nx: 4, ny: 1});

  // ---------- front yard ----------
  caja(0.02, 8.98, 0, 0.05, 0.12, F, 'concreto', 0x9c9a94);
  caja(0.02, 0.2, 0, 2.6, 0.3, F + 0.1, 'liso', BLANCO2);
  caja(8.8, 8.98, 0, 2.6, 0.5, F, 'liso', BLANCO2);
  caja(0.02, XI + 0.02, 0, 2.6, F, F + 0.1, 'liso', BLANCO2);

  // right white pillar
  caja(8.2, 8.98, 0, 2.8, 0.04, 0.62, 'concreto', 0xe4e5e8);
  caja(8.18, 8.99, 2.8, 2.86, 0.03, 0.64, 'concreto', 0xd2d3d4);
  // intercom plate
  caja(8.3, 8.47, 1.45, 1.75, 0.015, 0.04, 'metal', 0x3c3d38);
  for (const c of [[8.36, 1.64], [8.325, 1.54], [8.395, 1.54]]) {
    pano('frente', c[0], c[0] + 0.05, c[1], c[1] + 0.05, 0.012, 'liso', 0xb9b49c);
  }

  // ---------- black slatted gate ----------
  caja(0.02, 8.2, 2.62, 2.84, 0.12, 0.34, 'metal', NEGRO);
  caja(0.02, 0.14, 0, 2.62, 0.14, 0.3, 'metal', NEGRO);
  caja(4.72, 4.84, 0, 2.62, 0.13, 0.3, 'metal', NEGRO);
  caja(4.88, 4.98, 0, 2.62, 0.13, 0.3, 'metal', NEGRO);
  caja(8.06, 8.2, 0, 2.62, 0.13, 0.3, 'metal', NEGRO);
  // roller brackets between the beam and the leaves
  for (const x of [1.2, 4.3, 5.25, 7.7]) {
    caja(x, x + 0.18, 2.5, 2.63, 0.17, 0.27, 'metal', 0x1f2024);
  }
  const hojas = [[0.14, 4.72], [4.98, 8.06]];
  for (const h of hojas) {
    const a = h[0], b = h[1];
    for (let i = 0; i < 17; i++) {
      const y = 0.08 + i * 0.146;
      caja(a, b, y, y + 0.1, 0.16, 0.2, 'metal', i % 2 ? 0x30333a : 0x34373e);
    }
    const n = a < 1 ? 3 : 2;
    for (let k = 1; k <= n; k++) {
      const x = a + (b - a) * k / (n + 1);
      caja(x - 0.025, x + 0.025, 0.06, 2.52, 0.195, 0.24, 'metal', 0x25272c);
    }
  }
  // lock
  caja(8.02, 8.22, 1.42, 1.5, 0.1, 0.14, 'metal', 0x8c8f93);

  // ---------- electric fence above the beam ----------
  const postes = [0.05, 4.86, 8.1];
  for (const x of postes) {
    caja(x, x + 0.04, 2.82, 4.0, 0.21, 0.25, 'metal', NEGRO);
    for (let i = 0; i < 6; i++) {
      const y = 2.98 + i * 0.18;
      caja(x - 0.03, x + 0.07, y - 0.02, y + 0.03, 0.19, 0.27, 'liso', 0x1c1d20);
    }
  }
  for (let i = 0; i < 6; i++) {
    const y = 2.98 + i * 0.18;
    caja(0.07, 8.12, y, y + 0.008, 0.226, 0.234, 'metal', 0xa9adb0);
  }
  // diagonal brace
  cuad([7.4, 2.82, 0.23], [7.46, 2.82, 0.23], [8.13, 3.74, 0.23], [8.1, 3.78, 0.23], 'metal', NEGRO);

  // galvanised service conduit on the pillar
  caja(8.28, 8.35, 2.84, 4.75, 0.3, 0.37, 'metal', TUBO);
  caja(8.25, 8.38, 4.73, 4.82, 0.27, 0.4, 'metal', 0x55585c);

  // ---------- rear facades ----------
  ventana('fondo', 0.8, 2.9, 3.9, 5.1, 9.38, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  ventana('fondo', 0.8, 2.9, 0.1, 2.3, 9.38, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  ventana('fondo', 4.3, 5.9, 3.9, 5.1, 12.38, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  ventana('fondo', 6.7, 8.3, 3.9, 5.1, 12.38, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  ventana('fondo', 4.3, 5.9, 0.9, 2.3, 12.38, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  ventana('fondo', 6.7, 8.3, 0.9, 2.3, 12.38, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  ventana('izq', 10.2, 11.6, 3.9, 5.1, 3.62, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
}
