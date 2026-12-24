export const medidas = { ancho: 7, fondo: 9, alto: 4.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e1, BLANCO2 = 0xd3d4cf, PIEDRA = 0x8b8171, PIEDRA2 = 0x746a5b;
  const TEJA = 0xa5674c, TEJA2 = 0x87503b, VID = 0x46565a, MARCO = 0xf0f0ec, OSC = 0x4a3a2e;

  // base slab and main volume
  caja(0, 7, 0, 0.1, 0, 9, 'concreto', 0x8f8b82);
  const X0 = 0.35, X1 = 6.65, Z0 = 1.5, Z1 = 8.6;
  caja(X0, X1, 0, 3.0, Z0, Z1, 'liso', BLANCO);
  caja(X0 - 0.05, X1 + 0.05, 0, 0.5, Z0 - 0.05, Z1 + 0.05, 'concreto', PIEDRA);

  // eaves
  const zA = 0.95, zB = 9, yE = 3.1, yR = 4.4, xa = 2.3, xb = 4.7, za = 4.9, zb = 5.05;
  caja(0, 7, 2.94, yE, zA, zB, 'liso', BLANCO2);

  // hipped clay tile roof
  cuad([0, yE, zA], [7, yE, zA], [xb, yR, za], [xa, yR, za], 'ladrillo', TEJA);
  cuad([7, yE, zB], [0, yE, zB], [xa, yR, zb], [xb, yR, zb], 'ladrillo', TEJA);
  cuad([0, yE, zB], [0, yE, zA], [xa, yR, za], [xa, yR, zb], 'ladrillo', TEJA);
  cuad([7, yE, zA], [7, yE, zB], [xb, yR, zb], [xb, yR, za], 'ladrillo', TEJA);
  caja(xa - 0.05, xb + 0.05, yR - 0.08, yR + 0.08, za - 0.05, zb + 0.05, 'liso', TEJA2);

  // tile ribs on the front and back slopes
  const h = 0.025;
  for (let i = 1; i < 28; i++) {
    const x = i * 0.25;
    const t = Math.min(1, x / xa, (7 - x) / (7 - xb));
    const y = yE + (yR - yE) * t;
    const zf = zA + (za - zA) * t, zt = zB + (zb - zB) * t;
    cuad([x - 0.04, yE + h, zA], [x + 0.04, yE + h, zA], [x + 0.04, y + h, zf], [x - 0.04, y + h, zf], 'liso', TEJA2);
    cuad([x - 0.04, yE + h, zB], [x + 0.04, yE + h, zB], [x + 0.04, y + h, zt], [x - 0.04, y + h, zt], 'liso', TEJA2);
  }
  // tile ribs on the side slopes
  for (let i = 1; i < 32; i++) {
    const z = zA + i * (zB - zA) / 32;
    const t = Math.min(1, (z - zA) / (za - zA), (zB - z) / (zB - zb));
    const y = yE + (yR - yE) * t;
    const xl = xa * t, xr = 7 + (xb - 7) * t;
    cuad([0, yE + h, z - 0.04], [0, yE + h, z + 0.04], [xl, y + h, z + 0.04], [xl, y + h, z - 0.04], 'liso', TEJA2);
    cuad([7, yE + h, z - 0.04], [7, yE + h, z + 0.04], [xr, y + h, z + 0.04], [xr, y + h, z - 0.04], 'liso', TEJA2);
  }

  // main facade: wide low windows and the entrance
  ventana('frente', 0.7, 2.75, 1.05, 2.6, Z0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 4.3, 6.3, 1.05, 2.6, Z0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(0.62, 2.83, 0.95, 1.05, Z0 - 0.12, Z0 + 0.02, 'concreto', BLANCO2);
  caja(4.22, 6.38, 0.95, 1.05, Z0 - 0.12, Z0 + 0.02, 'concreto', BLANCO2);
  caja(3.05, 3.95, 0.1, 2.5, Z0 - 0.08, Z0 + 0.02, 'liso', OSC);
  ventana('frente', 3.2, 3.8, 1.5, 2.3, Z0 - 0.08, {vidrio: VID, marco: OSC, grosor: 0.05, saliente: 0.03});
  caja(2.95, 4.05, 0.1, 0.22, Z0 - 0.4, Z0, 'concreto', 0x9a958a);

  // side facades
  for (const c of [['izq', X0], ['der', X1]]) {
    ventana(c[0], 2.4, 3.8, 1.1, 2.5, c[1], {vidrio: VID, marco: MARCO, nx: 2});
    ventana(c[0], 5.8, 7.2, 1.1, 2.5, c[1], {vidrio: VID, marco: MARCO, nx: 2});
  }
  // back facade
  ventana('fondo', 0.9, 2.5, 1.1, 2.5, Z1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 4.5, 6.1, 1.1, 2.5, Z1, {vidrio: VID, marco: MARCO, nx: 2});
  caja(3.05, 3.95, 0.1, 2.4, Z1, Z1 + 0.08, 'liso', OSC);

  // stone boundary wall, returning to the house at both ends
  const HM = 0.9, HF = 2.05;
  caja(0, 2.9, 0, HM, 0, 0.28, 'concreto', PIEDRA);
  caja(4.1, 7, 0, HM, 0, 0.28, 'concreto', PIEDRA);
  caja(0, 0.36, 0, HM, 0.28, 1.6, 'concreto', PIEDRA);
  caja(6.64, 7, 0, HM, 0.28, 1.6, 'concreto', PIEDRA);
  // irregular stone facing
  for (const s of [0, 4.1]) {
    for (let j = 0; j < 3; j++) {
      for (let i = 0; i < 6; i++) {
        const a = s + 0.04 + i * 0.47 + (j % 2) * 0.06;
        const w = 0.32 + ((i * 3 + j * 2) % 4) * 0.025;
        const col = [PIEDRA2, 0x9b907d, 0x857a68, 0xa09784][(i + j * 3) % 4];
        pano('frente', a, a + w, 0.05 + j * 0.29, 0.28 + j * 0.29, -0.012, 'concreto', col);
      }
    }
  }
  // gate posts
  for (const x of [0, 2.7, 4.05, 6.75]) {
    caja(x, x + 0.25, 0, 2.15, 0, 0.28, 'concreto', PIEDRA);
    caja(x, x + 0.25, 2.15, 2.23, -0.03, 0.31, 'concreto', BLANCO2);
  }
  // white picket railing over the stone wall
  for (const s of [[0.25, 2.7], [4.3, 6.75]]) {
    caja(s[0], s[1], HM, HM + 0.07, 0.1, 0.18, 'metal', BLANCO);
    caja(s[0], s[1], HF - 0.12, HF - 0.05, 0.1, 0.18, 'metal', BLANCO);
    const n = 18, d = (s[1] - s[0]) / n;
    for (let i = 0; i < n; i++) {
      const x = s[0] + (i + 0.5) * d;
      caja(x - 0.03, x + 0.03, HM, HF, 0.12, 0.16, 'metal', BLANCO);
    }
  }
  // white gate
  caja(2.95, 4.05, 0.15, 0.23, 0.1, 0.18, 'metal', BLANCO);
  caja(2.95, 4.05, 1.93, 2.0, 0.1, 0.18, 'metal', BLANCO);
  for (let i = 0; i < 9; i++) {
    const x = 3.01 + i * 0.1225;
    caja(x - 0.025, x + 0.025, 0.1, 2.0, 0.12, 0.16, 'metal', BLANCO);
  }
}
