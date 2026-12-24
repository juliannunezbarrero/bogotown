export const medidas = { ancho: 16.6, fondo: 21.8, alto: 14.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xbd9f70, CAFE = 0x65503f, BLANCO = 0xdcdad6, JUNTA = 0xbcbab6;
  const GRIS = 0x86806f, LOSA = 0xc9c7c2, TECHO = 0x8b8983, COPING = 0xa88862;
  const VID = 0x7d909a, MARCO = 0xc4c8c9, OSC = 0x4b4f50;
  const op = { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05 };
  const con = (o) => Object.assign({}, op, o);
  const Y = (k) => 1.4 + 2.6 * k;   // window sill of storey k
  const H = 1.4;                    // window height

  // ---------- MASSING ----------
  const vol = (x0, x1, y1, z0, z1, mat, col) => {
    caja(x0, x1, 0, y1, z0, z1, mat, col);
    techo(x0 + 0.2, x1 - 0.2, z0 + 0.2, z1 - 0.2, y1 + 0.015, 'concreto', TECHO);
  };
  vol(3.2, 14.9, 13.8, 1.75, 20.4, 'ladrillo', BEIGE);      // core
  vol(3.2, 9.3, 14.2, 0.3, 4.5, 'ladrillo', BEIGE);         // front beige volume
  vol(9.3, 14.9, 14.4, 1.75, 4.0, 'ladrillo', CAFE);        // dark brick volume
  vol(3.4, 13.8, 13.8, 20.4, 21.65, 'ladrillo', BEIGE);     // back projection
  vol(14.9, 16.35, 13.8, 15.85, 20.4, 'ladrillo', BEIGE);   // right rear wing
  vol(0.4, 1.4, 14.1, 1.65, 2.9, 'ladrillo', CAFE);         // corner pier
  vol(1.4, 3.2, 14.0, 1.9, 2.9, 'liso', BLANCO);            // white recessed wall
  vol(0.5, 3.2, 14.1, 2.9, 6.6, 'ladrillo', BEIGE);         // left bay A
  vol(1.7, 3.2, 13.6, 6.6, 8.4, 'liso', LOSA);              // balcony recess
  vol(0.6, 3.2, 13.9, 8.4, 13.2, 'ladrillo', BEIGE);        // left bay B
  vol(1.7, 3.2, 13.6, 13.2, 14.8, 'liso', LOSA);            // second recess
  vol(0.5, 3.2, 14.1, 14.8, 20.4, 'ladrillo', BEIGE);       // left bay C

  // ---------- OBLIQUE DARK BRICK FRONT ----------
  const A = [9.3, 0.1], B = [12.9, 0.9], C = [14.9, 1.75], T = 14.4;
  const muro = (p, q) => cuad([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], T, q[1]], [p[0], T, p[1]], 'ladrillo', CAFE);
  muro(A, B);
  muro(B, C);
  muro([9.3, 1.75], A);
  cuad([A[0], T, A[1]], [B[0], T, B[1]], [C[0], T, C[1]], [9.3, T, 1.75], 'concreto', TECHO);
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L;
  const obl = (s0, s1, y0, y1, d, mat, col) => {
    const P = (s, y) => [A[0] + ux * s + uz * d, y, A[1] + uz * s - ux * d];
    cuad(P(s0, y0), P(s1, y0), P(s1, y1), P(s0, y1), mat, col);
  };
  const S0 = 1.65, S1 = 3.05;
  obl(S0, S1, 0, Y(4) + H, 0.02, 'ladrillo', BEIGE);
  for (let k = 0; k < 5; k++) {
    const y0 = Y(k), y1 = y0 + H, g = 0.05;
    obl(S0, S1, y0, y1, 0.04, 'vidrio', VID);
    obl(S0, S1, y0, y0 + g, 0.065, 'metal', MARCO);
    obl(S0, S1, y1 - g, y1, 0.065, 'metal', MARCO);
    obl(S0, S0 + g, y0, y1, 0.065, 'metal', MARCO);
    obl(S1 - g, S1, y0, y1, 0.065, 'metal', MARCO);
    const m = S0 + (S1 - S0) * 0.64;
    obl(m - g / 2, m + g / 2, y0, y1, 0.065, 'metal', MARCO);
    if (k === 4) for (let i = 1; i < 6; i++)               // blinds on the top floor
      obl(S0 + g, S1 - g, y1 - i * 0.12, y1 - i * 0.12 + 0.05, 0.05, 'liso', 0xb9bcbd);
  }

  // ---------- BEIGE FRONT: narrow windows, corner windows, white boxes ----------
  for (let k = 1; k < 5; k++) {
    const y0 = Y(k), y1 = y0 + H;
    ventana('frente', 7.0, 7.55, y0, y1, 0.3, con({ ny: k === 3 ? 2 : 1 }));
    ventana('frente', 3.22, 4.15, y0, y1, 0.3, con({ nx: 2 }));
    ventana('izq', 0.32, 1.85, y0, y1, 3.2, con({ nx: 2 }));
    caja(3.05, 4.7, y0 - 1.25, y0, 0.12, 1.92, 'liso', BLANCO);
  }
  // blind garden wall covering the ground floor
  caja(3.2, 9.3, 0, 2.5, 0.06, 0.3, 'ladrillo', BEIGE);
  caja(3.2, 9.3, 2.5, 2.65, 0.02, 0.3, 'ladrillo', COPING);

  // white recessed wall: floor bands and panel joints
  for (let k = 0; k < 5; k++) {
    const b = 2.35 + 2.6 * k;
    if (k < 4) caja(1.4, 3.2, b, b + 0.28, 1.76, 1.9, 'liso', BLANCO);
    for (let j = 1; j < 5; j++) {
      const yj = b - 2.32 + j * 0.46;
      pano('frente', 1.4, 3.2, yj, yj + 0.025, 1.885, 'liso', JUNTA);
    }
  }

  // ---------- CORNICES ----------
  caja(2.9, 9.3, 13.2, 13.75, 0.0, 0.3, 'concreto', GRIS);
  caja(2.9, 3.2, 13.2, 13.75, 0.3, 1.9, 'concreto', GRIS);
  caja(1.4, 3.2, 13.2, 13.6, 1.68, 1.9, 'concreto', GRIS);
  caja(0.02, 1.7, 13.2, 13.65, 1.42, 1.65, 'concreto', GRIS);
  caja(0.02, 0.5, 13.2, 13.65, 1.65, 6.75, 'concreto', GRIS);
  caja(0.02, 0.5, 13.2, 13.65, 14.65, 20.5, 'concreto', GRIS);

  // ---------- LEFT FACADE ----------
  // brown brick edges and parapets on the corniced bays
  caja(0.4, 0.5, 0, 13.2, 6.2, 6.6, 'ladrillo', CAFE);
  caja(0.4, 0.5, 13.65, 14.1, 2.9, 6.6, 'ladrillo', CAFE);
  caja(0.4, 0.5, 0, 13.2, 14.8, 15.3, 'ladrillo', CAFE);
  caja(0.4, 0.5, 0, 13.2, 19.2, 20.4, 'ladrillo', CAFE);
  caja(0.4, 0.5, 13.65, 14.1, 14.8, 20.4, 'ladrillo', CAFE);
  for (let k = 0; k < 5; k++) {
    const y0 = Y(k), y1 = y0 + H;
    ventana('izq', 3.0, 4.5, y0, y1, 0.5, con({ nx: 2 }));
    ventana('izq', 4.6, 6.1, y0, y1, 0.5, con({ nx: 2 }));
    ventana('izq', 8.8, 10.3, y0, y1, 0.6, con({ nx: 2 }));
    ventana('izq', 11.2, 12.8, y0, y1, 0.6, con({ nx: 2 }));
    ventana('izq', 15.5, 17.1, y0, y1, 0.5, con({ nx: 2 }));
    ventana('izq', 17.4, 19.0, y0, y1, 0.5, con({ nx: 2 }));
    // recessed balconies
    const f = 0.12 + 2.6 * k;
    [[6.6, 8.4], [13.2, 14.8]].forEach(([a, b]) => {
      ventana('izq', a + 0.2, b - 0.2, f, f + 2.15, 1.7, con({ nx: 2, marco: OSC }));
      if (k > 0) {
        caja(0.7, 1.7, f - 0.2, f, a, b, 'concreto', LOSA);
        baranda('izq', a, b, f, 0.75, { alto: 1.0, color: OSC, cada: 0.15 });
      }
    });
  }

  // ---------- RIGHT FACADE ----------
  for (let k = 0; k < 5; k++) {
    const y0 = Y(k), y1 = y0 + H;
    ventana('der', 4.5, 6.1, y0, y1, 14.9, con({ nx: 2 }));
    ventana('der', 8.0, 9.6, y0, y1, 14.9, con({ nx: 2 }));
    ventana('der', 11.0, 11.6, y0, y1, 14.9, op);
    ventana('der', 13.2, 14.8, y0, y1, 14.9, con({ nx: 2 }));
    ventana('der', 17.2, 19.0, y0, y1, 16.35, con({ nx: 2 }));
    if (k > 0) caja(14.9, 15.03, y0 - 1.25, y0, 4.3, 6.3, 'liso', BLANCO);
  }
  caja(14.9, 15.1, 13.2, 13.6, 4.0, 15.55, 'concreto', GRIS);

  // ---------- BACK FACADE ----------
  for (let k = 0; k < 5; k++) {
    const y0 = Y(k), y1 = y0 + H;
    rejilla(3.8, 13.4, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 21.65, con({ nx: 2 }));
    }, { margenX: 0.45, margenY: 0 });
    ventana('fondo', 1.3, 2.5, y0, y1, 20.4, con({ nx: 2 }));
    ventana('fondo', 14.6, 15.7, y0, y1, 20.4, con({ nx: 2 }));
  }
  caja(3.4, 13.8, 13.2, 13.6, 21.65, 21.78, 'concreto', GRIS);
}
