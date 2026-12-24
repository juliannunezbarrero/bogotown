export const medidas = { ancho: 31.0, fondo: 11.2, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb8714f, LADO = 0x9c5a40, LADC = 0xc27c5a;
  const NEG = 0x34363c, JUNTA = 0x484b52, OSC = 0x24262a;
  const VID = 0x5f9c9a, VIDO = 0x2f6266, MAR = 0x274347;
  const GRIS = 0x8b8a86, BLA = 0xc9ccce;

  // ---------- GROUND FLOOR (recessed, open parking) ----------
  caja(0.15, 5.1, 0, 3.4, 4.0, 6.0, 'ladrillo', LADO);
  caja(5.05, 24.4, 0, 3.4, 5.0, 11.1, 'concreto', 0x77736d);
  caja(0.15, 0.4, 0, 3.4, 0.55, 4.0, 'ladrillo', LADO);
  pano('frente', 5.3, 16.6, 0, 3.4, 4.97, 'liso', 0x4b4a48);
  pano('frente', 8.6, 11.2, 0, 2.6, 4.94, 'metal', 0x6b6d6f);
  pano('frente', 13.4, 14.6, 0, 2.3, 4.94, 'liso', OSC);
  // columns
  for (const x of [3.6, 7.15, 12.0, 16.6]) {
    const z = x < 7.5 ? 0.9 : 1.5;
    caja(x, x + 0.4, 0, 3.4, z, z + 0.4, 'concreto', 0xb9b2a6);
    for (let k = 0; k < 4; k++) {
      pano('frente', x, x + 0.4, 0.3 + k * 0.3, 0.6 + k * 0.3, z - 0.015, 'liso', k % 2 ? 0x222222 : 0xd9b32c);
    }
  }
  caja(7.2, 7.6, 0, 3.4, 2.4, 2.8, 'ladrillo', LAD);
  // glazed entrance under the black volume
  caja(17.4, 24.4, 0, 3.4, 2.2, 5.0, 'liso', OSC);
  ventana('frente', 17.6, 20.8, 0.1, 3.0, 2.2, { vidrio: 0x2b4247, marco: 0x55595c, nx: 4, ny: 1 });
  ventana('frente', 21.0, 24.2, 0.1, 3.0, 2.2, { vidrio: 0x2b4247, marco: 0x55595c, nx: 4, ny: 1 });
  caja(17.2, 24.35, 3.12, 3.3, 0.95, 2.25, 'metal', BLA);

  // ---------- LEFT BRICK VOLUME ----------
  caja(0.15, 7.6, 3.4, 10.8, 0.6, 6.0, 'ladrillo', LAD);
  cuad([0.15, 3.4, 0.6], [7.6, 3.4, 0.6], [7.6, 3.4, 6.0], [0.15, 3.4, 6.0], 'concreto', 0xa39d92);
  pano('frente', 0.15, 7.6, 3.4, 3.58, 0.585, 'concreto', 0xb9ad9d);
  // coping
  caja(0.15, 7.66, 10.8, 11.05, 0.54, 0.85, 'ladrillo', LADO);
  caja(7.36, 7.66, 10.8, 11.05, 0.85, 6.0, 'ladrillo', LADO);
  caja(0.15, 0.4, 10.8, 11.05, 0.85, 6.0, 'ladrillo', LADO);
  caja(0.4, 7.36, 10.8, 11.05, 5.75, 6.0, 'ladrillo', LADO);
  techo(0.4, 7.36, 0.85, 5.75, 10.82, 'concreto', GRIS);
  ventana('frente', 1.4, 3.45, 4.45, 6.35, 0.6, { vidrio: 0x55706c, marco: 0x4a4038, nx: 2, ny: 1 });
  ventana('frente', 1.4, 3.45, 7.65, 9.5, 0.6, { vidrio: VID, marco: 0x4a4038, nx: 2, ny: 1 });
  ventana('frente', 5.15, 5.7, 5.8, 6.4, 0.6, { vidrio: VID, marco: 0x4a4038 });
  ventana('frente', 5.15, 5.7, 8.9, 9.5, 0.6, { vidrio: VID, marco: 0x4a4038 });

  // ---------- CENTRAL BLACK VOLUME ----------
  caja(5.05, 7.6, 3.4, 10.6, 6.0, 11.1, 'ladrillo', LADO);
  caja(7.6, 24.4, 3.4, 10.6, 1.2, 11.1, 'liso', NEG);
  cuad([7.6, 3.4, 1.2], [24.4, 3.4, 1.2], [24.4, 3.4, 5.0], [7.6, 3.4, 5.0], 'concreto', 0x8d8a84);
  techo(5.3, 24.4, 6.0, 10.85, 10.62, 'concreto', GRIS);
  techo(7.6, 24.4, 1.45, 6.0, 10.62, 'concreto', GRIS);
  caja(7.6, 24.4, 10.6, 11.0, 1.2, 1.45, 'liso', NEG);
  caja(5.05, 24.4, 10.6, 11.0, 10.85, 11.1, 'concreto', 0x8f8a80);
  caja(5.05, 5.3, 10.6, 11.0, 6.0, 10.85, 'concreto', 0x8f8a80);
  // ribbon windows
  ventana('frente', 7.72, 24.3, 5.65, 6.85, 1.2, { vidrio: VIDO, marco: MAR, grosor: 0.05, saliente: 0.04, nx: 14, ny: 1 });
  ventana('frente', 7.72, 24.3, 8.75, 9.95, 1.2, { vidrio: 0x86bdb8, marco: MAR, grosor: 0.05, saliente: 0.04, nx: 14, ny: 1 });
  // stone cladding joints
  const tramos = [[3.4, 5.65], [6.85, 8.75], [9.95, 11.0]];
  for (const [a, b] of tramos) {
    const n = Math.round((b - a) / 0.38);
    for (let i = 1; i < n; i++) {
      const y = a + (b - a) * i / n;
      pano('frente', 7.6, 24.35, y - 0.01, y + 0.01, 1.185, 'liso', JUNTA);
    }
    for (let i = 1; i < 21; i++) {
      const x = 7.6 + 16.8 * i / 21;
      pano('frente', x - 0.008, x + 0.008, a + 0.06, b - 0.06, 1.183, 'liso', JUNTA);
    }
  }
  // logo and sign
  const zl = 1.165, W = 0xf2f2f0;
  const trazo = (xa, ya, xb, yb, g) =>
    cuad([xa, ya, zl], [xa + g, ya, zl], [xb + g, yb, zl], [xb, yb, zl], 'liso', W);
  trazo(15.45, 5.2, 15.66, 4.62, 0.06);
  trazo(15.66, 4.62, 15.9, 5.38, 0.04);
  trazo(15.82, 5.3, 16.02, 5.12, 0.05);
  trazo(16.02, 5.12, 16.0, 4.85, 0.05);
  trazo(16.0, 4.85, 15.7, 4.62, 0.05);
  aviso('frente', 16.2, 18.2, 4.7, 5.25, 1.165, 'DaVinci', { fondo: NEG, tinta: W });

  // ---------- RIGHT GLASS VOLUME ----------
  const xd = z => 30.95 - 0.9 * (z - 0.1) / 11.0; // oblique right side
  caja(24.4, 29.9, 0, 3.0, 1.1, 11.1, 'concreto', 0x6f706e);
  ventana('frente', 24.8, 29.6, 0.2, 2.7, 1.1, { vidrio: 0x2b4a4e, marco: MAR, nx: 5, ny: 1 });
  ventana('der', 1.8, 6.0, 0.2, 2.7, 29.9, { vidrio: 0x2b4a4e, marco: MAR, nx: 4, ny: 1 });
  pano('der', 7.7, 10.6, 0, 2.6, 29.92, 'metal', 0x7d8082);
  caja(24.4, 29.95, 3.0, 11.0, 0.12, 11.1, 'liso', 0x23474b);
  cuad([24.4, 3.0, 0.12], [30.95, 3.0, 0.12], [30.05, 3.0, 11.1], [24.4, 3.0, 11.1], 'concreto', 0xb5b5b0);
  cuad([29.9, 11.0, 0.12], [30.95, 11.0, 0.12], [30.05, 11.0, 11.1], [29.9, 11.0, 11.1], 'concreto', GRIS);
  techo(24.4, 29.95, 0.12, 11.1, 11.015, 'concreto', GRIS);
  cuad([29.9, 3.0, 11.1], [30.05, 3.0, 11.1], [30.05, 11.0, 11.1], [29.9, 11.0, 11.1], 'liso', NEG);
  // front curtain wall
  ventana('frente', 24.4, 30.95, 3.0, 11.0, 0.12, { vidrio: 0x3f7f80, marco: MAR, grosor: 0.05, saliente: 0.04, nx: 6, ny: 8 });
  pano('izq', 0.12, 1.2, 3.0, 11.0, 24.38, 'vidrio', VIDO);
  // side curtain wall, following the oblique lot line
  const lado = (z0, z1, y0, y1, mat, col, o) =>
    cuad([xd(z0) + o, y0, z0], [xd(z1) + o, y0, z1], [xd(z1) + o, y1, z1], [xd(z0) + o, y1, z0], mat, col);
  const muro = (z0, z1, n) => {
    lado(z0, z1, 3.0, 11.0, 'vidrio', 0x39787a, 0);
    for (let i = 0; i <= n; i++) {
      const z = z0 + (z1 - z0 - 0.05) * i / n;
      lado(z, z + 0.05, 3.0, 11.0, 'metal', MAR, 0.015);
    }
    for (let j = 0; j <= 8; j++) {
      const y = 3.0 + 7.95 * j / 8;
      lado(z0, z1, y, y + 0.05, 'metal', MAR, 0.018);
    }
  };
  muro(0.12, 6.5, 6);
  muro(7.3, 10.7, 3);
  lado(10.7, 11.1, 3.0, 11.0, 'liso', NEG, 0.01);
  // brick pier on the right side, joined to the roof tower
  caja(29.7, 30.36, 0, 14.2, 6.5, 7.3, 'ladrillo', LADC);

  // ---------- ROOFTOP VOLUMES ----------
  caja(22.6, 30.1, 10.6, 14.0, 2.2, 7.3, 'ladrillo', LADC);
  caja(22.54, 30.16, 14.0, 14.2, 2.14, 7.3, 'ladrillo', LADO);
  techo(22.7, 30.0, 2.3, 7.2, 14.215, 'concreto', GRIS);
  caja(20.4, 24.0, 10.6, 14.7, 5.6, 9.2, 'ladrillo', LAD);
  caja(20.34, 24.06, 14.7, 14.9, 5.54, 9.26, 'ladrillo', LADO);
  ventana('frente', 21.0, 22.2, 13.1, 14.1, 5.6, { vidrio: VIDO, marco: 0x4a4038, nx: 2 });
  caja(18.4, 20.4, 10.6, 12.2, 5.9, 9.0, 'ladrillo', LADO);
  techo(18.4, 20.4, 5.9, 9.0, 12.215, 'concreto', GRIS);
  caja(24.0, 29.9, 11.0, 12.7, 7.3, 11.0, 'ladrillo', LADC);
  techo(24.0, 29.9, 7.3, 11.0, 12.715, 'concreto', GRIS);
  ventana('der', 7.7, 10.4, 11.4, 12.4, 29.9, { vidrio: VIDO, marco: 0x4a4038, nx: 3 });
  // roof equipment on the black volume
  caja(12.5, 14.1, 10.6, 11.5, 6.5, 7.7, 'metal', 0x9a9c9b);
  caja(15.0, 16.2, 10.6, 11.4, 6.7, 7.7, 'metal', 0x9a9c9b);

  // ---------- BACK ----------
  pano('fondo', 7.6, 24.4, 3.4, 11.0, 11.115, 'ladrillo', LADO);
  for (let f = 0; f < 2; f++) {
    for (let i = 0; i < 7; i++) {
      const x = 8.6 + i * 3.1;
      ventana('fondo', x, x + 1.6, 5.0 + f * 3.1, 6.4 + f * 3.1, 11.115, { vidrio: VIDO, marco: 0x4a4038, saliente: 0.04, nx: 2 });
    }
  }

  // ---------- FRONT BRICK WALL AND METAL FENCE ----------
  const z0 = -1.25, z1 = -1.05;
  caja(0.1, 26.0, 0, 2.1, z0, z1, 'ladrillo', LADC);
  caja(0.1, 26.0, 2.1, 2.17, z0 - 0.03, z1 + 0.03, 'ladrillo', LADO);
  caja(0.15, 0.35, 0, 2.1, z1, 0.6, 'ladrillo', LADC);
  caja(26.0, 30.95, 0, 1.0, z0, z1, 'ladrillo', LADC);
  caja(30.7, 30.9, 0, 1.0, z1, 0.2, 'ladrillo', LADC);
  caja(29.8, 30.9, 0, 1.0, 0.2, 1.2, 'concreto', 0x9a958c);
  // white meter cabinet
  pano('frente', 0.6, 1.6, 0.15, 1.55, z0 - 0.015, 'metal', 0xd4d2cc);
  for (let i = 1; i < 6; i++) {
    pano('frente', 0.65, 1.55, 0.15 + i * 0.23, 0.18 + i * 0.23, z0 - 0.025, 'metal', 0x9d9c98);
  }
  // metal fence
  caja(24.2, 24.32, 2.1, 3.0, z0 + 0.04, z1 - 0.04, 'metal', BLA);
  caja(24.2, 30.92, 2.88, 3.0, z0 + 0.04, z1 - 0.04, 'metal', BLA);
  caja(26.0, 30.92, 1.0, 1.1, z0 + 0.04, z1 - 0.04, 'metal', BLA);
  caja(30.8, 30.92, 1.0, 3.0, z0 + 0.04, z1 - 0.04, 'metal', BLA);
  for (let x = 24.45; x < 30.75; x += 0.17) {
    caja(x, x + 0.08, x < 26 ? 2.1 : 1.05, 2.92, z0 + 0.07, z1 - 0.07, 'metal', BLA);
  }
  caja(30.76, 30.86, 2.88, 3.0, z1 - 0.04, 0.2, 'metal', BLA);
  for (let z = -0.95; z < 0.1; z += 0.17) {
    caja(30.77, 30.85, 1.0, 2.92, z, z + 0.08, 'metal', BLA);
  }
}
