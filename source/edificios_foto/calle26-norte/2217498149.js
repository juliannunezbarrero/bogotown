export const medidas = { ancho: 11.0, fondo: 12.6, alto: 8.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a5a45, BR2 = 0x87493a, BL = 0xd9d5ca, TEJA = 0x6b4a3e, OSC = 0x2b2a2a;
  const X0 = 0.35, X1 = 11, ZB = 12.25, F = 0.3;

  // ---------- Main volume and front skin with real recesses ----------
  caja(X0, X1, 0, 5.87, F, ZB, 'ladrillo', BR);
  caja(X0, X1, 2.85, 5.87, 0, F, 'ladrillo', BR);
  const puertas = [[1.3, 2.7, 2.5], [5.0, 6.3, 2.7], [7.6, 9.95, 2.85]];
  let prev = X0;
  for (const [a, b, h] of puertas) {
    caja(prev, a, 0, 2.85, 0, F, 'ladrillo', BR);
    if (h < 2.85) caja(a, b, h, 2.85, 0, F, 'ladrillo', BR);
    prev = b;
  }
  caja(prev, X1, 0, 2.85, 0, F, 'ladrillo', BR);

  // Low plinth between openings
  for (const [a, b] of [[X0, 1.14], [2.86, 4.84], [6.46, 7.42], [10.13, X1]])
    caja(a, b, 0, 0.35, -0.04, 0, 'concreto', 0x77706a);

  // White surrounds of the ground floor openings
  for (const [a, b, h] of puertas) {
    caja(a - 0.16, a, 0, h, -0.06, 0.1, 'liso', BL);
    caja(b, b + 0.16, 0, h, -0.06, 0.1, 'liso', BL);
    caja(a - 0.16, b + 0.16, h, h + 0.14, -0.06, 0.1, 'liso', BL);
    caja(a, b, 0, 0.06, 0, F, 'concreto', 0x8c8780);
  }

  // ---------- Left entrance: green door ----------
  caja(1.3, 2.7, 0.06, 2.5, 0.2, F, 'metal', 0x2f7a4c);
  rejilla(1.34, 2.66, 0.12, 2.44, 4, 2, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.19, 'metal', 0x3b8d5a);
  }, {margenX: 0.04, margenY: 0.06});
  // dark canopy and dark sign over it
  cuad([1.05, 2.98, 0], [2.95, 2.98, 0], [2.95, 2.72, -0.6], [1.05, 2.72, -0.6], 'liso', 0x33352f);
  caja(1.05, 2.95, 2.62, 2.72, -0.6, -0.56, 'liso', 0x33352f);
  for (const x of [1.05, 2.91]) caja(x, x + 0.04, 2.66, 2.72, -0.6, 0, 'metal', OSC);
  caja(1.6, 2.5, 3.1, 3.8, -0.14, 0, 'liso', 0x25282a);
  pano('frente', 1.7, 2.4, 3.2, 3.7, -0.15, 'liso', 0x3d4a48);

  // ---------- Middle door: dark opening with grille ----------
  caja(5.0, 6.3, 0.06, 2.7, 0.24, F, 'metal', OSC);
  ventana('frente', 5.06, 5.62, 0.12, 2.64, 0.24, {vidrio: 0x2d3336, marco: 0x3a3532, nx: 2, ny: 4});
  ventana('frente', 5.68, 6.24, 0.12, 2.64, 0.24, {vidrio: 0x2d3336, marco: 0x3a3532, nx: 2, ny: 4});
  // Cream and yellow sign above
  caja(4.85, 6.4, 2.95, 3.8, -0.1, 0, 'liso', 0xd8cd8c);
  pano('frente', 4.92, 6.33, 3.6, 3.75, -0.11, 'liso', 0x5c5a35);
  pano('frente', 4.95, 5.4, 3.02, 3.52, -0.11, 'liso', 0xc6ad3e);
  pano('frente', 5.5, 6.28, 3.32, 3.48, -0.11, 'liso', 0x6d6142);
  pano('frente', 5.5, 6.28, 3.05, 3.2, -0.11, 'liso', 0x8c7a4c);

  // ---------- Shop on the right ----------
  caja(7.6, 9.95, 0.06, 2.85, 0.26, F, 'metal', 0x35312c);
  ventana('frente', 7.64, 8.3, 0.1, 2.8, 0.26, {vidrio: 0x3a4240, marco: 0x4a4238, nx: 1, ny: 2});
  ventana('frente', 8.34, 9.18, 0.1, 2.8, 0.26, {vidrio: 0x4b514a, marco: 0x4a4238, nx: 1, ny: 1});
  ventana('frente', 9.22, 9.91, 0.8, 2.8, 0.26, {vidrio: 0x555a50, marco: 0x4a4238, nx: 1, ny: 2});
  caja(9.22, 9.91, 0.06, 0.8, 0.18, 0.27, 'liso', 0xb89a35);
  pano('frente', 7.74, 8.2, 1.55, 2.2, 0.19, 'liso', 0xd2c25a);

  // Yellow fascia with central logo
  const AM = 0xc9b52b;
  caja(7.2, 10.2, 2.99, 3.92, -0.16, 0, 'liso', AM);
  aviso('frente', 7.28, 8.25, 3.3, 3.65, -0.17, 'Cannabis', {fondo: AM, tinta: 0x3b4423});
  aviso('frente', 9.15, 10.12, 3.3, 3.65, -0.17, 'Medicinal', {fondo: AM, tinta: 0x3b4423});
  const disco = (cx, cy, r, z, col) => {
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
      const c = Math.cos, s = Math.sin;
      cuad([cx + r * c(a), cy + r * s(a), z], [cx + r * c(b), cy + r * s(b), z],
           [cx - r * c(a), cy - r * s(a), z], [cx - r * c(b), cy - r * s(b), z], 'liso', col);
    }
  };
  disco(8.7, 3.46, 0.38, -0.175, 0x5d6b2c);
  disco(8.7, 3.46, 0.29, -0.185, 0xe0d160);
  pano('frente', 8.62, 8.78, 3.26, 3.66, -0.195, 'liso', 0x4f6b2b);

  // Small round sign beside the middle door
  caja(4.42, 4.58, 2.93, 3.07, -0.1, 0, 'metal', OSC);
  disco(4.5, 3.0, 0.24, -0.11, 0xcfc6b4);
  disco(4.5, 3.0, 0.16, -0.12, 0x8a5a3c);

  // Graffiti on the wall between the doors
  pano('frente', 3.1, 4.55, 0.4, 1.75, -0.015, 'liso', 0x554640);
  const graf = [[3.2, 0.6, 0xa9a49b], [3.62, 0.75, 0x38444a], [4.04, 0.55, 0xb0aaa0]];
  for (const [x, y, c] of graf) {
    cuad([x, y, -0.025], [x + 0.14, y, -0.025], [x + 0.4, y + 0.85, -0.025], [x + 0.24, y + 0.9, -0.025], 'liso', c);
    cuad([x + 0.02, y + 0.5, -0.03], [x + 0.36, y + 0.3, -0.03], [x + 0.38, y + 0.42, -0.03], [x + 0.04, y + 0.64, -0.03], 'liso', c);
  }

  // ---------- Upper windows with white surrounds ----------
  const marcoV = (cara, a, b, y0, y1, p) => {
    const g = 0.13, s = 0.08;
    const bx = (u0, u1, v0, v1, d) => {
      if (cara === 'frente') caja(u0, u1, v0, v1, p - d, p, 'liso', BL);
      else if (cara === 'fondo') caja(u0, u1, v0, v1, p, p + d, 'liso', BL);
      else caja(p - d, p, v0, v1, u0, u1, 'liso', BL);
    };
    bx(a - g, a, y0, y1, s);
    bx(b, b + g, y0, y1, s);
    bx(a - g, b + g, y1, y1 + g, s);
    bx(a - g - 0.04, b + g + 0.04, y0 - g, y0, s + 0.06);
    ventana(cara, a, b, y0, y1, p, {vidrio: 0x59636a, marco: 0x57504a, grosor: 0.05, saliente: 0.04, nx: 3, ny: 2});
  };
  for (const [a, b] of [[1.35, 2.7], [4.95, 6.3], [7.95, 9.35]]) marcoV('frente', a, b, 4.2, 5.35, 0);

  // Slim brick relief courses
  caja(X0, X1, 5.55, 5.63, -0.04, 0, 'ladrillo', BR2);

  // Downpipes
  for (const x of [7.0, 10.72]) {
    caja(x, x + 0.1, 0, 5.7, -0.11, 0, 'metal', 0x6a4030);
    for (const y of [1.2, 2.7, 4.4]) caja(x - 0.03, x + 0.13, y, y + 0.05, -0.12, 0, 'metal', 0x4d3026);
  }

  // ---------- Left side ----------
  for (const z of [2.0, 5.6, 9.2]) marcoV('izq', z, z + 1.35, 4.2, 5.35, X0);
  marcoV('izq', 5.6, 6.95, 1.2, 2.4, X0);
  caja(X0 - 0.04, X0, 0, 0.35, 0, ZB, 'concreto', 0x77706a);

  // ---------- Back ----------
  for (const x of [1.6, 4.9, 8.2]) marcoV('fondo', x, x + 1.35, 4.2, 5.35, ZB);
  marcoV('fondo', 1.6, 2.95, 1.2, 2.4, ZB);
  marcoV('fondo', 8.2, 9.55, 1.2, 2.4, ZB);
  caja(4.95, 6.05, 0, 2.3, ZB, ZB + 0.06, 'metal', 0x4d453e);

  // ---------- White cornice and eaves ----------
  caja(0.2, X1, 5.68, 5.87, -0.2, 0, 'liso', BL);
  caja(0.2, X0, 5.68, 5.87, 0, ZB, 'liso', BL);
  caja(0, X1, 5.87, 6.02, -0.4, 12.6, 'liso', BL);

  // ---------- Tiled roof: hipped at the left, gable at the right ----------
  const E = 6.03, R = 8.2, ZF = -0.4, ZT = 12.6, ZR = 6.1, XH = 3.6;
  cuad([0, E, ZF], [X1, E, ZF], [X1, R, ZR], [XH, R, ZR], 'liso', TEJA);
  cuad([0, E, ZT], [X1, E, ZT], [X1, R, ZR], [XH, R, ZR], 'liso', TEJA);
  cuad([0, E, ZF], [0, E, ZT], [XH, R, ZR + 0.01], [XH, R, ZR - 0.01], 'liso', TEJA);
  cuad([X1, E, ZF], [X1, E, ZT], [X1, R, ZR + 0.01], [X1, R, ZR - 0.01], 'ladrillo', BR2);

  // Raised rows of barrel tiles
  const tonos = [0x7a5546, 0x674539, 0x82604f, 0x5c4238, 0x735041];
  const w = 0.08, al = 0.07;
  let k = 0;
  for (let x = 0.2; x < 10.9; x += 0.27) {
    const t = Math.min(1, x / XH), y = E + (R - E) * t, c = tonos[(k * 3 + (k % 4)) % 5];
    for (const ze of [ZF, ZT]) {
      const z = ze + (ZR - ze) * t;
      cuad([x - w, E, ze], [x, E + al, ze], [x, y + al, z], [x - w, y, z], 'liso', c);
      cuad([x + w, E, ze], [x, E + al, ze], [x, y + al, z], [x + w, y, z], 'liso', c);
    }
    k++;
  }
  for (let z = ZF + 0.2; z < ZT - 0.1; z += 0.27) {
    const t = z < ZR ? (z - ZF) / (ZR - ZF) : (ZT - z) / (ZT - ZR);
    const x = XH * t, y = E + (R - E) * t, c = tonos[(k * 3 + (k % 4)) % 5];
    cuad([0, E, z - w], [0, E + al, z], [x, y + al, z], [x, y, z - w], 'liso', c);
    cuad([0, E, z + w], [0, E + al, z], [x, y + al, z], [x, y, z + w], 'liso', c);
    k++;
  }

  // Ridge and hip caps
  caja(XH - 0.1, X1, R - 0.06, R + 0.12, ZR - 0.13, ZR + 0.13, 'liso', 0x7d5a4a);
  for (const ze of [ZF, ZT]) {
    const s = ze === ZF ? 1 : -1;
    cuad([0, E, ze + s * 0.28], [0.04, E + 0.13, ze + s * 0.04], [XH, R + 0.12, ZR], [XH - 0.14, R, ZR], 'liso', 0x7d5a4a);
    cuad([0.2, E, ze], [0.04, E + 0.13, ze + s * 0.04], [XH, R + 0.12, ZR], [XH + 0.14, R, ZR], 'liso', 0x7d5a4a);
  }
}
