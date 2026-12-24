export const medidas = { ancho: 13.9, fondo: 23.2, alto: 15.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a573c, LAD2 = 0x87492f, CREMA = 0xcfc193, CONC = 0xa9a294;
  const VID = 0x4a5a66, VIDC = 0x5f7f9c, MARCO = 0x2b2a2a, CLARO = 0xc9c8c0, TECHO = 0x77726a;
  const H = 14.0, HP = 14.45, SOF = 2.6;
  const pisos = [3.7, 6.3, 8.9, 11.5], AV = 1.45;

  // Helper for oblique walls: t along the wall, o outwards
  const oblicua = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az);
    const ux = (bx - ax) / L, uz = (bz - az) / L;
    const nx = uz, nz = -ux;
    const P = (t, y, o) => [ax + ux * t + nx * o, y, az + uz * t + nz * o];
    const cara = (t0, t1, y0, y1, o, m, c) =>
      cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), m, c);
    const losa = (t0, t1, y0, y1, o0, o1, m, c) => {
      cara(t0, t1, y0, y1, o1, m, c);
      cuad(P(t0, y1, o0), P(t1, y1, o0), P(t1, y1, o1), P(t0, y1, o1), m, c);
      cuad(P(t0, y0, o0), P(t1, y0, o0), P(t1, y0, o1), P(t0, y0, o1), m, c);
      cuad(P(t0, y0, o0), P(t0, y0, o1), P(t0, y1, o1), P(t0, y1, o0), m, c);
      cuad(P(t1, y0, o0), P(t1, y0, o1), P(t1, y1, o1), P(t1, y1, o0), m, c);
    };
    const vent = (t0, t1, y0, y1, vid, marco, divs) => {
      cara(t0, t1, y0, y1, 0.025, 'vidrio', vid);
      const g = 0.06;
      losa(t0, t1, y0, y0 + g, 0, 0.07, 'metal', marco);
      losa(t0, t1, y1 - g, y1, 0, 0.07, 'metal', marco);
      losa(t0, t0 + g, y0, y1, 0, 0.07, 'metal', marco);
      losa(t1 - g, t1, y0, y1, 0, 0.07, 'metal', marco);
      for (const d of divs) {
        const t = t0 + (t1 - t0) * d;
        losa(t - 0.025, t + 0.025, y0, y1, 0, 0.06, 'metal', marco);
      }
    };
    return { L, cara, losa, vent };
  };

  // ---------- Massing ----------
  caja(2.0, 6.5, 0, H, 0.15, 5.3, 'ladrillo', LAD);
  caja(6.5, 12.8, SOF, H, 1.45, 5.3, 'ladrillo', LAD);
  caja(6.5, 12.8, 0, SOF, 2.6, 5.3, 'liso', CREMA);
  caja(0.1, 13.7, 0, H, 5.3, 17.95, 'ladrillo', LAD);
  caja(1.8, 12.65, 0, H, 17.95, 21.85, 'ladrillo', LAD);

  // ---------- Oblique front, right half ----------
  const F = oblicua(6.5, 0.15, 12.8, 1.45);
  F.cara(0, F.L, SOF, H, 0, 'ladrillo', LAD);
  cuad([6.5, H, 0.15], [12.8, H, 1.45], [12.7, H, 1.5], [6.5, H, 1.5], 'concreto', TECHO);
  cuad([6.5, SOF, 0.15], [12.8, SOF, 1.45], [12.7, SOF, 1.5], [6.5, SOF, 1.5], 'liso', CREMA);
  F.losa(0, F.L, H, HP, -0.2, 0, 'ladrillo', LAD);
  F.losa(0, F.L - 0.03, HP, HP + 0.08, -0.22, 0.04, 'concreto', CONC);
  F.losa(0.02, F.L - 0.03, SOF, SOF + 0.14, 0, 0.05, 'concreto', CONC);

  for (let i = 0; i < 4; i++) {
    const y = pisos[i];
    const vid = i === 1 ? VIDC : VID;
    F.vent(0.3, 2.75, y, y + AV, vid, MARCO, [0.25, 0.62]);
    if (i === 0) {
      F.vent(3.2, 5.85, y, y + AV, 0x9aa3a6, MARCO, [0.2]);
      // white security grille on the first upper floor
      for (let k = 1; k < 10; k++) {
        const t = 3.75 + k * 0.205;
        F.losa(t - 0.012, t + 0.012, y + 0.06, y + AV - 0.06, 0.025, 0.05, 'metal', CLARO);
      }
      for (let k = 1; k < 6; k++) {
        const yy = y + k * AV / 6;
        F.losa(3.76, 5.79, yy - 0.012, yy + 0.012, 0.025, 0.05, 'metal', CLARO);
      }
    } else {
      F.vent(3.2, 5.85, y, y + AV, vid, MARCO, [0.2, 0.6]);
    }
    // cream spandrel up to the next sill
    if (i < 3) F.losa(0.02, 5.88, y + AV, pisos[i + 1], 0, 0.1, 'liso', CREMA);
    else F.losa(0.02, 5.88, y + AV, y + AV + 0.12, 0, 0.1, 'concreto', CONC);
  }
  F.losa(0.02, 5.88, 3.6, 3.7, 0, 0.1, 'concreto', CONC);

  // ---------- Straight front, left half ----------
  for (let i = 0; i < 4; i++) {
    const y = pisos[i];
    ventana('frente', 4.4, 6.3, y, y + AV, 0.15, { vidrio: i === 1 ? VIDC : VID, marco: MARCO, nx: 2, ny: 1 });
    if (i < 3) caja(4.3, 6.5, y + AV, pisos[i + 1], 0.07, 0.15, 'liso', CREMA);
    else caja(4.3, 6.5, y + AV, y + AV + 0.12, 0.07, 0.15, 'concreto', CONC);
  }
  caja(4.3, 6.5, 3.6, 3.7, 0.07, 0.15, 'concreto', CONC);
  // white downpipe on the blank brick
  caja(2.75, 2.83, 0, H, 0.09, 0.15, 'liso', 0xd8d4cc);
  // ground-floor window with bars
  ventana('frente', 4.4, 6.2, 0.95, 2.3, 0.15, { vidrio: VID, marco: MARCO, nx: 6, ny: 1 });
  caja(2.0, 6.5, 0, 0.3, 0.1, 0.15, 'concreto', CONC);

  // ---------- Recessed ground floor and entrance ----------
  caja(12.4, 12.7, 0, SOF, 1.5, 1.8, 'liso', CREMA);
  caja(9.35, 9.65, 0, SOF, 0.95, 1.25, 'liso', CREMA);
  ventana('frente', 6.8, 8.6, 0.9, 2.3, 2.6, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  ventana('frente', 9.0, 10.8, 0.05, 2.35, 2.6, { vidrio: 0x36434b, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 11.1, 12.5, 0.9, 2.3, 2.6, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  caja(8.8, 11.0, 0, 0.05, 1.7, 2.6, 'concreto', CONC);

  // ---------- Setback front on the left ----------
  for (const y of [1.1, ...pisos]) {
    ventana('frente', 0.5, 1.7, y, y + 1.35, 5.3, { vidrio: VID, marco: CLARO, nx: 2, ny: 1 });
    caja(0.4, 1.8, y - 0.09, y, 5.2, 5.3, 'concreto', CONC);
  }

  // ---------- Side facades ----------
  for (const y of [1.1, ...pisos]) {
    for (const z of [7.0, 10.6, 14.2]) {
      const w = z === 10.6 ? 1.1 : 2.1;
      ventana('izq', z, z + w, y, y + 1.35, 0.1, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
      ventana('der', z, z + w, y, y + 1.35, 13.7, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
      caja(0.02, 0.1, y - 0.09, y, z - 0.08, z + w + 0.08, 'concreto', CONC);
      caja(13.7, 13.78, y - 0.09, y, z - 0.08, z + w + 0.08, 'concreto', CONC);
    }
  }
  for (const y of pisos) {
    ventana('der', 2.7, 3.9, y, y + 1.35, 12.8, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }

  // ---------- Oblique back ----------
  const B = oblicua(12.65, 21.85, 1.8, 23.05);
  B.cara(0, B.L, 0, H, 0, 'ladrillo', LAD);
  cuad([1.8, 0, 21.8], [1.8, 0, 23.05], [1.8, H, 23.05], [1.8, H, 21.8], 'ladrillo', LAD);
  cuad([12.65, H, 21.85], [1.8, H, 23.05], [1.8, H, 21.8], [12.6, H, 21.8], 'concreto', TECHO);
  B.losa(0, B.L, H, HP, -0.2, 0, 'ladrillo', LAD);
  B.losa(0.02, B.L - 0.02, HP, HP + 0.08, -0.22, 0.03, 'concreto', CONC);
  for (const y of [1.1, ...pisos]) {
    for (const t of [0.8, 4.4, 8.0]) {
      B.vent(t, t + 2.2, y, y + 1.35, VID, MARCO, [0.5]);
    }
    B.losa(0.6, B.L - 0.5, y - 0.12, y, 0, 0.05, 'concreto', CONC);
  }

  // ---------- Roof, parapets and copings ----------
  techo(2.0, 6.5, 0.15, 5.3, H + 0.02, 'concreto', TECHO);
  techo(6.5, 12.8, 1.45, 5.3, H + 0.02, 'concreto', TECHO);
  techo(0.1, 13.7, 5.3, 17.95, H + 0.02, 'concreto', TECHO);
  techo(1.8, 12.65, 17.95, 21.85, H + 0.02, 'concreto', TECHO);
  const pretil = (x0, x1, z0, z1) => {
    caja(x0, x1, H, HP, z0, z1, 'ladrillo', LAD);
    caja(x0, x1, HP, HP + 0.08, z0, z1, 'concreto', CONC);
  };
  pretil(2.0, 6.5, 0.15, 0.35);
  pretil(2.0, 2.2, 0.35, 5.3);
  pretil(12.6, 12.8, 1.5, 5.3);
  pretil(0.1, 2.2, 5.3, 5.5);
  pretil(12.6, 13.7, 5.3, 5.5);
  pretil(0.1, 0.3, 5.5, 17.75);
  pretil(13.5, 13.7, 5.5, 17.75);
  pretil(0.1, 2.0, 17.75, 17.95);
  pretil(12.45, 13.7, 17.75, 17.95);
  pretil(1.8, 2.0, 17.95, 22.95);
  pretil(12.45, 12.65, 17.95, 21.8);

  // Stair / tank penthouse, set back from the street
  caja(5.2, 9.0, H, 15.75, 9.2, 13.6, 'ladrillo', LAD2);
  caja(5.1, 9.1, 15.75, 15.9, 9.1, 13.7, 'concreto', CONC);
  ventana('frente', 6.4, 7.8, 14.7, 15.4, 9.2, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  pano('der', 10.8, 11.7, H, 15.6, 9.02, 'metal', 0x5b5b58);
}
