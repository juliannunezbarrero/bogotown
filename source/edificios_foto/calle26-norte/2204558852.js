export const medidas = { ancho: 10, fondo: 53, alto: 5.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e8ea, LONA = 0xd9dcde, COSTURA = 0xbfc4c8, NEGRO = 0x25272a;
  const POSTE = 0x17181a, AZUL = 0x2338a0, AZUL2 = 0x1a2a7c, CERCA = 0xf0f0ec;
  const X0 = 0.06, X1 = 9.94, ZF = 1.1, ZB = 52.9, YB = 4.2;

  // Main white hall
  caja(X0, X1, 0, YB, ZF, ZB, 'liso', BLANCO);

  // Low curved gable profile (off-centre ridge, as in the photo)
  const perfil = [
    [X0, 4.62], [1.2, 5.0], [2.6, 5.36], [3.7, 5.56], [4.5, 5.62],
    [5.4, 5.54], [6.8, 5.25], [8.4, 4.8], [X1, YB + 0.02]
  ];
  for (let i = 0; i < perfil.length - 1; i++) {
    const [xa, ya] = perfil[i], [xb, yb] = perfil[i + 1];
    // front and back gables
    cuad([xa, YB, ZF], [xb, YB, ZF], [xb, yb, ZF], [xa, ya, ZF], 'liso', BLANCO);
    cuad([xb, YB, ZB], [xa, YB, ZB], [xa, ya, ZB], [xb, yb, ZB], 'liso', BLANCO);
    // curved roof
    cuad([xa, ya, ZF], [xb, yb, ZF], [xb, yb, ZB], [xa, ya, ZB], 'liso', LONA);
    // front edge trim
    cuad([xa, ya - 0.1, ZF - 0.03], [xb, yb - 0.1, ZF - 0.03], [xb, yb + 0.03, ZF - 0.03], [xa, ya + 0.03, ZF - 0.03], 'liso', COSTURA);
    cuad([xa, ya + 0.03, ZF - 0.03], [xb, yb + 0.03, ZF - 0.03], [xb, yb + 0.02, ZF + 0.15], [xa, ya + 0.02, ZF + 0.15], 'liso', COSTURA);
    // transverse roof seams over the frames
    for (let k = 1; k < 11; k++) {
      const z = ZF + k * (ZB - ZF) / 11;
      cuad([xa, ya + 0.03, z - 0.07], [xb, yb + 0.03, z - 0.07], [xb, yb + 0.03, z + 0.07], [xa, ya + 0.03, z + 0.07], 'liso', COSTURA);
    }
  }
  // left wall strip up to its higher eave
  cuad([X0, YB, ZF], [X0, YB, ZB], [X0, 4.62, ZB], [X0, 4.62, ZF], 'liso', BLANCO);

  // Side walls: dark lower screen, frame posts and eave gutters
  pano('izq', ZF, ZB, 0, 2.6, X0 - 0.02, 'liso', NEGRO);
  pano('der', ZF, ZB, 0, 2.6, X1 + 0.02, 'liso', NEGRO);
  for (let k = 0; k <= 11; k++) {
    const z = ZF + k * (ZB - ZF - 0.14) / 11;
    caja(0, X0 + 0.02, 0, 4.55, z, z + 0.14, 'metal', COSTURA);
    caja(X1 - 0.02, 10, 0, 4.15, z, z + 0.14, 'metal', COSTURA);
  }
  caja(0, X0 + 0.04, 4.5, 4.62, ZF, ZB, 'metal', 0xaeb3b7);
  caja(X1 - 0.04, 10, 4.08, 4.2, ZF, ZB, 'metal', 0xaeb3b7);

  // Fine vertical seams in the white front
  for (const [x, y] of [[1.2, 4.88], [2.35, 5.15], [6.8, 5.13], [8.4, 4.68]]) {
    pano('frente', x - 0.015, x + 0.015, 2.7, y, ZF - 0.012, 'liso', 0xcfd3d6);
  }

  // Front planting strip and kerb
  caja(0, 10, 0, 0.12, 0, ZF, 'concreto', 0x77756b);
  caja(0, 10, 0, 0.17, 0, 0.1, 'concreto', 0xa3a199);

  // Tall black mesh screen in front of the hall
  caja(0, 10, 0.1, 2.68, 0.92, ZF, 'liso', NEGRO);
  for (let i = 0; i <= 5; i++) {
    const x = i * 1.98;
    caja(x, x + 0.07, 0.1, 2.85, 0.86, 0.94, 'metal', POSTE);
  }
  caja(0, 10, 2.62, 2.7, 0.88, 0.96, 'metal', POSTE);
  caja(0, 10, 1.42, 1.46, 0.89, 0.94, 'metal', 0x34373a);

  // Small floodlights on the screen
  for (const x of [7.45, 8.25]) {
    caja(x, x + 0.05, 2.65, 2.95, 0.88, 0.94, 'metal', POSTE);
    caja(x - 0.13, x + 0.18, 2.88, 3.05, 0.8, 0.94, 'metal', POSTE);
  }

  // White picket fence
  for (let i = 0; i < 48; i++) {
    const x = 0.03 + i * 0.2095;
    caja(x, x + 0.09, 0.12, 1.12, 0.02, 0.055, 'liso', CERCA);
  }
  caja(0, 10, 0.36, 0.44, 0.05, 0.09, 'liso', CERCA);
  caja(0, 10, 0.84, 0.92, 0.05, 0.09, 'liso', CERCA);
  for (let i = 0; i <= 4; i++) {
    const x = i * 2.475;
    caja(x, x + 0.1, 0.1, 1.2, 0.05, 0.15, 'liso', CERCA);
  }
  // fence returns to the building
  for (const x of [0, 9.96]) {
    caja(x, x + 0.04, 0.36, 0.44, 0.08, 0.92, 'liso', CERCA);
    caja(x, x + 0.04, 0.84, 0.92, 0.08, 0.92, 'liso', CERCA);
    for (let k = 0; k < 4; k++) {
      caja(x, x + 0.04, 0.12, 1.12, 0.22 + k * 0.18, 0.31 + k * 0.18, 'liso', CERCA);
    }
  }

  // High gridded window: runs up behind the awning and right behind the round sign
  // (the hidden extent is inferred; only its lower part shows in the photos)
  ventana('frente', 2.72, 5.42, 3.1, 5.05, ZF, {vidrio: 0x40584f, marco: 0x202826, grosor: 0.06, saliente: 0.06, nx: 8, ny: 7});

  // Blue corrugated awning
  const ax0 = 2.62, ax1 = 5.52, zA = 0.35;
  inclinado(ax0, ax1, 4.72, zA, 5.2, ZF, 'metal', AZUL);
  caja(ax0, ax1, 4.48, 4.72, zA, zA + 0.05, 'metal', AZUL);
  for (const x of [ax0, ax1]) {
    cuad([x, 4.48, zA], [x, 4.48, ZF], [x, 5.2, ZF], [x, 4.72, zA], 'metal', AZUL2);
  }
  for (let i = 0; i <= 14; i++) {
    const x = ax0 + i * (ax1 - ax0 - 0.05) / 14;
    inclinado(x, x + 0.05, 4.745, zA, 5.225, ZF, 'metal', AZUL2);
    pano('frente', x, x + 0.05, 4.48, 4.74, zA - 0.012, 'metal', AZUL2);
  }

  // Small blue lamp box left of the awning
  caja(2.2, 2.45, 4.55, 4.85, 0.95, ZF, 'metal', AZUL2);

  // Round black sign on its pole
  const cx = 5.22, cy = 3.6, r = 0.48, zs = 0.62;
  caja(cx - 0.035, cx + 0.035, 0.1, 3.95, zs, zs + 0.07, 'metal', POSTE);
  caja(cx - 0.025, cx + 0.025, 2.5, 2.56, zs + 0.05, 0.95, 'metal', POSTE);
  const disco = (radio, z, color) => {
    const n = 20, p = [];
    for (let i = 0; i <= n; i++) {
      const a = i * 2 * Math.PI / n;
      p.push([cx + radio * Math.cos(a), cy + radio * Math.sin(a), z]);
    }
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p[i], p[i + 1], p[i + 2], 'liso', color);
  };
  disco(r, zs - 0.004, 0xb9bcbc);
  disco(r - 0.03, zs - 0.014, 0x161819);
  aviso('frente', cx - 0.34, cx + 0.34, cy - 0.12, cy + 0.08, zs - 0.024, 'RESTAURANTE', {fondo: 0x161819, tinta: 0xe8e8e4});
  pano('frente', cx - 0.12, cx + 0.12, cy + 0.17, cy + 0.27, zs - 0.024, 'liso', 0xd8d8d4);
  pano('frente', cx - 0.2, cx + 0.2, cy - 0.23, cy - 0.2, zs - 0.024, 'liso', 0xd8d8d4);

  // Plain rear with a service door and a high window
  caja(3.9, 6.1, 0, 2.6, ZB - 0.02, ZB + 0.05, 'metal', 0x8b9195);
  ventana('fondo', 3.9, 6.1, 3.2, 4.0, ZB, {vidrio: 0x40584f, marco: 0x202826, nx: 4, ny: 2});
}
