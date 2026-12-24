export const medidas = { ancho: 19.9, fondo: 18.2, alto: 15.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e3e0, BLANCO2 = 0xd3d2ce, PIZARRA = 0x55606a, ALFEIZAR = 0x4c5158;
  const LADRILLO = 0xa3613f, MARCO = 0x2e3032, GRIS = 0x9b9c9a;
  const CORTINA = 0xb4b6b3, OSCURO = 0x6b747a;
  const R = 0.35;        // window recess
  const FB = 12.5;       // back plane of the main body
  const XR = 19.8;
  const TOP = 13.2;

  // ---------- Main massing, with the entrance recess carved out ----------
  caja(0, XR, 2.9, TOP, R, FB, 'liso', BLANCO);
  caja(0, 9.85, 0, 2.9, R, FB, 'liso', BLANCO);
  caja(13.95, XR, 0, 2.9, R, FB, 'liso', BLANCO);
  caja(9.85, 13.95, 0, 2.9, 3, FB, 'liso', BLANCO2);

  // ---------- Rear wing (stair core) ----------
  caja(10.5, 12.8, 0, TOP, FB, 15.1, 'liso', BLANCO2);
  caja(8.6, 12.8, 0, TOP, 15.1, 18.1, 'liso', BLANCO2);
  caja(10.5, 12.8, TOP, 15.1, 11, 15.1, 'liso', BLANCO2);
  caja(10.4, 12.9, 15.1, 15.2, 10.9, 15.1, 'concreto', GRIS);
  techo(8.6, 12.8, 15.1, 18.1, TOP + 0.02, 'concreto', GRIS);

  // ---------- Front wall layer: vertical strips between openings ----------
  const cols = [[2.05, 4.65], [5.55, 9.55], [9.85, 13.95], [14.85, 17.75]];
  const tiras = [[0, 2.05], [4.65, 5.55], [9.55, 9.85], [13.95, 14.85], [17.75, XR]];
  for (const [a, b] of tiras) caja(a, b, 0, TOP, 0, R, 'liso', BLANCO);

  // ---------- Openings, spandrels, sills and windows ----------
  const S0 = 1.1, PISO = 2.6, HV = 1.65;
  // side pane widths [left, right] for each column
  const lados = [[0.42, 0.42], [0.45, 0.5], [0.45, 0.5], [0.45, 0.7]];
  for (let c = 0; c < 4; c++) {
    const [a, b] = cols[c];
    for (let i = 0; i < 5; i++) {
      if (c === 2 && i === 0) continue;
      const s = S0 + i * PISO, t = s + HV;
      const abajo = i === 0 ? 0 : (c === 2 && i === 1 ? 2.9 : s - PISO + HV);
      caja(a, b, abajo, s, 0, R, 'liso', BLANCO);
      caja(a - 0.06, b + 0.06, s - 0.1, s + 0.02, -0.08, R, 'liso', ALFEIZAR);
      const tt = i === 4 ? 13.15 : t;
      const [l, r] = lados[c];
      const claro = (c * 3 + i * 2) % 7 === 5 ? OSCURO : CORTINA;
      const o = { marco: MARCO, grosor: 0.05, saliente: 0.06 };
      ventana('frente', a, a + l, s + 0.02, tt, R, { ...o, vidrio: 0x858c8f });
      ventana('frente', a + l, b - r, s + 0.02, tt, R, { ...o, vidrio: claro });
      ventana('frente', b - r, b, s + 0.02, tt, R, { ...o, vidrio: 0x858c8f, nx: c === 3 ? 2 : 1 });
      if (i === 0 && c < 2) {
        baranda('frente', a, b, s + 0.02, 0.2, { alto: HV - 0.04, color: 0xd9d9d5, cada: 0.2 });
      }
    }
  }
  // dark plinth
  caja(0.4, 9.85, 0, 0.25, -0.05, 0, 'concreto', 0x8a8984);
  caja(13.95, 19.4, 0, 0.25, -0.05, 0, 'concreto', 0x8a8984);

  // ---------- Entrance: slate canopy, recessed hall, signs ----------
  caja(9.3, 14.6, 2.72, 3.2, -0.9, 0, 'liso', PIZARRA);
  aviso('frente', 9.5, 11.5, 2.78, 3.14, -0.92, 'ALMA II', { fondo: PIZARRA, tinta: 0x1f2428 });
  aviso('frente', 14.02, 14.78, 2.05, 2.6, -0.02, 'AV 116 53-60', { fondo: BLANCO, tinta: 0x2a2c2e });
  caja(9.85, 11, 0, 2.9, 0.5, 3, 'liso', BLANCO2);
  ventana('frente', 11.2, 13.75, 0.05, 2.5, 3, { vidrio: 0x4d565b, marco: MARCO, nx: 3 });

  // ---------- Projecting brick blades at both ends ----------
  caja(0, 0.4, 0, 14.05, -0.9, 0.6, 'ladrillo', LADRILLO);
  caja(19.4, XR, 0, 14.05, -0.9, 0.6, 'ladrillo', LADRILLO);
  caja(0, 0.45, 14.05, 14.13, -0.95, 0.65, 'concreto', 0x6d6964);
  caja(19.35, XR, 14.05, 14.13, -0.95, 0.65, 'concreto', 0x6d6964);

  // ---------- Slate roof fascia, roof and parapets ----------
  caja(0.4, 19.4, 13.15, 13.8, -0.5, 0.5, 'liso', PIZARRA);
  caja(0.4, 19.4, 13.8, 13.86, -0.55, 0.5, 'metal', 0x6b7680);
  techo(0.2, 19.6, 0.5, FB - 0.2, TOP + 0.02, 'concreto', GRIS);
  caja(0, 0.2, TOP, 13.65, 0.6, FB, 'liso', BLANCO2);
  caja(XR - 0.2, XR, TOP, 13.65, 0.6, FB, 'liso', BLANCO2);
  caja(0.2, 10.5, TOP, 13.65, FB - 0.2, FB, 'liso', BLANCO2);
  caja(12.8, XR - 0.2, TOP, 13.65, FB - 0.2, FB, 'liso', BLANCO2);

  // ---------- Glazed roof terrace, left half ----------
  const vid = { alto: 0.85, color: 0x8d9896, vidrio: 0xa9c0b8 };
  baranda('frente', 0.5, 7.2, 13.86, 0.3, vid);
  caja(7.1, 7.25, TOP, 13.86, 0.3, 5, 'liso', PIZARRA);
  baranda('der', 0.3, 5, 13.86, 7.2, vid);
  for (let i = 0; i < 5; i++) {
    const x = 0.6 + i * 1.6;
    caja(x, x + 0.05, 13.8, 14.75, 0.27, 0.33, 'metal', 0x9aa3a2);
  }

  // ---------- Back facade (inferred) ----------
  const atras = [[1.5, 4.0], [5.2, 8.2], [13.7, 16.0], [16.9, 18.8]];
  for (const [a, b] of atras) {
    for (let i = 0; i < 5; i++) {
      const s = S0 + i * PISO;
      ventana('fondo', a, b, s, s + 1.45, FB, { vidrio: 0x8f979a, marco: MARCO, nx: 3 });
      caja(a - 0.05, b + 0.05, s - 0.1, s, FB, FB + 0.08, 'liso', ALFEIZAR);
    }
  }
  for (let i = 0; i < 5; i++) {
    const s = 1.4 + i * PISO;
    ventana('fondo', 9.7, 11.7, s, s + 1.1, 18.1, { vidrio: 0x8f979a, marco: MARCO, nx: 2 });
  }
}
