export const medidas = { ancho: 30.4, fondo: 19.4, alto: 18.1 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb4b7b8, GRIS2 = 0xa6a9ab, CLARO = 0xc6c8c8, OSC = 0x2b2f32;
  const MADERA = 0xb9803c, CANOPY = 0x4b5054, GRAVA = 0x85878a;
  const VID = [0x8f9c9b, 0xa9b1ae, 0x9aa6a4, 0x77858a, 0x87908f, 0x6b7a7f];
  const X0 = 5.7, X1 = 30.1, ZB = 18.4;   // main block
  const W0 = 6.35, W1 = 29.2, PASO = (W1 - W0) / 6, R = 0.25;
  // horizontal face visible from below
  const sofito = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- Main massing ----------
  caja(X0, 14.1, 0, 3.6, R, ZB, 'liso', GRIS);
  caja(14.1, 17.2, 0, 3.6, 1.3, ZB, 'liso', GRIS2);
  caja(17.2, X1, 0, 3.6, R, ZB, 'liso', GRIS);
  caja(X0, X1, 3.6, 13.0, R, ZB, 'liso', GRIS);
  techo(X0 + 0.2, X1 - 0.2, 0.25, ZB - 0.2, 13.02, 'concreto', GRAVA);

  // Side and rear parapets of the top terrace
  caja(X0, X0 + 0.2, 13.0, 13.8, R, ZB, 'liso', GRIS);
  caja(X1 - 0.2, X1, 13.0, 13.8, R, ZB, 'liso', GRIS);
  caja(X0 + 0.2, X1 - 0.2, 13.0, 13.8, ZB - 0.2, ZB, 'liso', GRIS);

  // Rear-left volume, projecting from the blank side wall
  caja(4.7, X0, 0, 13.8, 7.45, 18.25, 'liso', GRIS);

  // Low wing, flush with the street facade
  caja(0.12, X0, 0, 4.2, 0, 5.85, 'liso', GRIS);
  caja(0.12, X0, 4.2, 4.28, 0, 0.25, 'liso', 0x8c8f90);
  caja(0.12, 0.35, 4.2, 4.28, 0.25, 5.85, 'liso', 0x8c8f90);
  ventana('frente', 0.35, 2.3, 1.1, 3.35, 0, {vidrio: 0x6b7a7f, marco: OSC, nx: 3, ny: 1});

  // Low rear-left volume with dark screen
  caja(0.15, 4.7, 0, 3.5, 7.45, 18.2, 'liso', GRIS2);
  caja(0.15, 0.27, 3.5, 4.4, 7.45, 18.2, 'metal', OSC);

  // ---------- Main facade: skin in front of the window ribbons ----------
  caja(X0, W0, 0, 13.8, 0, R, 'liso', GRIS);
  caja(W1, X1, 0, 13.8, 0, R, 'liso', GRIS);
  const bandas = [[3.6, 4.95], [6.45, 7.9], [9.4, 10.9], [12.4, 13.8]];
  for (const [a, b] of bandas) {
    caja(W0, W1, a, b, 0, R, 'liso', GRIS);
    if (a > 4) sofito(W0, W1, 0, R, a, 0x6f7273);
  }
  // Thin copings and dark sills
  caja(X0, X1, 13.8, 13.86, 0, 0.27, 'liso', 0x94979a);
  for (const y of [4.95, 7.9, 10.9]) caja(W0, W1, y, y + 0.05, -0.03, R, 'metal', 0x3b3f42);

  // One bay: narrow sash, wide pane, narrow sash
  const modulo = (a, b, y0, y1, k) => {
    const s = 0.55, v = VID[k % VID.length];
    const o = {marco: OSC, grosor: 0.06, saliente: 0.06};
    ventana('frente', a, a + s, y0, y1, R, {...o, vidrio: 0x56656b});
    ventana('frente', a + s, b - s, y0, y1, R, {...o, vidrio: v});
    ventana('frente', b - s, b, y0, y1, R, {...o, vidrio: 0x56656b});
  };
  const filas = [[5.0, 6.45], [7.95, 9.4], [10.95, 12.4]];
  filas.forEach(([y0, y1], f) => {
    for (let i = 0; i < 6; i++) {
      const a = W0 + i * PASO, b = a + PASO;
      modulo(a + (i ? 0.13 : 0), b - (i < 5 ? 0.13 : 0), y0, y1, i * 2 + f * 5 + (i >> 1));
      if (i) caja(a - 0.13, a + 0.13, y0, y1, 0.08, R, 'liso', MADERA);
    }
  });

  // ---------- Ground floor ----------
  caja(12.4, 14.1, 0, 3.6, 0, R, 'liso', GRIS);
  caja(17.2, 21.6, 0, 3.6, 0, R, 'liso', CLARO);
  for (const [a, b] of [[W0, 12.4], [21.6, W1]]) {
    caja(a, b, 0, 1.3, 0, R, 'liso', GRIS);
    caja(a, b, 3.5, 3.6, 0, R, 'liso', GRIS);
    sofito(a, b, 0, R, 3.5, 0x6f7273);
    caja(a, b, 1.3, 1.35, -0.03, R, 'metal', 0x3b3f42);
  }
  modulo(W0, 10.03, 1.35, 3.5, 3);
  caja(10.03, 10.29, 1.35, 3.5, 0.08, R, 'liso', MADERA);
  ventana('frente', 10.29, 11.85, 1.35, 3.5, R, {vidrio: 0x77858a, marco: OSC});
  ventana('frente', 11.85, 12.4, 1.35, 3.5, R, {vidrio: 0x56656b, marco: OSC});
  modulo(21.6, 25.27, 1.35, 3.5, 5);
  caja(25.27, 25.53, 1.35, 3.5, 0.08, R, 'liso', MADERA);
  modulo(25.53, W1, 1.35, 3.5, 3);

  // Recessed entrance with a dark barred gate
  sofito(14.1, 17.2, 0, 1.3, 3.59, 0x5a5d5f);
  pano('der', 0, 1.3, 0, 3.6, 14.1, 'liso', GRIS2);
  pano('izq', 0, 1.3, 0, 3.6, 17.2, 'liso', GRIS2);
  caja(14.1, 17.2, 0, 0.08, 0.1, 1.3, 'concreto', 0x7b7d7e);
  ventana('frente', 14.15, 17.15, 0.08, 3.3, 1.3, {vidrio: 0x30383c, marco: 0x1d1f21, grosor: 0.1, nx: 4, ny: 2});
  for (let i = 0; i <= 18; i++) {
    const x = 14.2 + i * 0.16;
    caja(x, x + 0.035, 0.08, 3.2, 1.17, 1.21, 'metal', 0x1d1f21);
  }
  for (const y of [0.15, 1.2, 2.3, 3.14]) caja(14.1, 17.2, y, y + 0.07, 1.16, 1.3, 'metal', 0x1d1f21);

  // Round dark plaque beside the door
  const cx = 18.2, cy = 2.35, r = 0.27;
  for (let i = 0; i < 6; i++) {
    const t0 = i * Math.PI / 6, t1 = (i + 1) * Math.PI / 6;
    cuad([cx + r * Math.cos(t0), cy + r * Math.sin(t0), -0.02],
         [cx + r * Math.cos(t1), cy + r * Math.sin(t1), -0.02],
         [cx - r * Math.cos(t0), cy - r * Math.sin(t0), -0.02],
         [cx - r * Math.cos(t1), cy - r * Math.sin(t1), -0.02], 'metal', 0x34383a);
  }

  // Entrance canopy and columns
  caja(13.9, 24.5, 3.38, 3.8, -1.45, 0, 'metal', CANOPY);
  sofito(13.9, 24.5, -1.45, 0, 3.375, 0x6a6e71);
  caja(13.88, 24.52, 3.72, 3.84, -1.48, 0, 'metal', 0x3a3e41);
  for (const x of [19.4, 24.2]) caja(x, x + 0.17, 0, 3.4, -1.4, -1.23, 'metal', CANOPY);

  // ---------- Left side: ribbon windows on the rear volume ----------
  for (const y of [5.15, 8.1, 11.1]) {
    pano('izq', 8.0, 17.7, y - 0.06, y + 1.16, 4.69, 'liso', 0x4a4e4c);
    for (let i = 0; i < 11; i++) {
      const w = 9.7 / 11, a = 8.0 + i * w;
      ventana('izq', a + 0.07, a + w - 0.07, y, y + 1.1, 4.69,
        {vidrio: i % 3 ? 0x66757a : 0x83908f, marco: 0x8d8f7d, grosor: 0.05, saliente: 0.07});
    }
    caja(4.6, 4.7, y - 0.12, y - 0.05, 7.95, 17.75, 'liso', CLARO);
  }

  // ---------- Penthouse, set back under the roof slab ----------
  caja(6.6, 15.7, 13.0, 14.95, 3.4, 17.6, 'liso', CLARO);
  caja(15.7, 29.1, 13.0, 14.95, 1.4, 17.6, 'liso', CLARO);
  for (let i = 0; i < 3; i++)
    ventana('frente', 6.8 + i * 2.75, 9.5 + i * 2.75, 13.1, 14.85, 3.4, {vidrio: 0x5b686d, marco: OSC, nx: 2});
  for (const a of [18.1, 23.4]) {
    const l = a < 20 ? 4.5 : 5.3;
    ventana('frente', a, a + 0.8, 13.1, 14.85, 1.4, {vidrio: 0x46545a, marco: OSC});
    ventana('frente', a + 0.8, a + l - 0.8, 13.1, 14.85, 1.4, {vidrio: 0x606d71, marco: OSC, nx: 2});
    ventana('frente', a + l - 0.8, a + l, 13.1, 14.85, 1.4, {vidrio: 0x46545a, marco: OSC});
  }
  for (let i = 0; i < 5; i++)
    ventana('izq', 3.7 + i * 2.7, 6.3 + i * 2.7, 13.2, 14.85, 6.6, {vidrio: 0x46545a, marco: OSC, nx: 2});
  for (let i = 0; i < 4; i++)
    ventana('der', 2.6 + i * 3.6, 5.4 + i * 3.6, 13.2, 14.85, 29.1, {vidrio: 0x55636a, marco: OSC, nx: 2});
  // End support of the slab
  caja(29.1, 29.9, 13.0, 14.95, 6.0, 6.3, 'liso', CLARO);

  // ---------- Roof slab with two slatted openings ----------
  const Y0 = 14.95, Y1 = 15.85, S0 = 4.65, zA = 0.85, zB = 2.75;
  const losa = (x0, x1, z0, z1) => {
    caja(x0, x1, Y0, Y1, z0, z1, 'liso', CLARO);
    sofito(x0, x1, z0, z1, Y0 - 0.005, 0xb5b3b0);
  };
  losa(S0, X1, 0, zA);
  losa(S0, X1, zB, ZB);
  losa(S0, 6.7, zA, zB);
  losa(12.6, 13.1, zA, zB);
  losa(15.4, X1, zA, zB);
  for (const [a, b, n] of [[6.7, 12.6, 11], [13.1, 15.4, 5]]) {
    const p = (b - a) / n;
    for (let i = 1; i < n; i++) {
      const x = a + i * p;
      caja(x - 0.06, x + 0.06, 15.1, 15.75, zA, zB, 'liso', 0xd8d9d7);
    }
  }
  techo(S0 + 0.3, X1 - 0.3, zB + 0.2, ZB - 0.3, Y1 + 0.02, 'concreto', GRAVA);
  // Metal edge flashing
  caja(S0, X1, Y1, Y1 + 0.06, 0, 0.18, 'metal', 0x8b8e90);
  caja(S0, S0 + 0.18, Y1, Y1 + 0.06, 0.18, ZB, 'metal', 0x8b8e90);
  caja(X1 - 0.18, X1, Y1, Y1 + 0.06, 0.18, ZB, 'metal', 0x8b8e90);
  caja(S0 + 0.18, X1 - 0.18, Y1, Y1 + 0.06, ZB - 0.18, ZB, 'metal', 0x8b8e90);

  // Lift / machine room and vents
  caja(18.9, 24.4, Y1, 17.7, 6.0, 10.8, 'liso', CLARO);
  caja(18.85, 24.45, 17.7, 17.78, 5.95, 10.85, 'liso', 0x94979a);
  caja(19.2, 19.6, 17.78, 18.05, 6.4, 6.8, 'metal', 0x4a4d50);
  caja(20.3, 20.6, 17.78, 18.1, 6.4, 6.7, 'metal', 0x4a4d50);
  pano('der', 7.6, 8.6, Y1 + 0.05, 17.5, 24.41, 'metal', 0x6b6f72);
  caja(10.0, 11.2, Y1, 16.35, 9.0, 10.2, 'metal', 0x9a9d9f);

  // ---------- Right side: mostly blank, small service windows ----------
  for (const y of [5.15, 8.1, 11.1])
    for (const z of [9.0, 13.2])
      ventana('der', z, z + 2.4, y, y + 1.1, X1, {vidrio: 0x66757a, marco: OSC, nx: 3});

  // ---------- Back ----------
  for (const [y0, y1] of filas) {
    for (let i = 0; i < 4; i++) {
      const a = 13.6 + i * 4.0;
      ventana('fondo', a, a + 3.5, y0, y1, ZB, {vidrio: VID[(i + 2) % 6], marco: OSC, nx: 3});
    }
    const yb = y0 - 1.15;
    ventana('fondo', 6.5, 12.3, yb + 0.1, y1, ZB, {vidrio: 0x66757a, marco: OSC, nx: 4});
    caja(6.1, 12.7, yb - 0.2, yb, ZB, 19.3, 'liso', CLARO);
    sofito(6.1, 12.7, ZB, 19.3, yb - 0.205, 0xa0a2a3);
    caja(6.1, 12.7, yb, yb + 0.9, 19.18, 19.3, 'liso', CLARO);
    caja(6.1, 6.22, yb, yb + 0.9, ZB, 19.18, 'liso', CLARO);
    caja(12.58, 12.7, yb, yb + 0.9, ZB, 19.18, 'liso', CLARO);
  }
  for (let i = 0; i < 5; i++)
    ventana('fondo', 7.0 + i * 4.5, 10.2 + i * 4.5, 1.0, 2.9, ZB, {vidrio: 0x5d6b70, marco: OSC, nx: 3});
  for (let i = 0; i < 5; i++)
    ventana('fondo', 7.4 + i * 4.3, 10.9 + i * 4.3, 13.2, 14.85, 17.6, {vidrio: 0x5d6b70, marco: OSC, nx: 2});
}
