export const medidas = { ancho: 12.1, fondo: 26.3, alto: 11.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e0, BLANCO2 = 0xd3d4d0, MURO = 0xc9c7c0, OSCURO = 0x1d2022;
  const PIEDRA = [0xc4a677, 0xb8996a, 0xcfb58a, 0xbda274];
  const HIEDRA = [0x2b3f22, 0x34492a, 0x24361d, 0x3b5230, 0x2f4526];
  const VID = [0x5d676b, 0x687174, 0x525d62];
  const X0 = 0.1, X1 = 12.0;
  const pisos = [2.85, 5.5, 8.15];
  const SOF = 10.45;

  // ---------- main volumes ----------
  caja(X0, X1, 0, SOF, 0.9, 11.5, 'liso', MURO);
  caja(4.3, 7.7, 0, 10.6, 11.5, 17.3, 'liso', MURO);
  caja(0.1, 11.9, 0, 10.8, 17.3, 25.9, 'liso', MURO);
  // right half of the upper floors sits further forward than the balconies
  caja(5.75, X1, 2.8, SOF, 0.5, 0.9, 'liso', 0x2a3526);

  // ---------- roof ----------
  caja(X0, X1, SOF, 11.0, -0.5, 11.5, 'liso', 0xd2d3d0);
  caja(X0, X1, 11.0, 11.1, -0.58, 11.5, 'metal', 0x5c625e);
  techo(X0 + 0.1, X1 - 0.1, -0.4, 11.4, 11.115, 'concreto', 0x85827c);
  techo(4.4, 7.6, 11.5, 17.3, 10.615, 'concreto', 0x85827c);
  techo(0.3, 11.7, 17.5, 25.7, 10.815, 'concreto', 0x85827c);
  // low parapet of the back block
  caja(0.1, 11.9, 10.8, 11.05, 25.7, 25.9, 'liso', BLANCO2);
  caja(0.1, 0.3, 10.8, 11.05, 17.3, 25.7, 'liso', BLANCO2);
  caja(11.7, 11.9, 10.8, 11.05, 17.3, 25.7, 'liso', BLANCO2);
  // thin rooftop rail with pennants
  baranda('frente', 1.3, 11.6, 11.1, 0.1, { alto: 0.5, color: 0xa9adad, cada: 1.7 });
  for (let i = 0; i < 22; i++) {
    const a = 1.4 + i * 0.46;
    caja(a, a + 0.24, 11.4 - (i % 3) * 0.03, 11.59, 0.085, 0.115, 'liso', i % 4 === 1 ? 0xc9cdd0 : 0xf0f0ee);
  }

  // ---------- floor slabs ----------
  pisos.forEach((y, f) => {
    const zf = f === 0 ? -0.3 : -0.1;
    caja(X0, X1, y - 0.33, y, zf, 0.95, 'liso', BLANCO);
    // projecting balcony trays
    caja(X0, 1.68, y - 0.2, y + 0.02, -0.5, zf, 'liso', BLANCO);
    caja(4.24, 5.65, y - 0.2, y + 0.02, -0.5, zf, 'liso', BLANCO);
    // little beam ends below
    if (f > 0) [0.5, 1.4, 3.0, 4.45, 5.3, 7.6, 10.0].forEach(x =>
      caja(x, x + 0.16, y - 0.43, y - 0.33, -0.05, 0.5, 'liso', BLANCO2));
  });

  // ---------- upper floors ----------
  pisos.forEach((y, f) => {
    const techoY = f < 2 ? pisos[f + 1] - 0.33 : SOF;
    const h = techoY - y;

    // stone-clad fins, in courses
    const n = 5;
    [[X0, 0.42], [5.55, 5.92], [11.5, X1]].forEach(([a, b], k) => {
      for (let i = 0; i < n; i++) {
        const s = (i + k + f) % 2 ? 0.015 : 0;
        caja(a, b, y + h * i / n, y + h * (i + 1) / n - (i < n - 1 ? 0.02 : 0),
          -0.06 + s, 0.92, 'concreto', PIEDRA[(i * 3 + k + f) % 4]);
      }
    });

    // balcony doors, recessed
    [[0.46, 1.58], [4.38, 5.52]].forEach(([a, b], k) => {
      ventana('frente', a, b, y + 0.04, techoY - 0.1, 0.9,
        { vidrio: VID[(f + k) % 3], marco: OSCURO, nx: 2, ny: 1, grosor: 0.08 });
    });
    // railings: front and inner returns
    baranda('frente', 0.2, 1.62, y + 0.02, -0.44, { alto: 0.85, color: OSCURO, cada: 0.13 });
    baranda('frente', 4.3, 5.58, y + 0.02, -0.44, { alto: 0.85, color: OSCURO, cada: 0.13 });
    baranda('der', -0.44, 0.45, y + 0.01, 1.63, { alto: 0.85, color: OSCURO, cada: 0.15 });
    baranda('izq', -0.44, 0.45, y + 0.01, 4.29, { alto: 0.85, color: OSCURO, cada: 0.15 });
    baranda('der', -0.44, -0.06, y + 0.01, 5.6, { alto: 0.85, color: OSCURO, cada: 0.15 });

    // central bay: stone sill panels and windows
    caja(1.66, 4.26, y, techoY, 0.5, 0.92, 'liso', BLANCO2);
    caja(1.74, 2.93, y + 0.02, y + 0.72, 0.42, 0.5, 'concreto', 0xc8aa7a);
    caja(3.05, 4.2, y + 0.02, y + 0.72, 0.42, 0.5, 'concreto', 0xbfa06f);
    ventana('frente', 1.74, 2.68, y + 0.75, techoY - 0.08, 0.5, { vidrio: VID[(f + 1) % 3], marco: OSCURO, grosor: 0.06 });
    ventana('frente', 2.68, 2.93, y + 0.75, techoY - 0.08, 0.5, { vidrio: 0x79858a, marco: OSCURO, grosor: 0.04 });
    ventana('frente', 3.05, 4.2, y + 0.75, techoY - 0.08, 0.5, { vidrio: VID[f % 3], marco: OSCURO, grosor: 0.06 });
    // white vertical blades
    [1.6, 2.94, 4.2].forEach(x => caja(x, x + 0.11, y, techoY, 0.12, 0.9, 'liso', BLANCO));

    // ivy panels
    [[5.92, 7.15], [10.2, 11.5]].forEach(([a, b], k) => {
      rejilla(a, b, y, techoY, 4, 7, (c0, c1, d0, d1, i, j) => {
        const q = (i * 7 + j * 5 + f * 3 + k * 2 + i * j) % 5;
        caja(c0, c1, d0, d1, 0.4 - q * 0.018, 0.5, 'concreto', HIEDRA[q]);
      }, { margenX: 0, margenY: 0 });
    });

    // wide four-light window
    const cortes = [7.17, 7.5, 8.6, 9.72, 10.18];
    for (let i = 0; i < 4; i++) {
      ventana('frente', cortes[i], cortes[i + 1], y + 0.55, techoY - 0.06, 0.5,
        { vidrio: [0x465156, 0x747c7d, 0x626c70, 0x505b60][(i + f) % 4], marco: OSCURO, grosor: 0.06 });
    }
    // stone planter on its white tray
    caja(7.35, 10.25, y, y + 0.24, -0.25, 0.5, 'liso', BLANCO2);
    caja(7.05, 10.5, y + 0.24, y + 0.36, -0.62, 0.5, 'liso', BLANCO);
    caja(7.05, 10.5, y + 0.36, y + 0.72, -0.65, 0.42, 'concreto', 0xc3a981);
    techo(7.12, 10.43, -0.58, 0.38, y + 0.73, 'concreto', 0x9b8a6c);
  });

  // air-conditioning units beside the stone fin
  [pisos[1], pisos[2]].forEach(y => caja(5.2, 5.55, y + 1.7, y + 2.1, 0.0, 0.6, 'metal', 0xc5c7c4));

  // ---------- ground floor ----------
  const G = 2.52;
  caja(X0, 0.5, 0, G, 0.05, 0.9, 'concreto', 0x7b6d5c);
  caja(5.5, 5.87, 0, G, 0.05, 0.9, 'concreto', 0x6d6256);
  caja(6.78, 7.05, 0, G, 0.05, 0.9, 'concreto', 0x5b554d);
  caja(11.3, X1, 0, G, 0.05, 0.9, 'concreto', 0x57524b);

  const porton = (a, b, hojas) => {
    pano('frente', a, b, 0, G, 0.88, 'liso', 0x17191a);
    caja(a, b, 0.05, 1.5, 0.6, 0.68, 'metal', 0xdcdedb);
    caja(a, b, 1.95, 2.0, 0.6, 0.66, 'metal', BLANCO);
    caja(a, b, 2.42, G, 0.58, 0.68, 'metal', BLANCO);
    const m = Math.round((b - a) / 0.15);
    for (let i = 0; i <= m; i++) {
      const x = a + (b - a - 0.035) * i / m;
      caja(x, x + 0.035, 1.5, 2.42, 0.61, 0.65, 'metal', 0xe6e7e4);
      pano('frente', x, x + 0.02, 0.08, 1.48, 0.592, 'liso', 0xb9bdbb);
    }
    for (let i = 0; i <= hojas; i++) {
      const x = a + (b - a - 0.07) * i / hojas;
      caja(x, x + 0.07, 0, G, 0.56, 0.7, 'metal', 0xcfd2cf);
    }
  };
  porton(0.5, 5.5, 6);
  porton(7.05, 11.3, 5);

  // entrance door
  caja(5.87, 6.78, 0, G, 0.55, 0.9, 'liso', 0xb9bab6);
  caja(5.95, 6.7, 0.05, 2.15, 0.49, 0.55, 'metal', 0xdfe1de);
  ventana('frente', 6.14, 6.51, 1.45, 1.95, 0.49, { vidrio: 0x59646a, marco: 0xc4c7c4, grosor: 0.04, saliente: 0.03 });
  caja(6.57, 6.62, 0.95, 1.15, 0.44, 0.49, 'metal', 0x55585a);
  ventana('frente', 5.95, 6.7, 2.2, 2.48, 0.55, { vidrio: 0x3a4246, marco: BLANCO, grosor: 0.04 });

  // signs
  aviso('frente', 5.85, 7.45, 2.56, 2.81, -0.32, 'Carrera 15 #79-46', { fondo: 0xdededa, tinta: 0x55585a });
  aviso('frente', 8.75, 9.55, 0.8, 1.48, 0.55, 'GARAJE PROHIBIDO PARQUEAR', { fondo: 0xf2f2f0, tinta: 0xb3262a });
  caja(8.75, 9.55, 0.8, 1.48, 0.555, 0.6, 'liso', 0xf2f2f0);

  // meter box and cables on the right pier
  caja(11.6, 11.9, 0, 0.65, -0.08, 0.05, 'metal', 0xd8d9d5);
  caja(11.56, 11.59, 2.85, SOF, -0.12, -0.05, 'liso', 0x222222);
  caja(11.68, 11.7, 2.85, SOF, -0.12, -0.05, 'liso', 0x2c2c2c);
  caja(11.3, 11.95, 2.75, 2.79, -0.35, -0.3, 'liso', 0x222222);

  // ---------- courtyards and back ----------
  for (let f = 0; f < 4; f++) {
    const y = f === 0 ? 0.1 : pisos[f - 1];
    const o = { vidrio: VID[f % 3], marco: 0x3a3d3e, nx: 2 };
    ventana('fondo', 1.0, 3.2, y + 0.9, y + 2.1, 11.5, o);
    ventana('fondo', 8.7, 10.9, y + 0.9, y + 2.1, 11.5, o);
    ventana('frente', 1.0, 3.2, y + 0.9, y + 2.1, 17.3, o);
    ventana('frente', 8.7, 10.9, y + 0.9, y + 2.1, 17.3, o);
    ventana('izq', 13.5, 15.3, y + 1.0, y + 2.1, 4.3, o);
    ventana('der', 13.5, 15.3, y + 1.0, y + 2.1, 7.7, o);
    [[0.9, 3.1], [3.9, 5.5], [6.5, 8.1], [8.9, 11.1]].forEach(([a, b]) =>
      ventana('fondo', a, b, y + 0.85, y + 2.15, 25.9, o));
    if (f > 0) caja(0.1, 11.9, y - 0.25, y - 0.05, 25.9, 25.95, 'liso', BLANCO);
  }
}
