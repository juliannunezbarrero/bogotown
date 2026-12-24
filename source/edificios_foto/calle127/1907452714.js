export const medidas = { ancho: 18.1, fondo: 25.0, alto: 18.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0623f, BEI = 0xb8b09f, VID = 0x86a0aa, MAR = 0x1d2125;
  const GRI = 0x41444d, NEG = 0x24252a, ROJ = 0x6e2a24, OSC = 0x101114;
  const X0 = 4.2, X1 = 13.8, B0 = 7.3, B1 = 10.7;
  const ZT = 21.5, YS = 2.9, YT = 16.75, YP = 3.5;
  const PISOS = 5, PASO = 2.65, HV = 1.87;
  const base = (i) => 3.7 + PASO * i;

  // ---------- main volumes ----------
  caja(0.05, 17.85, 0, YP, 1.7, 24.9, 'ladrillo', LAD);
  caja(X0, X1, YS, YT, 0.7, ZT, 'ladrillo', LAD);
  techo(0.1, X0, 1.75, 24.85, YP + 0.02, 'concreto', 0x8f8a80);
  techo(X1, 17.8, 1.75, 24.85, YP + 0.02, 'concreto', 0x8f8a80);
  techo(X0, X1, ZT, 24.85, YP + 0.02, 'concreto', 0x8f8a80);

  // glazed bays and recessed centre strip
  caja(X0, B0, YS, YT, 0, 0.8, 'liso', BEI);
  caja(B1, X1, YS, YT, 0, 0.8, 'liso', BEI);
  caja(B0, B1, YS, YT, 0.04, 0.8, 'liso', BEI);

  // ---------- main facade ----------
  const op = { vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.05 };
  const op3 = { vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1 };
  const bandaBahia = (y0, y1) => {
    caja(X0 - 0.07, B0, y0, y1, -0.09, 0.75, 'liso', BEI);
    caja(B1, X1 + 0.07, y0, y1, -0.09, 0.75, 'liso', BEI);
  };
  for (let i = 0; i < PISOS; i++) {
    const y0 = base(i), y1 = y0 + HV, yt = y0 + 0.43;
    bandaBahia(i === 0 ? YS : y0 - (PASO - HV), y0);
    const bahias = [[X0 + 0.02, B0 - 0.03], [B1 + 0.03, X1 - 0.02]];
    for (const b of bahias) {
      ventana('frente', b[0], b[1], y0, yt, 0, op3);
      ventana('frente', b[0], b[1], yt, y1, 0, op3);
    }
    // glass returning around the outer corners
    ventana('izq', 0.02, 0.68, y0, yt, X0, op);
    ventana('izq', 0.02, 0.68, yt, y1, X0, op);
    ventana('der', 0.02, 0.68, y0, yt, X1, op);
    ventana('der', 0.02, 0.68, yt, y1, X1, op);
    // brick panel with two small high windows above it
    caja(B0, B1, y0 - 0.55, y1 - 0.45, -0.13, 0.1, 'ladrillo', LAD);
    const alta = { vidrio: 0x4a565c, marco: MAR, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1 };
    ventana('frente', 7.5, 8.55, y1 - 0.41, y1 - 0.03, 0.04, alta);
    ventana('frente', 9.55, 10.6, y1 - 0.41, y1 - 0.03, 0.04, alta);
  }
  bandaBahia(base(4) + HV, YT + 0.05);
  caja(B0, B1, base(4) + HV + 0.18, 17.4, -0.13, 0.9, 'ladrillo', LAD);
  caja(B0, B1, 17.4, 17.46, -0.15, 0.92, 'concreto', BEI);
  aviso('frente', 10.95, 13.35, 3.08, 3.4, -0.11, 'Av Calle 127 No 17 A - 71', { fondo: BEI, tinta: 0x1b1b1b });

  // ---------- ground floor: slatted dark screens ----------
  pano('frente', 0.15, 17.3, 0.05, 2.9, 1.685, 'liso', OSC);
  for (let k = 0; k < 18; k++) {
    const y = 0.42 + k * 0.135;
    caja(0.15, 13.3, y, y + 0.07, 1.63, 1.7, 'metal', NEG);
  }
  for (let k = 0; k <= 8; k++) {
    const x = 0.15 + k * 1.63;
    caja(x, x + 0.08, 0, 2.85, 1.61, 1.7, 'metal', NEG);
  }
  caja(0.1, 11.6, 0, 0.4, 1.61, 1.7, 'ladrillo', LAD);
  // pedestrian gate
  caja(11.6, 11.7, 0, 2.8, 1.61, 1.7, 'metal', 0x17181b);
  caja(12.95, 13.05, 0, 2.8, 1.61, 1.7, 'metal', 0x17181b);
  // garage gate
  for (let k = 0; k < 20; k++) {
    const y = 0.08 + k * 0.135;
    caja(13.4, 17.3, y, y + 0.08, 1.64, 1.7, 'metal', NEG);
  }
  for (const x of [13.32, 14.62, 15.92, 17.2]) {
    caja(x, x + 0.1, 0, 2.8, 1.62, 1.7, 'metal', 0x17181b);
  }
  // maroon pillar and canopy
  caja(17.3, 17.85, 0, 3.0, 1.61, 2.1, 'liso', ROJ);
  caja(8.0, 13.85, 2.7, 2.92, 0.35, 1.75, 'liso', ROJ);
  caja(13.85, 17.85, 2.74, 2.95, 1.61, 1.75, 'liso', ROJ);
  caja(X1, 17.85, 2.95, YP + 0.05, 1.61, 1.9, 'liso', BEI);
  // left wing fascia
  caja(0.05, X0, 2.82, 3.14, 1.6, 1.75, 'liso', ROJ);
  caja(0.05, X0, 3.14, YP + 0.05, 1.62, 1.9, 'liso', BEI);

  // terrace railings
  const rb = { alto: 1.05, color: NEG, cada: 0.16 };
  const rl = { alto: 1.05, color: NEG, cada: 0.3 };
  baranda('frente', 0.12, X0, YP + 0.05, 1.75, rb);
  baranda('frente', X1, 17.78, YP + 0.05, 1.75, rb);
  baranda('izq', 1.8, 24.8, YP, 0.14, rl);
  baranda('der', 1.8, 24.8, YP, 17.76, rl);
  baranda('fondo', 0.14, 17.76, YP, 24.8, rl);

  // ---------- side facades ----------
  const lados = [['izq', X0, -1], ['der', X1, 1]];
  for (const [cara, p, d] of lados) {
    const sb = (z0, z1, y0, y1, s, mat, col) => {
      const a = p - d * 0.05, b = p + d * s;
      caja(Math.min(a, b), Math.max(a, b), y0, y1, z0, z1, mat, col);
    };
    if (d > 0) sb(0.76, 1.45, YS, 17.0, 0.1, 'liso', BEI);
    // brick piers framing the paired windows
    sb(5.0, 5.35, YP, 17.0, 0.22, 'ladrillo', LAD);
    sb(7.05, 7.45, YP, 17.0, 0.22, 'ladrillo', LAD);
    // two balcony stacks between a dark fin and a brick pier
    const pilas = [[10.1, 12.7], [14.4, 17.0]];
    for (const [z0, z1] of pilas) {
      sb(z0 - 0.4, z0, YP, 17.35, 1.05, 'liso', GRI);
      sb(z1, z1 + 0.4, YP, 17.1, 0.75, 'ladrillo', LAD);
      pano(cara, z0, z1, YP, YT, p + d * 0.015, 'liso', GRI);
    }
    for (let i = 0; i < PISOS; i++) {
      const y0 = base(i), y1 = y0 + HV;
      const ov = { vidrio: VID, marco: MAR, grosor: 0.06, nx: 2, ny: 1 };
      for (const [a, b] of [[5.4, 7.0], [7.5, 9.2]]) {
        ventana(cara, a, b, y0 + 0.1, y0 + 0.5, p, ov);
        ventana(cara, a, b, y0 + 0.5, y1, p, ov);
        sb(a, b, y0 - 0.12, y0 + 0.1, 0.1, 'liso', BEI);
      }
      for (const [z0, z1] of pilas) {
        const fy = y0 - 0.5;
        ventana(cara, z0 + 0.15, z1 - 0.15, Math.max(fy + 0.05, YP + 0.05), y1, p + d * 0.02, ov);
        if (i > 0) {
          sb(z0, z1, fy - 0.2, fy, 0.95, 'liso', BEI);
          baranda(cara, z0, z1, fy, p + d * 0.88, { alto: 1.0, color: NEG, cada: 0.14 });
        }
      }
      ventana(cara, 18.3, 20.5, y0 + 0.1, y1, p, ov);
      sb(18.3, 20.5, y0 - 0.08, y0 + 0.1, 0.1, 'liso', BEI);
      // thin concrete line at slab level on the blank front wall
      if (d > 0 && i > 0) sb(1.45, 5.0, y0 - 0.45, y0 - 0.37, 0.03, 'liso', BEI);
    }
  }

  // ---------- back facade ----------
  for (let i = 0; i < PISOS; i++) {
    const y0 = base(i), y1 = y0 + HV;
    if (i > 0) caja(X0, X1, y0 - 0.55, y0 - 0.3, ZT - 0.05, ZT + 0.06, 'liso', BEI);
    for (const [a, b, n] of [[4.8, 7.3, 3], [8.3, 9.7, 2], [10.7, 13.2, 3]]) {
      ventana('fondo', a, b, y0 + 0.1, y1, ZT, { vidrio: VID, marco: MAR, nx: n, ny: 1 });
    }
  }
  for (const a of [1.5, 5.5, 9.5, 13.5]) {
    ventana('fondo', a, a + 2.6, 1.1, 2.4, 24.9, { vidrio: 0x5d6d74, marco: MAR, nx: 2, ny: 1 });
  }

  // ---------- roof ----------
  techo(X0, X1, 0.8, ZT, YT + 0.02, 'concreto', 0x8a867d);
  caja(X0, X0 + 0.2, YT - 0.05, 17.05, 0.75, ZT, 'ladrillo', LAD);
  caja(X1 - 0.2, X1, YT - 0.05, 17.05, 0.75, ZT, 'ladrillo', LAD);
  caja(X0 + 0.2, X1 - 0.2, YT - 0.05, 17.05, ZT - 0.2, ZT, 'ladrillo', LAD);
  caja(X0 - 0.03, X0 + 0.23, 17.05, 17.11, 0.75, ZT + 0.03, 'concreto', BEI);
  caja(X1 - 0.23, X1 + 0.03, 17.05, 17.11, 0.75, ZT + 0.03, 'concreto', BEI);
  caja(X0 + 0.23, X1 - 0.23, 17.05, 17.11, ZT - 0.23, ZT + 0.03, 'concreto', BEI);
  // stair and lift housing
  caja(7.0, 11.8, YT - 0.05, 18.2, 3.0, 8.0, 'ladrillo', LAD);
  caja(6.93, 11.87, 18.2, 18.32, 2.93, 8.07, 'concreto', BEI);
  pano('fondo', 8.6, 9.5, YT + 0.03, 18.1, 8.02, 'metal', GRI);
  // skylight and equipment towards the rear
  caja(7.6, 10.4, YT - 0.05, 17.15, 12.0, 14.5, 'concreto', BEI);
  techo(7.75, 10.25, 12.15, 14.35, 17.17, 'vidrio', VID);
}
