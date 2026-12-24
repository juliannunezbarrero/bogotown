export const medidas = { ancho: 22.0, fondo: 15.1, alto: 12.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xcfc6a8, PILAR = 0xd3cbae, OLIVA = 0x8f8a58, CORNISA = 0x9b956c, LABIO = 0x7d7850;
  const MARCO = 0xa3a08a, OSCURO = 0x33363a;
  const CLARO = 0xb9c0c8, MEDIO = 0x828c96, NEGRO = 0x3d4650;
  const H = 2.7, N = 4, TOP = 10.8, ZB = 14.5;

  // ---------- main volumes ----------
  caja(1, 21, H - 0.3, TOP, 0, ZB, 'concreto', MURO);
  // ground floor, leaving the entrance recessed
  caja(1, 9.15, 0, H - 0.3, 0, ZB, 'concreto', MURO);
  caja(12.85, 21, 0, H - 0.3, 0, ZB, 'concreto', MURO);
  caja(9.15, 12.85, 0, H - 0.3, 1.2, ZB, 'concreto', MURO);
  // side wings
  caja(0.4, 1.05, 0, TOP, 3.7, 8.1, 'concreto', MURO);
  caja(20.95, 21.6, 0, TOP, 3.7, 8.1, 'concreto', MURO);

  // wide piers, slightly proud of the facade
  const pilares = [[3.0, 5.4], [16.6, 19.0]];
  for (const [a, b] of pilares) {
    caja(a, b, 0, TOP, -0.13, 0.05, 'concreto', PILAR);
    caja(a, b, 0, TOP, ZB - 0.05, ZB + 0.13, 'concreto', PILAR);
  }

  // ---------- olive slab bands ----------
  for (let k = 1; k < N; k++) {
    const s = k * H;
    caja(0.95, 21.05, s - 0.24, s, -0.05, ZB + 0.05, 'liso', OLIVA);
    for (const [a, b] of pilares) {
      caja(a - 0.02, b + 0.02, s - 0.2, s + 0.02, -0.18, 0, 'liso', OLIVA);
      caja(a - 0.02, b + 0.02, s - 0.2, s + 0.02, ZB, ZB + 0.18, 'liso', OLIVA);
    }
    caja(0.34, 1, s - 0.66, s + 0.02, 3.64, 8.16, 'liso', OLIVA);
    caja(21, 21.66, s - 0.66, s + 0.02, 3.64, 8.16, 'liso', OLIVA);
  }

  // ---------- cornice and flat roof ----------
  caja(0.5, 21.5, TOP - 0.06, 11.08, -0.55, 15.03, 'liso', CORNISA);
  caja(0.43, 21.57, 11.08, 11.2, -0.62, 15.1, 'liso', LABIO);
  caja(0.06, 1, TOP - 0.06, 11.05, 3.4, 8.4, 'liso', CORNISA);
  caja(21, 21.94, TOP - 0.06, 11.05, 3.4, 8.4, 'liso', CORNISA);
  caja(0, 1, 11.05, 11.17, 3.34, 8.46, 'liso', LABIO);
  caja(21, 22, 11.05, 11.17, 3.34, 8.46, 'liso', LABIO);
  caja(0.8, 21.2, 11.2, 11.23, -0.3, 14.8, 'concreto', 0x8b8a82);

  // ---------- window with uneven panes ----------
  // parts: [width fraction, has transom]
  function vent(cara, a0, a1, y0, y1, p, partes, vidrio) {
    let a = a0;
    for (const [f, trav] of partes) {
      const b = a + (a1 - a0) * f;
      ventana(cara, a, b, y0, y1, p, { vidrio, marco: MARCO, grosor: 0.05, saliente: 0.06 });
      if (trav) {
        const yt = y1 - 0.4;
        if (cara === 'frente') caja(a, b, yt, yt + 0.05, p - 0.07, p, 'metal', MARCO);
        else caja(a, b, yt, yt + 0.05, p, p + 0.07, 'metal', MARCO);
      }
      a = b;
    }
  }
  const TRES = [[0.25, true], [0.5, false], [0.25, true]];
  const IZQ = [[0.64, false], [0.36, true]];
  const DER = [[0.32, true], [0.68, false]];
  const CENTRO = [[0.15, true], [0.35, false], [0.35, false], [0.15, true]];

  // glass tone by floor (curtains): corner L, window L, centre, window R, corner R
  const tonos = [
    [CLARO, CLARO, NEGRO, CLARO, CLARO],
    [MEDIO, CLARO, CLARO, CLARO, CLARO],
    [CLARO, NEGRO, CLARO, CLARO, CLARO],
    [MEDIO, NEGRO, NEGRO, MEDIO, NEGRO]
  ];

  for (let k = 0; k < N; k++) {
    const s = (k + 1) * H;
    const y0 = s - 1.9, y1 = s - 0.27;
    const t = tonos[k];

    // main facade
    vent('frente', 1.06, 2.94, y0, y1, 0, IZQ, t[0]);
    vent('frente', 5.45, 7.85, y0, y1, 0, TRES, t[1]);
    vent('frente', 14.15, 16.55, y0, y1, 0, TRES, t[3]);
    vent('frente', 19.06, 20.94, y0, y1, 0, DER, t[4]);
    // short glass returns at the corners
    ventana('izq', 0.05, 0.45, y0, y1, 1, { vidrio: t[0], marco: MARCO, grosor: 0.05, saliente: 0.05 });
    ventana('der', 0.05, 0.45, y0, y1, 21, { vidrio: t[4], marco: MARCO, grosor: 0.05, saliente: 0.05 });
    // sills
    caja(0.9, 3.0, y0 - 0.12, y0, -0.12, 0.5, 'liso', OLIVA);
    caja(5.4, 7.92, y0 - 0.12, y0, -0.12, 0.05, 'liso', OLIVA);
    caja(14.08, 16.6, y0 - 0.12, y0, -0.12, 0.05, 'liso', OLIVA);
    caja(19.0, 21.1, y0 - 0.12, y0, -0.12, 0.5, 'liso', OLIVA);

    // central bay with projecting parapet
    if (k > 0) {
      const b = k * H;
      vent('frente', 9.2, 12.8, y0, y1, 0, CENTRO, t[2]);
      caja(10.95, 11.05, y0, y1, -0.1, 0, 'metal', 0xc9c6b6);
      caja(9.12, 12.88, b - 0.04, y0 - 0.12, -0.45, 0.05, 'concreto', PILAR);
      caja(9.07, 12.93, b - 0.24, b - 0.04, -0.5, 0.05, 'liso', OLIVA);
      caja(9.02, 12.98, y0 - 0.12, y0, -0.53, 0.05, 'liso', OLIVA);
    }

    // dark wall lamps beside the central bay
    for (const x of [8.8, 13.2]) {
      caja(x - 0.03, x + 0.03, s - 1.35, s - 1.0, -0.08, 0, 'metal', OSCURO);
      caja(x - 0.05, x + 0.05, s - 1.05, s - 0.97, -0.2, 0, 'metal', OSCURO);
    }

    // small high windows in the side wings
    const px = k < N - 1 ? 0.06 : 0;
    ventana('der', 4.9, 6.6, s - 0.6, s - 0.1, 21.6 + px, { vidrio: NEGRO, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 3 });
    ventana('izq', 4.9, 6.6, s - 0.6, s - 0.1, 0.4 - px, { vidrio: NEGRO, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 3 });

    // rear facade, same rhythm
    vent('fondo', 1.2, 2.9, y0, y1, ZB, IZQ, MEDIO);
    vent('fondo', 5.5, 7.9, y0, y1, ZB, TRES, k % 2 ? CLARO : MEDIO);
    vent('fondo', 14.1, 16.5, y0, y1, ZB, TRES, k % 2 ? MEDIO : CLARO);
    vent('fondo', 19.1, 20.8, y0, y1, ZB, DER, MEDIO);
    caja(1.1, 3.0, y0 - 0.12, y0, ZB, ZB + 0.12, 'liso', OLIVA);
    caja(5.4, 7.98, y0 - 0.12, y0, ZB, ZB + 0.12, 'liso', OLIVA);
    caja(14.02, 16.6, y0 - 0.12, y0, ZB, ZB + 0.12, 'liso', OLIVA);
    caja(19.0, 20.9, y0 - 0.12, y0, ZB, ZB + 0.12, 'liso', OLIVA);
    ventana('fondo', 9.4, 10.6, s - 1.2, y1, ZB, { vidrio: MEDIO, marco: MARCO, nx: 2 });
    ventana('fondo', 11.4, 12.6, s - 1.2, y1, ZB, { vidrio: MEDIO, marco: MARCO, nx: 2 });
  }

  // ---------- recessed entrance ----------
  caja(9.15, 9.75, 0, 2.4, 0.3, 1.25, 'concreto', PILAR);
  caja(9.15, 12.85, 0, 0.1, 0, 1.25, 'concreto', 0x99958a);
  caja(9.12, 12.88, 2.12, 2.47, -0.12, 0.3, 'concreto', PILAR);
  const puerta = 0xd8d3c0;
  ventana('frente', 9.8, 10.75, 0.1, 2.12, 1.2, { vidrio: NEGRO, marco: puerta, grosor: 0.08, ny: 2 });
  ventana('frente', 10.75, 11.8, 0.1, 2.12, 1.2, { vidrio: NEGRO, marco: puerta, grosor: 0.1 });
  ventana('frente', 11.8, 12.8, 0.1, 2.12, 1.2, { vidrio: NEGRO, marco: puerta, grosor: 0.08, ny: 2 });
  caja(11.62, 11.67, 0.9, 1.3, 1.08, 1.2, 'metal', OSCURO);
  aviso('frente', 10.2, 11.8, 2.14, 2.45, -0.13, 'JUNIN', { fondo: PILAR, tinta: 0x2b2a20 });
  // lamp above the sign
  caja(10.97, 11.03, 2.62, 2.9, -0.56, -0.44, 'metal', OSCURO);

  // ---------- flue pipe on the right wing ----------
  caja(21.6, 21.76, 0, 12.0, 7.05, 7.21, 'liso', 0xcac2a6);
  caja(21.56, 21.8, 12.0, 12.1, 7.01, 7.25, 'metal', 0xb5b09c);
}
