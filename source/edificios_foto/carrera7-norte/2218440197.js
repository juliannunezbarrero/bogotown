export const medidas = { ancho: 4.5, fondo: 10.9, alto: 10.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb8735c, LAD2 = 0x9c6148, CON = 0xa39a89, CON2 = 0x8d8678;
  const COP = 0x9a4e3a, NAR = 0xb8593a, VID = 0x2b323c, MAR = 0x4a4642, MARC = 0xb9b7b0;
  const F = 0.3, X = 4.36, R = 8.6, B = 7.8, BB = 10.88;

  // ---- main volumes
  caja(0, X, 0, R, F, B, 'ladrillo', LAD);
  caja(0, 2.0, 0, R, B, BB, 'ladrillo', LAD2);
  pano('der', F, B, 0, R, X + 0.005, 'ladrillo', LAD2);
  techo(0.12, X - 0.12, F + 0.12, B - 0.1, R + 0.01, 'concreto', CON2);
  techo(0.12, 1.9, B - 0.1, BB - 0.12, R + 0.01, 'concreto', CON2);

  // ---- stepped front parapet and brick copings
  caja(0, 3.3, R, 9.45, F, F + 0.15, 'ladrillo', LAD);
  caja(3.3, X, R, 9.0, F, F + 0.15, 'ladrillo', LAD);
  caja(0, 3.34, 9.45, 9.54, F - 0.07, F + 0.19, 'ladrillo', COP);
  caja(3.3, 4.4, 9.0, 9.09, F - 0.07, F + 0.19, 'ladrillo', COP);
  for (let i = 0; i < 16; i++) {
    const x = 0.04 + i * 0.205;
    caja(x, x + 0.1, 9.38, 9.45, F - 0.05, F, 'ladrillo', COP);
  }
  for (let i = 0; i < 5; i++) {
    const x = 3.38 + i * 0.2;
    caja(x, x + 0.1, 8.93, 9.0, F - 0.05, F, 'ladrillo', COP);
  }

  // side and rear parapets
  caja(X - 0.13, X, R, 8.95, F + 0.15, B, 'ladrillo', LAD2);
  caja(X - 0.16, 4.4, 8.95, 9.02, F + 0.15, B, 'concreto', CON);
  caja(0, 0.13, R, 9.0, F + 0.15, BB, 'ladrillo', LAD2);
  caja(2.0, X - 0.13, R, 8.95, B - 0.13, B, 'ladrillo', LAD2);
  caja(1.87, 2.0, R, 8.95, B - 0.13, BB, 'ladrillo', LAD2);
  caja(0.13, 1.87, R, 8.95, BB - 0.13, BB, 'ladrillo', LAD2);

  // ---- exposed concrete frame, main facade
  caja(0, X, 8.25, 8.52, F - 0.05, F, 'concreto', CON);
  caja(0, X, 5.72, 6.28, F - 0.09, F, 'concreto', CON);
  caja(0, X, 2.82, 3.2, F - 0.09, F, 'concreto', CON);
  caja(4.08, X, 0, 8.52, F - 0.06, F, 'concreto', CON);
  caja(0, 0.2, 0, 8.52, F - 0.05, F, 'concreto', CON);

  // ---- third floor: one wide window with a low transom
  caja(0.82, 3.2, 6.44, 6.55, F - 0.1, F, 'concreto', CON);
  ventana('frente', 0.9, 3.12, 6.93, 8.25, F, {vidrio: VID, marco: MAR, grosor: 0.06, nx: 3, ny: 1});
  ventana('frente', 0.9, 3.12, 6.55, 6.95, F, {vidrio: VID, marco: MAR, grosor: 0.05, nx: 2, ny: 1});

  // ---- second floor: window band directly under the beam
  caja(0.2, 3.4, 3.82, 3.92, F - 0.1, F, 'concreto', CON);
  ventana('frente', 0.24, 3.35, 3.92, 5.7, F, {vidrio: VID, marco: MARC, grosor: 0.06, nx: 4, ny: 2});

  // ---- ground floor: painted base, shopfront shutter and door
  pano('frente', 0.2, 4.08, 0, 2.82, F - 0.01, 'liso', NAR);
  caja(0.2, 4.08, 0, 0.18, F - 0.05, F, 'concreto', CON2);
  caja(0.35, 2.7, 2.38, 2.62, F - 0.12, F, 'metal', 0x77787a);
  pano('frente', 0.42, 2.63, 0.1, 2.38, F - 0.055, 'metal', 0x8b8d8e);
  for (let i = 0; i < 14; i++) {
    const y = 0.2 + i * 0.155;
    caja(0.42, 2.63, y, y + 0.035, F - 0.08, F, 'metal', 0x6f7274);
  }
  caja(0.35, 0.43, 0, 2.38, F - 0.1, F, 'metal', 0x626466);
  caja(2.62, 2.7, 0, 2.38, F - 0.1, F, 'metal', 0x626466);
  caja(2.98, 3.86, 0, 2.1, F - 0.06, F, 'metal', 0x4b3f39);
  caja(3.7, 3.76, 0.95, 1.15, F - 0.1, F - 0.06, 'metal', 0xb0aea8);
  ventana('frente', 2.98, 3.86, 2.12, 2.58, F, {vidrio: VID, marco: MAR, grosor: 0.05, nx: 2, ny: 1});

  // ---- right side: rough brick infill in a concrete frame, painted base
  pano('der', F, B, 0, 2.85, X + 0.012, 'liso', NAR);
  const vigas = [[2.82, 3.12], [5.78, 6.08], [8.3, 8.52]];
  for (const v of vigas) caja(X, 4.4, v[0], v[1], F, B, 'concreto', CON);
  const cols = [F, 2.7, 5.15, B - 0.26];
  for (const z of cols) caja(X, 4.395, 0, 8.52, z, z + 0.26, 'concreto', CON);
  // thin intermediate tie courses
  caja(X, 4.38, 4.42, 4.52, F, B, 'concreto', CON2);
  caja(X, 4.38, 7.15, 7.25, F, B, 'concreto', CON2);
  ventana('der', 3.5, 4.5, 1.2, 2.2, X + 0.012, {vidrio: VID, marco: MAR, saliente: 0.03, nx: 2, ny: 1});

  // ---- left side: blank party wall with floor lines
  for (const v of vigas) pano('izq', F, BB, v[0], v[1], -0.005, 'concreto', CON2);

  // ---- back: inferred windows and floor beams, stepped plan
  for (const v of vigas) {
    pano('fondo', 2.0, X, v[0], v[1], B + 0.012, 'concreto', CON2);
    pano('fondo', 0, 2.0, v[0], v[1], BB + 0.01, 'concreto', CON2);
    pano('der', B, BB, v[0], v[1], 2.01, 'concreto', CON2);
  }
  for (const y of [4.0, 6.8]) {
    ventana('fondo', 2.6, 3.8, y, y + 1.2, B, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('fondo', 0.45, 1.55, y, y + 1.2, BB - 0.05, {vidrio: VID, marco: MAR, saliente: 0.06, nx: 2, ny: 1});
    pano('fondo', 0.45, 1.55, y, y + 1.2, BB + 0.005, 'vidrio', VID);
  }
  caja(2.7, 3.6, 0, 2.1, B, B + 0.04, 'metal', 0x4b3f39);

  // ---- roof: black water tank on a plinth
  caja(3.0, 4.1, R, 8.8, 5.9, 7.0, 'concreto', CON2);
  const anillo = (r, y) => {
    const a = [];
    for (let i = 0; i <= 10; i++) {
      const t = i * Math.PI / 5;
      a.push([3.55 + r * Math.cos(t), y, 6.45 + r * Math.sin(t)]);
    }
    return a;
  };
  const t0 = anillo(0.44, 8.8), t1 = anillo(0.5, 9.65), t2 = anillo(0.2, 9.85);
  for (let i = 0; i < 10; i++) {
    cuad(t0[i], t0[i + 1], t1[i + 1], t1[i], 'liso', 0x202326);
    cuad(t1[i], t1[i + 1], t2[i + 1], t2[i], 'liso', 0x292c30);
  }
  caja(3.39, 3.71, 9.8, 9.9, 6.29, 6.61, 'liso', 0x202326);

  // ---- roof: satellite dish behind the raised parapet
  caja(1.97, 2.03, R, 10.0, 0.97, 1.03, 'metal', 0x8f9294);
  const c = [2.0, 9.98, 0.98], d = [];
  for (let i = 0; i <= 12; i++) {
    const t = i * Math.PI / 6;
    const u = 0.36 * Math.cos(t), v = 0.36 * Math.sin(t);
    d.push([2.0 + u, 9.98 + v * 0.94, 0.88 + v * 0.34]);
  }
  for (let i = 0; i < 12; i += 2) cuad(c, d[i], d[i + 1], d[i + 2], 'metal', 0x3b3e43);
  cuad([1.98, 9.66, 0.77], [2.02, 9.66, 0.77], [2.02, 9.8, 0.45], [1.98, 9.8, 0.45], 'metal', 0x8f9294);
  caja(1.96, 2.04, 9.76, 9.85, 0.42, 0.5, 'metal', 0xb0aea8);

  // thin rebar left standing at the front right corner
  caja(4.24, 4.265, 9.05, 9.55, F + 0.03, F + 0.055, 'metal', 0x5a4a40);
  caja(4.14, 4.165, 9.05, 9.4, F + 0.08, F + 0.105, 'metal', 0x5a4a40);
}
