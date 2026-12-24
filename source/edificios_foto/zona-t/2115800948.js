export const medidas = { ancho: 21.8, fondo: 27.0, alto: 20.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8623f, BR2 = 0x8a4c32, BR3 = 0x9c5a3b;
  const DARK = 0x2b2a28, MARCO = 0x3a3632, GRIS = 0x8b8a85, STEP = 0x77706a;
  const V = [0x5f6e76, 0x8d999c, 0x46545b, 0x74838a, 0x505e66];
  const R = 17.8, H = 18.4;            // roof slab, parapet top
  const GS = 3.8, GT = 5.4, P = 3.0;   // ground sill, ground head, storey height

  // ---------- main volumes ----------
  caja(6.6, 21.8, 0, R, 0.35, 26.5, 'ladrillo', BR);
  caja(0.5, 6.6, 0, R, 3.25, 12.6, 'ladrillo', BR);
  caja(3.8, 6.6, 0, R, 12.6, 26.9, 'ladrillo', BR);

  // slightly oblique left boundary wall
  cuad([0.5,0,3.25],[0,0,12.6],[0,H,12.6],[0.5,H,3.25], 'ladrillo', BR3);
  cuad([0,0,12.6],[0.5,0,12.6],[0.5,H,12.6],[0,H,12.6], 'ladrillo', BR3);
  cuad([0.5,R,3.25],[0,R,12.6],[0.5,R,12.6],[0.5,R,8], 'concreto', GRIS);

  // ---------- projecting brick bands ----------
  for (let k = 0; k < 5; k++) {
    const y0 = GT + P * k;
    const y1 = k === 4 ? H : y0 + 1.4;
    caja(6.6, 18.4, y0, y1, 0, 0.35, 'ladrillo', BR);
    caja(6.56, 18.4, y0, y0 + 0.14, -0.04, 0.02, 'ladrillo', BR2);
    caja(6.56, 18.4, y1 - 0.09, y1, -0.04, 0.02, 'ladrillo', BR2);
    caja(0.5, 6.6, y0, y1, 2.9, 3.25, 'ladrillo', BR);
    caja(0.5, 6.6, y0, y0 + 0.14, 2.86, 2.92, 'ladrillo', BR2);
    caja(0.5, 6.6, y1 - 0.09, y1, 2.86, 2.92, 'ladrillo', BR2);
  }

  // blank brick end on the right, joint with downpipe, end pier
  caja(18.4, 19.55, GT, H, 0, 0.35, 'ladrillo', BR);
  caja(18.8, 19.55, 0, GT, 0, 0.35, 'ladrillo', BR);
  caja(19.75, 21.8, 0, H, -0.05, 0.35, 'ladrillo', BR3);
  pano('frente', 19.55, 19.75, 0, R, 0.34, 'liso', DARK);
  caja(19.6, 19.7, 0, R, 0.2, 0.35, 'metal', 0x34312e);

  // ---------- ribbon windows, four upper storeys ----------
  for (let k = 1; k < 5; k++) {
    const y0 = GS + P * k, y1 = y0 + 1.6;
    const n = 5, w = (18.4 - 6.6) / n;
    for (let i = 0; i < n; i++) {
      ventana('frente', 6.6 + i * w, 6.6 + (i + 1) * w, y0, y1, 0.35,
        { vidrio: V[(i * 2 + k) % 5], marco: MARCO, grosor: 0.06, nx: 2, ny: 1 });
    }
    for (let i = 0; i < 3; i++) {
      const a = 0.5 + i * 6.1 / 3;
      ventana('frente', a, a + 6.1 / 3, y0, y1, 3.25,
        { vidrio: V[(i + k * 2) % 5], marco: MARCO, grosor: 0.06, nx: 2, ny: 1 });
    }
    // glass returning around the corner of the front block
    ventana('izq', 0.4, 2.85, y0, y1, 6.6, { vidrio: V[k % 5], marco: MARCO, grosor: 0.06, nx: 2 });
  }

  // ---------- raised ground floor ----------
  ventana('frente', 9.2, 12.6, GS, GT, 0.35, { vidrio: 0x87918f, marco: MARCO, nx: 4 });
  ventana('frente', 12.6, 16.0, GS, GT, 0.35, { vidrio: 0x56636a, marco: MARCO, nx: 4 });
  ventana('frente', 17.1, 18.7, GS, GT, 0.35, { vidrio: 0x5f6e76, marco: MARCO, nx: 2 });
  caja(9.1, 16.1, GS - 0.12, GS, 0.25, 0.35, 'ladrillo', BR2);
  caja(17.0, 18.8, GS - 0.12, GS, 0.25, 0.35, 'ladrillo', BR2);
  caja(6.6, 8.0, 0, GT, 0, 0.35, 'ladrillo', BR);
  caja(16.15, 16.95, 0, GT, 0, 0.35, 'ladrillo', BR);

  // entrance porch on the left
  caja(0.5, 0.9, 0, GT, 2.9, 3.25, 'ladrillo', BR);
  caja(1.85, 2.2, 0, GT, 2.9, 3.25, 'ladrillo', BR);
  caja(4.3, 4.6, 0, GT, 2.9, 3.25, 'ladrillo', BR);
  caja(6.3, 6.6, 0, GT, 2.9, 3.25, 'ladrillo', BR);
  caja(4.6, 6.3, 2.35, GT, 2.9, 3.25, 'ladrillo', BR);
  ventana('frente', 1.05, 1.7, 3.0, 4.7, 3.25, { vidrio: 0x3d484d, marco: MARCO });
  ventana('frente', 2.3, 4.2, 2.4, 4.75, 3.25, { vidrio: 0x3d484d, marco: 0x4a3a2c, grosor: 0.09, nx: 3 });
  caja(3.2, 3.26, 3.2, 3.8, 3.12, 3.25, 'metal', 0xb8b8b4);

  // slatted garage door in the semi-basement
  pano('frente', 4.6, 6.3, 0, 2.35, 3.23, 'liso', 0x8c795b);
  for (let i = 0; i < 9; i++) {
    caja(4.6, 6.3, 0.1 + i * 0.25, 0.15 + i * 0.25, 3.17, 3.25, 'liso', 0x64543e);
  }

  // ---------- entrance stairs, rising to the right ----------
  const N = 12, X0 = 0.3, X1 = 3.0, dx = (X1 - X0) / N;
  for (let i = 0; i < N; i++) {
    const a = X0 + i * dx, y = 0.2 * (i + 1);
    caja(a, a + dx, 0, y, -1.05, 1.2, 'concreto', STEP);
    caja(a, a + 0.05, y - 0.03, y + 0.01, -1.05, 1.2, 'concreto', 0xa09990);
  }
  caja(3.0, 4.4, 0, 2.4, -1.05, 3.25, 'concreto', STEP);
  caja(0.5, 3.0, 0, 2.4, 1.5, 3.25, 'ladrillo', BR3);

  // sloping brick cheek walls
  const muro = (z0, z1) => {
    const a = 0.1, b = 3.0, ya = 0.95, yb = 3.15;
    cuad([a,0,z0],[b,0,z0],[b,yb,z0],[a,ya,z0], 'ladrillo', BR);
    cuad([a,0,z1],[b,0,z1],[b,yb,z1],[a,ya,z1], 'ladrillo', BR);
    cuad([a,ya,z0],[b,yb,z0],[b,yb,z1],[a,ya,z1], 'ladrillo', BR2);
    cuad([a,0,z0],[a,0,z1],[a,ya,z1],[a,ya,z0], 'ladrillo', BR);
  };
  muro(-1.4, -1.05);
  muro(1.2, 1.5);
  caja(3.0, 4.4, 0, 3.15, -1.4, -1.05, 'ladrillo', BR);
  caja(2.98, 4.42, 3.1, 3.18, -1.42, -1.03, 'ladrillo', BR2);
  caja(4.15, 4.4, 2.4, 3.15, -1.05, 2.9, 'ladrillo', BR);

  // sloping metal handrails
  const pasamanos = (z) => {
    for (let i = 0; i < 4; i++) {
      const x = 0.5 + i * 0.8;
      const y = 0.95 + (x - 0.1) * 2.2 / 2.9;
      caja(x - 0.02, x + 0.02, y - 0.1, y + 0.45, z - 0.02, z + 0.02, 'metal', 0xb9bab8);
    }
    const s = 2.2 / 2.9, ya = 0.95 + 0.4 * s + 0.4, yb = 0.95 + 2.8 * s + 0.4;
    cuad([0.5,ya,z],[2.9,yb,z],[2.9,yb+0.06,z],[0.5,ya+0.06,z], 'metal', 0xc4c5c3);
    cuad([0.5,ya+0.06,z-0.03],[2.9,yb+0.06,z-0.03],[2.9,yb+0.06,z+0.03],[0.5,ya+0.06,z+0.03], 'metal', 0xc4c5c3);
  };
  pasamanos(-1.2);
  pasamanos(1.35);

  // white globe lamp on the end of the stair wall
  caja(4.4, 4.62, 2.2, 2.42, -1.35, -1.13, 'liso', 0xf0eee6);

  // ---------- long brick planter ----------
  caja(4.45, 20.0, 0, 1.05, -1.42, -1.12, 'ladrillo', BR);
  caja(4.43, 20.0, 1.05, 1.17, -1.46, -1.08, 'ladrillo', BR2);
  caja(19.7, 20.0, 0, 1.17, -1.12, -0.05, 'ladrillo', BR);
  caja(4.45, 6.6, 0, 1.0, -1.12, -0.4, 'ladrillo', BR3);
  caja(6.6, 19.7, 0, 1.0, -1.12, 0.35, 'liso', 0x3a3326);
  for (let i = 0; i < 19; i++) {
    const a = 4.6 + i * 0.79, h = 1.28 + ((i * 7) % 5) * 0.05;
    caja(a, a + 0.79, 0.98, h, -1.05, -0.6, 'liso', i % 2 ? 0x4d5c35 : 0x57663c);
    if (a > 7.9 && a < 19) {
      caja(a, a + 0.74, 0.98, h + 0.55 + ((i * 3) % 4) * 0.1, -0.6, -0.08, 'liso', i % 2 ? 0x2f4426 : 0x38502b);
    }
  }

  // ---------- back facade ----------
  for (let k = 0; k < 5; k++) {
    const y0 = GS + P * k, y1 = y0 + 1.5;
    for (let i = 0; i < 4; i++) {
      const a = 7.8 + i * 3.3;
      ventana('fondo', a, a + 2.7, y0, y1, 26.5, { vidrio: V[(i + k) % 5], marco: MARCO, nx: 3 });
    }
    pano('fondo', 6.6, 21.8, y0 - 0.25, y0 - 0.1, 26.52, 'ladrillo', BR2);
    ventana('fondo', 4.3, 6.1, y0, y1, 26.9, { vidrio: V[k % 5], marco: MARCO, nx: 2 });
    // rear-court side of the back wing
    for (let i = 0; i < 3; i++) {
      const a = 14.2 + i * 4.1;
      ventana('izq', a, a + 2.6, y0, y1, 3.8, { vidrio: V[(i * 2 + k) % 5], marco: MARCO, nx: 2 });
    }
    ventana('fondo', 1.2, 3.0, y0, y1, 12.6, { vidrio: V[(k + 2) % 5], marco: MARCO, nx: 2 });
  }
  caja(17.5, 18.6, 0, 2.2, 26.44, 26.5, 'metal', 0x55524c);
  pano('fondo', 17.5, 18.6, 0, 2.2, 26.52, 'metal', 0x55524c);

  // ---------- roof ----------
  techo(6.6, 21.6, 0.35, 26.3, R + 0.02, 'concreto', GRIS);
  techo(0.7, 6.6, 3.25, 12.4, R + 0.02, 'concreto', GRIS);
  techo(4.0, 6.6, 12.4, 26.7, R + 0.02, 'concreto', GRIS);
  // parapets
  caja(21.55, 21.8, R, H, 0.35, 26.5, 'ladrillo', BR);
  caja(6.6, 21.55, R, H, 26.25, 26.5, 'ladrillo', BR);
  caja(3.8, 6.6, R, H, 26.65, 26.9, 'ladrillo', BR);
  caja(3.8, 4.05, R, H, 12.6, 26.65, 'ladrillo', BR);
  caja(0.5, 4.05, R, H, 12.35, 12.6, 'ladrillo', BR);
  caja(0.5, 0.75, R, H, 3.25, 12.35, 'ladrillo', BR);
  caja(6.6, 6.85, R, H, 0.35, 3.25, 'ladrillo', BR);
  // lift and stair housing, set back out of view from the street
  caja(10.5, 15.0, R, 20.2, 11, 16.5, 'ladrillo', BR3);
  caja(10.4, 15.1, 20.2, 20.4, 10.9, 16.6, 'concreto', 0x9b9890);
  ventana('fondo', 11.2, 12.8, 18.7, 19.7, 16.5, { vidrio: 0x5f6e76, marco: MARCO, nx: 2 });
  pano('frente', 13.4, 14.3, R, 19.9, 10.98, 'metal', 0x5b5953);
  caja(17.0, 18.6, R, 18.9, 18, 19.6, 'metal', 0x9a9c9a);
}
