export const medidas = { ancho: 10.0, fondo: 23.4, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e4e2, BL2 = 0xcfd0ce, AZ = 0x2450b4, AZ2 = 0x1b3a86;
  const GR = 0x8b8d8d, OSC = 0x25292e, VID = 0x39444e, ROJ = 0x8c4a40, PIEL = 0xc99a82;

  // ---------- Massing ----------
  caja(0.1, 10, 0, 3.15, 0.9, 11.5, 'liso', BL);        // recessed ground floor
  caja(0, 10, 3.15, 5.8, 0, 11.5, 'liso', BL);          // upper floor
  caja(0.1, 3.7, 0, 5.6, 11.5, 23.4, 'liso', BL2);      // long rear wing
  caja(6.7, 10, 0, 5.6, 11.5, 14.0, 'liso', BL2);       // short rear wing
  caja(0, 0.22, 0, 3.15, 0, 0.9, 'liso', BL);
  caja(9.78, 10, 0, 3.15, 0, 0.9, 'liso', BL);

  // ---------- Parapets and roof ----------
  caja(0, 10, 5.8, 6.15, 0, 0.2, 'liso', BL);
  caja(0, 10, 6.15, 6.23, -0.14, 0.26, 'metal', GR);
  caja(0, 0.18, 5.8, 6.12, 0.2, 11.5, 'liso', BL2);
  caja(9.82, 10, 5.8, 6.12, 0.2, 11.5, 'liso', BL2);
  inclinado(0.18, 9.82, 6.08, 0.2, 5.83, 11.5, 'metal', 0x92948f);
  for (let i = 1; i < 24; i++) {
    const x = 0.18 + i * 0.4;
    inclinado(x, x + 0.07, 6.11, 0.2, 5.86, 11.5, 'metal', 0x757873);
  }
  caja(0.18, 9.82, 5.75, 5.87, 11.4, 11.56, 'metal', GR);
  techo(0.1, 3.7, 11.56, 23.4, 5.62, 'concreto', 0x858682);
  techo(6.7, 10, 11.56, 14.0, 5.62, 'concreto', 0x858682);
  caja(0.1, 0.25, 5.6, 5.85, 11.5, 23.4, 'liso', BL2);
  caja(3.55, 3.7, 5.6, 5.85, 11.5, 23.4, 'liso', BL2);
  caja(0.25, 3.55, 5.6, 5.85, 23.25, 23.4, 'liso', BL2);
  caja(6.7, 6.85, 5.6, 5.85, 11.5, 14, 'liso', BL2);
  caja(9.85, 10, 5.6, 5.85, 11.5, 14, 'liso', BL2);
  caja(6.85, 9.85, 5.6, 5.85, 13.85, 14, 'liso', BL2);
  caja(7.8, 8.2, 5.8, 6.62, 2.6, 3.0, 'ladrillo', 0x7a5a4c);
  caja(7.72, 8.28, 6.62, 6.7, 2.52, 3.08, 'concreto', 0x77776f);

  // ---------- Upper floor: three wide windows with posters ----------
  const y0 = 4.3, y1 = 5.65;
  const vent = [[0.25, 3.0], [3.45, 6.1], [6.4, 9.75]];
  for (const [a, b] of vent) {
    ventana('frente', a, b, y0, y1, 0, {vidrio: VID, marco: 0x3a3d42, grosor: 0.06, saliente: 0.07, nx: 3});
    caja(a - 0.05, b + 0.05, y0 - 0.09, y0, -0.1, 0, 'liso', BL2);
  }
  // Ellipse built from horizontal strips, clipped to the poster
  const elipse = (cx, cy, rx, ry, p, col, l, r) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const b0 = cy - ry + 2 * ry * i / n, b1 = b0 + 2 * ry / n;
      const t = ((b0 + b1) / 2 - cy) / ry;
      const w = rx * Math.sqrt(Math.max(0, 1 - t * t));
      const xa = Math.max(l, cx - w), xb = Math.min(r, cx + w);
      const ya = Math.max(y0 + 0.07, b0), yb = Math.min(y1 - 0.07, b1);
      if (xb - xa > 0.02 && yb - ya > 0.01) pano('frente', xa, xb, ya, yb, p, 'liso', col);
    }
  };
  const cartel = (l, r) => {
    pano('frente', l, r, y0 + 0.07, y1 - 0.07, -0.075, 'liso', 0xc9d3dc);
    pano('frente', r - 0.3, r, y0 + 0.07, y1 - 0.07, -0.08, 'liso', 0x3e659f);
  };
  // Left poster: smiling chin close-up
  cartel(0.6, 2.93);
  elipse(1.15, 5.15, 0.62, 0.78, -0.085, PIEL, 0.6, 2.6);
  elipse(1.2, 5.08, 0.27, 0.1, -0.09, 0xa8453f, 0.6, 2.6);
  elipse(1.2, 5.09, 0.2, 0.045, -0.095, 0xf2efeb, 0.6, 2.6);
  // Centre poster: smiling woman with dark hair
  cartel(3.6, 6.03);
  elipse(4.2, 4.95, 0.5, 0.75, -0.085, 0x49352c, 3.6, 5.7);
  elipse(4.23, 4.98, 0.32, 0.5, -0.09, PIEL, 3.6, 5.7);
  elipse(4.23, 4.77, 0.16, 0.07, -0.095, 0xf2efeb, 3.6, 5.7);
  pano('frente', 4.04, 4.16, 5.06, 5.1, -0.095, 'liso', 0x3a2a24);
  pano('frente', 4.3, 4.42, 5.06, 5.1, -0.095, 'liso', 0x3a2a24);
  // Right poster: two faces
  cartel(6.6, 9.68);
  elipse(7.2, 5.0, 0.55, 0.8, -0.085, 0x8a6a52, 6.6, 9.3);
  elipse(7.32, 4.95, 0.4, 0.58, -0.09, PIEL, 6.6, 9.3);
  elipse(8.1, 5.0, 0.42, 0.62, -0.09, 0xd8ae97, 6.6, 9.3);
  elipse(7.4, 4.7, 0.13, 0.05, -0.095, 0xa8453f, 6.6, 9.3);
  elipse(8.03, 4.72, 0.13, 0.05, -0.095, 0xa8453f, 6.6, 9.3);
  // Small print on the posters
  for (const [a, b] of [[1.95, 2.55], [4.95, 5.6], [8.65, 9.3]]) {
    for (let k = 0; k < 3; k++) pano('frente', a, b - k * 0.1, 4.55 + k * 0.13, 4.61 + k * 0.13, -0.085, 'liso', AZ);
  }

  // ---------- Signs ----------
  aviso('frente', 4.25, 7.3, 3.42, 4.12, -0.02, 'CLINICA SVELTHUS', {fondo: BL, tinta: AZ2});
  aviso('frente', 7.8, 9.75, 3.55, 3.88, -0.02, '3124444900', {fondo: BL, tinta: AZ2});
  caja(0, 10, 3.15, 3.23, -0.05, 0, 'liso', BL2);

  // ---------- Recessed ground floor ----------
  ventana('frente', 0.45, 3.25, 0.65, 2.8, 0.9, {vidrio: 0x26323e, marco: AZ, nx: 3, ny: 1});
  caja(0.35, 3.35, 0.12, 0.6, 0.82, 0.9, 'liso', AZ);
  caja(3.55, 4.25, 1.05, 2.3, 0.84, 0.9, 'liso', AZ);
  pano('frente', 3.65, 4.15, 1.6, 2.15, 0.83, 'liso', 0xe8edf2);
  ventana('frente', 4.6, 6.4, 0.12, 2.75, 0.9, {vidrio: 0x2b3843, marco: BL, nx: 2});
  caja(5.38, 5.43, 1.0, 1.5, 0.78, 0.9, 'metal', 0xb9bcbe);
  caja(5.57, 5.62, 1.0, 1.5, 0.78, 0.9, 'metal', 0xb9bcbe);
  ventana('frente', 6.8, 9.6, 0.65, 2.8, 0.9, {vidrio: 0x26323e, marco: AZ, nx: 3});
  caja(6.7, 9.7, 0.12, 0.6, 0.82, 0.9, 'liso', AZ);

  // ---------- Forecourt with red tiles and blue fence ----------
  caja(0, 10, 0, 0.12, -1.4, 0.9, 'concreto', ROJ);
  const zf = -1.3, yt = 3.0;
  const postes = [0.02, 2.3, 4.55, 7.0, 8.5, 9.9];
  for (const x of postes) caja(x, x + 0.08, 0.1, yt + 0.12, zf - 0.04, zf + 0.04, 'metal', AZ);
  for (const y of [0.22, 1.1, 2.72]) caja(0.02, 9.98, y, y + 0.06, zf - 0.025, zf + 0.025, 'metal', AZ);
  for (let i = 1; i < 62; i++) {
    const x = 0.06 + i * 0.16;
    if (x < 9.88) caja(x - 0.016, x + 0.016, 0.12, yt, zf - 0.016, zf + 0.016, 'metal', AZ);
  }
  // Double gate: heavier frame, centre stile and lock
  caja(4.55, 7.08, yt - 0.06, yt + 0.04, zf - 0.04, zf + 0.04, 'metal', AZ);
  caja(5.75, 5.87, 0.12, yt, zf - 0.04, zf + 0.04, 'metal', AZ);
  caja(5.65, 5.97, 1.2, 1.5, zf - 0.05, zf + 0.05, 'metal', AZ2);
  // Inclined spikes on top of the fixed panels
  for (let i = 0; i < 31; i++) {
    const x = 0.1 + i * 0.32;
    if (x > 4.5 && x < 7.1) continue;
    cuad([x - 0.014, yt - 0.03, zf], [x + 0.014, yt - 0.03, zf], [x + 0.014, yt + 0.28, zf - 0.13], [x - 0.014, yt + 0.28, zf - 0.13], 'metal', AZ2);
  }
  // Fence returns to the facade
  for (const x of [0.02, 9.94]) {
    for (const y of [0.22, 2.72]) caja(x, x + 0.04, y, y + 0.06, zf, 0.02, 'metal', AZ);
    for (let k = 1; k < 8; k++) {
      const z = zf + k * 0.16;
      caja(x, x + 0.03, 0.12, yt, z - 0.015, z + 0.015, 'metal', AZ);
    }
  }

  // ---------- Rear and courtyard elevations (inferred) ----------
  for (const y of [0.95, 3.9]) {
    ventana('fondo', 0.8, 3.0, y, y + 1.25, 23.4, {vidrio: VID, marco: BL, nx: 2});
    ventana('fondo', 7.3, 9.4, y, y + 1.25, 14.0, {vidrio: VID, marco: BL, nx: 2});
    for (let i = 0; i < 3; i++) {
      const z = 13 + i * 3.4;
      ventana('der', z, z + 1.7, y, y + 1.25, 3.7, {vidrio: VID, marco: BL, nx: 2});
    }
  }
  ventana('fondo', 4.4, 6.0, 3.9, 5.15, 11.5, {vidrio: VID, marco: BL, nx: 2});
  ventana('fondo', 4.7, 5.7, 0.05, 2.3, 11.5, {vidrio: OSC, marco: BL});
}
