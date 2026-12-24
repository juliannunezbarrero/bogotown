export const medidas = { ancho: 8.1, fondo: 23.6, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x263a72, AZUL_OSC = 0x18264f, LAMA = 0x2c4384;
  const BLANCO = 0xe4e5e3, MURO = 0xc4c1b8, GRIS = 0x8b8b88, VID = 0x27323a;
  const W = 8.1, F = 2.95, R = 3.35, B = 19.4;

  // ---------- Volumes ----------
  caja(0, W, 0, 4.5, R, B, 'concreto', MURO);
  caja(0, 2.6, 0, 3.2, B, 23.5, 'concreto', MURO);
  techo(0.05, 2.55, B + 0.02, 23.45, 3.22, 'concreto', GRIS);

  // blue front layer, with a real recess at the entrance
  caja(0, 5.82, 0, 2.38, F, R, 'liso', AZUL);
  caja(6.65, W, 0, 2.38, F, R, 'liso', AZUL);
  caja(0, W, 2.38, 5.42, F, R, 'liso', AZUL);

  // parapets and shallow metal roof
  caja(0, 0.18, 4.5, 5.05, R, B, 'concreto', MURO);
  caja(W - 0.18, W, 4.5, 5.05, R, B, 'concreto', MURO);
  caja(0.18, W - 0.18, 4.5, 4.75, B - 0.18, B, 'concreto', MURO);
  inclinado(0.18, W - 0.18, 4.95, R, 4.56, B - 0.18, 'metal', 0x92979a);
  for (let i = 1; i < 12; i++) {
    const x = 0.18 + i * (W - 0.36) / 12;
    inclinado(x - 0.03, x + 0.03, 4.98, R, 4.59, B - 0.18, 'metal', 0x757b7f);
  }

  // ---------- Slatted blue sign screen ----------
  caja(0, W, 2.62, 5.42, 2.74, F, 'liso', AZUL_OSC);
  const n = 19, paso = 2.9 / n;
  for (let i = 0; i < n; i++) {
    const y = 2.6 + i * paso;
    caja(0, W, y, y + paso * 0.7, 2.66, 2.74, 'liso', LAMA);
  }
  for (let i = 0; i <= 8; i++) {
    const x = i * (W - 0.05) / 8;
    caja(x, x + 0.05, 2.6, 5.5, 2.7, 2.76, 'liso', AZUL);
  }

  // lettering
  const S = 2.645;
  aviso('frente', 2.9, 5.0, 3.4, 4.85, S, 'Spa', {fondo: LAMA, tinta: 0x79b4d6});
  aviso('frente', 3.9, 5.2, 4.95, 5.22, S, 'colchones', {fondo: LAMA, tinta: 0xe8eef2});
  aviso('frente', 5.4, 7.15, 4.1, 4.42, S, 'Un lugar', {fondo: LAMA, tinta: 0xf2f4f5});
  aviso('frente', 5.4, 7.55, 3.76, 4.08, S, 'para soñar', {fondo: LAMA, tinta: 0xf2f4f5});
  aviso('frente', 2.9, 7.6, 2.88, 3.2, S, 'colchones - ropa de cama - accesorios', {fondo: LAMA, tinta: 0xf2f4f5});

  // green swoosh and blue dot of the logo
  const Z = 2.635;
  const curva = [[3.75, 4.93], [4.0, 4.85], [4.3, 4.79], [4.6, 4.8], [4.9, 4.86], [5.25, 4.8]];
  for (let i = 0; i < curva.length - 1; i++) {
    const a = curva[i], b = curva[i + 1];
    cuad([a[0], a[1], Z], [b[0], b[1], Z], [b[0], b[1] + 0.045, Z], [a[0], a[1] + 0.045, Z], 'liso', 0x6fb59a);
  }
  cuad([3.62, 5.08, Z], [3.73, 4.97, Z], [3.84, 5.08, Z], [3.73, 5.19, Z], 'liso', 0x5b9fd0);

  // ---------- Left: white gates with staggered bars ----------
  const hojas = [[0.04, 1.26], [1.34, 2.63]];
  for (const [a, b] of hojas) {
    ventana('frente', a, b, 0.06, 2.34, F, {vidrio: VID, marco: BLANCO, grosor: 0.08});
    const filas = 8, y0 = 0.14, y1 = 2.26, h = (y1 - y0) / filas;
    const ia = a + 0.08, ib = b - 0.08, c = (ib - ia) / 5;
    for (let j = 0; j < filas; j++) {
      const y = y0 + j * h;
      if (j > 0) caja(ia, ib, y - 0.013, y + 0.013, 2.9, F, 'metal', BLANCO);
      for (let k = 0; k < 5; k++) {
        const x = ia + (k + (j % 2 ? 0.5 : 1)) * c;
        if (x < ib - 0.03) caja(x - 0.012, x + 0.012, y, y + h, 2.905, F, 'metal', BLANCO);
      }
    }
  }
  caja(1.26, 1.34, 0, 2.38, 2.88, F, 'metal', BLANCO);
  // rental sign
  caja(1.5, 2.6, 1.5, 2.33, 2.87, F, 'liso', 0xe3c21f);
  aviso('frente', 1.52, 2.58, 1.95, 2.3, 2.86, 'SE ARRIENDA', {fondo: 0xe3c21f, tinta: 0xb3352a});
  aviso('frente', 1.52, 2.58, 1.53, 1.93, 2.86, '314 332 0551', {fondo: 0xe3c21f, tinta: 0x1c1c1c});

  // blue pillar between gates and shop
  caja(2.68, 2.97, 0, 2.62, 2.85, F, 'liso', AZUL);
  aviso('frente', 2.72, 2.93, 1.85, 2.05, 2.84, 'Spa', {fondo: 0xdfe6e2, tinta: 0x3b8f7a});

  // ---------- Right: shopfront ----------
  const reja = {vidrio: VID, marco: BLANCO, grosor: 0.09, nx: 5, ny: 6};
  ventana('frente', 3.02, 4.4, 0.08, 2.34, F, reja);
  ventana('frente', 4.42, 5.8, 0.08, 2.34, F, reja);
  // recessed entrance and open white leaf
  ventana('frente', 5.84, 6.63, 0.06, 2.34, R, {vidrio: 0x1b2328, marco: BLANCO, grosor: 0.07, nx: 2, ny: 5});
  caja(6.2, 6.25, 0.04, 2.34, F, R, 'metal', BLANCO);
  for (let j = 1; j < 6; j++) {
    caja(6.25, 6.65, j * 0.38, j * 0.38 + 0.025, F + 0.02, F + 0.05, 'metal', BLANCO);
  }
  caja(6.43, 6.455, 0, 2.38, F + 0.02, F + 0.05, 'metal', BLANCO);
  ventana('frente', 6.68, 7.6, 0.08, 2.34, F, {vidrio: VID, marco: BLANCO, grosor: 0.09, nx: 4, ny: 6});
  // thresholds and head rail
  caja(3.0, 7.62, 0, 0.08, 2.85, F, 'concreto', 0xb5b3ac);
  caja(5.82, 6.65, 0, 0.06, F, R, 'concreto', 0xa5a39c);
  caja(3.0, 7.62, 2.33, 2.4, 2.87, F, 'metal', BLANCO);
  // shop stickers
  aviso('frente', 4.72, 5.15, 1.3, 1.5, 2.88, 'Spa', {fondo: 0x3f8fc0, tinta: 0xffffff});

  // ---------- Rooftop vents ----------
  caja(0.42, 0.98, 4.5, 6.3, 4.5, 5.06, 'metal', 0x6d7270);
  caja(0.35, 1.05, 6.3, 6.42, 4.43, 5.13, 'metal', 0x565b5a);
  caja(0.46, 0.94, 6.42, 6.55, 4.54, 5.02, 'metal', 0x6d7270);
  caja(2.2, 2.55, 4.5, 5.85, 4.6, 4.95, 'metal', 0x7d8180);
  caja(6.0, 6.16, 4.5, 6.4, 5.0, 5.16, 'metal', 0x8d8f8d);
  caja(5.93, 6.23, 6.4, 6.5, 4.93, 5.23, 'metal', 0x6f7372);
  caja(6.45, 6.75, 4.5, 6.55, 5.3, 5.6, 'metal', 0x7f7a74);
  caja(6.38, 6.82, 6.55, 6.7, 5.23, 5.67, 'metal', 0x66625e);

  // ---------- Back (inferred) ----------
  ventana('fondo', 3.3, 4.9, 1.1, 2.4, B, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
  ventana('fondo', 5.3, 6.2, 0.05, 2.3, B, {vidrio: VID, marco: BLANCO, nx: 1, ny: 3});
  ventana('fondo', 6.6, 7.7, 1.1, 2.4, B, {vidrio: VID, marco: BLANCO, nx: 2, ny: 2});
  ventana('fondo', 0.7, 1.9, 1.2, 2.3, 23.5, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
}
