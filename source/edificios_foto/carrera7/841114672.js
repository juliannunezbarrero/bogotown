export const medidas = { ancho: 27.0, fondo: 20.6, alto: 21.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd3d0c6, BL2 = 0xc2bfb5, GR = 0x8d8d89, LAD = 0xa9663f;
  const OSC = 0x34363a, VID = 0x2b343c, AZ = 0x2d3358, MAR = 0x24262a;
  const X0 = 0.15, X1 = 26.85, ZF = 1.5, ZB = 20.4;
  const H0 = 3.3, H = 3.05, N = 5, YR = H0 + H * N;

  // Main volumes: recessed ground floor and upper storeys
  caja(X0, X1, 0, H0, 2.2, ZB, 'concreto', BL2);
  caja(X0, X1, H0, YR, ZF, ZB, 'concreto', BL);

  // ---------- Main facade: continuous pale bands, recessed glazing ----------
  const piers = [X0, 5.55, 10.95, 16.35, 21.75, X1 - 0.35];
  for (let i = 0; i < N; i++) {
    const y = H0 + i * H;
    const zf = i === 0 ? 0.0 : 0.35;
    caja(X0, X1, y - (i === 0 ? 0.3 : 0.2), y + 0.95, zf, ZF, 'concreto', BL);
    // shadow joint and coping of each band
    pano('frente', X0, X1, y - 0.02, y + 0.04, zf - 0.0 + -0.0 === 0 ? -0.01 : zf - 0.01, 'liso', GR);
    baranda('frente', X0 + 0.1, X1 - 0.1, y + 0.95, zf + 0.12, {alto: 0.22, color: 0x55585a, cada: 2.7});
    // dark back wall of the recess
    pano('frente', X0, X1, y + 0.95, y + H - 0.2, ZF - 0.01, 'liso', OSC);
    for (let k = 0; k < 5; k++) {
      const a = piers[k] + 0.4, b = piers[k + 1] - 0.05;
      if (i === N - 1 && k === 4) {
        // top right corner: window next to a solid pale wall
        ventana('frente', a, a + 2.4, y + 0.98, y + H - 0.25, ZF - 0.01, {vidrio: VID, marco: MAR, nx: 2});
        caja(a + 2.5, X1, y + 0.95, YR, 0.7, ZF, 'concreto', BL);
      } else {
        ventana('frente', a, b, y + 0.98, y + H - 0.25, ZF - 0.01, {vidrio: VID, marco: MAR, nx: 4});
      }
    }
    // piers inside the recess, end walls deeper
    for (let k = 0; k < 6; k++) {
      const end = k === 0 || k === 5;
      caja(piers[k], piers[k] + 0.35, y + 0.95, y + H - 0.2, end ? 0.5 : 1.05, ZF, 'concreto', end ? BL : BL2);
    }
  }

  // Roof slab projecting over the top storey
  caja(X0, X1, YR - 0.2, YR + 0.25, 0.35, ZB, 'concreto', BL2);
  techo(X0 + 0.25, X1 - 0.25, 0.6, ZB - 0.25, YR + 0.27, 'concreto', 0x85837d);
  // parapets
  caja(X0, X1, YR + 0.25, YR + 0.75, 0.35, 0.6, 'concreto', BL);
  caja(X0, X1, YR + 0.25, YR + 0.75, ZB - 0.25, ZB, 'concreto', BL);
  caja(X0, X0 + 0.25, YR + 0.25, YR + 0.75, 0.6, ZB - 0.25, 'concreto', BL);
  caja(X1 - 0.25, X1, YR + 0.25, YR + 0.75, 0.6, ZB - 0.25, 'concreto', BL);

  // Set-back rooftop volumes: brick core and pale plant room
  caja(7.5, 13.0, YR + 0.2, 21.65, 5.0, 12.5, 'ladrillo', LAD);
  caja(7.3, 13.2, 21.65, 21.9, 4.8, 12.7, 'concreto', BL2);
  caja(13.0, 19.5, YR + 0.2, 20.9, 5.8, 13.5, 'concreto', BL);
  caja(13.0, 19.7, 20.9, 21.1, 5.6, 13.7, 'concreto', BL2);
  ventana('frente', 13.8, 18.8, 19.3, 20.6, 5.8, {vidrio: VID, marco: MAR, nx: 4});
  ventana('fondo', 14.0, 18.5, 19.3, 20.6, 13.5, {vidrio: VID, marco: MAR, nx: 3});
  pano('fondo', 9.6, 10.6, YR + 0.27, 20.5, 12.51, 'metal', 0x55585a);
  caja(21.5, 23.3, YR + 0.2, 19.7, 9.0, 11.0, 'metal', 0x9a9c9c);

  // ---------- Ground floor ----------
  for (let k = 0; k < 6; k++) {
    caja(piers[k], piers[k] + 0.35, 0, H0 - 0.3, 0.6, 2.2, 'concreto', BL2);
  }
  caja(X0, X1, 0, 0.12, 0.4, 2.2, 'concreto', 0x8b8880);
  // left: glazing over low planters
  for (let k = 0; k < 2; k++) {
    const a = piers[k] + 0.4, b = piers[k + 1] - 0.05;
    caja(a, b, 0, 0.7, 1.5, 2.2, 'concreto', BL2);
    ventana('frente', a, b, 0.75, 2.85, 2.2, {vidrio: VID, marco: MAR, nx: 4});
  }
  // centre: glazed entrance
  pano('frente', 11.35, 16.3, 0.12, 2.95, 2.18, 'liso', OSC);
  ventana('frente', 11.45, 13.0, 0.15, 2.85, 2.17, {vidrio: VID, marco: MAR, nx: 1});
  ventana('frente', 13.1, 15.0, 0.15, 2.5, 2.17, {vidrio: 0x3a4852, marco: 0x777a7c, nx: 2});
  ventana('frente', 15.1, 16.25, 0.15, 2.85, 2.17, {vidrio: VID, marco: MAR, nx: 1});
  caja(12.8, 15.3, 2.55, 2.7, 0.9, 2.2, 'metal', 0x5b5e61);
  // right: light grey panel and dark blue garage gates
  caja(16.7, 19.0, 0.1, 3.0, 1.3, 2.2, 'liso', 0xa3a7ae);
  pano('frente', 19.0, 21.75, 0.12, 2.98, 2.17, 'liso', AZ);
  pano('frente', 22.1, 26.5, 0.12, 2.98, 2.17, 'liso', AZ);
  for (let k = 0; k < 6; k++) {
    const x = 19.3 + k * 0.45;
    caja(x, x + 0.06, 0.12, 2.75, 2.1, 2.2, 'metal', 0x20243c);
  }
  for (let k = 0; k < 10; k++) {
    const x = 22.2 + k * 0.45;
    caja(x, x + 0.06, 0.12, 2.75, 2.1, 2.2, 'metal', 0x20243c);
  }
  caja(19.0, 21.75, 2.7, 3.0, 2.05, 2.2, 'metal', 0x3b4168);
  caja(22.1, 26.5, 2.7, 3.0, 2.05, 2.2, 'metal', 0x3b4168);

  // ---------- Side facades (inferred): brick panels, slab lines, windows ----------
  const lados = [['izq', X0, -1], ['der', X1, 1]];
  for (const [cara, p, s] of lados) {
    const q = p + s * 0.02;
    pano(cara, 7.0, 15.0, H0, YR - 0.2, q, 'ladrillo', LAD);
    for (let i = 0; i < N; i++) {
      const y = H0 + i * H;
      if (s < 0) caja(p - 0.08, p, y - 0.15, y + 0.15, ZF, ZB, 'concreto', BL2);
      else caja(p, p + 0.08, y - 0.15, y + 0.15, ZF, ZB, 'concreto', BL2);
      ventana(cara, 3.0, 5.6, y + 0.95, y + 2.6, p, {vidrio: VID, marco: MAR, nx: 2});
      ventana(cara, 10.0, 12.0, y + 1.2, y + 2.6, q, {vidrio: VID, marco: MAR, nx: 2});
      ventana(cara, 16.3, 18.9, y + 0.95, y + 2.6, p, {vidrio: VID, marco: MAR, nx: 2});
    }
  }

  // ---------- Back facade (inferred) ----------
  for (let i = 0; i < N; i++) {
    const y = H0 + i * H;
    caja(X0, X1, y - 0.15, y + 0.15, ZB, ZB + 0.1, 'concreto', BL2);
    rejilla(X0 + 0.4, X1 - 0.4, y + 0.95, y + 2.6, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MAR, nx: 3});
    }, {margenX: 0.45, margenY: 0});
  }
  rejilla(X0 + 0.4, X1 - 0.4, 1.0, 2.6, 6, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) pano('fondo', a0 + 0.8, a1 - 0.8, 0, 2.5, ZB + 0.02, 'metal', 0x4a4d50);
    else ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MAR, nx: 3});
  }, {margenX: 0.45, margenY: 0});
}
