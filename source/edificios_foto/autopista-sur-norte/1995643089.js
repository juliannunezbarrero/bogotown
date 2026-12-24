export const medidas = { ancho: 28.1, fondo: 16.9, alto: 27.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xa8987f, BEIGE2 = 0xb9ab93, GRIS = 0xb4b3ae, CLARO = 0xc9c8c3;
  const OSCURO = 0x4b4e54, NEGRO = 0x2f3338, VID = 0x35424d, VID2 = 0x4d5c68, MARCO = 0x33373b;
  const H0 = 4.2, HP = 3.4, N = 5, HT = H0 + HP * N, HR = HT + 3.4, HC = 26;
  const XI = 0.5, XD = 27.9, ZB = 16.6, CX = 2.9, CZ = 2.4;

  // ---------- Main volumes ----------
  caja(1.1, XD, 0, H0, 0.7, ZB, 'concreto', 0x77736b);
  caja(CX, XD, H0, HT, 0, ZB, 'concreto', BEIGE);
  caja(XI, CX, H0, HT, CZ, ZB, 'concreto', GRIS);
  // set-back top floor
  caja(1.9, XD, HT, HR, 1.4, ZB, 'concreto', BEIGE);
  caja(23.5, XD, HT, HR, 0, 1.4, 'concreto', BEIGE);
  caja(XI, 1.9, HT, HR, 11.6, ZB, 'concreto', OSCURO);

  // ---------- Dark frame: roof band and legs ----------
  caja(0, 28.1, HR, HR + 0.6, -0.5, 16.9, 'liso', OSCURO);
  caja(0, 28.1, HR + 0.6, HC, -0.5, -0.2, 'liso', OSCURO);
  caja(0, 28.1, HR + 0.6, HC, 16.6, 16.9, 'liso', OSCURO);
  caja(0, 0.3, HR + 0.6, HC, -0.2, 16.6, 'liso', OSCURO);
  caja(27.8, 28.1, HR + 0.6, HC, -0.2, 16.6, 'liso', OSCURO);
  techo(0.3, 27.8, -0.2, 16.6, HR + 0.63, 'concreto', 0x85847f);
  pano('frente', 0, 28.1, HR, HR + 0.12, -0.52, 'metal', 0x777b80);
  caja(27.3, 28.1, 0, HR, -0.5, 0.8, 'liso', OSCURO);
  caja(0, 1.2, 0, HR, 15.8, 16.9, 'liso', OSCURO);

  // rooftop plant
  caja(11, 17, HR + 0.6, 27.4, 8, 12.5, 'concreto', 0x8d8b85);
  pano('frente', 13, 14, HR + 0.65, 27.1, 7.98, 'metal', 0x55595e);
  for (let i = 0; i < 3; i++) {
    caja(19 + i * 2.2, 20.5 + i * 2.2, HR + 0.6, 26.3, 9, 10.6, 'metal', 0x9b9e9f);
  }

  // ---------- Round column at the corner ----------
  const cx = 1.65, cz = 1.15, r = 0.45, S = 12;
  for (let i = 0; i < S; i++) {
    const a = i * 2 * Math.PI / S, b = (i + 1) * 2 * Math.PI / S;
    const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
    const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
    cuad([xa, 0, za], [xb, 0, zb], [xb, HR, zb], [xa, HR, za], 'liso', CLARO);
  }

  // ---------- Corner balconies ----------
  for (let f = 0; f <= N; f++) {
    const y = H0 + f * HP;
    caja(0.25, CX, y - 0.4, y + 0.02, -0.25, CZ, 'liso', CLARO);
    if (f < N) {
      caja(0.25, CX, y, y + 0.45, -0.25, -0.1, 'liso', CLARO);
      caja(0.25, 0.4, y, y + 0.45, -0.1, CZ, 'liso', CLARO);
      baranda('frente', 0.25, CX, y + 0.45, -0.18, {alto: 0.6, color: 0x8c9094, cada: 0.4});
      baranda('izq', -0.2, CZ, y + 0.45, 0.32, {alto: 0.6, color: 0x8c9094, cada: 0.4});
      ventana('frente', 0.7, 2.75, y + 0.1, y + 2.8, CZ, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('izq', 0.2, 2.25, y + 0.1, y + 2.8, CX, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }

  // ---------- Main facade: five typical floors ----------
  const ritmoA = [[3.2, 6.5, 3], [7.4, 8.6, 1], [9.5, 10.7, 1], [11.2, 12.4, 1], [13.4, 14.6, 1],
                  [15.5, 16.7, 1], [17.2, 18.4, 1], [19.4, 23.0, 3]];
  const ritmoB = [[3.2, 6.5, 3], [6.9, 8.9, 2], [9.5, 11.5, 2], [12.0, 14.0, 2],
                  [14.6, 16.6, 2], [17.1, 19.0, 2], [19.4, 23.0, 3]];
  for (let f = 0; f < N; f++) {
    const y = H0 + f * HP;
    // lighter spandrel at each slab
    caja(CX, 23.5, y - 0.4, y + 0.75, -0.1, 0, 'concreto', BEIGE2);
    pano('frente', CX, 23.5, y + 0.02, y + 0.07, -0.115, 'liso', 0x857a68);
    const lista = (f === 0 || f === 2) ? ritmoB : ritmoA;
    for (const [a, b, n] of lista) {
      ventana('frente', a, b, y + 1.0, y + 2.75, 0, {vidrio: VID, marco: MARCO, nx: n});
    }
  }
  caja(CX, 23.5, HT - 0.4, HT + 0.2, -0.15, 0, 'liso', CLARO);

  // Right-hand glazed strip with pale mullions
  for (let f = 0; f <= N; f++) {
    const y = H0 + f * HP;
    ventana('frente', 23.75, 27.25, y + 0.15, y + HP - 0.15, 0, {vidrio: VID, marco: 0x6a6e72, ny: 2});
  }
  for (let i = 0; i <= 5; i++) {
    const x = 23.6 + i * 0.7;
    caja(x, x + 0.12, H0, HR, -0.25, 0, 'metal', CLARO);
  }

  // ---------- Left side: ribbon windows ----------
  for (let f = 0; f < N; f++) {
    const y = H0 + f * HP;
    caja(0.35, XI, y - 0.4, y + 0.95, CZ, 11.3, 'liso', CLARO);
    ventana('izq', 2.7, 11.0, y + 1.05, y + 2.85, XI, {vidrio: VID2, marco: MARCO, nx: 6});
  }
  caja(0.3, XI, HT - 0.4, HT + 0.2, CZ, 11.3, 'liso', CLARO);
  // pale pier and dark vertical curtain wall
  caja(0.25, XI, H0, HT, 11.3, 11.8, 'liso', CLARO);
  for (let f = 0; f <= N; f++) {
    const y = H0 + f * HP;
    ventana('izq', 11.9, 15.75, y + 0.05, y + HP - 0.05, XI, {vidrio: VID, marco: NEGRO, nx: 4, ny: 2});
  }
  caja(0.2, XI, H0, HR, 13.75, 13.9, 'metal', 0x73787d);

  // ---------- Top floor and terrace ----------
  rejilla(2.1, 23.4, HT + 0.15, HR - 0.2, 9, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.4, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.3, margenY: 0.05});
  rejilla(1.6, 11.5, HT + 0.1, HR - 0.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 1.9, {vidrio: VID2, marco: 0x73787d, nx: 2});
  }, {margenX: 0.06, margenY: 0.05});
  for (const x of [8.8, 16.1, 21]) caja(x, x + 0.25, HT, HR, 0.1, 0.35, 'metal', CLARO);
  for (const z of [5, 8.3]) caja(0.6, 0.8, HT, HR, z, z + 0.2, 'metal', CLARO);
  baranda('frente', 0.3, 23.5, HT, -0.05, {alto: 1.05, color: 0xa7aaac, cada: 0.6});
  baranda('izq', 0, 11.6, HT, 0.4, {alto: 1.05, color: 0xa7aaac, cada: 0.6});

  // ---------- Ground floor ----------
  const cols = [2.9, 7.0, 11.1, 15.2, 19.3, 23.4];
  for (const x of cols) caja(x, x + 0.6, 0, H0, 0, 0.7, 'concreto', BEIGE);
  for (let i = 0; i < 5; i++) {
    const a = cols[i] + 0.7, b = cols[i + 1] - 0.1;
    ventana('frente', a, b, 0.35, 3.1, 0.7, {vidrio: VID, marco: NEGRO, nx: 3});
    pano('frente', a, b, 3.2, 3.95, 0.68, 'liso', NEGRO);
  }
  // entrance under the glazed strip
  ventana('frente', 24.2, 25.6, 0.05, 2.7, 0.7, {vidrio: VID2, marco: 0x8c9094});
  ventana('frente', 25.65, 27.05, 0.05, 2.7, 0.7, {vidrio: VID2, marco: 0x8c9094});
  caja(23.8, 27.3, 2.95, 3.15, -1.1, 0.7, 'metal', OSCURO);
  // left side at street level
  for (const z of [2.4, 6.7, 11.2]) caja(0.5, 1.1, 0, H0, z, z + 0.6, 'concreto', GRIS);
  ventana('izq', 3.1, 6.6, 0.35, 3.2, 1.1, {vidrio: VID, marco: NEGRO, nx: 3});
  ventana('izq', 7.4, 11.1, 0.35, 3.2, 1.1, {vidrio: VID, marco: NEGRO, nx: 3});
  ventana('izq', 11.95, 15.6, 0.35, 3.2, 1.1, {vidrio: VID, marco: NEGRO, nx: 3});

  // ---------- Right side ----------
  for (let f = 0; f <= N; f++) {
    const y = H0 + f * HP;
    pano('der', 0.8, ZB, y - 0.1, y + 0.1, 27.92, 'liso', BEIGE2);
    rejilla(2.2, 15.6, y + 1.0, y + 2.75, 5, 1, (a0, a1, y0, y1) => {
      ventana('der', a0, a1, y0, y1, XD, {vidrio: VID, marco: MARCO});
    }, {margenX: 0.65, margenY: 0});
  }

  // ---------- Back ----------
  for (let f = 0; f <= N; f++) {
    const y = H0 + f * HP;
    pano('fondo', 1.2, XD, y - 0.1, y + 0.1, 16.62, 'liso', BEIGE2);
    rejilla(1.8, 27.2, y + 1.0, y + 2.7, 8, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.45, margenY: 0});
  }
  pano('fondo', 4, 7, 0, 3, 16.62, 'metal', 0x5a5e62);
  pano('fondo', 20, 21.2, 0, 2.3, 16.62, 'metal', 0x5a5e62);
}
