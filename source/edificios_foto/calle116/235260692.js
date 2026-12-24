export const medidas = { ancho: 20.0, fondo: 33.5, alto: 17.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe6dcc0, CREMA2 = 0xd9ceb1, CAFE = 0x5b4a41, MARCO = 0x43352d;
  const ALERO = 0x574840, GRIS = 0x8f8b84, OSC = 0x2f2b29;
  const H = 14.95, R = 0.3;          // wall height, depth of the recessed bays
  const DX0 = 10.9, DX1 = 14.4, DY = 3.7; // garage entrance

  // ---------- MASSING ----------
  caja(0, 20, 0, H, 1.4, 13, 'liso', CREMA);
  caja(0, DX0, 0, H, R, 1.4, 'liso', CREMA);
  caja(DX1, 20, 0, H, R, 1.4, 'liso', CREMA);
  caja(DX0, DX1, DY, H, R, 1.4, 'liso', CREMA);
  // projecting bays and central rib
  caja(0, 5.7, 0, H, 0, R, 'liso', CREMA);
  caja(9.9, 10.5, 0, H, 0, R, 'liso', CREMA);
  caja(14.7, 20, 0, H, 0, R, 'liso', CREMA);
  // connecting core and rear block
  caja(6, 14, 0, H, 13, 24, 'liso', CREMA2);
  caja(3.5, 16.5, 0, H, 24, 33.3, 'liso', CREMA2);

  // ---------- BROWN PLINTH ----------
  const zoc = 0.85;
  caja(0, 5.7, 0, zoc, -0.04, 0, 'liso', CAFE);
  caja(5.7, 9.9, 0, zoc, R - 0.04, R, 'liso', CAFE);
  caja(9.9, 10.5, 0, zoc, -0.04, 0, 'liso', CAFE);
  caja(10.5, DX0, 0, zoc, R - 0.04, R, 'liso', CAFE);
  caja(DX1, 14.7, 0, zoc, R - 0.04, R, 'liso', CAFE);
  caja(14.7, 20, 0, zoc, -0.04, 0, 'liso', CAFE);

  // ---------- ROOF ----------
  caja(0, 20, H, 15.05, -0.45, 13, 'liso', 0xb9ab92);
  caja(0, 20, 15.05, 15.35, -0.5, 13, 'liso', ALERO);
  techo(0.2, 19.8, 0, 12.8, 15.37, 'concreto', GRIS);
  caja(6, 14, H, 15.3, 13, 24, 'concreto', GRIS);
  caja(3.5, 16.5, H, 15.3, 24, 33.4, 'concreto', GRIS);
  // stair head and water tank, set back out of street view
  caja(8, 12, 15.3, 16.9, 15, 20, 'liso', CREMA2);
  caja(7.9, 12.1, 16.9, 17.05, 14.9, 20.1, 'concreto', GRIS);
  pano('izq', 16.5, 17.4, 15.3, 16.85, 7.98, 'metal', 0x5a5a58);
  // TV antenna
  caja(7.7, 7.75, 15.35, 17.1, 2, 2.05, 'metal', 0x55585a);
  caja(7.3, 8.15, 16.9, 16.94, 2, 2.05, 'metal', 0x55585a);
  caja(7.4, 8.05, 16.6, 16.64, 2, 2.05, 'metal', 0x55585a);

  // ---------- MAIN FACADE WINDOWS ----------
  const paso = 2.8, techoV = 3.45;   // storey pitch, window head of the ground floor
  const CL = 0xb9c0c0, MD = 0x8b979b, DK = 0x4a5458;
  // glass tones from ground floor to top floor (curtains or dark panes)
  const cols = [
    { a0: 1.0,  a1: 4.8,  h: 1.32, p: 0, div: [0.2, 0.8],  v: [MD, CL, MD, MD, MD] },
    { a0: 6.35, a1: 9.4,  h: 1.62, p: R, div: [0.78],      v: [CL, CL, CL, CL, CL] },
    { a0: 11.0, a1: 14.2, h: 1.65, p: R, div: [0.18],      v: [DK, DK, DK, DK, MD] },
    { a0: 15.6, a1: 19.2, h: 1.32, p: 0, div: [0.19, 0.8], v: [CL, MD, CL, DK, MD] }
  ];
  for (let c = 0; c < 4; c++) {
    const q = cols[c];
    for (let f = (c === 2 ? 1 : 0); f < 5; f++) {
      const y1 = techoV + f * paso, y0 = y1 - q.h, w = q.a1 - q.a0;
      ventana('frente', q.a0, q.a1, y0, y1, q.p, { vidrio: q.v[f], marco: MARCO, grosor: 0.08, saliente: 0.06 });
      const div = (c === 2 && f === 4) ? [0.84] : q.div;
      for (const d of div) {
        const x = q.a0 + w * d;
        caja(x - 0.04, x + 0.04, y0 + 0.04, y1 - 0.04, q.p - 0.055, q.p, 'liso', MARCO);
      }
      // projecting sill
      caja(q.a0 - 0.12, q.a1 + 0.12, y0 - 0.12, y0, q.p - 0.16, q.p, 'liso', CAFE);
      // horizontal blinds seen on some windows
      if ((c === 3 && f === 2) || (c === 1 && f === 2)) {
        const b0 = q.a0 + w * (c === 3 ? 0.21 : 0.03), b1 = q.a0 + w * (c === 3 ? 0.78 : 0.76);
        for (let k = 1; k < 6; k++) {
          const y = y0 + 0.06 + k * (q.h - 0.12) / 6;
          pano('frente', b0, b1, y - 0.045, y + 0.045, q.p - 0.03, 'liso', 0xd9dad5);
        }
      }
    }
  }

  // diamond security grilles on the first upper floor
  const reja = (x0, x1, y0, y1, z) => {
    const n = 4, dy = (y1 - y0) / n, t = 0.03;
    for (let k = 0; k < n; k++) {
      const a = y0 + k * dy, b = a + dy;
      cuad([x0, a, z], [x1, b - t, z], [x1, b, z], [x0, a + t, z], 'metal', 0x8d8579);
      cuad([x0, b - t, z], [x1, a, z], [x1, a + t, z], [x0, b, z], 'metal', 0x8d8579);
    }
  };
  reja(13.55, 14.15, 4.65, 6.2, R - 0.05);
  reja(18.52, 19.15, 4.98, 6.2, -0.05);

  // ---------- GARAGE ENTRANCE ----------
  pano('frente', DX0, DX1, 0, DY, 1.38, 'metal', OSC);
  for (let k = 0; k < 17; k++) {
    const y = 0.12 + k * 0.21;
    caja(DX0, DX1, y, y + 0.05, 1.33, 1.4, 'metal', 0x5b534d);
  }
  for (const x of [DX0, 12.61, DX1 - 0.08]) caja(x, x + 0.08, 0, DY, 1.29, 1.4, 'metal', 0x3b3430);
  // canopy with the address
  caja(10.4, 15.3, 3.75, 4.25, -1.0, R, 'liso', 0x655a50);
  caja(10.35, 15.35, 4.25, 4.32, -1.05, R, 'liso', 0x4c423b);
  aviso('frente', 11.9, 15.0, 3.82, 4.18, -1.02, 'Calle 116 No 47A', { fondo: 0x655a50, tinta: 0xf0ece2 });
  // intercom and wall lamp beside the entrance
  caja(14.95, 15.13, 1.35, 1.7, -0.05, 0, 'metal', 0x9a9a96);
  caja(19.6, 19.78, 3.7, 3.85, -0.22, 0, 'liso', 0xe4e4e0);

  // ---------- REAR AND COURTYARD FACES (inferred) ----------
  const marcoT = { vidrio: MD, marco: MARCO, nx: 3 };
  const chica = { vidrio: MD, marco: MARCO, nx: 2 };
  for (let f = 0; f < 5; f++) {
    const y0 = 2.1 + f * paso, y1 = y0 + 1.3;
    for (const x of [4.4, 8.6, 12.8]) {
      ventana('fondo', x, x + 2.8, y0, y1, 33.3, marcoT);
      caja(x - 0.1, x + 2.9, y0 - 0.12, y0, 33.3, 33.42, 'liso', CAFE);
    }
    // back of the front block
    ventana('fondo', 1.5, 4.5, y0, y1, 13, marcoT);
    ventana('fondo', 15.5, 18.5, y0, y1, 13, marcoT);
    // courtyard walls
    for (const z of [14.6, 19.6]) {
      ventana('izq', z, z + 2.4, y0, y1, 6, chica);
      ventana('der', z, z + 2.4, y0, y1, 14, chica);
    }
    ventana('izq', 27.2, 30, y0, y1, 3.5, chica);
    ventana('der', 27.2, 30, y0, y1, 16.5, chica);
  }
  // rear plinth, reaching the declared depth
  caja(3.5, 16.5, 0, zoc, 33.3, 33.5, 'liso', CAFE);
}
