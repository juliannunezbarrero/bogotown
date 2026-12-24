export const medidas = { ancho: 13.7, fondo: 8.5, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2c30, NEGRO2 = 0x232428, AMAR = 0xc79a3e, BLANCO = 0xd3d2cc;
  const GRIS = 0xa9a8a2, VID = 0x6f8288, VIDOSC = 0x3c484e, MARCO = 0xc4c6c4, AZUL = 0x1f4f8f;
  const X1 = 13.6, F = 0.1, R = 1.3;
  const Y2 = 2.7, Y3 = 5.2, Y4 = 8.1, YB = 11.05, YR = 12.4, YT = 13;

  // ---------- Main volumes ----------
  caja(0, X1, 0, YR, R, 2.7, 'liso', NEGRO);
  caja(0.9, X1, 0, YR, 2.7, 8.5, 'liso', NEGRO);
  caja(0, X1, 0, Y3, F, R, 'liso', BLANCO);
  caja(0, X1, YB, YR, F, R, 'liso', NEGRO);
  // side walls enclosing the balconies
  caja(0, 0.3, Y3, YB, F, R, 'liso', NEGRO);
  caja(13.3, X1, Y3, YB, F, R, 'liso', NEGRO);
  // oblique stretch of the left side
  cuad([0, 0, 2.7], [0.9, 0, 5.6], [0.9, YT, 5.6], [0, YT, 2.7], 'liso', NEGRO);
  cuad([0, YR, 2.7], [0.9, YR, 2.7], [0.9, YR, 5.6], [0.45, YR, 4.15], 'concreto', 0x77777a);
  // black cladding on the lower flanks
  pano('izq', F, R, 0, Y3, -0.01, 'liso', NEGRO);
  pano('der', F, R, 0, Y3, X1 + 0.01, 'liso', NEGRO);

  // ---------- Parapet and roof ----------
  caja(0, X1, YR, YT, F, F + 0.2, 'liso', NEGRO);
  caja(X1 - 0.2, X1, YR, YT, F + 0.2, 8.5, 'liso', NEGRO);
  caja(0, 0.2, YR, YT, F + 0.2, 2.7, 'liso', NEGRO);
  caja(0.9, 1.1, YR, YT, 5.6, 8.5, 'liso', NEGRO);
  caja(1.1, X1 - 0.2, YR, YT, 8.3, 8.5, 'liso', NEGRO);
  techo(0.2, X1 - 0.2, F + 0.2, 2.7, YR + 0.02, 'concreto', 0x77777a);
  techo(1.1, X1 - 0.2, 2.7, 8.3, YR + 0.02, 'concreto', 0x77777a);
  // metal coping
  caja(0, X1, YT, YT + 0.05, F - 0.04, F + 0.22, 'metal', 0x44464a);
  caja(X1 - 0.22, X1 + 0.02, YT, YT + 0.05, F + 0.22, 8.5, 'metal', 0x44464a);

  // set-back rooftop room with a curved light roof
  const cx0 = 4, cx1 = 12.8, cz0 = 3.6, cz1 = 7.9, cy = 13.2;
  caja(cx0, cx1, YR, cy, cz0, cz1, 'liso', 0xb4b5b3);
  const N = 8;
  for (let i = 0; i < N; i++) {
    const za = cz0 + (cz1 - cz0) * i / N, zb = cz0 + (cz1 - cz0) * (i + 1) / N;
    const ya = cy + Math.sin(Math.PI * i / N), yb = cy + Math.sin(Math.PI * (i + 1) / N);
    inclinado(cx0, cx1, ya, za, yb, zb, 'metal', 0xb9bcbc);
    for (const x of [cx0, cx1]) {
      cuad([x, cy - 0.02, za], [x, cy - 0.02, zb], [x, yb, zb], [x, ya, za], 'liso', 0xa7a9a8);
    }
  }
  rejilla(cx0 + 0.3, cx1 - 0.3, 12.55, 13.1, 6, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, cz0, { vidrio: VIDOSC, marco: MARCO, grosor: 0.05 });
  }, { margenX: 0.1, margenY: 0 });

  // ---------- Ochre portal around the facade ----------
  caja(0.05, 1.2, 0, YB, -0.12, F + 0.02, 'liso', AMAR);
  caja(13.0, X1, 0, YB, -0.12, F + 0.02, 'liso', AMAR);
  caja(0.3, 1.2, Y3, YB, F, R, 'liso', AMAR);
  caja(13.0, 13.3, Y3, YB, F, R, 'liso', AMAR);
  // deep black fascia
  caja(0, X1, YB, YT, -0.15, F, 'liso', NEGRO);
  pano('frente', 0.05, 13.55, YB, YB + 0.07, -0.16, 'metal', 0x44464a);

  // ---------- Two balcony storeys ----------
  const bays = [[1.2, 6.5], [7.3, 13.0]];
  for (const [y, top] of [[Y3, Y4], [Y4, YB]]) {
    // recessed wall, slab and central pier
    pano('frente', 1.2, 13.0, y, top, R - 0.01, 'liso', BLANCO);
    caja(1.2, 13.0, y - 0.3, y + 0.06, -0.55, R, 'liso', 0xdad9d3);
    caja(6.5, 7.3, y + 0.06, top - (top === YB ? 0 : 0.3), 0, R, 'liso', BLANCO);
    for (const [a, b] of bays) {
      ventana('frente', a + 0.25, b - 0.25, y + 0.1, top - 0.45, R - 0.01,
        { vidrio: VID, marco: MARCO, grosor: 0.08, nx: 4, ny: 1 });
      pano('frente', a + 0.33, b - 0.33, top - 1.02, top - 0.96, R - 0.08, 'metal', MARCO);
    }
    baranda('frente', 1.25, 12.95, y + 0.06, -0.48, { alto: 1.0, vidrio: 0x9fb2b5, color: 0xc9cccb });
    baranda('izq', -0.46, -0.13, y + 0.06, 1.27, { alto: 1.0, vidrio: 0x9fb2b5, color: 0xc9cccb });
    baranda('der', -0.46, -0.13, y + 0.06, 12.93, { alto: 1.0, vidrio: 0x9fb2b5, color: 0xc9cccb });
  }

  // ---------- Mezzanine ----------
  ventana('frente', 1.35, 6.4, 2.95, 4.75, F, { vidrio: VIDOSC, marco: MARCO, nx: 4, ny: 1 });
  caja(6.5, 7.3, 0, Y3 - 0.3, -0.06, F, 'liso', BLANCO);
  // large yellow-green advertising panel on the right
  caja(7.4, 12.9, 2.95, 4.8, -0.08, F, 'metal', 0x8e8f86);
  aviso('frente', 7.48, 12.82, 3.75, 4.72, -0.09, 'PINTURAS', { fondo: 0xd0bd45, tinta: 0x2d6a55 });
  pano('frente', 7.48, 12.82, 3.03, 3.75, -0.09, 'liso', 0x6f9a78);
  pano('frente', 7.48, 10.1, 3.03, 3.3, -0.1, 'liso', 0xd9d7b0);

  // ---------- Ground floor ----------
  caja(1.2, 13.0, Y2 - 0.12, Y2 + 0.12, -0.2, F, 'liso', GRIS);
  // left shop
  pano('frente', 1.2, 6.5, 0, Y2 - 0.12, F - 0.01, 'liso', 0x73777a);
  caja(1.35, 6.4, 2.05, 2.55, -0.12, F, 'liso', AZUL);
  aviso('frente', 1.4, 6.35, 2.08, 2.52, -0.13, 'AUTOPARTES', { fondo: AZUL, tinta: 0xf2f2f2 });
  ventana('frente', 1.4, 4.7, 0.3, 1.98, F - 0.01, { vidrio: VIDOSC, marco: MARCO, nx: 3, ny: 1 });
  ventana('frente', 4.9, 6.3, 0.03, 1.98, F - 0.01, { vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1 });
  // right shop
  pano('frente', 7.3, 13.0, 0, Y2 - 0.12, F - 0.01, 'liso', 0x5e6367);
  caja(7.4, 12.9, 2.08, 2.55, -0.12, F, 'liso', 0xe4e5e2);
  aviso('frente', 8.9, 12.85, 2.11, 2.52, -0.13, 'REPUESTOS', { fondo: 0xe4e5e2, tinta: 0xb02c26 });
  // tall blue sign beside the entrance
  caja(7.4, 8.7, 0.1, 2.5, -0.15, F, 'liso', AZUL);
  pano('frente', 7.52, 8.58, 1.35, 2.0, -0.16, 'liso', 0xdfe7ee);
  pano('frente', 7.52, 8.58, 0.5, 1.1, -0.16, 'liso', 0x4c8cc4);
  ventana('frente', 8.85, 10.8, 0.03, 2.0, F - 0.01, { vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 10.95, 12.9, 0.35, 2.0, F - 0.01, { vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1 });
  // plinths
  caja(0.05, 1.2, 0, 0.3, -0.15, F, 'concreto', 0x77736a);
  caja(13.0, X1, 0, 0.3, -0.15, F, 'concreto', 0x77736a);

  // ---------- Right flank: blank black wall, faint panel joints ----------
  for (const y of [Y3, Y4, YB]) {
    pano('der', F, 8.5, y - 0.03, y + 0.03, X1 + 0.015, 'liso', NEGRO2);
  }
  // left flank joints
  for (const y of [Y3, Y4, YB]) {
    pano('izq', F, 2.7, y - 0.03, y + 0.03, -0.015, 'liso', NEGRO2);
    pano('izq', 5.6, 8.5, y - 0.03, y + 0.03, 0.885, 'liso', NEGRO2);
  }

  // ---------- Back ----------
  for (const y of [Y2, Y3, Y4]) {
    pano('fondo', 0.9, X1, y - 0.1, y + 0.1, 8.49 + 0.01, 'concreto', 0x55565a);
    rejilla(1.4, 13.1, y + 0.9, y + 2.1, 4, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 8.44, { vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1, saliente: 0.06 });
    }, { margenX: 0.6, margenY: 0 });
  }
}
