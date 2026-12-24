export const medidas = { ancho: 30.1, fondo: 49.5, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PANEL = 0x8b95a3, PANEL2 = 0x7b8593, CLARO = 0xc3c8cc, ZOC = 0x6d6f70;
  const VID = 0x26333c, MARCO = 0xd5d8d8, OSC = 0x33373a;
  const X0 = 0.25, X1 = 20.3, ZF = 5, ZB = 49.2, H = 6.4;

  // paved base joining enclosure and building
  caja(0.15, 15.9, 0, 0.1, 0.2, ZF, 'concreto', 0x77756f);
  caja(15.9, 20.35, 0, 0.1, 2.05, ZF, 'concreto', 0x77756f);

  // main low industrial volume and rear wing
  caja(X0, X1, 0, H, ZF, ZB, 'liso', PANEL);
  caja(X1, 29.8, 0, 5.2, 44.6, ZB, 'liso', PANEL2);
  techo(X1, 29.8, 44.6, ZB, 5.22, 'metal', 0x8d9295);

  // plinths
  caja(X0, X1, 0, 0.5, ZF - 0.05, ZF, 'concreto', ZOC);
  pano('izq', ZF, ZB, 0, 0.5, X0 - 0.02, 'concreto', ZOC);
  pano('der', ZF, 44.6, 0, 0.5, X1 + 0.02, 'concreto', ZOC);
  pano('fondo', X0, 29.8, 0, 0.5, ZB + 0.02, 'concreto', ZOC);

  // parapet
  caja(X0, X1, H, 7, ZF, ZF + 0.2, 'metal', CLARO);
  caja(X0, X1, H, 7, ZB - 0.2, ZB, 'metal', CLARO);
  caja(X0, X0 + 0.2, H, 7, ZF + 0.2, ZB - 0.2, 'metal', CLARO);
  caja(X1 - 0.2, X1, H, 7, ZF + 0.2, ZB - 0.2, 'metal', CLARO);

  // ribbed light metal band on the front
  caja(X0, X1, 5.7, 7, ZF - 0.12, ZF, 'metal', CLARO);
  for (let i = 0; i <= 40; i++) {
    const x = X0 + 0.02 + i * (X1 - X0 - 0.1) / 40;
    caja(x, x + 0.05, 5.7, 6.95, ZF - 0.16, ZF - 0.12, 'metal', 0xa9afb4);
  }
  // panel joints on the sides
  for (let z = ZF + 2.2; z < ZB - 0.5; z += 2.2) {
    pano('izq', z, z + 0.05, 0.5, 7, X0 - 0.01, 'metal', PANEL2);
    if (z < 44.4) pano('der', z, z + 0.05, 0.5, 7, X1 + 0.01, 'metal', PANEL2);
  }

  // front: two storeys of dark glazing with pale mullions
  rejilla(X0, X1, 3.4, 5.6, 6, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, ZF, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  }, {margenX: 0.15, margenY: 0.1});
  rejilla(X0, X1, 0.5, 3.1, 6, 1, (a, b, c, d, i) => {
    if (i === 3) {
      ventana('frente', a, b, 0.1, d, ZF - 0.05, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
      caja(a - 0.1, b + 0.1, 3.05, 3.2, ZF - 1.1, ZF, 'metal', OSC);
    } else {
      ventana('frente', a, b, c, d, ZF, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    }
  }, {margenX: 0.15, margenY: 0.1});

  // inferred high windows on sides and back
  rejilla(ZF, ZB, 4.1, 5.4, 9, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, X0, {vidrio: VID, marco: MARCO, nx: 3});
    if (b < 44) ventana('der', a, b, c, d, X1, {vidrio: VID, marco: MARCO, nx: 3});
  }, {margenX: 0.8, margenY: 0.05});
  rejilla(X0, X1, 4.1, 5.4, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  }, {margenX: 0.8, margenY: 0.05});
  ventana('frente', 23, 27.5, 2.8, 4.2, 44.6, {vidrio: VID, marco: MARCO, nx: 3});

  // shallow double pitched metal roof behind the parapet
  const a = X0 + 0.2, b = X1 - 0.2, m = (a + b) / 2, z0 = ZF + 0.2, z1 = ZB - 0.2;
  cuad([a, H + 0.03, z0], [m, 6.95, z0], [m, 6.95, z1], [a, H + 0.03, z1], 'metal', 0x969ca0);
  cuad([m, 6.95, z0], [b, H + 0.03, z0], [b, H + 0.03, z1], [m, 6.95, z1], 'metal', 0x969ca0);
  caja(m - 0.2, m + 0.2, 6.85, 7.02, z0, z1, 'metal', 0x7f868b);
  for (let i = 0; i < 6; i++) {
    const z = 9 + i * 6.5;
    cuad([a + 2, 6.56, z], [m - 1.5, 6.92, z], [m - 1.5, 6.92, z + 1.2], [a + 2, 6.56, z + 1.2], 'liso', 0xcfd8da);
    cuad([m + 1.5, 6.92, z], [b - 2, 6.56, z], [b - 2, 6.56, z + 1.2], [m + 1.5, 6.92, z + 1.2], 'liso', 0xcfd8da);
  }
  caja(5, 6.6, H, 7.6, 30, 31.6, 'metal', 0xb4b8b9);
  caja(13.5, 15.1, H, 7.6, 36, 37.6, 'metal', 0xb4b8b9);

  // clipped perimeter hedge: dark woody core, irregular green crown
  const VERDES = [0x40542b, 0x4b6133, 0x384b28, 0x53652f];
  const seto = (xa, xb, z, n) => {
    caja(xa, xb, 0.1, 2.7, z + 0.35, z + 1.4, 'liso', 0x292820);
    const w = (xb - xa) / n;
    for (let i = 0; i < n; i++) {
      const p = xa + i * w, k = (i * 7 + 3) % 5, q = (i * 3) % 4;
      caja(p, p + w, 2.35 - k * 0.08, 3.3 + q * 0.07, z + 0.12 + k * 0.035, z + 1.55, 'liso', VERDES[(i * 5 + k) % 4]);
      if (i % 3 === 1) caja(p, p + w * 0.8, 1.3 + k * 0.1, 2.0 + k * 0.08, z + 0.22, z + 0.4, 'liso', VERDES[k % 4]);
      // bare trunks
      caja(p + w * 0.4, p + w * 0.4 + 0.07, 0.1, 2.4, z + 0.28, z + 0.36, 'liso', 0x625a4c);
    }
  };
  seto(0.3, 15.8, 0.35, 26);
  seto(15.8, 20.3, 2.25, 8);

  // chain link enclosure, pale posts and security wires
  const MALLA = 0x596065, POSTE = 0xb9bcba, ALAMBRE = 0x9da3a5;
  const cerca = (xa, xb, z, n) => {
    caja(xa, xb, 0, 0.3, z - 0.05, z + 0.08, 'concreto', 0x85827a);
    caja(xa, xb, 0.3, 1.85, z, z + 0.03, 'metal', MALLA);
    caja(xa, xb, 1.82, 1.9, z - 0.03, z + 0.05, 'metal', POSTE);
    // diamond mesh drawn as fine crossing strips
    const s = (xb - xa) / Math.round((xb - xa) / 0.5);
    for (let x = xa; x < xb - s * 0.5; x += s) {
      for (let j = 0; j < 3; j++) {
        const y = 0.3 + j * 0.5, f = z - 0.008;
        cuad([x, y, f], [x + 0.025, y, f], [x + s, y + 0.5, f], [x + s - 0.025, y + 0.5, f], 'metal', 0x92999c);
        cuad([x + s - 0.025, y, f], [x + s, y, f], [x + 0.025, y + 0.5, f], [x, y + 0.5, f], 'metal', 0x92999c);
      }
    }
    for (let i = 0; i <= n; i++) {
      const x = xa + (xb - xa - 0.09) * i / n;
      caja(x, x + 0.09, 0, 3.15, z - 0.04, z + 0.06, 'metal', POSTE);
    }
    for (let j = 0; j < 5; j++) {
      const y = 2.1 + j * 0.24;
      caja(xa, xb, y, y + 0.018, z - 0.01, z + 0.01, 'metal', ALAMBRE);
    }
  };
  cerca(0.2, 15.9, 0.25, 5);
  cerca(15.9, 20.35, 2.1, 2);

  // side returns tie the enclosure to the building
  const lado = (x, za, zb) => {
    caja(x, x + 0.06, 0, 1.9, za, zb, 'metal', MALLA);
    for (let j = 0; j < 5; j++) {
      const y = 2.1 + j * 0.24;
      caja(x + 0.02, x + 0.04, y, y + 0.018, za, zb, 'metal', ALAMBRE);
    }
  };
  lado(0.2, 0.25, ZF + 0.05);
  lado(15.84, 0.25, 2.1);
  lado(20.26, 2.1, ZF + 0.05);
}
