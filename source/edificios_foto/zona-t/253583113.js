export const medidas = { ancho: 10.5, fondo: 18.4, alto: 9.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1e21, MARCO = 0x141518, GRIS = 0x37383c, VALLA = 0x58595d;
  const VID = 0x46525a, VIDOSC = 0x2a3238, BLANCO = 0xf1f1f4, MURO = 0x6b6c6c;
  const F = 1.0; // upper facade plane, set back behind the canopy

  // ---------- Massing ----------
  caja(0.3, 10.3, 3.5, 8.0, F, 13.2, 'liso', NEGRO);
  caja(0.3, 10.3, 0, 3.5, 4.0, 13.2, 'liso', NEGRO);
  caja(0.3, 5.9, 0, 7.0, 13.2, 18.1, 'concreto', MURO);
  // ground floor around the recesses
  caja(0.3, 0.5, 0, 3.5, 0, 4.0, 'liso', NEGRO);
  caja(0.5, 4.2, 0, 3.5, 1.8, 4.0, 'liso', 0x17181a);
  caja(4.2, 4.32, 0, 3.5, 0, 4.0, 'liso', GRIS);
  caja(6.8, 7.0, 0, 3.5, 0, 4.0, 'liso', NEGRO);
  caja(7.0, 10.3, 0, 3.5, F, 4.0, 'liso', NEGRO);

  // ---------- Canopy and main sign ----------
  caja(0.3, 7.0, 3.42, 3.68, -0.5, F, 'metal', 0x2a2b2f);
  caja(7.0, 10.3, 3.42, 3.68, 0.75, F, 'metal', MARCO);
  caja(0.6, 6.2, 3.68, 4.5, -0.32, -0.22, 'liso', NEGRO);
  aviso('frente', 0.6, 6.2, 3.7, 4.48, -0.34, 'CHUZALES', {fondo: NEGRO, tinta: BLANCO});

  // ---------- Food counter bay ----------
  caja(0.5, 4.2, 0, 1.4, 0, 0.3, 'liso', 0x303135);
  caja(0.5, 4.2, 1.4, 1.46, -0.05, 0.4, 'metal', MARCO);
  aviso('frente', 1.1, 3.7, 0.65, 1.2, -0.02, 'EL CHUZALES', {fondo: 0x303135, tinta: BLANCO});
  aviso('frente', 1.6, 3.2, 0.42, 0.6, -0.02, 'COMIDAS RAPIDAS', {fondo: 0x303135, tinta: BLANCO});
  ventana('frente', 0.6, 4.1, 1.5, 3.3, 1.8, {vidrio: 0x1b2024, marco: MARCO, nx: 3, ny: 1});
  for (let i = 0; i < 9; i++) {
    const x = 0.75 + i * 0.4, z = 0.35 + (i % 3) * 0.4;
    caja(x - 0.01, x + 0.01, 3.2, 3.42, z - 0.01, z + 0.01, 'liso', MARCO);
    caja(x - 0.04, x + 0.04, 3.13, 3.21, z - 0.04, z + 0.04, 'liso', 0xffdf9a);
  }

  // ---------- Recessed entrance ----------
  caja(4.32, 6.8, 0, 0.06, 0, 4.0, 'liso', 0x242528);
  techo(4.6, 6.5, 0.25, 0.6, 0.075, 'liso', 0xb9982c);
  ventana('frente', 4.6, 6.5, 0.06, 2.6, 4.0, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1});
  for (const y of [1.05, 2.1]) caja(6.76, 6.8, y, y + 0.06, 0.2, 3.9, 'liso', 0x34353a);
  pano('izq', 1.3, 1.65, 1.45, 2.1, 6.78, 'liso', 0xd9d5c8);

  // ---------- Right-hand glazed shopfront ----------
  const CLARO = 0xa4adab;
  ventana('frente', 7.05, 8.4, 0.12, 2.6, F, {vidrio: CLARO, marco: MARCO, grosor: 0.09});
  ventana('frente', 7.05, 8.4, 2.68, 3.38, F, {vidrio: CLARO, marco: MARCO, grosor: 0.09});
  ventana('frente', 8.6, 10.15, 0.05, 2.6, F, {vidrio: CLARO, marco: MARCO, grosor: 0.1, nx: 2, ny: 1});
  ventana('frente', 8.6, 10.15, 2.68, 3.38, F, {vidrio: CLARO, marco: MARCO, grosor: 0.09});
  caja(8.4, 8.6, 0, 3.42, 0.8, F, 'metal', MARCO);
  caja(10.12, 10.3, 0, 3.42, 0.8, F, 'metal', MARCO);
  caja(9.34, 9.37, 0.95, 1.45, 0.88, F, 'metal', 0xb5b7b8);
  aviso('frente', 7.15, 7.6, 2.8, 3.05, 0.92, 'SALIDA', {fondo: 0xd8a52c, tinta: 0x222222});

  // ---------- Upper curtain wall: 3 rows, 3 structural bays ----------
  const filas = [[3.76, 5.02], [5.14, 6.42], [6.54, 7.76]];
  const vanos = [[0.45, 1.5], [1.5, 3.42], [3.64, 6.1], [6.32, 8.9], [8.9, 10.15]];
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < vanos.length; i++) {
      ventana('frente', vanos[i][0], vanos[i][1], filas[j][0], filas[j][1], F,
        {vidrio: (i === 2 || j === 0) ? VIDOSC : VID, marco: MARCO, grosor: 0.06});
    }
  }
  for (const c of [[0.3, 0.45], [3.42, 3.64], [6.1, 6.32], [10.15, 10.3]])
    caja(c[0], c[1], 3.68, 7.8, 0.82, F, 'metal', MARCO);
  for (const y of [5.02, 6.42]) caja(0.3, 10.3, y, y + 0.12, 0.86, F, 'metal', MARCO);
  // open awning pane, lower left
  cuad([0.5, 4.98, 0.92], [1.46, 4.98, 0.92], [1.46, 4.68, 0.5], [0.5, 4.68, 0.5], 'vidrio', 0x65737a);
  caja(0.5, 1.46, 4.65, 4.7, 0.48, 0.53, 'metal', MARCO);
  for (const x of [0.5, 1.43]) caja(x, x + 0.03, 4.66, 4.69, 0.5, F, 'metal', MARCO);

  // blank grey billboard
  caja(2.75, 7.0, 5.65, 7.52, 0.58, F, 'metal', 0x2b2c2f);
  pano('frente', 2.8, 6.95, 5.7, 7.47, 0.56, 'liso', VALLA);

  // ---------- Roof edge and rooftop sign ----------
  caja(0.3, 10.3, 7.78, 8.02, 0.7, F, 'metal', MARCO);
  caja(1.5, 8.6, 8.0, 9.12, 0.75, 1.05, 'liso', GRIS);
  aviso('frente', 4.5, 5.75, 8.55, 8.98, 0.73, 'MÁS', {fondo: GRIS, tinta: BLANCO});
  aviso('frente', 4.5, 6.75, 8.12, 8.55, 0.73, 'POPULAR', {fondo: GRIS, tinta: BLANCO});
  aviso('frente', 6.75, 7.6, 8.12, 8.36, 0.73, 'bakery', {fondo: GRIS, tinta: BLANCO});
  const cx = 3.9, cy = 8.56, R = 0.5, r = 0.39, N = 20;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    cuad([cx + R * Math.cos(a), cy + R * Math.sin(a), 0.72],
         [cx + R * Math.cos(b), cy + R * Math.sin(b), 0.72],
         [cx + r * Math.cos(b), cy + r * Math.sin(b), 0.72],
         [cx + r * Math.cos(a), cy + r * Math.sin(a), 0.72], 'liso', BLANCO);
  }
  caja(cx - 0.28, cx + 0.28, cy - 0.07, cy + 0.07, 0.69, 0.75, 'liso', BLANCO);
  caja(cx - 0.07, cx + 0.07, cy - 0.28, cy + 0.28, 0.68, 0.75, 'liso', BLANCO);

  baranda('frente', 0.35, 1.5, 8.02, 0.85, {alto: 0.9, color: 0x303236, cada: 0.6});
  baranda('frente', 8.6, 10.25, 8.02, 0.85, {alto: 0.9, color: 0x303236, cada: 0.6});
  baranda('der', 0.85, 7.0, 8.0, 10.24, {alto: 0.9, color: 0x303236, cada: 0.9});
  baranda('izq', 0.85, 7.0, 8.0, 0.36, {alto: 0.9, color: 0x303236, cada: 0.9});

  // ---------- Roofs ----------
  techo(0.32, 10.28, 1.05, 13.18, 8.02, 'concreto', 0x77787a);
  caja(0.3, 0.45, 8.0, 8.35, 7.0, 13.2, 'concreto', MURO);
  caja(10.15, 10.3, 8.0, 8.35, 7.0, 13.2, 'concreto', MURO);
  caja(0.45, 10.15, 8.0, 8.35, 13.05, 13.2, 'concreto', MURO);
  caja(1.2, 3.8, 8.0, 9.1, 9.8, 12.4, 'concreto', 0x7c7d7d);
  ventana('frente', 2.0, 2.9, 8.05, 9.0, 9.8, {vidrio: VIDOSC, marco: MARCO});
  caja(6.6, 7.9, 8.0, 8.7, 9.5, 10.6, 'metal', 0x9a9d9f);
  techo(0.32, 5.88, 13.22, 18.08, 7.02, 'concreto', 0x7d7e7e);
  caja(0.3, 5.9, 7.0, 7.25, 17.95, 18.1, 'concreto', MURO);
  caja(0.3, 0.45, 7.0, 7.25, 13.2, 17.95, 'concreto', MURO);
  caja(5.75, 5.9, 7.0, 7.25, 13.2, 17.95, 'concreto', MURO);

  // ---------- Party walls and rear ----------
  pano('izq', 1.3, 13.2, 0, 8.0, 0.29, 'concreto', 0x5b5e60);
  pano('der', 1.3, 13.2, 0, 8.0, 10.31, 'concreto', 0x4b4d50);
  for (const y of [1.0, 4.4]) {
    ventana('fondo', 0.9, 2.7, y, y + 1.6, 18.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 3.4, 5.2, y, y + 1.6, 18.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('der', 14.4, 16.6, y, y + 1.6, 5.9, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  pano('fondo', 5.9, 10.3, 0, 8.0, 13.21, 'concreto', MURO);
  ventana('fondo', 6.6, 9.6, 4.5, 6.6, 13.21, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 7.2, 9.0, 0.05, 2.4, 13.21, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
}
