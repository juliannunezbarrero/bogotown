export const medidas = { ancho: 20.6, fondo: 66.9, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 11;
  const NEGRO = 0x1d2023, FASCIA = 0x2b2f33, MONT = 0x15181a, GRIS = 0x3b4045;
  const ORO = 0xe8641b, TECHO = 0x4a4d4f;

  // ---------- Main volumes ----------
  caja(4.2, 20.4, 0, H, 0.4, 28.4, 'liso', NEGRO);
  caja(0.1, 20.4, 0, H, 28.4, 66.75, 'liso', NEGRO);
  techo(4.4, 20.2, 0.6, 28.4, H + 0.02, 'concreto', TECHO);
  techo(0.3, 20.2, 28.6, 66.5, H + 0.02, 'concreto', TECHO);

  // ---------- Curtain walls ----------
  const niveles = [[0.5, 3.6], [3.85, 7.0], [7.25, 10.35]];
  const frenteV = [0x20272b, 0x252d32, 0x465158];
  const ladoV = [0x2a3237, 0x3a444a, 0x55616a];
  const tono = (c, k) => {
    const d = (k % 3) * 5;
    return c + d * 65536 + d * 256 + d;
  };

  // Main facade: 12 bays
  const nF = 12, f0 = 4.2, f1 = 20.4, wF = (f1 - f0) / nF;
  for (let i = 0; i < nF; i++) {
    for (let j = 0; j < 3; j++) {
      pano('frente', f0 + i * wF, f0 + (i + 1) * wF, niveles[j][0], niveles[j][1], 0.37, 'vidrio', tono(frenteV[j], i * 2 + j));
    }
  }
  for (let i = 0; i <= nF; i++) {
    const x = Math.min(f1 - 0.04, Math.max(f0 + 0.04, f0 + i * wF));
    caja(x - 0.04, x + 0.04, 0.4, 10.4, 0.25, 0.4, 'metal', MONT);
  }
  for (const y of [2.1, 3.6, 5.4, 7.0, 8.8]) {
    const h = (y === 3.6 || y === 7.0) ? 0.25 : 0.06;
    caja(f0, f1, y, y + h, 0.29, 0.4, 'metal', MONT);
  }

  // Long right side: narrow vertical panels
  const nD = 44, d0 = 0.4, d1 = 66.75, wD = (d1 - d0) / nD;
  for (let i = 0; i < nD; i++) {
    for (let j = 0; j < 3; j++) {
      pano('der', d0 + i * wD, d0 + (i + 1) * wD, niveles[j][0], niveles[j][1], 20.43, 'vidrio', tono(ladoV[j], i * 2 + j));
    }
  }
  for (let i = 0; i <= nD; i++) {
    const z = Math.min(d1 - 0.04, Math.max(d0 + 0.04, d0 + i * wD));
    caja(20.4, 20.55, 0.4, 10.4, z - 0.04, z + 0.04, 'metal', MONT);
  }
  for (const y of [3.6, 7.0]) caja(20.4, 20.51, y, y + 0.25, d0, d1, 'metal', MONT);

  // Left side of the front body
  const nI = 18, wI = (28.4 - 0.4) / nI;
  for (let i = 0; i < nI; i++) {
    for (let j = 0; j < 3; j++) {
      pano('izq', 0.4 + i * wI, 0.4 + (i + 1) * wI, niveles[j][0], niveles[j][1], 4.17, 'vidrio', tono(frenteV[j], i * 2 + j));
    }
    const z = 0.44 + i * wI;
    caja(4.05, 4.2, 0.4, 10.4, z - 0.04, z + 0.04, 'metal', MONT);
  }
  for (const y of [3.6, 7.0]) caja(4.09, 4.2, y, y + 0.25, 0.4, 28.4, 'metal', MONT);

  // Plinth
  caja(4.05, 20.55, 0, 0.45, 0.22, 0.4, 'concreto', 0x55575a);
  caja(20.4, 20.57, 0, 0.45, 0.4, 66.75, 'concreto', 0x55575a);
  caja(4.03, 4.2, 0, 0.45, 0.4, 28.4, 'concreto', 0x55575a);

  // Top fascia and parapet
  caja(4.03, 20.57, 10.35, H + 0.3, 0.22, 0.6, 'metal', FASCIA);
  caja(20.2, 20.57, 10.35, H + 0.3, 0.6, 66.75, 'metal', FASCIA);
  caja(4.03, 4.4, 10.35, H + 0.3, 0.6, 28.4, 'metal', FASCIA);
  caja(0.1, 20.4, H, H + 0.3, 66.5, 66.75, 'metal', FASCIA);
  caja(0.1, 0.3, H, H + 0.3, 28.4, 66.5, 'metal', FASCIA);
  caja(0.1, 4.2, H, H + 0.3, 28.4, 28.6, 'metal', FASCIA);

  // ---------- Set-back black block on the left ----------
  baranda('frente', 0.2, 4.1, H + 0.3, 28.5, { alto: 0.9, color: 0x3a4044, cada: 0.6 });
  baranda('izq', 28.5, 38, H + 0.3, 0.2, { alto: 0.9, color: 0x3a4044, cada: 0.8 });
  for (const y of [3.6, 7.2]) pano('frente', 0.1, 4.05, y, y + 0.05, 28.38, 'metal', GRIS);
  // Plain left side with a few high windows
  for (let i = 0; i < 7; i++) {
    const z = 32 + i * 5;
    ventana('izq', z, z + 2.4, 4.8, 6.4, 0.1, { vidrio: 0x2a3237, marco: MONT, nx: 2 });
    ventana('izq', z, z + 2.4, 8.2, 9.8, 0.1, { vidrio: 0x36424a, marco: MONT, nx: 2 });
  }
  // Rear
  rejilla(1, 19.6, 3.9, 10.3, 6, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 66.75, { vidrio: 0x303a40, marco: MONT, nx: 2 });
  }, { margenX: 0.4, margenY: 0.6 });
  pano('fondo', 3, 7, 0, 3.2, 66.78, 'metal', GRIS);
  ventana('fondo', 13, 14.6, 0.05, 2.5, 66.75, { vidrio: 0x2a3237, marco: MONT });

  // ---------- Entrance and orange bank portal ----------
  caja(10.8, 13.7, 0, 3.05, 0.1, 0.4, 'metal', MONT);
  ventana('frente', 10.9, 13.6, 0.15, 2.95, 0.1, { vidrio: 0x36434a, marco: 0x2b2f33, nx: 3 });
  caja(5, 14.4, 0, 0.15, -1.4, 0.3, 'concreto', 0x77787a);
  caja(10.6, 10.9, 0.15, 3.2, -1.3, -0.95, 'liso', ORO);
  caja(12.7, 13.3, 0.15, 3.2, -1.3, -0.95, 'liso', ORO);
  caja(10.4, 13.9, 3.2, 4.3, -1.35, 0.3, 'liso', ORO);
  caja(10.6, 13.9, 2.95, 3.2, -1.2, 0.3, 'liso', 0xd9d6d0);
  aviso('frente', 12.2, 13.6, 3.35, 4.15, -1.38, 'Itaú', { fondo: 0x20222d, tinta: 0xffffff });
  baranda('frente', 5.1, 10.4, 0.15, -1.3, { alto: 0.95, color: 0x2b2f33, cada: 0.6 });

  // ---------- Rooftop volumes ----------
  // Front volume with a rising top on its left half
  const zA = 5, zB = 11.5;
  caja(12.5, 17.4, H, 14.1, zA, zB, 'liso', 0x34393d);
  cuad([8, H, zA], [12.5, H, zA], [12.5, 14.0, zA], [8, 12.7, zA], 'liso', GRIS);
  cuad([8, H, zB], [12.5, H, zB], [12.5, 14.0, zB], [8, 12.7, zB], 'liso', GRIS);
  cuad([8, H, zA], [8, H, zB], [8, 12.7, zB], [8, 12.7, zA], 'liso', GRIS);
  cuad([8, 12.7, zA], [12.5, 14.0, zA], [12.5, 14.0, zB], [8, 12.7, zB], 'metal', TECHO);
  caja(5.8, 8, H, 12.1, 6, 10.5, 'liso', GRIS);
  caja(6.7, 6.78, 12.1, 13.3, 7, 7.08, 'metal', 0x9a9d9f);
  caja(6.4, 7.1, 13.0, 13.5, 6.94, 7.0, 'metal', 0xb5b8ba);
  for (const x of [13.7, 14.95, 16.2]) pano('frente', x, x + 0.06, H, 14.1, zA - 0.02, 'metal', MONT);

  // Low link beneath the sawtooth skylights
  caja(6.5, 17.6, H, 11.9, 11.5, 29, 'liso', 0x2a2e31);
  // Sawtooth: vertical front, roof sloping down to the back
  const a = 6.5, b = 17.6, yb = 11.9, yt = 14.5, ye = 12.2;
  for (let i = 0; i < 3; i++) {
    const z0 = 12.2 + i * 5.5, zm = z0 + 1.1, z1 = z0 + 5.2;
    caja(a, b, yb, yt, z0, zm, 'liso', NEGRO);
    cuad([b, yb, zm], [b, yb, z1], [b, ye, z1], [b, yt, zm], 'liso', 0x4a5055);
    cuad([a, yb, zm], [a, yb, z1], [a, ye, z1], [a, yt, zm], 'liso', 0x4a5055);
    cuad([a, yt, zm], [b, yt, zm], [b, ye, z1], [a, ye, z1], 'metal', 0x565b5f);
    cuad([a, yb, z1], [b, yb, z1], [b, ye, z1], [a, ye, z1], 'liso', NEGRO);
    pano('frente', a + 0.4, b - 0.4, 12.5, 14.2, z0 - 0.03, 'vidrio', 0x3a464d);
  }
  // Box behind the teeth, with antennas
  caja(8, 17.6, H, 13.9, 29, 34.5, 'liso', 0x3f4549);
  for (let i = 0; i < 4; i++) {
    const x = 14 + i * 0.8;
    caja(x, x + 0.08, 13.9, 15.1 + (i % 2) * 0.4, 32, 32.08, 'metal', 0x8d9194);
    caja(x - 0.08, x + 0.16, 14.4, 15.1, 31.9, 32.0, 'metal', 0xb0b3b5);
  }
  // Long low rear penthouse, stepped
  caja(6, 17.8, H, 12.9, 34.5, 48, 'liso', 0x3a3f43);
  caja(6, 17.8, H, 12.4, 48, 63, 'liso', 0x33383c);
  techo(6.1, 17.7, 34.6, 47.9, 12.92, 'concreto', TECHO);
  techo(6.1, 17.7, 48.1, 62.9, 12.42, 'concreto', TECHO);
  for (let i = 0; i < 9; i++) {
    const z = 36 + i * 3;
    pano('der', z, z + 0.06, H, 12.35, 17.83, 'metal', MONT);
  }
  // Rooftop equipment
  caja(9, 11.5, 12.4, 13.5, 51, 54, 'metal', 0x777b7e);
  caja(9, 11.5, 12.4, 13.3, 56, 58.5, 'metal', 0x777b7e);
}
