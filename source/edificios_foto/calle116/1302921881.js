export const medidas = { ancho: 15, fondo: 24.6, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2560cc, AZUL_OSC = 0x1c469c, JUNTA = 0xa3b6d6, TAPA = 0xc3c8cc;
  const LAMA = 0xc2c6ca, OSCURO = 0x1d222a, GRIS = 0x8c8e90, VIDRIO = 0x52656e;
  const MARCO = 0x9aa0a4, NARANJA = 0xc67a42, LADR = 0xa8765a, BEIGE = 0xb9ac98, PISO = 0x6c6f72;

  // volume with flat roof, perimeter parapet and metal cap
  function volumen(x0, x1, y0, y1, z0, z1, color){
    const h = 0.3, g = 0.18, yt = y1 - h;
    caja(x0, x1, y0, yt, z0, z1, 'liso', color);
    techo(x0 + g, x1 - g, z0 + g, z1 - g, yt + 0.02, 'concreto', GRIS);
    const lados = [
      [x0, x1, z0, z0 + g], [x0, x1, z1 - g, z1],
      [x0, x0 + g, z0 + g, z1 - g], [x1 - g, x1, z0 + g, z1 - g]
    ];
    for (const [a, b, c, d] of lados) {
      caja(a, b, yt, y1, c, d, 'liso', color);
      caja(a - 0.03, b + 0.03, y1, y1 + 0.06, c - 0.03, d + 0.03, 'metal', TAPA);
    }
  }

  // horizontal louvres on a front-facing plane
  function lamasFrente(a0, a1, y0, y1, p, n){
    pano('frente', a0, a1, y0, y1, p - 0.015, 'liso', OSCURO);
    const paso = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      const y = y0 + i * paso + paso * 0.2;
      caja(a0, a1, y, y + paso * 0.55, p - 0.07, p, 'metal', LAMA);
    }
  }

  // ---------- MASSING ----------
  // front block: recessed ground floor, overhanging upper box
  caja(4.65, 14.4, 0, 3.6, 1.5, 7.1, 'liso', AZUL);
  volumen(4.15, 14.9, 3.55, 8.1, 0, 7, AZUL);
  cuad([4.15, 3.54, 0], [14.9, 3.54, 0], [14.9, 3.54, 7], [4.15, 3.54, 7], 'liso', AZUL_OSC);

  // lower left wing
  caja(0.1, 4.7, 0, 3.6, 3.3, 9.2, 'liso', AZUL);
  volumen(0.1, 4.3, 3.55, 6.35, 2.45, 9.2, AZUL);
  cuad([0.1, 3.54, 2.45], [4.3, 3.54, 2.45], [4.3, 3.54, 3.4], [0.1, 3.54, 3.4], 'liso', AZUL_OSC);

  // main rear body and rear left wing
  volumen(4.15, 14.9, 0, 7.2, 6.9, 19.5, AZUL);
  volumen(0.2, 12.4, 0, 6.35, 16.95, 24.4, AZUL);

  // set-back upper storey
  volumen(1.3, 9, 6, 8.5, 3.6, 9.15, AZUL);
  volumen(5.2, 9, 6, 8.5, 9, 19.3, AZUL);
  volumen(1.4, 9, 6, 8.5, 17.9, 23.4, AZUL);

  // lean-to metal roof between wing parapet and set-back storey
  inclinado(1.3, 4.15, 6.4, 2.6, 7.5, 3.6, 'metal', 0xa7a9a8);
  cuad([1.3, 6.05, 2.6], [1.3, 6.05, 3.6], [1.3, 7.5, 3.6], [1.3, 6.4, 2.6], 'liso', AZUL);

  // ---------- FRONT: UPPER BOX ----------
  caja(4.15, 14.9, 7.5, 7.525, -0.012, 0, 'liso', JUNTA);
  caja(4.15, 7.2, 6.25, 6.275, -0.012, 0, 'liso', JUNTA);
  caja(4.15, 7.2, 4.98, 5.005, -0.012, 0, 'liso', JUNTA);
  for (const x of [7.2, 9.75, 12.3]) {
    pano('frente', x, x + 0.015, 6.28, 8.05, -0.008, 'liso', AZUL_OSC);
  }
  for (const x of [6.8, 10.8]) {
    pano('frente', x, x + 0.015, 3.55, 3.8, -0.008, 'liso', AZUL_OSC);
  }
  lamasFrente(7.2, 14.85, 5.0, 6.25, 0, 10);
  aviso('frente', 4.7, 8.8, 3.78, 4.78, -0.03, 'CENTRO', {fondo: AZUL, tinta: 0xe0a03c});
  aviso('frente', 9.0, 13.65, 3.78, 4.78, -0.03, 'corona', {fondo: AZUL, tinta: 0xe9edf2});

  // joints on the left return of the box
  for (const y of [4.98, 6.25, 7.5]) {
    caja(4.138, 4.15, y, y + 0.025, 0, 2.45, 'liso', JUNTA);
  }
  // joints on the right side
  for (const y of [4.98, 6.25, 7.5]) {
    caja(14.9, 14.912, y, y + 0.025, 0, 7, 'liso', JUNTA);
  }

  // left wing louvre facing the street
  lamasFrente(0.25, 4.1, 4.2, 6.1, 2.45, 13);

  // ---------- FRONT: GROUND FLOOR ----------
  // piers and corner column
  caja(8.5, 9.0, 0, 3.55, 0.75, 1.5, 'liso', AZUL);
  caja(10.8, 11.2, 0, 3.55, 0.75, 1.5, 'liso', AZUL);
  caja(4.65, 4.95, 0, 3.55, 0.9, 1.5, 'liso', AZUL);
  caja(14.05, 14.4, 0, 3.55, 0.9, 1.5, 'liso', BEIGE);

  // left shop window
  caja(4.95, 8.5, 0, 0.6, 1.2, 1.5, 'liso', AZUL);
  ventana('frente', 4.95, 8.5, 0.6, 2.9, 1.5, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1});
  lamasFrente(4.95, 8.5, 2.95, 3.5, 1.45, 5);

  // entrance
  ventana('frente', 9.0, 10.8, 0.6, 2.65, 1.5, {vidrio: 0x36434b, marco: MARCO, nx: 4, ny: 1});
  caja(9.0, 10.8, 2.65, 2.75, 1.3, 1.5, 'metal', 0xc9cccd);
  caja(9.0, 10.8, 2.75, 3.2, 1.36, 1.5, 'liso', 0xaeb4ba);
  aviso('frente', 9.05, 10.75, 2.78, 3.18, 1.34, 'Bienvenido', {fondo: 0xaeb4ba, tinta: 0x36414d});
  lamasFrente(9.0, 10.8, 3.22, 3.52, 1.45, 3);
  // small plates on the piers
  pano('frente', 10.9, 11.1, 1.7, 2.25, 0.735, 'liso', 0xd5dce4);
  pano('frente', 8.65, 8.85, 1.75, 1.95, 0.735, 'liso', OSCURO);

  // right shop window
  caja(11.2, 14.05, 0, 0.9, 1.05, 1.5, 'liso', AZUL);
  pano('frente', 11.3, 13.95, 0.7, 0.83, 1.035, 'liso', 0x27334a);
  ventana('frente', 11.2, 14.05, 0.9, 2.9, 1.5, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  lamasFrente(11.2, 14.05, 2.95, 3.5, 1.45, 5);

  // landing and steps
  caja(7.8, 10.8, 0, 0.6, 0.5, 1.5, 'concreto', PISO);
  caja(7.8, 8.6, 0, 0.6, -0.4, 0.5, 'concreto', PISO);
  caja(8.6, 10.8, 0, 0.45, 0.2, 0.5, 'concreto', PISO);
  caja(8.6, 10.8, 0, 0.3, -0.1, 0.2, 'concreto', PISO);
  caja(8.6, 10.8, 0, 0.15, -0.4, -0.1, 'concreto', PISO);

  // access ramp
  const rx0 = 4.2, rx1 = 7.8;
  const yr = x => 0.02 + (x - rx0) / (rx1 - rx0) * 0.58;
  cuad([rx0, yr(rx0), -0.4], [rx1, yr(rx1), -0.4], [rx1, yr(rx1), 0.5], [rx0, yr(rx0), 0.5], 'concreto', PISO);
  for (const z of [-0.4, 0.5]) {
    cuad([rx0, 0, z], [rx1, 0, z], [rx1, yr(rx1), z], [rx0, yr(rx0), z], 'concreto', PISO);
  }
  for (const z of [-0.37, 0.44]) {
    for (let i = 0; i <= 3; i++) {
      const x = rx0 + 0.03 + i * (rx1 - rx0 - 0.1) / 3;
      caja(x, x + 0.05, 0, yr(x) + 0.92, z, z + 0.05, 'metal', 0xb4b8ba);
    }
    for (const h of [0.5, 0.88]) {
      cuad([rx0, yr(rx0) + h, z], [rx1, yr(rx1) + h, z],
           [rx1, yr(rx1) + h + 0.06, z], [rx0, yr(rx0) + h + 0.06, z], 'metal', 0xc4c8ca);
      cuad([rx0, yr(rx0) + h + 0.06, z], [rx1, yr(rx1) + h + 0.06, z],
           [rx1, yr(rx1) + h + 0.06, z + 0.05], [rx0, yr(rx0) + h + 0.06, z + 0.05], 'metal', 0xc4c8ca);
    }
  }
  baranda('frente', 7.8, 8.6, 0.6, -0.36, {alto: 0.94, color: 0xc4c8ca, cada: 0.4});

  // recessed glazing under the left wing
  ventana('frente', 0.7, 4.1, 0.35, 2.85, 3.3, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1});
  lamasFrente(0.7, 4.1, 2.92, 3.5, 3.3, 5);
  // glazed return of the front block
  ventana('izq', 1.7, 3.2, 0.6, 2.9, 4.65, {vidrio: VIDRIO, marco: MARCO, nx: 1, ny: 1});

  // ---------- LEFT SIDE ----------
  // orange ground floor with brick band
  caja(0.05, 0.1, 0, 2.85, 4.3, 9.2, 'liso', NARANJA);
  caja(0.04, 0.1, 2.85, 3.55, 4.3, 9.2, 'ladrillo', LADR);
  caja(0.04, 0.1, 0, 2.85, 4.3, 4.75, 'ladrillo', LADR);
  ventana('izq', 6.9, 8.9, 0.1, 2.4, 0.05, {vidrio: 0x3a3530, marco: 0x4a3426, saliente: 0.03, nx: 3, ny: 1});
  pano('izq', 5.3, 6.4, 1.6, 2.3, 0.035, 'liso', 0x15171a);

  // set-back storey: large two-row window band
  ventana('izq', 4.9, 8.9, 6.75, 7.95, 1.3, {vidrio: 0x7d8a8c, marco: 0x6b7274, nx: 5, ny: 2});
  // small blue canopy over the band
  caja(0.85, 1.3, 8.02, 8.09, 6.8, 9.1, 'liso', AZUL);

  // courtyard walls
  ventana('izq', 10.2, 12.6, 0.1, 2.5, 4.15, {vidrio: 0x3a3530, marco: 0x4a3426, saliente: 0.03, nx: 3, ny: 1});
  ventana('izq', 13.6, 15.8, 0.9, 2.5, 4.15, {vidrio: VIDRIO, marco: MARCO, saliente: 0.03, nx: 2, ny: 1});
  ventana('izq', 10.0, 11.2, 7.3, 8.0, 5.2, {vidrio: 0x7d8a8c, marco: 0x6b7274, nx: 2, ny: 1});
  ventana('izq', 12.2, 15.8, 7.3, 8.0, 5.2, {vidrio: 0x7d8a8c, marco: 0x6b7274, nx: 4, ny: 1});

  // rear left wing
  ventana('izq', 18.3, 20.3, 1.0, 2.6, 0.2, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  ventana('izq', 21.3, 23.3, 1.0, 2.6, 0.2, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  ventana('izq', 19.0, 22.4, 6.75, 7.95, 1.4, {vidrio: 0x7d8a8c, marco: 0x6b7274, nx: 4, ny: 2});

  // ---------- RIGHT SIDE ----------
  ventana('der', 1.9, 6.6, 0.9, 2.9, 14.4, {vidrio: VIDRIO, marco: MARCO, nx: 4, ny: 1});
  caja(14.9, 14.912, 3.55, 3.575, 7, 19.5, 'liso', JUNTA);
  rejilla(8, 19, 4.6, 5.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 14.9, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0});
  pano('der', 16.2, 18.6, 0, 2.6, 14.92, 'metal', 0x7f868c);

  // ---------- BACK ----------
  rejilla(0.8, 11.8, 4.2, 5.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24.4, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0});
  pano('fondo', 5.2, 6.3, 0, 2.2, 24.42, 'metal', 0x6d747a);
  caja(0.2, 12.4, 3.5, 3.525, 24.4, 24.412, 'liso', JUNTA);

  // ---------- ROOF EQUIPMENT ----------
  caja(11.2, 12.8, 6.9, 7.8, 11, 12.4, 'metal', 0xa4a8aa);
  caja(11.2, 12.4, 6.9, 7.6, 14, 15.1, 'metal', 0x989da0);
}
