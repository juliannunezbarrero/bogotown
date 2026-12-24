export const medidas = { ancho: 31, fondo: 12.1, alto: 12.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dbdc, CERCA = 0xcfd2d6, AZUL = 0x3d5488, AZUL2 = 0x34497a,
        LADRILLO = 0x85594b, OSCURO = 0x23282e, GRIS = 0x8d8f90, MARCO = 0x3a3f45;

  // ---------- Main volumes ----------
  // front hall (left two thirds), set back behind its piers
  caja(0.1, 20, 0, 5.9, 1.3, 7, 'concreto', BLANCO);
  // upper band bridging the hall and the recessed yard on the right
  caja(0.1, 30.9, 5.9, 8.2, 0.9, 7, 'liso', BLANCO);
  // rear body
  caja(0.1, 30.9, 0, 8.2, 7, 12, 'concreto', BLANCO);
  // raised brick volume at the back
  caja(5, 30.9, 8.2, 11, 7.3, 12, 'ladrillo', LADRILLO);
  caja(4.92, 30.98, 11, 11.18, 7.22, 12.08, 'concreto', 0x9a8d85);
  techo(5.2, 30.7, 7.5, 11.8, 11.2, 'concreto', 0x77736f);

  // ---------- Piers, lintel and large openings ----------
  const vanos = [[0.9, 6], [7.4, 12.6], [14, 18.6]];
  const pilares = [[0.1, 0.9], [6, 7.4], [12.6, 14], [18.6, 20]];
  for (const [a, b] of pilares) caja(a, b, 0, 5.25, 0.9, 1.3, 'concreto', BLANCO);
  caja(0.1, 20, 5.25, 5.9, 0.9, 1.3, 'concreto', BLANCO);
  vanos.forEach(([a, b], i) => {
    caja(a, b, 0, 0.5, 1.0, 1.3, 'concreto', 0xb9bbbc);
    ventana('frente', a, b, 0.5, 5.25, 1.3, {
      vidrio: OSCURO, marco: MARCO, grosor: 0.1, saliente: 0.08, nx: 4, ny: 3
    });
    if (i === 2) {
      // security bars on the third opening
      for (let k = 1; k < 16; k++) {
        const x = a + (b - a) * k / 16;
        caja(x - 0.025, x + 0.025, 0.5, 5.25, 1.08, 1.13, 'metal', 0x4b5057);
      }
      for (const y of [1.6, 2.8, 4.0, 4.7])
        caja(a, b, y, y + 0.05, 1.07, 1.13, 'metal', 0x4b5057);
    }
  });

  // ---------- Blue corrugated fascia ----------
  caja(0, 31, 5.9, 8.6, 0.6, 0.9, 'metal', AZUL);
  const n = 70;
  for (let i = 0; i < n; i++) {
    const x = 0.1 + i * (30.6 / (n - 1));
    caja(x, x + 0.2, 5.93, 8.55, 0.53, 0.6, 'metal', i % 7 === 3 ? 0x4b6294 : AZUL2);
  }
  caja(0, 31, 8.52, 8.62, 0.5, 0.92, 'metal', 0x53688f);
  caja(0, 31, 5.86, 5.95, 0.5, 0.92, 'metal', 0x2d3c62);
  // side returns of the fascia
  caja(0, 0.1, 5.9, 8.6, 0.9, 7, 'metal', AZUL);
  caja(30.9, 31, 5.9, 8.6, 0.9, 7, 'metal', AZUL);
  for (let i = 0; i < 13; i++) {
    const z = 1.05 + i * 0.46;
    pano('izq', z, z + 0.18, 5.95, 8.55, -0.01 + 0.005, 'metal', AZUL2);
  }

  // ---------- Side wall of the hall, facing the yard ----------
  for (const z of [2.3, 4.7])
    ventana('der', z, z + 1.5, 4.1, 5.1, 20, {
      vidrio: 0x59636b, marco: 0xb5b8ba, nx: 3, ny: 1
    });
  caja(20, 20.08, 3.55, 3.7, 1.3, 7, 'concreto', 0xb4b6b7);

  // ---------- Recessed wall at the back of the yard ----------
  rejilla(20.5, 30.6, 3.9, 5.6, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 7, { vidrio: OSCURO, marco: 0x6b6f72, nx: 3, ny: 1 });
  }, { margenX: 0.15, margenY: 0 });
  caja(20, 30.9, 3.6, 3.78, 6.85, 7, 'concreto', 0xb4b6b7);
  ventana('frente', 21.2, 24, 1, 2.8, 7, { vidrio: OSCURO, marco: 0x6b6f72, nx: 3 });
  caja(26, 28.2, 0, 2.7, 6.93, 7, 'metal', 0x6d747b);
  // yard columns holding the fascia
  caja(25.4, 25.75, 0, 5.9, 0.92, 1.27, 'concreto', BLANCO);
  caja(30.55, 30.9, 0, 5.9, 0.92, 1.27, 'concreto', BLANCO);

  // ---------- White hoarding wall in front ----------
  caja(0, 31, 0, 3.4, 0.05, 0.2, 'liso', CERCA);
  caja(0, 0.15, 0, 3.4, 0.2, 1.3, 'liso', CERCA);
  caja(30.85, 31, 0, 3.4, 0.2, 7, 'liso', CERCA);
  caja(0, 31, 3.4, 3.46, 0.02, 0.23, 'metal', 0xbfc3c7);
  for (let i = 1; i < 13; i++) {
    const x = i * 31 / 13;
    pano('frente', x - 0.02, x + 0.02, 0.05, 3.38, 0.035, 'liso', 0xaeb2b7);
  }
  pano('frente', 0, 31, 0, 0.22, 0.03, 'concreto', 0xa3a5a6);

  // ---------- Roof ----------
  techo(0.2, 30.8, 0.95, 6.95, 8.23, 'concreto', GRIS);
  caja(0.1, 4.9, 8.2, 8.6, 11.8, 12, 'concreto', BLANCO);
  caja(0.1, 0.3, 8.2, 8.6, 7, 11.8, 'concreto', BLANCO);
  for (let i = 0; i < 4; i++) {
    const x = 3 + i * 7;
    caja(x, x + 1.2, 8.2, 8.5, 3.2, 5.2, 'metal', 0xa2a7aa);
  }
  // small antennas on the brick volume
  for (const x of [15.5, 26.5]) {
    caja(x, x + 0.06, 11.15, 12.1, 8, 8.06, 'metal', 0x777b7e);
    caja(x - 0.35, x + 0.41, 11.8, 11.85, 8, 8.06, 'metal', 0x777b7e);
  }

  // ---------- Back facade (inferred) ----------
  rejilla(1, 30, 4.6, 6.2, 6, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 12, { vidrio: 0x39434b, marco: 0x8b8f92, nx: 3 });
  }, { margenX: 1, margenY: 0 });
  pano('fondo', 13.8, 16.2, 0, 2.8, 12.03, 'metal', 0x6d747b);
}
