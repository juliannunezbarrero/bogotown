export const medidas = { ancho: 20.0, fondo: 9.6, alto: 12.7 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9e6, LADRILLO = 0xb5694a, MARCO = 0x2b2b2d, VIDRIO = 0x4a5760;
  const PERSIANA = 0xc3c9cb, REMATE = 0xc9c6bf, ZOCALO = 0x9a968e;
  const X0 = 0.2, X1 = 19.8, ZF = 1.2, ZB = 9.45;
  const PISO = 2.75, N = 4, TECHO = 11.4, ALTO = 11.9;
  const BX0 = 6.2, BX1 = 13.8, BZ = 0.1, BR = 0.35;

  // ---------- main white volume ----------
  caja(X0, X1, 0, TECHO, ZF, ZB, 'liso', BLANCO);
  techo(X0 + 0.15, X1 - 0.15, ZF + 0.15, ZB - 0.15, TECHO + 0.01, 'concreto', 0x8d8b86);

  // parapets
  caja(X0, BX0, TECHO, ALTO, ZF, ZF + 0.15, 'liso', BLANCO);
  caja(BX1, X1, TECHO, ALTO, ZF, ZF + 0.15, 'liso', BLANCO);
  caja(X0, X1, TECHO, ALTO, ZB - 0.15, ZB, 'liso', BLANCO);
  caja(X0, X0 + 0.15, TECHO, ALTO, ZF + 0.15, ZB - 0.15, 'liso', BLANCO);
  caja(X1 - 0.15, X1, TECHO, ALTO, ZF + 0.15, ZB - 0.15, 'liso', BLANCO);
  // parapet flashings
  caja(X0 - 0.03, BX0, ALTO, ALTO + 0.05, ZF - 0.03, ZF + 0.18, 'metal', REMATE);
  caja(BX1, X1 + 0.03, ALTO, ALTO + 0.05, ZF - 0.03, ZF + 0.18, 'metal', REMATE);
  caja(X0 - 0.03, X1 + 0.03, ALTO, ALTO + 0.05, ZB - 0.18, ZB + 0.03, 'metal', REMATE);
  caja(X0 - 0.03, X0 + 0.18, ALTO, ALTO + 0.05, ZF + 0.18, ZB - 0.18, 'metal', REMATE);
  caja(X1 - 0.18, X1 + 0.03, ALTO, ALTO + 0.05, ZF + 0.18, ZB - 0.18, 'metal', REMATE);

  // low plinth on the white wings
  caja(X0, BX0, 0, 0.3, ZF - 0.04, ZF, 'concreto', ZOCALO);
  caja(BX1, X1, 0, 0.3, ZF - 0.04, ZF, 'concreto', ZOCALO);

  // ---------- projecting brick body ----------
  caja(BX0, BX1, 0, TECHO, BR, ZF, 'ladrillo', LADRILLO);
  const PX0 = 9.2, PX1 = 10.4;       // central brick pier
  const by0 = 1.15, bh = 1.97;       // strip window sill and height

  // horizontal brick bands standing proud of the glass
  caja(BX0, BX1, 0, by0, BZ, BR, 'ladrillo', LADRILLO);
  for (let k = 0; k < N; k++) {
    const a = by0 + bh + k * PISO;
    const b = k < N - 1 ? by0 + (k + 1) * PISO : ALTO;
    caja(BX0, BX1, a, b, BZ, BR, 'ladrillo', LADRILLO);
  }
  // pier segments and corner windows
  for (let k = 0; k < N; k++) {
    const y0 = by0 + k * PISO, y1 = y0 + bh;
    caja(PX0, PX1, y0, y1, BZ, BR, 'ladrillo', LADRILLO);
    ventana('frente', BX0 + 0.02, PX0, y0, y1, BR,
      {vidrio: k < 2 ? PERSIANA : VIDRIO, marco: MARCO, nx: 3, grosor: 0.07});
    ventana('frente', PX1, BX1 - 0.02, y0, y1, BR,
      {vidrio: VIDRIO, marco: MARCO, nx: 3, grosor: 0.07});
    ventana('izq', BR + 0.03, ZF - 0.12, y0, y1, BX0,
      {vidrio: VIDRIO, marco: MARCO, saliente: 0.04});
    ventana('der', BR + 0.03, ZF - 0.12, y0, y1, BX1,
      {vidrio: VIDRIO, marco: MARCO, saliente: 0.04});
    // thin concrete sills
    caja(BX0, PX0, y0, y0 + 0.04, BZ - 0.03, BR, 'concreto', 0xb9a598);
    caja(PX1, BX1, y0, y0 + 0.04, BZ - 0.03, BR, 'concreto', 0xb9a598);
  }
  // brick parapet returns and coping
  caja(BX0, BX0 + 0.15, TECHO, ALTO, BR, ZF + 0.15, 'ladrillo', LADRILLO);
  caja(BX1 - 0.15, BX1, TECHO, ALTO, BR, ZF + 0.15, 'ladrillo', LADRILLO);
  techo(BX0 + 0.15, BX1 - 0.15, BR, ZF + 0.15, TECHO + 0.015, 'concreto', 0x8d8b86);
  caja(BX0 - 0.03, BX1 + 0.03, ALTO, ALTO + 0.06, BZ - 0.03, BR + 0.03, 'ladrillo', 0xa55d41);
  caja(BX0 - 0.03, BX0 + 0.18, ALTO, ALTO + 0.06, BR + 0.03, ZF + 0.18, 'ladrillo', 0xa55d41);
  caja(BX1 - 0.18, BX1 + 0.03, ALTO, ALTO + 0.06, BR + 0.03, ZF + 0.18, 'ladrillo', 0xa55d41);

  // ---------- punched windows of the white wings ----------
  const wy0 = 1.4, wh = 1.6;
  const cols = [[1.2, 2.6], [3.9, 5.3], [14.75, 16.3], [17.7, 19.15]];
  for (let k = 0; k < N; k++) {
    const y0 = wy0 + k * PISO, y1 = y0 + wh;
    cols.forEach((c, i) => {
      const clara = (k === 0 && i < 2) || (k === 1 && i > 0);
      ventana('frente', c[0], c[1], y0, y1, ZF,
        {vidrio: clara ? PERSIANA : VIDRIO, marco: MARCO, nx: 2, grosor: 0.08});
      caja(c[0] - 0.05, c[1] + 0.05, y0 - 0.06, y0, ZF - 0.09, ZF, 'concreto', 0xcfcdc8);
      // security bars on the ground floor
      if (k === 0) {
        for (let b = 1; b < 7; b++) {
          const y = y0 + b * wh / 7;
          caja(c[0], c[1], y - 0.012, y + 0.012, ZF - 0.09, ZF, 'metal', i < 2 ? 0xe2e2e0 : 0x3a3a3c);
        }
      }
    });
  }

  // ---------- sides: blank white wall, brick body with windows at the rear ----------
  const SZ0 = 6.5;
  caja(X1, X1 + 0.1, 0, ALTO, SZ0, ZB, 'ladrillo', LADRILLO);
  caja(X0 - 0.1, X0, 0, ALTO, SZ0, ZB, 'ladrillo', LADRILLO);
  for (let k = 0; k < N; k++) {
    const y0 = wy0 + k * PISO, y1 = y0 + wh;
    ventana('der', SZ0 + 0.6, ZB - 0.6, y0, y1, X1 + 0.1,
      {vidrio: VIDRIO, marco: MARCO, nx: 2, saliente: 0.05});
    ventana('izq', SZ0 + 0.6, ZB - 0.6, y0, y1, X0 - 0.1,
      {vidrio: VIDRIO, marco: MARCO, nx: 2, saliente: 0.05});
  }

  // ---------- back (inferred): same rhythm, brick stair bay and entrance ----------
  caja(8.4, 11.6, 0, ALTO, ZB, ZB + 0.08, 'ladrillo', LADRILLO);
  const colsB = [[1.2, 2.8], [4.6, 6.8], [13.2, 15.4], [17.2, 18.8]];
  for (let k = 0; k < N; k++) {
    const y0 = wy0 + k * PISO, y1 = y0 + wh;
    colsB.forEach(c => ventana('fondo', c[0], c[1], y0, y1, ZB,
      {vidrio: VIDRIO, marco: MARCO, nx: 2}));
    if (k > 0) {
      ventana('fondo', 9.2, 10.8, y0 - 0.2, y1, ZB + 0.08,
        {vidrio: VIDRIO, marco: MARCO, nx: 2, saliente: 0.05});
    }
  }
  ventana('fondo', 9.0, 11.0, 0.05, 2.5, ZB + 0.08,
    {vidrio: VIDRIO, marco: MARCO, nx: 2, saliente: 0.05});

  // ---------- roof: low stair and tank housing, set back ----------
  caja(8.6, 11.4, TECHO, 12.6, 5.6, 8.4, 'liso', 0xd9d8d3);
  caja(8.5, 11.5, 12.6, 12.7, 5.5, 8.5, 'concreto', 0xa5a29b);
  pano('frente', 9.5, 10.4, TECHO + 0.02, 12.5, 5.58, 'metal', 0x6d7072);
}
