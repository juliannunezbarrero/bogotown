export const medidas = { ancho: 17.6, fondo: 12.5, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xe9eae8, B2 = 0xdcdedc, VERDE = 0x64804a, VERDE2 = 0x4d6638;
  const OSC = 0x20282c, NEGRO = 0x24262a, GRIS = 0x8d8f8d, MARCO = 0xf3f3f0;
  // Main roof profile: ridge at x = 6, long slope down to the right
  const h = x => x < 6 ? 3.0 + x * 1.7 / 6 : 4.7 - (x - 6) * 1.9 / 11.6;
  const Y = 2.6;

  // ---------- Solid bases ----------
  caja(3.95, 8.2, 0, Y, 0.1, 3.5, 'concreto', B);       // low front volume
  caja(8.2, 12.25, 0, Y, 0.1, 12.4, 'concreto', B);     // central volume
  caja(0.75, 8.2, 0, Y, 3.55, 12.4, 'concreto', B);     // left and rear
  caja(12.25, 17.4, 0, Y, 2.15, 6.45, 'concreto', B);   // right wing
  caja(12.25, 16.05, 0, Y, 6.45, 12.4, 'concreto', B);  // right rear
  // oblique left wall
  pano('frente', 0.06, 0.75, 0, Y, 3.55, 'concreto', B);
  cuad([0.06, 0, 3.55], [0.75, 0, 12.4], [0.75, h(0.75), 12.4], [0.06, h(0.06), 3.55], 'concreto', B);

  // ---------- Sloping upper walls ----------
  const muro = (xa, xb, z) => cuad([xa, Y, z], [xb, Y, z], [xb, h(xb), z], [xa, h(xa), z], 'concreto', B);
  const lado = (x, za, zb) => cuad([x, Y, za], [x, Y, zb], [x, h(x), zb], [x, h(x), za], 'concreto', B);
  muro(0.06, 6, 3.55);
  muro(6, 8.2, 3.55);
  muro(8.2, 12.25, 0.1);
  muro(12.25, 17.4, 2.15);
  muro(16.05, 17.4, 6.45);
  muro(0.75, 6, 12.4);
  muro(6, 16.05, 12.4);
  lado(8.2, 0.1, 3.55);
  lado(12.25, 0.1, 2.15);
  lado(17.4, 2.15, 6.45);
  lado(16.05, 6.45, 12.4);

  // ---------- Main green roof ----------
  const e = 0.04;
  const faldon = (xa, xb, za, zb) => cuad(
    [xa, h(xa) + e, za], [xb, h(xb) + e, za], [xb, h(xb) + e, zb], [xa, h(xa) + e, zb], 'liso', VERDE);
  cuad([0.03, h(0.03) + e, 3.5], [6, h(6) + e, 3.5], [6, h(6) + e, 12.45], [0.72, h(0.72) + e, 12.45], 'liso', VERDE);
  faldon(6, 8.1, 3.4, 12.45);
  faldon(8.1, 12.28, -0.12, 12.45);
  faldon(12.28, 17.48, 2.06, 6.48);
  faldon(12.28, 16.1, 6.48, 12.45);
  // white fascias following the slope
  const fascia = (xa, xb, z) => cuad(
    [xa, h(xa) - 0.15, z], [xb, h(xb) - 0.15, z], [xb, h(xb) + e, z], [xa, h(xa) + e, z], 'liso', MARCO);
  fascia(0.03, 6, 3.5);
  fascia(6, 8.1, 3.4);
  fascia(8.1, 12.28, -0.12);
  fascia(12.28, 17.48, 2.06);
  fascia(0.72, 6, 12.45);
  fascia(6, 16.1, 12.45);
  // side roof edges
  cuad([8.1, h(8.1) - 0.15, -0.12], [8.1, h(8.1) - 0.15, 3.5], [8.1, h(8.1) + e, 3.5], [8.1, h(8.1) + e, -0.12], 'liso', MARCO);
  cuad([12.28, h(12.28) - 0.15, -0.12], [12.28, h(12.28) - 0.15, 2.1], [12.28, h(12.28) + e, 2.1], [12.28, h(12.28) + e, -0.12], 'liso', MARCO);
  // right eave gutter
  caja(17.38, 17.5, 2.7, 2.84, 2.08, 6.47, 'metal', B2);
  // ridge cap
  caja(5.9, 6.1, 4.66, 4.79, 3.45, 12.42, 'liso', VERDE2);
  // roof sheet ribs
  for (let i = 0; i < 13; i++) {
    const z = 3.9 + i * 0.68;
    const x1 = z < 6.4 ? 17.45 : (z < 8.9 ? 16.05 : 9.0);
    cuad([6.1, h(6.1) + 0.06, z], [x1, h(x1) + 0.06, z], [x1, h(x1) + 0.06, z + 0.05], [6.1, h(6.1) + 0.06, z + 0.05], 'liso', VERDE2);
  }

  // ---------- Low front volume roof ----------
  inclinado(3.92, 8.2, 2.62, -0.15, 3.12, 3.55, 'liso', VERDE);
  caja(3.92, 8.2, 2.46, 2.62, -0.15, 0.1, 'liso', MARCO);
  cuad([3.95, 2.58, 0.1], [3.95, 2.58, 3.55], [3.95, 3.12, 3.55], [3.95, 2.65, 0.1], 'concreto', B);

  // ---------- Raised rear volume ----------
  caja(9.0, 16.0, 2.6, 4.75, 9.0, 12.35, 'concreto', B);
  caja(8.95, 16.04, 4.7, 4.82, 8.95, 12.4, 'liso', B2);
  ventana('frente', 10.0, 10.8, 4.15, 4.6, 9.0, { vidrio: OSC, marco: MARCO, nx: 3, ny: 2, grosor: 0.05 });
  ventana('frente', 13.6, 15.2, 3.6, 4.4, 9.0, { vidrio: OSC, marco: MARCO, nx: 3 });

  // ---------- Roof light box with grey opening ----------
  caja(6.5, 8.0, 4.2, 5.05, 6.6, 8.4, 'concreto', B);
  inclinado(6.4, 8.1, 5.07, 6.5, 5.3, 8.5, 'liso', 0x4a4643);
  caja(6.5, 8.0, 5.0, 5.28, 8.3, 8.4, 'concreto', B);
  ventana('frente', 6.8, 7.6, 4.55, 4.98, 6.6, { vidrio: 0x5b666c, marco: B2, grosor: 0.05 });

  // ---------- Black water tanks ----------
  const tanque = (cx, cz, y, r, alt) => {
    const n = 12, rb = r * 0.82;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + rb * ca, y, cz + rb * sa], [cx + rb * cb, y, cz + rb * sb],
           [cx + r * cb, y + alt, cz + r * sb], [cx + r * ca, y + alt, cz + r * sa], 'liso', NEGRO);
      cuad([cx + r * ca, y + alt, cz + r * sa], [cx + r * cb, y + alt, cz + r * sb],
           [cx + 0.1 * cb, y + alt + 0.1, cz + 0.1 * sb], [cx + 0.1 * ca, y + alt + 0.1, cz + 0.1 * sa], 'liso', 0x33363a);
    }
    caja(cx - 0.12, cx + 0.12, y + alt, y + alt + 0.12, cz - 0.12, cz + 0.12, 'liso', NEGRO);
  };
  caja(3.4, 5.7, 3.7, 4.72, 8.6, 10.6, 'concreto', B2);
  tanque(4.0, 9.2, 4.72, 0.5, 1.0);
  tanque(5.1, 10.0, 4.72, 0.5, 1.0);
  tanque(12.0, 10.0, 4.82, 0.5, 1.0);

  // ---------- Front: low volume with corner window ----------
  ventana('frente', 4.05, 6.35, 0.8, 2.3, 0.1, { vidrio: OSC, marco: MARCO, nx: 2, grosor: 0.08 });
  ventana('izq', 0.18, 1.0, 0.8, 2.3, 3.95, { vidrio: OSC, marco: MARCO, grosor: 0.06, saliente: 0.04 });
  caja(3.92, 6.45, 0.68, 0.8, 0.0, 0.1, 'liso', MARCO);
  // cream entrance surround and brown door
  caja(6.95, 7.07, 0, 2.4, -0.06, 0.1, 'liso', 0xd9d4c2);
  caja(7.93, 8.05, 0, 2.4, -0.06, 0.1, 'liso', 0xd9d4c2);
  caja(6.95, 8.05, 2.28, 2.4, -0.06, 0.1, 'liso', 0xd9d4c2);
  pano('frente', 7.07, 7.93, 0, 2.28, 0.08, 'liso', 0x5a4032);
  caja(7.78, 7.84, 1.0, 1.15, 0.03, 0.1, 'metal', 0xb0b0a8);

  // ---------- Front: tall gable wall ----------
  ventana('frente', 8.9, 9.5, 1.35, 2.0, 0.1, { vidrio: OSC, marco: MARCO, nx: 2, grosor: 0.05 });
  ventana('frente', 10.1, 11.1, 0.05, 2.2, 0.1, { vidrio: 0x3a4448, marco: MARCO, nx: 2, ny: 3, grosor: 0.09 });
  caja(10.0, 11.2, 0, 0.06, -0.1, 0.1, 'concreto', GRIS);

  // ---------- Front: right wing, white barred windows ----------
  ventana('frente', 12.8, 14.9, 0.3, 2.2, 2.15, { vidrio: OSC, marco: MARCO, nx: 7, ny: 3, grosor: 0.06 });
  caja(12.75, 14.95, 0.2, 0.3, 2.05, 2.15, 'liso', MARCO);
  caja(15.4, 15.75, 1.5, 1.95, 2.11, 2.15, 'liso', 0xe0b52c);
  ventana('frente', 16.2, 17.0, 0.9, 2.1, 2.15, { vidrio: OSC, marco: MARCO, nx: 3, ny: 2, grosor: 0.06 });

  // ---------- Left wing: small high window above blank wall ----------
  ventana('frente', 1.6, 2.7, 2.35, 3.0, 3.55, { vidrio: 0x4a565c, marco: MARCO, nx: 2, grosor: 0.05 });

  // ---------- Right side ----------
  ventana('der', 3.2, 4.8, 0.9, 2.1, 17.4, { vidrio: OSC, marco: MARCO, nx: 4, ny: 2, grosor: 0.06, saliente: 0.05 });
  ventana('der', 8.0, 9.4, 0.9, 2.1, 16.05, { vidrio: OSC, marco: MARCO, nx: 3, grosor: 0.06, saliente: 0.04 });

  // ---------- Back ----------
  ventana('fondo', 2.4, 4.0, 0.9, 2.1, 12.4, { vidrio: OSC, marco: MARCO, nx: 2 });
  ventana('fondo', 6.4, 8.0, 0.9, 2.1, 12.4, { vidrio: OSC, marco: MARCO, nx: 2 });
  pano('fondo', 9.6, 10.5, 0, 2.1, 12.43, 'liso', 0x5a4032);
  ventana('fondo', 12.2, 14.2, 0.9, 2.1, 12.4, { vidrio: OSC, marco: MARCO, nx: 3 });

  // ---------- Weathered plinth ----------
  const Z = 0xb9bab5;
  pano('frente', 3.95, 6.95, 0, 0.18, 0.08, 'concreto', Z);
  pano('frente', 8.05, 10.0, 0, 0.18, 0.08, 'concreto', Z);
  pano('frente', 11.2, 12.25, 0, 0.18, 0.08, 'concreto', Z);
  pano('frente', 12.25, 17.4, 0, 0.18, 2.13, 'concreto', Z);
  pano('frente', 0.06, 3.95, 0, 0.18, 3.53, 'concreto', Z);
}
