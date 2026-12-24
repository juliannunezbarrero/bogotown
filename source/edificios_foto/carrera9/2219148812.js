export const medidas = { ancho: 13.9, fondo: 24.0, alto: 5.62 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.9;
  const BLANCO = 0xdedbd4, MURO = 0xe2ded5, LATERAL = 0xd3d0c8, REMATE = 0xb9b7b0;
  const CONC = 0x8d887c, PISO = 0xa39e93, TUBO = 0xb4b8ba;
  const VID = 0x8a9496, OSCURO = 0x23282b, ALU = 0xc9cdce;
  const P = 0.9;    // platform level
  const S = 3.65;   // underside of the fascia
  const T = 5.55;   // top of the parapet
  const F = 0.6;    // recessed ground floor wall

  // ---------- Main volumes ----------
  caja(0, W, 0, 5.1, F, 15.85, 'liso', MURO);
  caja(9.75, W, 0, 3.7, 15.85, 23.85, 'liso', LATERAL);

  // Projecting white fascia and its soffit
  caja(0, W, S, T, 0, 0.85, 'liso', BLANCO);
  cuad([0, S, 0], [W, S, 0], [W, S, F], [0, S, F], 'liso', 0xbdbab2);

  // Parapets
  caja(0, 0.2, 5.1, T, 0.85, 15.85, 'liso', LATERAL);
  caja(W - 0.2, W, 5.1, T, 0.85, 15.85, 'liso', LATERAL);
  caja(0.2, W - 0.2, 5.1, T, 15.65, 15.85, 'liso', LATERAL);

  // Metal copings
  caja(0, W, T, T + 0.05, -0.04, 0.88, 'metal', REMATE);
  caja(0, 0.23, T, T + 0.05, 0.88, 15.85, 'metal', REMATE);
  caja(W - 0.23, W, T, T + 0.05, 0.88, 15.85, 'metal', REMATE);
  caja(0.23, W - 0.23, T, T + 0.05, 15.62, 15.85, 'metal', REMATE);

  // Roof surfaces, seams and skylights
  techo(0.2, W - 0.2, 0.85, 15.65, 5.12, 'concreto', 0x9a9a95);
  for (let i = 1; i < 7; i++) {
    caja(0.2, W - 0.2, 5.1, 5.16, 0.85 + i * 2.1, 0.91 + i * 2.1, 'concreto', 0x85857f);
  }
  for (let i = 0; i < 3; i++) {
    const x = 2.2 + i * 4;
    caja(x, x + 1.4, 5.1, 5.32, 7.6, 9.0, 'metal', 0xa9adad);
    techo(x + 0.1, x + 1.3, 7.7, 8.9, 5.34, 'vidrio', 0x9fb0b5);
  }
  techo(9.75, W, 15.85, 23.85, 3.72, 'concreto', 0x969690);
  caja(9.75, 9.93, 3.7, 3.95, 15.85, 23.85, 'liso', LATERAL);
  caja(W - 0.18, W, 3.7, 3.95, 15.85, 23.85, 'liso', LATERAL);
  caja(9.93, W - 0.18, 3.7, 3.95, 23.67, 23.85, 'liso', LATERAL);

  // ---------- Facade: right section slightly proud of the left one ----------
  caja(7.05, 8.05, P, S, F - 0.08, F + 0.05, 'liso', MURO);
  caja(11.8, W, P, S, F - 0.08, F + 0.05, 'liso', MURO);
  // Triangular brackets carrying the fascia at both ends
  for (const x of [0.02, W - 0.02]) {
    cuad([x, S, 0], [x, S, F], [x, 2.6, F], [x, 3.1, 0.3], 'liso', BLANCO);
  }

  // ---------- Left shopfront ----------
  const Y1 = 3.58;
  ventana('frente', 2.5, 3.35, P + 0.05, Y1, F, {vidrio: VID, marco: ALU, grosor: 0.06});
  ventana('frente', 3.35, 4.3, P + 0.05, Y1, F, {vidrio: VID, marco: ALU, grosor: 0.06});
  ventana('frente', 4.3, 5.3, 3.08, Y1, F, {vidrio: VID, marco: ALU, grosor: 0.06});
  ventana('frente', 4.3, 5.3, P + 0.02, 3.08, F, {vidrio: 0x98a1a2, marco: 0xe0e2e1, grosor: 0.11, saliente: 0.08});
  caja(5.1, 5.15, 1.8, 2.1, F - 0.13, F, 'metal', 0x6e7274);

  // ---------- Right shopfront ----------
  ventana('frente', 8.08, 8.55, P + 0.02, 3.08, F, {vidrio: 0x98a1a2, marco: 0xe0e2e1, grosor: 0.08, saliente: 0.08});
  ventana('frente', 8.55, 9.45, P + 0.02, 3.08, F, {vidrio: OSCURO, marco: ALU, grosor: 0.05});
  ventana('frente', 8.08, 9.45, 3.08, Y1, F, {vidrio: VID, marco: ALU, grosor: 0.06});
  ventana('frente', 9.45, 10.15, P + 0.05, Y1, F, {vidrio: VID, marco: ALU, grosor: 0.05});
  ventana('frente', 10.15, 10.95, P + 0.05, Y1, F, {vidrio: VID, marco: ALU, grosor: 0.05});
  ventana('frente', 10.95, 11.78, P + 0.05, Y1, F, {vidrio: VID, marco: ALU, grosor: 0.05});

  // Thin vertical stripes of the security mesh behind the panes
  const franjas = (a, b, n) => {
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.008, x + 0.008, P + 0.13, Y1 - 0.08, F - 0.035, 'liso', 0xa7afb0);
    }
  };
  franjas(2.5, 3.35, 7);
  franjas(3.35, 4.3, 8);
  franjas(9.45, 10.15, 6);
  franjas(10.15, 10.95, 7);
  franjas(10.95, 11.78, 7);

  // Small stickers on the glass
  pano('frente', 4.02, 4.24, 3.22, 3.44, F - 0.075, 'liso', 0xe0c62c);
  pano('frente', 11.45, 11.67, 3.22, 3.44, F - 0.075, 'liso', 0xe0c62c);
  pano('frente', 9.55, 10.0, 2.95, 3.12, F - 0.075, 'liso', 0xeeeeea);

  // ---------- Service grille ----------
  pano('frente', 5.48, 6.78, 1.0, 2.35, F - 0.015, 'liso', 0x2b2e30);
  for (let i = 0; i <= 10; i++) {
    const x = 5.48 + i * 0.127;
    caja(x, x + 0.03, 1.0, 2.38, F - 0.05, F, 'metal', 0xc5c8c7);
  }
  for (let j = 0; j <= 7; j++) {
    const y = 1.0 + j * 0.193;
    caja(5.48, 6.78, y, y + 0.03, F - 0.06, F, 'metal', 0xc5c8c7);
  }

  // Meter box on the right wall
  caja(12.95, 13.3, 1.9, 2.6, F - 0.16, F, 'metal', 0xa5a7a3);
  pano('frente', 13.0, 13.25, 2.25, 2.52, F - 0.17, 'liso', 0x3d4244);

  // ---------- Sign and hand logo ----------
  aviso('frente', 8.95, 12.15, 3.92, 4.62, -0.02, 'AUDIFARMA', {fondo: BLANCO, tinta: 0x23246e});
  const VERDE = 0x6fb5a0;
  caja(8.47, 8.78, 3.98, 4.34, -0.05, 0, 'liso', VERDE);
  for (let i = 0; i < 4; i++) {
    const x = 8.47 + i * 0.08;
    caja(x, x + 0.065, 4.34, 4.6 + (i === 1 || i === 2 ? 0.1 : 0), -0.05, 0, 'liso', VERDE);
  }
  cuad([8.78, 4.05, -0.045], [8.92, 4.25, -0.045], [8.88, 4.33, -0.045], [8.78, 4.22, -0.045], 'liso', VERDE);
  cuad([8.55, 4.04, -0.06], [8.7, 4.04, -0.06], [8.74, 4.22, -0.06], [8.62, 4.2, -0.06], 'liso', 0xd5ebe2);

  // ---------- Raised platform ----------
  const ZP = -0.72, ZR = -1.4;
  caja(2.2, W, 0, P, ZP, F, 'concreto', CONC);
  techo(2.2, W, ZP, F, P + 0.01, 'concreto', PISO);

  // Planter with low brick wall at the left end
  caja(0, 2.2, 0, 0.55, ZP, ZP + 0.18, 'ladrillo', 0x9c7360);
  caja(0, 0.18, 0, 0.55, ZP + 0.18, F, 'ladrillo', 0x9c7360);
  caja(0.18, 2.2, 0, 0.42, ZP + 0.18, F, 'concreto', 0x5e5040);

  // ---------- Access ramp, rising left to right ----------
  const R0 = 3.0, R1 = 12.3, h0 = 0.03;
  const alt = x => x >= R1 ? P : h0 + (P - h0) * (x - R0) / (R1 - R0);
  cuad([R0, h0, ZR], [R1, P, ZR], [R1, P, ZP], [R0, h0, ZP], 'concreto', PISO);
  cuad([R0, 0, ZR], [R1, 0, ZR], [R1, P, ZR], [R0, h0, ZR], 'concreto', CONC);
  cuad([R0, 0, ZR], [R0, 0, ZP], [R0, h0, ZP], [R0, h0, ZR], 'concreto', CONC);
  caja(R1, W, 0, P, ZR, ZP, 'concreto', CONC);
  techo(R1, W, ZR, ZP, P + 0.01, 'concreto', PISO);
  // Ventilation slots near the high end
  for (let j = 0; j < 3; j++) {
    pano('frente', 12.6, 13.5, 0.15 + j * 0.22, 0.29 + j * 0.22, ZR - 0.01, 'liso', 0x33322e);
  }

  // ---------- Tubular railings ----------
  const rieles = [0.32, 0.62, 0.92];
  // Platform edge
  const zb = ZP + 0.06;
  for (let i = 0; i <= 6; i++) {
    const x = 2.27 + i * 1.66;
    caja(x - 0.025, x + 0.025, P, P + 0.95, zb - 0.025, zb + 0.025, 'metal', TUBO);
  }
  for (const r of rieles) {
    caja(2.245, 12.255, P + r - 0.02, P + r + 0.03, zb - 0.025, zb + 0.025, 'metal', TUBO);
    caja(2.245, 2.295, P + r - 0.02, P + r + 0.03, zb, F, 'metal', TUBO);
  }
  // Ramp outer edge
  const zr = ZR + 0.06;
  for (let i = 0; i <= 6; i++) {
    const x = R0 + 0.05 + i * (R1 - R0 - 0.05) / 6;
    caja(x - 0.025, x + 0.025, Math.max(0, alt(x) - 0.03), alt(x) + 0.95, zr - 0.025, zr + 0.025, 'metal', TUBO);
  }
  caja(W - 0.08, W - 0.03, P, P + 0.95, zr - 0.025, zr + 0.025, 'metal', TUBO);
  const xa = R0 + 0.025;
  for (const r of rieles) {
    const ya = alt(xa) + r, yb = P + r;
    for (const z of [zr - 0.025, zr + 0.025]) {
      cuad([xa, ya - 0.02, z], [R1, yb - 0.02, z], [R1, yb + 0.03, z], [xa, ya + 0.03, z], 'metal', TUBO);
    }
    cuad([xa, ya + 0.03, zr - 0.025], [R1, yb + 0.03, zr - 0.025], [R1, yb + 0.03, zr + 0.025], [xa, ya + 0.03, zr + 0.025], 'metal', TUBO);
    caja(R1, W - 0.03, yb - 0.02, yb + 0.03, zr - 0.025, zr + 0.025, 'metal', TUBO);
    caja(W - 0.08, W - 0.03, yb - 0.02, yb + 0.03, zr, F, 'metal', TUBO);
  }

  // ---------- Back (inferred) ----------
  for (let i = 0; i < 3; i++) {
    const x = 1.2 + i * 2.9;
    ventana('fondo', x, x + 1.6, 2.2, 3.4, 15.85, {vidrio: 0x6f7d82, marco: ALU, nx: 2});
  }
  ventana('fondo', 10.4, 11.4, 0.05, 2.3, 23.85, {vidrio: 0x5f6b70, marco: 0x8c9192, grosor: 0.1});
  ventana('fondo', 11.9, 13.3, 1.3, 2.5, 23.85, {vidrio: 0x6f7d82, marco: ALU, nx: 2});
  ventana('izq', 17.5, 19.1, 1.3, 2.5, 9.75, {vidrio: 0x6f7d82, marco: ALU, nx: 2});
  ventana('izq', 20.4, 22.0, 1.3, 2.5, 9.75, {vidrio: 0x6f7d82, marco: ALU, nx: 2});
}
