export const medidas = { ancho: 78.3, fondo: 21.5, alto: 28 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe8e9eb, BLANCO2 = 0xdcdee1, JUNTA = 0xb4b8bd, AZUL = 0x263c74;
  const MARCO = 0x34383d, GRIS = 0x8f9294, OSCURO = 0x2a3037;
  const VIDRIOS = [0x2b323a, 0x343b42, 0x2b323a, 0x625d54, 0x30373f, 0x3a4046, 0x6b655b];
  const P = 3.2; // storey height

  // Long wing: recessed glazing with blue piers, projecting white bands front and back
  function ala(x0, x1, zf, zb, izqW, derW, bahias, niveles, top, semilla){
    const a = x0 + izqW, b = x1 - derW;
    const cf = zf + 0.5, cb = zb - 0.5;
    caja(a, b, 0, top - 0.7, cf, cb, 'liso', AZUL);
    techo(a, b, cf, cb, top - 0.68, 'concreto', GRIS);
    caja(x0, a, 0, top, zf, zb, 'liso', BLANCO);
    caja(b, x1, 0, top, zf, zb, 'liso', BLANCO);
    // blue plinth
    caja(a, b, 0, 1.5, zf + 0.3, cf, 'liso', AZUL);
    caja(a, b, 0, 1.5, cb, zb - 0.3, 'liso', AZUL);
    const w = (b - a) / bahias;
    for (let i = 0; i < niveles; i++){
      const v0 = 1.5 + P * i, v1 = 2.9 + P * i;
      const t = i === niveles - 1 ? top : v1 + 1.8;
      caja(a, b, v1, t, zf + 0.04, cf, 'liso', BLANCO);
      caja(a, b, v1, t, cb, zb - 0.04, 'liso', BLANCO);
      // fine horizontal joints of the bands
      pano('frente', a, b, v1 + 0.58, v1 + 0.61, zf + 0.025, 'liso', JUNTA);
      pano('frente', a, b, v1 + 1.18, v1 + 1.21, zf + 0.025, 'liso', JUNTA);
      for (let k = 0; k < bahias; k++){
        const p0 = a + k * w + 0.24, p1 = a + (k + 1) * w - 0.24;
        const c = VIDRIOS[(k * 3 + i * 5 + semilla) % VIDRIOS.length];
        ventana('frente', p0, p1, v0, v1, cf, {vidrio: c, marco: MARCO, grosor: 0.06, nx: 3, ny: 1});
        ventana('fondo', p0, p1, v0, v1, cb, {vidrio: OSCURO, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});
      }
    }
    // blue piers between windows
    const yp = 2.9 + P * (niveles - 1);
    for (let k = 0; k <= bahias; k++){
      const c = a + k * w;
      const q0 = Math.max(a, c - 0.22), q1 = Math.min(b, c + 0.22);
      caja(q0, q1, 1.5, yp, zf + 0.32, cf, 'liso', AZUL);
      caja(q0, q1, 1.5, yp, cb, zb - 0.32, 'liso', AZUL);
    }
  }

  // ---------- Left wing: four storeys ----------
  const HL = 14.1;
  ala(0.25, 43.4, 7.15, 20.95, 0.4, 1.0, 13, 4, HL, 1);
  // expansion joint
  for (let i = 0; i < 4; i++){
    const y0 = 2.9 + P * i;
    pano('frente', 24.0, 24.06, y0, i === 3 ? HL : y0 + 1.8, 7.17, 'liso', 0x55595e);
  }
  // small rooftop tower beside the connector
  caja(41.2, 43.35, HL - 0.7, 15.5, 8.6, 12.6, 'liso', BLANCO);
  caja(41.1, 43.4, 15.5, 15.6, 8.5, 12.7, 'liso', BLANCO2);
  // left gable windows
  for (let i = 0; i < 4; i++){
    ventana('izq', 13.0, 15.0, 1.5 + P * i, 2.9 + P * i, 0.25, {vidrio: OSCURO, marco: MARCO, nx: 2, saliente: 0.05});
  }

  // ---------- Recessed glazed connector with the entrance ----------
  caja(43.4, 50.15, 0, HL - 0.6, 10.7, 17.7, 'liso', BLANCO2);
  techo(43.4, 50.15, 10.7, 17.7, HL - 0.58, 'concreto', GRIS);
  caja(43.4, 43.75, 0, HL, 10.25, 10.7, 'liso', BLANCO);
  caja(49.8, 50.15, 0, HL, 10.3, 10.7, 'liso', BLANCO);
  const bandas = [[3.55, 4.25], [6.85, 7.5], [10.1, 10.75], [13.3, HL]];
  for (const [y0, y1] of bandas){
    caja(43.75, 49.8, y0, y1, 10.3, 10.7, 'liso', BLANCO);
    caja(43.4, 50.15, y0, y1, 17.7, 18.05, 'liso', BLANCO);
  }
  const vanos = [[4.25, 6.85], [7.5, 10.1], [10.75, 13.3]];
  for (const [y0, y1] of vanos){
    ventana('frente', 43.75, 49.8, y0, y1, 10.7, {vidrio: 0x31373c, marco: MARCO, grosor: 0.07, nx: 5, ny: 1});
    ventana('fondo', 44.0, 49.6, y0, y1, 17.7, {vidrio: OSCURO, marco: MARCO, nx: 4, ny: 1});
  }
  // ground floor: dark glazing and white entrance portal
  ventana('frente', 43.75, 49.8, 0.1, 3.55, 10.7, {vidrio: OSCURO, marco: MARCO, nx: 6, ny: 1});
  caja(44.9, 45.3, 0, 3.0, 9.3, 10.7, 'liso', BLANCO);
  caja(48.4, 48.8, 0, 3.0, 9.3, 10.7, 'liso', BLANCO);
  caja(44.9, 48.8, 2.6, 3.0, 9.3, 10.7, 'liso', BLANCO);
  caja(45.3, 48.4, 0, 2.6, 10.3, 10.6, 'liso', BLANCO2);
  ventana('frente', 45.9, 47.8, 0.05, 2.35, 10.3, {vidrio: 0x20262c, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 45.4, 48.2, 0.05, 2.7, 17.7, {vidrio: OSCURO, marco: MARCO, nx: 2});

  // ---------- Right wing: three storeys + set-back fourth ----------
  const HR = 11.1;
  ala(50.15, 78.2, 0.35, 21.0, 0.6, 0.6, 8, 3, HR, 4);
  // windows in the flank facing the entrance court
  for (let i = 1; i < 3; i++){
    ventana('izq', 5.0, 8.0, 1.5 + P * i, 3.25 + P * i, 50.15, {vidrio: OSCURO, marco: MARCO, nx: 2, saliente: 0.05});
  }
  // right gable
  for (let i = 0; i < 3; i++){
    ventana('der', 6.0, 8.0, 1.5 + P * i, 2.9 + P * i, 78.2, {vidrio: OSCURO, marco: MARCO, nx: 2, saliente: 0.05});
    ventana('der', 13.0, 15.0, 1.5 + P * i, 2.9 + P * i, 78.2, {vidrio: OSCURO, marco: MARCO, nx: 2, saliente: 0.05});
  }
  // floodlight at the front corner
  caja(50.3, 50.65, HR, HR + 0.3, 0.5, 0.8, 'metal', 0x44484c);

  // fourth floor, set back behind the terrace parapet
  const U0 = 50.3, U1 = 74.6, HU = 14.9, ZB = 18.6;
  caja(U0, U1, HR - 0.75, HU - 0.5, 3.4, ZB, 'liso', BLANCO);
  techo(U0, U1, 3.4, ZB, HU - 0.48, 'concreto', GRIS);
  caja(U0, U1, 12.45, HU, 3.0, 3.4, 'liso', BLANCO);
  caja(U0, U0 + 0.25, HU - 0.5, HU, 3.4, ZB, 'liso', BLANCO);
  caja(U1 - 0.25, U1, HU - 0.5, HU, 3.4, ZB, 'liso', BLANCO);
  caja(U0 + 0.25, U1 - 0.25, HU - 0.5, HU, ZB - 0.25, ZB, 'liso', BLANCO);
  // white piers beneath the projecting fascia
  const pilas = [[50.3, 53.1], [55.2, 57.3], [58.9, 59.6], [64.0, 64.5], [68.9, 69.4], [74.0, 74.6]];
  for (const [a, b] of pilas) caja(a, b, HR - 0.75, 12.45, 3.05, 3.4, 'liso', BLANCO);
  ventana('frente', 53.1, 55.2, 10.6, 12.4, 3.4, {vidrio: OSCURO, marco: MARCO, nx: 2});
  ventana('frente', 57.3, 58.9, 10.6, 12.4, 3.4, {vidrio: OSCURO, marco: MARCO, nx: 2});
  ventana('frente', 64.6, 65.9, 11.0, 12.4, 3.4, {vidrio: 0x7d858b, marco: BLANCO2, nx: 1});
  ventana('frente', 69.5, 70.9, 11.0, 12.4, 3.4, {vidrio: 0x7d858b, marco: BLANCO2, nx: 1});
  // wall lights
  for (const x of [52.5, 58.6, 64.2, 70.0]) caja(x, x + 0.22, 12.95, 13.13, 2.82, 3.0, 'metal', 0x6b6f73);
  // fascia joints
  for (const x of [56.6, 62.9, 69.1]) pano('frente', x, x + 0.03, 12.45, HU, 2.985, 'liso', JUNTA);
  // side and rear glazing
  ventana('izq', 6.4, 9.8, 11.3, 13.3, U0, {vidrio: OSCURO, marco: MARCO, nx: 3});
  ventana('der', 7.0, 10.0, 11.3, 12.7, U1, {vidrio: OSCURO, marco: MARCO, nx: 3});
  rejilla(51.2, 73.8, 11.3, 12.7, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: OSCURO, marco: MARCO, nx: 2});
  }, {margenX: 0.5, margenY: 0});

  // ---------- Rooftop equipment ----------
  const techoU = HU - 0.5;
  // ventilator near the front parapet
  caja(61.6, 61.8, techoU, 15.1, 5.0, 5.2, 'metal', 0x6d7175);
  caja(61.35, 62.05, 15.1, 15.65, 4.75, 5.45, 'metal', 0x5b6064);
  // stair / machinery housing
  caja(66.5, 70.5, techoU, 15.7, 12.5, 16.5, 'liso', BLANCO2);

  // red and white lattice mast
  const mx = 60, mz = 12, r = 0.24, m0 = techoU, m1 = 25.4, tramos = 10;
  const h = (m1 - m0) / tramos;
  caja(mx - 0.5, mx + 0.5, m0, m0 + 0.2, mz - 0.5, mz + 0.5, 'concreto', GRIS);
  for (let i = 0; i < tramos; i++){
    const y0 = m0 + i * h, y1 = y0 + h;
    const c = i % 2 === 0 ? 0xb5453c : 0xd9dadb;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]){
      caja(mx + sx * r - 0.035, mx + sx * r + 0.035, y0, y1, mz + sz * r - 0.035, mz + sz * r + 0.035, 'metal', c);
    }
    for (const s of [-1, 1]){
      const z = mz + s * r, x = mx + s * r;
      cuad([mx - r, y0, z], [mx + r, y1 - 0.06, z], [mx + r, y1, z], [mx - r, y0 + 0.06, z], 'metal', c);
      cuad([x, y0, mz + r], [x, y1 - 0.06, mz - r], [x, y1, mz - r], [x, y0 + 0.06, mz + r], 'metal', c);
    }
    caja(mx - r, mx + r, y1 - 0.05, y1, mz - r, mz + r, 'metal', c);
  }
  caja(mx - 0.035, mx + 0.035, m1 - 0.05, 28, mz - 0.035, mz + 0.035, 'metal', 0x9a9da0);
  caja(mx + r, mx + 0.9, 24.2, 24.32, mz - 0.06, mz + 0.06, 'metal', 0x55595d);
  caja(mx + 0.7, mx + 0.9, 23.9, 24.7, mz - 0.1, mz + 0.1, 'metal', 0x55595d);
  caja(mx + r, mx + 0.7, 20.6, 20.72, mz - 0.06, mz + 0.06, 'metal', 0x55595d);
  caja(mx + 0.55, mx + 0.7, 20.2, 21.2, mz - 0.1, mz + 0.1, 'metal', 0x55595d);
}
