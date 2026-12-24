export const medidas = { ancho: 77.5, fondo: 40.7, alto: 37.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694f, BR2 = 0x98593f, BR3 = 0xb27457;
  const AZUL = 0x4a5f80, GRIS = 0xaeb6bd, OSC = 0x2b2e31;
  const GL = 0x3d4a52, GL2 = 0x4d5b63, MAR = 0x2a2d30;
  const X0 = 0.6, X1 = 47.3, Z0 = 0.5, Z1 = 40.0;
  const YB = 6.2, PISOS = 8, HP = 3.25, YT = YB + PISOS * HP; // 32.2
  const YR = 33.4;

  // ---------- Massing ----------
  caja(3.5, X1, 0, 3.4, 3.5, Z1, 'ladrillo', BR2);        // recessed ground floor
  caja(X0, X1, 3.4, 4.3, Z0, Z1, 'ladrillo', BR);         // lower brick band
  caja(1.2, X1, 4.3, 4.9, 1.1, Z1, 'vidrio', OSC);        // dark recessed strip
  caja(X0, X1, 4.9, YB, Z0, Z1, 'ladrillo', BR);          // upper brick band
  caja(1.1, X1, YB, YT, 1.0, Z1, 'ladrillo', BR2);        // office tower core
  caja(X0, X1, YT, YR, Z0, Z1, 'ladrillo', BR);           // top brick band

  // ---------- Left facade: 10 vertical glazed bays between brick fins ----------
  const PZ = 3.88, F = 0.7;
  for (let i = 0; i <= 10; i++) {
    const z = Z0 + i * PZ;
    caja(X0, 1.1, YB, YT, z, z + F, 'ladrillo', BR3);
    caja(X0, 1.4, 0, 3.4, z, z + F, 'ladrillo', BR);
    if (i < 10) {
      for (let j = 0; j < PISOS; j++) {
        const y = YB + j * HP;
        ventana('izq', z + F, z + PZ, y, y + HP, 1.1,
          { vidrio: (i + j) % 3 === 0 ? GL2 : GL, marco: MAR, grosor: 0.06, nx: 2, ny: 2 });
      }
    }
  }
  // Ground floor glazing behind the arcade
  for (let i = 1; i < 10; i++) {
    const z = Z0 + i * PZ;
    ventana('izq', z + F, z + PZ, 0.5, 3.1, 3.5, { vidrio: 0x34393c, marco: MAR, nx: 2 });
  }

  // ---------- Main facade ----------
  caja(X0, 1.5, YB, YT, Z0, 1.0, 'ladrillo', BR3);        // corner pier
  caja(4.5, 10, YB, YT, Z0, 1.0, 'ladrillo', BR);         // blank brick shaft
  for (let j = 0; j < PISOS; j++) {
    const y = YB + j * HP;
    ventana('frente', 1.5, 4.5, y, y + HP, 1.0,
      { vidrio: j % 3 === 1 ? GL2 : GL, marco: MAR, grosor: 0.06, nx: 2, ny: 2 });
  }
  const PX = (X1 - 10) / 9;
  for (let i = 0; i < 9; i++) {
    const a = 10 + i * PX, b = a + PX - F;
    caja(b, b + F, YB, YT, Z0, 1.0, 'ladrillo', BR3);
    caja(b, b + F, 0, 3.4, Z0, 1.3, 'ladrillo', BR);
    for (let j = 0; j < PISOS; j++) {
      const y = YB + j * HP;
      ventana('frente', a, b, y, y + HP, 1.0,
        { vidrio: (i + 2 * j) % 4 === 0 ? GL2 : GL, marco: MAR, grosor: 0.06, ny: 2 });
    }
    ventana('frente', a, b, 0.4, 3.1, 3.5, { vidrio: 0x34393c, marco: MAR, nx: 2 });
  }

  // Entrance: steps, columns and projecting brick balconies
  for (let s = 0; s < 4; s++) {
    caja(1.5, 9.3, s * 0.15, (s + 1) * 0.15, -1.2 + s * 0.35, 3.5, 'concreto', 0xa5745f);
  }
  ventana('frente', 3.9, 8.9, 0.6, 3.2, 3.5, { vidrio: 0x30373b, marco: 0x4a4038, nx: 4 });
  for (const x of [4.2, 6.7, 9.3]) {
    caja(x, x + 0.7, 0, 3.4, Z0, 1.2, 'ladrillo', BR);
  }
  caja(X0, 10, 3.4, 4.7, -1.2, Z0, 'ladrillo', BR3);
  caja(X0, 10, 3.25, 3.4, -1.0, Z0, 'concreto', 0xb99a86);
  caja(1.3, 5.2, 5.1, 6.5, -0.7, Z0, 'ladrillo', BR3);
  baranda('frente', X0, 10, 4.7, -1.1, { alto: 0.5, color: 0x55585a, cada: 1.2 });

  // ---------- Back facade ----------
  rejilla(2, 46, YB, YT, 5, PISOS, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1, { vidrio: GL, marco: MAR });
  }, { margenX: 0.8, margenY: 0.7 });
  rejilla(2, 46, 0, 3.4, 5, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) pano('fondo', 21, 27, 0, 3, Z1 + 0.04, 'metal', 0x6d7275);
    else if (a0 > 3.6) ventana('fondo', a0, a1, 1.2, 2.8, Z1, { vidrio: GL, marco: MAR });
  }, { margenX: 1.6, margenY: 0.5 });

  // ---------- Right facade ----------
  rejilla(2, 39, YB, YT, 4, PISOS, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, X1, { vidrio: GL, marco: MAR });
  }, { margenX: 2, margenY: 0.75 });

  // ---------- Blue crown with the sign ----------
  caja(0.1, 1.5, YR, 35.7, 0.1 + 0.4, 40.0, 'metal', AZUL);
  caja(0.1, 1.5, YR - 0.25, YR, 0.5, 40.0, 'metal', 0x39475c);
  caja(0.1, 4.5, YR, 35.7, 0.1, 1.5, 'metal', AZUL);
  pano('izq', 9, 28, 33.55, 35.55, 0.07, 'liso', GRIS);
  aviso('izq', 10, 27, 33.8, 35.3, 0.04, 'FUNDACIÓN GRUPO SOCIAL', { fondo: GRIS, tinta: 0x24406e });

  // Taller brick shaft beside the glass strip
  caja(4.5, 12, YR, 36.4, Z0, 7, 'ladrillo', BR);
  caja(4.4, 12.1, 36.4, 36.6, 0.4, 7.1, 'concreto', 0x9b8072);

  // ---------- Roof ----------
  techo(1.5, X1, 1.5, Z1, YR + 0.03, 'concreto', 0x8b8a85);
  caja(12, X1, YR, 34.3, Z0, 0.8, 'ladrillo', BR);
  caja(1.5, X1, YR, 34.3, Z1 - 0.3, Z1, 'ladrillo', BR);
  caja(X1 - 0.3, X1, YR, 34.3, 0.8, Z1 - 0.3, 'ladrillo', BR);
  baranda('frente', 12, X1, 34.3, 0.65, { alto: 0.6, color: 0x777b7e, cada: 3 });
  caja(18, 31, YR, 37.4, 15, 25, 'ladrillo', BR2);
  caja(17.8, 31.2, 37.4, 37.6, 14.8, 25.2, 'concreto', 0x99958d);
  pano('frente', 20, 21.2, YR, 35.6, 14.96, 'metal', 0x5d6265);
  pano('frente', 24, 29, 35, 36.6, 14.96, 'metal', 0x73787b);
  for (let i = 0; i < 4; i++) {
    const x = 34 + (i % 2) * 5, z = 14 + Math.floor(i / 2) * 7;
    caja(x, x + 3, YR, 35.1, z, z + 3.5, 'metal', 0xa3a8aa);
    caja(x + 0.6, x + 2.4, 35.1, 35.35, z + 0.8, z + 2.7, 'metal', 0x505558);
  }

  // ---------- Low rear wing on the lot's side arm ----------
  caja(X1, 77.2, 0, 6.0, 14.6, 22.3, 'ladrillo', BR2);
  caja(X1, 77.2, 6.0, 6.2, 14.5, 22.35, 'concreto', 0xa08c7e);
  techo(X1, 77.1, 14.7, 22.2, 6.23, 'concreto', 0x85847f);
  rejilla(48, 76.8, 0.4, 5.9, 7, 2, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 14.6, { vidrio: GL, marco: MAR });
    ventana('fondo', a0, a1, y0, y1, 22.3, { vidrio: GL, marco: MAR });
  }, { margenX: 0.6, margenY: 0.5 });
  ventana('der', 16.5, 20.5, 3.6, 5.2, 77.2, { vidrio: GL, marco: MAR, nx: 2 });
  pano('der', 16.8, 20.2, 0, 2.7, 77.24, 'metal', 0x6d7275);
}
