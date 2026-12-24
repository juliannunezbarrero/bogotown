export const medidas = { ancho: 19.0, fondo: 20.6, alto: 5.84 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Terpel service station: T-shaped canopy on central columns, open on all sides
  const ROJO = 0xd8281f, ROJO2 = 0xc41f1c, GRIS = 0xb4b5b2, GRISC = 0xc9cac7;
  const SOF = 0x8d8c88, COL = 0xaaaba9, NEGRO = 0x25272a, BLANCO = 0xe6e6e2;
  const VID = 0x33434c, AMAR = 0xf4c020;
  const yS = 4.8, yR = 5.3, yL = 5.62, yT = 5.76;

  // outer lip (o) and red band (i) of the canopy
  const xa = 5.02, xb = 13.88, z0 = 0.02, zw = 13.12, zf = 20.58, xl = 0.02, xr = 18.98;
  const d = 0.45;

  // ---- red fascia volumes ----
  caja(xa + d, xb - d, yS, yR, z0 + d, zw + d, 'liso', ROJO);
  caja(xl + d, xr - d, yS, yR, zw + d, zf - d, 'liso', ROJO);

  // ---- roof slab with thin grey edge ----
  caja(xa, xb, yL, yT, z0, zw, 'metal', GRISC);
  caja(xl, xr, yL, yT, zw, zf, 'metal', GRISC);
  // hidden core joining the fascia to the slab
  caja(xa + 0.8, xb - 0.8, yR, yL, z0 + 0.8, zw + 0.8, 'liso', SOF);
  caja(xl + 0.8, xr - 0.8, yR, yL, zw + 0.8, zf - 0.8, 'liso', SOF);

  // ---- flared grey lip, following the T outline ----
  const ext = [[xa, z0], [xb, z0], [xb, zw], [xr, zw], [xr, zf], [xl, zf], [xl, zw], [xa, zw]];
  const int = [
    [xa + d, z0 + d], [xb - d, z0 + d], [xb - d, zw + d], [xr - d, zw + d],
    [xr - d, zf - d], [xl + d, zf - d], [xl + d, zw + d], [xa + d, zw + d]
  ];
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8;
    cuad([ext[i][0], yL, ext[i][1]], [ext[j][0], yL, ext[j][1]],
         [int[j][0], yR, int[j][1]], [int[i][0], yR, int[i][1]], 'metal', GRIS);
  }

  // ---- soffit ----
  const plafon = (x0, x1, za, zb, y, color) =>
    cuad([x0, y, za], [x1, y, za], [x1, y, zb], [x0, y, zb], 'liso', color);
  plafon(xa + d, xb - d, z0 + d, zw + d, yS - 0.01, SOF);
  plafon(xl + d, xr - d, zw + d, zf - d, yS - 0.01, SOF);
  // panel joints
  for (let x = 6.4; x < 13.2; x += 1.0) plafon(x, x + 0.03, z0 + d, zw + d, yS - 0.02, 0x6f6e6b);
  for (let x = 1.4; x < 18.4; x += 1.0) plafon(x, x + 0.03, zw + d, zf - d, yS - 0.02, 0x6f6e6b);
  // recessed lights
  for (const z of [1.9, 5.8, 9.7]) {
    for (const x of [6.9, 11.6]) plafon(x, x + 0.6, z, z + 0.6, yS - 0.03, 0xf4f3ea);
  }
  for (const z of [14.7, 18.5]) {
    for (const x of [1.7, 5.9, 12.5, 16.7]) plafon(x, x + 0.6, z, z + 0.6, yS - 0.03, 0xf4f3ea);
  }

  // ---- metal roof seams and gutters ----
  for (let z = 1.0; z < 13; z += 1.2) caja(xa + 0.3, xb - 0.3, yT, yT + 0.05, z, z + 0.06, 'metal', 0xa3a5a3);
  for (let x = 1.0; x < 18.8; x += 1.2) caja(x, x + 0.06, yT, yT + 0.05, zw + 0.3, zf - 0.3, 'metal', 0xa3a5a3);
  caja(9.3, 9.7, yT, yT + 0.08, 0.5, 13.2, 'metal', 0x8d908f);

  // ---- terpel badge on the left part of the front fascia ----
  const bx0 = 7.0, bx1 = 9.7, by0 = 4.98, by1 = 5.74, bz = -0.05;
  caja(bx0, bx1, by0, by1, bz, 0.48, 'liso', ROJO2);
  cuad([bx0, by0, bz], [bx0, by1, bz], [bx0 - 0.38, by1 - 0.17, bz], [bx0 - 0.38, by0 + 0.17, bz], 'liso', ROJO2);
  cuad([bx1, by0, bz], [bx1, by1, bz], [bx1 + 0.38, by1 - 0.17, bz], [bx1 + 0.38, by0 + 0.17, bz], 'liso', ROJO2);
  cuad([bx0, by1, bz], [bx0 - 0.38, by1 - 0.17, bz], [bx0 - 0.38, by1 - 0.17, z0], [bx0, by1, z0], 'liso', ROJO2);
  cuad([bx1, by1, bz], [bx1 + 0.38, by1 - 0.17, bz], [bx1 + 0.38, by1 - 0.17, z0], [bx1, by1, z0], 'liso', ROJO2);
  aviso('frente', 7.75, 9.55, 5.06, 5.67, bz - 0.015, 'terpel', {fondo: ROJO2, tinta: 0xffffff});

  const disco = (cx, cy, r, z, color) => {
    const n = 12;
    const p = k => [cx + r * Math.cos(2 * Math.PI * k / n), cy + r * Math.sin(2 * Math.PI * k / n), z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], p(k), p(k + 1), p(k + 2), 'liso', color);
  };
  disco(7.42, 5.36, 0.23, bz - 0.015, AMAR);
  disco(7.46, 5.38, 0.12, bz - 0.025, 0xfff0b0);

  // ---- columns ----
  const columna = (x, z) => {
    caja(x - 0.25, x + 0.25, 0, yS, z - 0.25, z + 0.25, 'liso', COL);
    caja(x - 0.29, x + 0.29, 0, 0.5, z - 0.29, z + 0.29, 'concreto', 0x85868a);
    caja(x - 0.36, x + 0.36, yS - 0.1, yS, z - 0.36, z + 0.36, 'metal', 0x9a9b99);
  };

  // ---- fuel dispenser, faces both front and back ----
  const surtidor = (x, z) => {
    const w = 0.5, h = 0.3;
    caja(x - w, x + w, 0.1, 1.1, z - h, z + h, 'liso', 0xb9bbba);
    caja(x - w + 0.05, x + w - 0.05, 1.1, 2.05, z - h + 0.03, z + h - 0.03, 'liso', NEGRO);
    caja(x - w, x + w, 2.05, 2.25, z - h, z + h, 'liso', BLANCO);
    for (const [cara, s] of [['frente', -1], ['fondo', 1]]) {
      const pb = z + s * (h + 0.01), pu = z + s * (h - 0.02);
      pano(cara, x - 0.44, x + 0.44, 0.2, 0.42, pb, 'liso', ROJO);
      pano(cara, x - 0.2, x + 0.2, 0.55, 0.95, pb, 'liso', BLANCO);
      pano(cara, x - 0.12, x + 0.12, 0.63, 0.87, z + s * (h + 0.02), 'liso', ROJO);
      ventana(cara, x - 0.36, x + 0.36, 1.4, 1.98, pu, {vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.04});
      pano(cara, x - 0.3, x + 0.3, 1.16, 1.32, pu, 'liso', 0xd4d5d2);
      aviso(cara, x - 0.42, x + 0.42, 2.08, 2.22, pb, 'terpel', {fondo: BLANCO, tinta: ROJO});
    }
    // hoses and nozzles at both sides
    for (const s of [-1, 1]) {
      const a = x + s * 0.5, b = x + s * 0.62;
      caja(Math.min(a, b), Math.max(a, b), 0.9, 1.75, z - 0.18, z + 0.18, 'liso', 0x3a3c3f);
      const c = x + s * 0.72, e = x + s * 0.77;
      caja(Math.min(c, e), Math.max(c, e), 0.1, 1.95, z - 0.03, z + 0.03, 'liso', NEGRO);
      caja(Math.min(a, e), Math.max(a, e), 1.9, 1.96, z - 0.03, z + 0.03, 'liso', NEGRO);
    }
  };

  // ---- glazed lubricant display cabinet ----
  const vitrina = (x, z) => {
    caja(x - 0.5, x + 0.5, 0.1, 2.05, z - 0.25, z + 0.25, 'metal', 0x63676a);
    ventana('frente', x - 0.45, x + 0.45, 0.35, 1.75, z - 0.25, {vidrio: 0x435660, marco: 0xd0d2d0, grosor: 0.05, saliente: 0.04, ny: 4});
    ventana('fondo', x - 0.45, x + 0.45, 0.35, 1.75, z + 0.25, {vidrio: 0x435660, marco: 0xd0d2d0, grosor: 0.05, saliente: 0.04, ny: 4});
    pano('frente', x - 0.48, x + 0.48, 1.82, 2.02, z - 0.26, 'liso', ROJO);
    pano('fondo', x - 0.48, x + 0.48, 1.82, 2.02, z + 0.26, 'liso', ROJO);
  };

  // ---- tapered concrete planter ----
  const matera = (x, z) => {
    const a = 0.27, b = 0.4, y0 = 0.1, y1 = 0.8;
    const p = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < 4; i++) {
      const q = p[i], r = p[(i + 1) % 4];
      cuad([x + q[0] * a, y0, z + q[1] * a], [x + r[0] * a, y0, z + r[1] * a],
           [x + r[0] * b, y1, z + r[1] * b], [x + q[0] * b, y1, z + q[1] * b], 'concreto', 0x8e9192);
    }
    techo(x - b, x + b, z - b, z + b, y1, 'liso', 0x4c5a35);
  };

  const isla = (x0, x1, z) => {
    caja(x0, x1, 0, 0.12, z - 0.6, z + 0.6, 'concreto', 0xa3a29c);
    caja(x0 - 0.04, x0 + 0.12, 0, 0.14, z - 0.62, z + 0.62, 'liso', AMAR);
    caja(x1 - 0.12, x1 + 0.04, 0, 0.14, z - 0.62, z + 0.62, 'liso', AMAR);
  };

  // two islands under the front arm
  for (const z of [3.2, 9.2]) {
    isla(5.6, 13.3, z);
    columna(9.45, z);
    surtidor(7.3, z);
    surtidor(11.6, z);
    vitrina(10.3, z);
    matera(6.1, z);
    matera(12.8, z);
  }
  // one island under each rear wing
  for (const x of [3.6, 15.4]) {
    const s = x < 9.5 ? 1 : -1;
    isla(x - 2.4, x + 2.4, 16.85);
    columna(x, 16.85);
    surtidor(x + s * 1.4, 16.85);
    vitrina(x - s * 0.9, 16.85);
    matera(x - s * 1.9, 16.85);
  }

  // notices on the front column and blue advertising panel
  aviso('frente', 9.25, 9.65, 1.5, 2.1, 2.93, 'NO FUMAR', {fondo: 0xf0f0ec, tinta: 0xc02020});
  caja(8.35, 8.95, 0.1, 2.1, 9.1, 9.2, 'liso', 0x2c5fa8);
  aviso('frente', 8.4, 8.9, 1.5, 2.0, 9.08, 'terpel', {fondo: 0xf2f2f0, tinta: 0xd8281f});
}
