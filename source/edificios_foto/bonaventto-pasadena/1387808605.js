export const medidas = { ancho: 12.3, fondo: 23.1, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e5df, BLANCO2 = 0xd6d5ce, NEGRO = 0x1d1e21, TEJA = 0x9a5a45, TEJA2 = 0x7c4636;
  const VERDE = 0x43552a, GRIS = 0x8b8b88, XD = 12.15;
  const verdes = [0x3b4d24, 0x4d6230, 0x5b7038, 0x34451f, 0x667a42, 0x465a2b];
  const azar = (i, j) => ((i * 73 + j * 151 + i * j * 37 + i * i * 11) % 97) / 97;

  // Clay tile slope with raised rows
  function tejado(x0, x1, y0, z0, y1, z1){
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', TEJA2);
    const n = Math.round((x1 - x0) / 0.27), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w;
      inclinado(a + 0.03, a + w * 0.65, y0 + 0.04, z0, y1 + 0.04, z1, 'liso', i % 3 === 1 ? 0xa9664e : TEJA);
    }
  }

  // ---------- Front boundary wall ----------
  const zf = 1.7, zb = 1.92, xg = 7.1;
  caja(0, xg, 0, 3.32, zf, zb, 'concreto', VERDE);
  caja(xg, XD, 2.95, 3.32, zf, zb, 'concreto', VERDE);
  caja(XD - 0.12, XD, 0, 2.95, zf, zb, 'liso', BLANCO);

  // Ivy: small tilted leaf clumps
  function hiedra(x0, x1, y0, y1, nx, ny, s){
    const dx = (x1 - x0) / nx, dy = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++){
      const r = azar(i + s, j + 3), q = azar(j + 5, i + s + 2);
      const a = x0 + i * dx, b = y0 + j * dy;
      const z1 = zf - 0.005, z2 = zf - 0.03 - 0.08 * r;
      cuad([a, b + dy * 0.15 * q, z2], [a + dx, b, z2 + 0.02], [a + dx * (0.8 + 0.2 * q), b + dy, z1], [a + dx * 0.15 * r, b + dy, z1],
        'liso', verdes[Math.floor(q * 5.99)]);
    }
  }
  hiedra(0, xg, 0, 3.3, 44, 21, 1);
  hiedra(xg, XD, 2.95, 3.3, 30, 2, 9);

  // Niches in the ivy, and number plate
  caja(5.5, 5.88, 1.85, 2.2, zf - 0.13, zf, 'liso', 0x15170f);
  caja(5.66, 5.71, 1.85, 2.24, zf - 0.15, zf, 'metal', 0x303030);
  caja(6.5, 6.72, 2.2, 2.42, zf - 0.13, zf, 'liso', 0x2b2f22);
  caja(9.98, 10.3, 3.06, 3.25, zf - 0.14, zf, 'liso', 0x7b8580);

  // Clay tile coping
  caja(0, XD, 3.3, 3.42, zf - 0.08, zb + 0.08, 'liso', 0x5b3529);
  caja(0, XD, 3.42, 3.62, zf + 0.03, zb - 0.03, 'liso', 0x85523f);
  const nt = 46, wt = XD / nt;
  for (let i = 0; i < nt; i++){
    const a = i * wt, c = [0xa65f49, 0x94523f, 0xb06d55, 0x8a4c3b][Math.floor(azar(i, 7) * 3.99)];
    const p = [[a, 3.31], [a + wt * 0.25, 3.42], [a + wt * 0.65, 3.42], [a + wt * 0.9, 3.31]];
    for (let k = 0; k < 3; k++){
      const u = p[k], v = p[k + 1];
      cuad([u[0], u[1], 1.52], [v[0], v[1], 1.52], [v[0], v[1] + 0.17, zf + 0.06], [u[0], u[1] + 0.17, zf + 0.06], 'liso', c);
    }
    cuad([p[0][0], p[0][1], 1.525], [p[3][0], p[3][1], 1.525], [p[2][0], p[2][1], 1.525], [p[1][0], p[1][1], 1.525], 'liso', 0x693b2e);
  }
  inclinado(0, XD, 3.6, zb - 0.05, 3.36, zb + 0.16, 'liso', TEJA);
  for (let i = 0; i < 27; i++)
    caja(i * 0.45, i * 0.45 + 0.42, 3.6, 3.65, zf + 0.01, zb - 0.01, 'liso', i % 2 ? 0x8f5a47 : 0x7b4c3c);

  // ---------- Black vehicle and pedestrian gate ----------
  const g0 = zf + 0.04, g1 = zf + 0.14, xe = XD - 0.12;
  for (const [a, b] of [[xg, xg + 0.09], [7.95, 8.13], [10.26, 10.48], [xe - 0.09, xe]])
    caja(a, b, 0, 2.95, g0 - 0.03, g1 + 0.03, 'metal', NEGRO);
  for (const [a, b] of [[0.06, 0.2], [1.54, 1.66], [2.81, 2.95]])
    caja(xg, xe, a, b, g0, g1, 'metal', NEGRO);
  for (const [a, b, n] of [[xg + 0.09, 7.95, 5], [8.13, 10.26, 13], [10.48, xe - 0.09, 9]]){
    const d = (b - a) / n;
    for (let i = 1; i < n; i++){
      const x = a + i * d;
      caja(x - 0.014, x + 0.014, 0.2, 2.81, g0 + 0.03, g0 + 0.06, 'metal', NEGRO);
    }
    for (let i = 0; i < n; i++){
      const x = a + (i + 0.5) * d;
      caja(x - 0.014, x + 0.014, 0.2, 1.54, g0 + 0.03, g0 + 0.06, 'metal', NEGRO);
    }
  }
  caja(7.98, 8.1, 1.35, 1.52, g0 - 0.06, g0, 'metal', 0x55565a);

  // ---------- Forecourt and side walls ----------
  caja(0, XD, 0, 0.05, zb, 8, 'concreto', 0xb9b2a5);
  caja(0, 0.15, 0, 3.3, zb, 5.2, 'liso', BLANCO2);
  caja(XD - 0.15, XD, 0, 3.3, zb, 8, 'liso', BLANCO);

  // ---------- House: ground floor with tiled lean-to roof ----------
  const xh = 6.7;
  caja(0, xh, 0, 3.85, 5.2, 7, 'liso', BLANCO);
  tejado(0, xh, 3.9, 4.9, 5.0, 7.02);
  caja(0, xh, 3.76, 3.9, 4.9, 5.2, 'liso', 0xcfcac0);
  for (const x of [0.01, xh - 0.01])
    cuad([x, 3.85, 5.2], [x, 3.85, 7], [x, 5.0, 7], [x, 4.05, 5.2], 'liso', BLANCO2);
  // Metal flashings at the edges of the lean-to
  inclinado(0, 0.35, 3.98, 4.9, 5.08, 7.02, 'metal', GRIS);
  inclinado(xh - 0.3, xh, 3.98, 4.9, 5.08, 7.02, 'metal', GRIS);
  ventana('frente', 0.6, 3.0, 0.9, 2.6, 5.2, {vidrio: 0x6d7a80, marco: 0xf0efea, nx: 4});
  ventana('frente', 5.0, 6.3, 0.9, 2.6, 5.2, {vidrio: 0x6d7a80, marco: 0xf0efea, nx: 2});
  caja(3.6, 4.6, 0.05, 2.4, 5.14, 5.2, 'liso', 0x4a3024);
  pano('frente', 3.7, 4.5, 2.45, 2.7, 5.18, 'vidrio', 0x6d7a80);

  // ---------- Upper floor ----------
  caja(0, xh, 0, 6.15, 7, 11.5, 'liso', BLANCO);
  caja(0, xh, 5.86, 6.18, 6.72, 7, 'liso', 0xf0efea);
  caja(0, xh, 4.98, 5.08, 6.9, 7, 'liso', 0xf0efea);
  ventana('frente', 0.45, 3.3, 5.1, 5.84, 7, {vidrio: 0x98a09c, marco: 0xeeeeea, nx: 4, grosor: 0.06});
  ventana('frente', 3.6, 5.05, 5.1, 5.84, 7, {vidrio: 0x98a09c, marco: 0xeeeeea, nx: 2, grosor: 0.06});
  ventana('frente', 5.25, 6.1, 5.1, 5.84, 7, {vidrio: 0x8b9490, marco: 0xeeeeea, grosor: 0.06});
  for (let i = 0; i < 9; i++)
    pano('frente', 0.58 + i * 0.3, 0.66 + i * 0.3, 5.17, 5.77, 6.97, 'liso', 0xcfcdc2);
  tejado(0, xh, 6.2, 6.7, 6.9, 11.5);
  for (const x of [0.01, xh - 0.01])
    cuad([x, 6.15, 7], [x, 6.15, 11.5], [x, 6.9, 11.5], [x, 6.24, 7], 'liso', BLANCO2);

  // ---------- Tall rear volume with asymmetric gable ----------
  const zt = 11.5, zu = 17, xa = 1.6, xp = 2.9;
  caja(0, xh, 0, 8.0, zt, zu, 'liso', 0xdedcd5);
  for (const z of [zt, zu])
    cuad([xa, 8, z], [xh, 8, z], [xh, 8.05, z], [xp, 9.5, z], 'liso', 0xdedcd5);
  cuad([xa, 8, zt], [xp, 9.5, zt], [xp, 9.5, zu], [xa, 8, zu], 'liso', 0x8a5847);
  cuad([xp, 9.5, zt], [xh, 8.05, zt], [xh, 8.05, zu], [xp, 9.5, zu], 'liso', TEJA2);
  // Thin weathered edge on the gable
  cuad([xp, 9.5, zt - 0.03], [xh, 8.05, zt - 0.03], [xh, 7.98, zt - 0.03], [xp, 9.42, zt - 0.03], 'liso', 0xa5a39b);
  // Weathering stains
  for (let i = 0; i < 9; i++){
    const x = 2.2 + i * 0.42, h = 0.25 + 0.6 * azar(i, 4);
    pano('frente', x, x + 0.07, 7.9 - h, 7.95, zt - 0.015, 'liso', 0xc6c4bb);
  }
  // Attic on the left with its small roof
  ventana('frente', 0.2, 1.4, 7.05, 7.75, zt, {vidrio: 0x707a7c, marco: 0xe9e8e2, nx: 3});
  caja(0, xa, 7.98, 8.12, zt - 0.3, zu, 'liso', 0x75604f);
  caja(1.35, 2.1, 8.0, 8.95, zt + 0.5, zt + 1.6, 'liso', 0x45474a);
  // Chimney with clay cap
  caja(5.2, 5.65, 6.7, 7.75, zt - 0.45, zt, 'liso', BLANCO2);
  caja(5.08, 5.77, 7.75, 7.85, zt - 0.55, zt, 'liso', TEJA2);
  inclinado(5.08, 5.77, 7.85, zt - 0.55, 8.12, zt, 'liso', TEJA);
  for (let i = 0; i < 3; i++)
    caja(5.1 + i * 0.23, 5.27 + i * 0.23, 7.85, 7.97, zt - 0.5, zt, 'liso', 0xb0694f);
  // Rear windows
  ventana('fondo', 0.8, 2.6, 4.3, 5.6, zu, {vidrio: 0x6d7a80, marco: 0xe9e8e2, nx: 2});
  ventana('fondo', 3.8, 5.6, 4.3, 5.6, zu, {vidrio: 0x6d7a80, marco: 0xe9e8e2, nx: 2});
  ventana('fondo', 2.4, 4.2, 6.5, 7.6, zu, {vidrio: 0x6d7a80, marco: 0xe9e8e2, nx: 2});
  ventana('der', 8.2, 9.6, 5.0, 5.8, xh, {vidrio: 0x6d7a80, marco: 0xe9e8e2, nx: 2});

  // ---------- Garage wing on the right ----------
  caja(xh, XD, 0, 3.4, 8, zu, 'liso', BLANCO);
  tejado(xh, XD, 3.45, 7.7, 4.75, 12.5);
  inclinado(xh, XD, 4.75, 12.5, 3.45, zu, 'liso', TEJA2);
  caja(xh, XD, 4.72, 4.84, 12.4, 12.6, 'liso', 0x8f5a47);
  caja(xh, XD, 3.3, 3.45, 7.7, 8, 'liso', 0xcfcac0);
  cuad([XD - 0.01, 3.4, 8], [XD - 0.01, 3.4, zu], [XD - 0.01, 3.5, zu], [XD - 0.01, 4.75, 12.5], 'liso', BLANCO2);
  // Folding black garage doors
  caja(7.1, 11.7, 0.05, 2.85, 7.93, 8, 'metal', 0x17181a);
  rejilla(7.15, 11.65, 0.1, 2.8, 8, 1, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 7.88, 7.93, 'metal', 0x292b2e);
    for (let k = 0; k < 5; k++)
      pano('frente', a0 + 0.1, a1 - 0.1, y0 + 0.25 + k * 0.5, y0 + 0.29 + k * 0.5, 7.87, 'liso', 0x55585c);
  }, {margenX: 0.03, margenY: 0.02});

  // ---------- Low rear wing ----------
  caja(0, XD, 0, 3.2, zu, 22.9, 'liso', BLANCO2);
  techo(0.15, XD - 0.15, zu, 22.75, 3.22, 'concreto', 0x99958c);
  caja(0, XD, 3.2, 3.45, 22.75, 22.9, 'liso', BLANCO);
  caja(0, 0.15, 3.2, 3.45, zu, 22.75, 'liso', BLANCO);
  caja(XD - 0.15, XD, 3.2, 3.45, zu, 22.75, 'liso', BLANCO);
  ventana('fondo', 1.0, 3.4, 0.9, 2.4, 22.9, {vidrio: 0x6d7a80, marco: 0xe9e8e2, nx: 3});
  ventana('fondo', 8.2, 10.6, 0.9, 2.4, 22.9, {vidrio: 0x6d7a80, marco: 0xe9e8e2, nx: 3});
  caja(5.3, 6.3, 0, 2.3, 22.88, 22.95, 'liso', 0x4a3024);
}
