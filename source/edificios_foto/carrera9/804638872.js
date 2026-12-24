export const medidas = { ancho: 25.5, fondo: 14.5, alto: 17.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a5239, BR2 = 0x874630, CR = 0xcfc49a, CR2 = 0xc2b78f, GR = 0x8f8b80, ROOF = 0x9b978c;
  const NEG = 0x24262a, VID = 0x8496a0, BLANCO = 0xd9d9d4;
  const X0 = 1.3, X1 = 24.3, ZF = 14.5, XS = 16.4;
  const w = (c, a0, a1, y0, y1, p, nx, ny) =>
    ventana(c, a0, a1, y0, y1, p, {vidrio: VID, marco: NEG, grosor: 0.08, saliente: 0.07, nx: nx || 1, ny: ny || 1});

  // ---------- Massing ----------
  // cream plinth, stepped because the right part is split-level
  caja(X0, XS, 0, 4.0, 0, ZF, 'liso', CR);
  caja(XS, X1, 0, 3.1, 0, ZF, 'liso', CR);
  // brick body up to the terrace level
  caja(X0, XS, 4.0, 12.4, 0, ZF, 'ladrillo', BR);
  caja(XS, X1, 3.1, 12.4, 0, ZF, 'ladrillo', BR);
  // top storey, set back on the right behind the terrace
  caja(X0, 22.1, 12.4, 15.2, 0, ZF, 'ladrillo', BR);
  caja(22.1, X1, 12.4, 15.2, 0, 2.0, 'ladrillo', BR);
  // side bays
  caja(0.1, X0, 0, 4.0, 7.15, 11.05, 'liso', CR);
  caja(0.1, X0, 4.0, 14.6, 7.15, 11.05, 'ladrillo', BR);
  caja(0.1, X0, 14.6, 14.8, 7.15, 11.05, 'concreto', GR);
  caja(X1, 25.45, 0, 3.1, 6.55, 11.05, 'liso', CR);
  caja(X1, 25.45, 3.1, 13.3, 6.55, 11.05, 'ladrillo', BR);
  caja(X1, 25.5, 13.3, 13.42, 6.5, 11.1, 'concreto', GR);

  // ---------- Right-hand terrace ----------
  techo(22.1, 24.1, 2.0, 14.3, 12.43, 'concreto', 0x8a7f72);
  caja(24.1, X1, 12.4, 13.3, 2.0, ZF, 'ladrillo', BR);
  caja(22.1, 24.1, 12.4, 13.3, 14.3, ZF, 'ladrillo', BR);
  caja(24.05, 24.35, 13.3, 13.38, 2.0, 6.5, 'concreto', GR);
  caja(24.05, 24.35, 13.3, 13.38, 11.1, ZF, 'concreto', GR);
  baranda('der', 2.05, 14.4, 13.38, 24.2, {alto: 0.45, color: NEG, cada: 1.2});
  w('der', 2.8, 6.8, 12.6, 14.7, 22.1, 4, 1);
  w('der', 7.6, 11.6, 12.6, 14.7, 22.1, 4, 1);
  // timber pergola
  const MAD = 0x8b765c;
  caja(24.1, 24.28, 14.9, 15.08, 1.9, 14.45, 'liso', MAD);
  for (const z of [6.2, 10.3, 14.28]) caja(24.12, 24.26, 13.3, 14.9, z, z + 0.14, 'liso', MAD);
  for (let i = 0; i < 14; i++) {
    const z = 2.3 + i * 0.92;
    caja(22.05, 24.4, 15.05, 15.2, z, z + 0.1, 'liso', MAD);
  }

  // ---------- Main facade ----------
  // left half, floors 2 to 4
  const yi = [5.2, 7.95, 10.65];
  for (let k = 0; k < 3; k++) {
    const y = yi[k];
    w('frente', 2.3, 6.7, y, y + 1.4, 0, 3);
    caja(6.75, 10.3, y - 0.08, y + 1.48, -0.03, 0, 'liso', CR);
    w('frente', 9.15, 10.15, y + 0.65, y + 1.4, -0.03);
    w('frente', 11.5, 15.8, y + 0.1, y + 1.55, 0, 4);
    caja(11.4, 15.9, y - 0.02, y + 0.09, -0.08, 0, 'concreto', 0xb5ab94);
    caja(2.2, 6.75, y - 0.12, y - 0.01, -0.08, 0, 'concreto', 0xb5ab94);
  }
  // right half, about 0.9 m lower
  const yd = [3.95, 6.75, 9.55];
  for (let k = 0; k < 3; k++) {
    const y = yd[k], a = k === 0 ? 18.0 : 16.7;
    w('frente', a, 21.1, y, y + 1.5, 0, k === 0 ? 3 : 4);
    caja(a - 0.05, 21.15, y - 0.12, y - 0.01, -0.08, 0, 'concreto', 0xb5ab94);
    caja(21.18, 23.2, y - 0.08, y + 1.58, -0.03, 0, 'liso', CR);
    w('frente', 21.6, 22.95, y + 0.8, y + 1.45, -0.03, 2);
  }
  // top storey, one continuous level
  w('frente', 2.4, 6.6, 13.3, 14.8, 0, 3);
  w('frente', 7.8, 10.3, 13.3, 14.8, 0, 3);
  w('frente', 11.5, 15.8, 13.3, 14.8, 0, 4);
  w('frente', 17.3, 20.7, 13.3, 14.8, 0, 4);
  w('frente', 21.35, 23.65, 13.3, 14.8, 0, 2);
  // downpipes and joint between the two halves
  caja(10.9, 11.0, 0, 15.2, -0.1, 0, 'metal', 0x5b4038);
  caja(16.36, 16.46, 0, 15.2, -0.08, 0, 'metal', 0x5b4038);
  // base trims
  caja(X0, XS, 3.95, 4.07, -0.06, 0, 'concreto', CR2);
  caja(XS, X1, 3.05, 3.17, -0.06, 0, 'concreto', CR2);
  caja(X0, X1, 0, 0.35, -0.05, 0, 'concreto', 0x8d8674);
  // ground floor
  w('frente', 2.4, 4.6, 2.5, 3.5, 0, 2);
  w('frente', 7.6, 10.1, 2.9, 3.6, 0, 3);
  w('frente', 11.7, 15.6, 2.25, 3.6, 0, 4);
  caja(16.7, 17.8, 0, 2.3, -0.06, 0, 'metal', 0x3a3431);
  w('frente', 18.4, 21.2, 1.05, 2.4, 0, 3);
  w('frente', 21.8, 23.2, 1.5, 2.4, 0, 2);

  // ---------- Right side ----------
  for (let k = 0; k < 3; k++) {
    const y = 4.15 + k * 3.15;
    w('der', 4.3, 5.4, y, y + 1.55, X1);
    w('der', 7.1, 10.3, y, y + 1.55, 25.45, 3);
    caja(25.45, 25.5, y - 0.12, y - 0.01, 7.0, 10.4, 'concreto', 0xb5ab94);
    w('der', 12.0, 13.6, y, y + 1.55, X1, 2);
  }
  // white garage shutter
  pano('der', 6.85, 10.75, 0, 2.5, 25.47, 'metal', BLANCO);
  for (let i = 1; i < 6; i++) caja(25.45, 25.49, i * 0.41, i * 0.41 + 0.03, 6.85, 10.75, 'metal', 0xa9aaa6);
  caja(25.45, 25.5, 2.5, 2.62, 6.75, 10.85, 'metal', 0x4a4642);
  w('der', 1.6, 4.6, 1.1, 2.4, X1, 3);
  caja(24.28, 24.36, 0, 2.3, 12.2, 13.2, 'metal', 0x3a3431);

  // ---------- Left side (inferred) ----------
  for (let k = 0; k < 4; k++) {
    const y = 5.3 + k * 2.7;
    w('izq', 3.2, 4.6, y, y + 1.3, X0, 2);
    w('izq', 8.6, 9.6, y + 0.4, y + 1.2, 0.1);
    w('izq', 12.2, 13.4, y, y + 1.3, X0, 2);
  }

  // ---------- Back (inferred, same rhythm) ----------
  const cols = [[2.4, 5.6, 3], [7.2, 8.4, 1], [10.6, 14.4, 3], [17.2, 20.6, 3]];
  for (let k = 0; k < 4; k++) {
    const y = 5.2 + k * 2.7;
    for (const c of cols) w('fondo', c[0], c[1], y, y + 1.4, ZF, c[2]);
    if (k < 3) w('fondo', 22.0, 23.2, y + 0.4, y + 1.3, ZF);
  }
  w('fondo', 2.4, 5.6, 1.5, 2.8, ZF, 3);
  w('fondo', 10.6, 14.4, 1.5, 2.8, ZF, 3);
  pano('fondo', 18, 19.1, 0, 2.2, ZF - 0.0 , 'metal', 0x3a3431);

  // ---------- Eaves and roof ----------
  caja(1.2, 22.3, 15.2, 15.45, -0.45, ZF, 'concreto', ROOF);
  caja(22.3, 24.4, 15.2, 15.45, -0.45, 2.1, 'concreto', ROOF);
  caja(1.2, 24.4, 15.3, 15.52, -0.52, -0.45, 'metal', 0x77736a);

  // wide low-pitched roof with cream gables
  const g0 = 6.4, g1 = 18.2, gm = 12.3, yb = 15.45, yt = 16.95, za = 1.6, zb = 13.2;
  cuad([g0, yb, za], [gm, yt, za], [gm, yt, zb], [g0, yb, zb], 'concreto', ROOF);
  cuad([gm, yt, za], [g1, yb, za], [g1, yb, zb], [gm, yt, zb], 'concreto', ROOF);
  for (const z of [za + 0.25, zb - 0.25])
    cuad([g0, yb, z], [g1, yb, z], [gm, yt, z], [gm, yt, z], 'liso', CR);
  // smaller raised lean-to roof behind it
  caja(16.2, 20.0, 15.45, 16.5, 6.5, 11.0, 'liso', CR2);
  cuad([16.1, 16.5, 6.3], [20.1, 16.5, 6.3], [20.1, 17.2, 11.0], [16.1, 17.2, 11.0], 'concreto', ROOF);
  cuad([16.2, 16.5, 11.0], [20.0, 16.5, 11.0], [20.0, 17.2, 11.0], [16.2, 17.2, 11.0], 'liso', CR2);
  cuad([16.2, 16.5, 6.5], [16.2, 16.5, 11.0], [16.2, 17.2, 11.0], [16.2, 16.53, 6.5], 'liso', CR2);
  cuad([20.0, 16.5, 6.5], [20.0, 16.5, 11.0], [20.0, 17.2, 11.0], [20.0, 16.53, 6.5], 'liso', CR2);
  // brick stacks
  caja(4.4, 5.9, 15.45, 17.1, 10.2, 11.7, 'ladrillo', BR2);
  caja(4.3, 6.0, 17.1, 17.22, 10.1, 11.8, 'concreto', GR);
  caja(20.4, 22.0, 15.45, 17.38, 11.4, 12.9, 'ladrillo', BR2);
  caja(20.3, 22.1, 17.38, 17.5, 11.3, 13.0, 'concreto', GR);
}
