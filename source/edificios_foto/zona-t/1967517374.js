export const medidas = { ancho: 10.2, fondo: 15.3, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.2, F = 3.5, B = 15.1;
  const rosa = 0xd9c3c8, rosaClaro = 0xe2d0d2, blanco = 0xe4e2e0;
  const morado = 0x3d2c50, moradoOsc = 0x271b36, moradoLuz = 0x4a375f;
  const negro = 0x1d1d20, gris = 0x8d8a88, vid = 0xa3adad;

  // ---- main two-storey volume, set back behind the purple enclosure
  caja(0, W, 0, 6.4, F, B, 'liso', rosa);
  // parapets and coping
  caja(0, W, 6.4, 6.8, F, F + 0.2, 'liso', rosa);
  caja(0, 0.2, 6.4, 6.8, F + 0.2, B, 'liso', rosa);
  caja(0.2, W - 0.2, 6.4, 6.7, B - 0.2, B, 'liso', rosa);
  caja(0, W - 0.25, 6.76, 6.86, F - 0.07, F + 0.24, 'liso', rosaClaro);
  // taller party wall on the right
  caja(W - 0.2, W, 6.4, 7.5, F, B, 'liso', rosaClaro);
  caja(W - 0.22, W, 0, 7.5, F - 0.08, F, 'liso', rosaClaro);
  // gutter box and downpipe
  caja(9.45, 9.9, 6.3, 6.6, F - 0.2, F, 'liso', rosaClaro);
  caja(9.72, 9.84, 0, 6.3, F - 0.13, F, 'liso', rosaClaro);

  // ---- asymmetric gabled roof behind the parapet
  const xl = 0.2, xr = W - 0.2, xm = 5.6, z0 = 5.6, z1 = B - 0.2;
  const ye = 6.55, yr = 8.2, yb = 6.35;
  for (const z of [z0, z1]) {
    cuad([xl, yb, z], [xm, yb, z], [xm, yr, z], [xl, ye, z], 'liso', rosaClaro);
    cuad([xm, yb, z], [xr, yb, z], [xr, ye, z], [xm, yr, z], 'liso', rosaClaro);
  }
  cuad([xl, ye, z0], [xm, yr, z0], [xm, yr, z1], [xl, ye, z1], 'metal', gris);
  cuad([xm, yr, z0], [xr, ye, z0], [xr, ye, z1], [xm, yr, z1], 'metal', gris);
  caja(xm - 0.1, xm + 0.1, yr - 0.1, yr + 0.04, z0, z1, 'metal', 0xa5a2a0);
  caja(xm - 0.025, xm + 0.025, yr - 0.1, 8.6, z0 + 0.05, z0 + 0.1, 'metal', negro);
  techo(0.2, W - 0.2, F + 0.2, z0, 6.42, 'concreto', 0x9b9590);

  // ---- upper windows on the pink facade
  ventana('frente', 1.6, 4.3, 3.5, 5.25, F, {vidrio: vid, marco: blanco, nx: 2, ny: 3});
  caja(1.5, 4.4, 5.25, 5.4, F - 0.12, F, 'liso', blanco);
  caja(1.5, 4.4, 3.4, 3.5, F - 0.12, F, 'liso', blanco);
  ventana('frente', 4.95, 6.5, 4.75, 5.2, F, {vidrio: vid, marco: blanco, nx: 2, ny: 1});
  ventana('frente', 6.15, 6.5, 3.75, 4.1, F, {vidrio: 0x55595c, marco: blanco, nx: 1, ny: 1});
  ventana('frente', 7.9, 9.4, 3.5, 5.25, F, {vidrio: vid, marco: blanco, nx: 1, ny: 3});
  caja(7.8, 9.5, 5.25, 5.4, F - 0.12, F, 'liso', blanco);
  caja(7.8, 9.5, 3.4, 3.5, F - 0.12, F, 'liso', blanco);

  // ground floor behind the enclosure
  ventana('frente', 1.4, 4.2, 0.9, 2.4, F, {vidrio: 0x5d686c, marco: blanco, nx: 3, ny: 1});
  caja(5.1, 6.1, 0.1, 2.3, F - 0.05, F, 'liso', moradoOsc);
  ventana('frente', 7.0, 9.3, 0.9, 2.4, F, {vidrio: 0x5d686c, marco: blanco, nx: 2, ny: 1});

  // ---- purple street enclosure with garage doors
  const H = 2.9;
  caja(0, W, 0, 0.1, 0.05, F, 'concreto', 0x8f8983);
  caja(0, 0.18, 0, H, 0.06, F, 'liso', morado);
  caja(W - 0.18, W, 0, H, 0.06, F, 'liso', morado);
  caja(0, W, 0.08, H, 0.06, 0.2, 'liso', morado);
  caja(0, W, 0, 0.12, 0, 0.2, 'concreto', 0x77716d);
  caja(0, W, H - 0.1, H + 0.03, 0, 0.24, 'liso', moradoLuz);
  // frame posts
  for (const x of [0, 5.03, W - 0.16]) {
    caja(x, x + 0.16, 0.1, H - 0.1, 0, 0.08, 'metal', moradoLuz);
  }
  // panels: grooves appear between them
  const puertas = [[0.18, 5.01], [5.21, 10.02]];
  for (const [a, b] of puertas) {
    pano('frente', a, b, 0.12, H - 0.1, 0.055, 'liso', moradoOsc);
    rejilla(a, b, 0.14, H - 0.12, 5, 6, (a0, a1, y0, y1) => {
      caja(a0 + 0.012, a1 - 0.012, y0 + 0.018, y1 - 0.018, 0.025, 0.07, 'metal', morado);
    });
  }
  // door handle
  caja(5.35, 5.4, 1.1, 1.4, -0.02, 0.04, 'metal', 0x9a98a0);

  // ---- electric fence over the enclosure's side walls
  for (const x of [0.09, W - 0.09]) {
    for (const z of [0.3, 1.8, 3.3]) {
      caja(x - 0.02, x + 0.02, H - 0.02, H + 0.85, z - 0.02, z + 0.02, 'metal', negro);
    }
    for (let i = 0; i < 4; i++) {
      const y = H + 0.18 + i * 0.2;
      caja(x - 0.008, x + 0.008, y, y + 0.016, 0.3, F, 'metal', negro);
    }
  }
  // fence posts on the high party wall
  for (let i = 0; i < 5; i++) {
    const z = F + 0.15 + i * 2.75;
    caja(W - 0.12, W - 0.08, 7.45, 8.25, z - 0.02, z + 0.02, 'metal', negro);
  }
  for (let i = 0; i < 4; i++) {
    const y = 7.65 + i * 0.17;
    caja(W - 0.108, W - 0.092, y, y + 0.016, F + 0.15, F + 11.15, 'metal', negro);
  }

  // ---- inferred rear facade; both side walls are blank party walls
  for (const a of [1.2, 4.2, 7.2]) {
    ventana('fondo', a, a + 1.8, 3.8, 5.2, B, {vidrio: vid, marco: blanco, nx: 2, ny: 1});
  }
  ventana('fondo', 1.2, 3.0, 1.0, 2.4, B, {vidrio: 0x5d686c, marco: blanco, nx: 2, ny: 1});
  ventana('fondo', 7.2, 9.0, 1.0, 2.4, B, {vidrio: 0x5d686c, marco: blanco, nx: 2, ny: 1});
  caja(4.6, 5.6, 0, 2.2, B, B + 0.05, 'metal', moradoOsc);
  caja(0, W, 0, 0.3, B, B + 0.04, 'concreto', 0x9b9590);
}
