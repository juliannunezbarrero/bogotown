export const medidas = { ancho: 9.1, fondo: 28.6, alto: 6.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x5f7486, AZUL_OSC = 0x465665, GRIS = 0x4b525b, OSC = 0x34383e;
  const BLANCO = 0xd5d8d8, TEJA = 0xb56a4c, CUB = 0x5b5a58, MORT = 0xb09c78;
  const PIEDRA = [0xd9c8a0, 0xcdb98e, 0xe2d5b4, 0xc4ab7c, 0xd4c4a4, 0xdccba6, 0xb99f74];
  const R = 8.98;

  // irregular stone cladding
  function piedras(cara, a0, a1, y0, y1, p, s) {
    const filas = Math.max(1, Math.round((y1 - y0) / 0.2));
    const h = (y1 - y0) / filas;
    for (let j = 0; j < filas; j++) {
      let a = a0, k = 0;
      while (a < a1 - 0.01) {
        const n = (j * 7 + k * 5 + j * k * 3) % 11;
        let b = a + 0.26 + n * 0.035;
        if (b > a1 - 0.15) b = a1;
        pano(cara, a + 0.008, b - 0.008, y0 + j * h + 0.008, y0 + (j + 1) * h - 0.008,
          p + s * (0.012 + (n % 3) * 0.006), 'concreto', PIEDRA[(j * 3 + k * 4 + n) % 7]);
        a = b;
        k++;
      }
    }
  }

  // ---------- Front stone wall and low tiled volume ----------
  caja(0, 3.74, 0, 2.7, 0, 0.3, 'concreto', MORT);
  piedras('frente', 0, 3.74, 0, 2.7, 0, -1);
  caja(0, 3.76, 2.7, 2.77, -0.03, 0.32, 'concreto', 0xcbbd9c);
  caja(0, 3.74, 0, 2.6, 0.3, 5.5, 'concreto', MORT);
  piedras('der', 0, 5.5, 0, 2.6, 3.74, 1);
  inclinado(0, 3.74, 2.65, 0.3, 3.15, 4, 'ladrillo', TEJA);
  cuad([3.74, 2.55, 0.3], [3.74, 2.55, 4], [3.74, 3.15, 4], [3.74, 2.65, 0.3], 'liso', AZUL);
  cuad([0, 2.55, 0.3], [0, 2.55, 4], [0, 3.15, 4], [0, 2.65, 0.3], 'liso', AZUL);
  for (let i = 0; i <= 12; i++) {
    const x = 0.02 + i * 0.3;
    inclinado(x, x + 0.08, 2.68, 0.3, 3.18, 4, 'liso', 0xc98263);
  }
  // grey panel at the left end, yellow notice at the right
  caja(0.35, 1.6, 1.55, 2.2, -0.07, 0, 'metal', 0x6c6b65);
  pano('frente', 0.42, 1.53, 1.62, 2.13, -0.08, 'liso', 0x8b887d);
  aviso('frente', 2.8, 3.55, 1.95, 2.68, -0.05, 'AVISO', {fondo: 0xd9cf3a, tinta: 0x6b6420});

  // ---------- Gate wall ----------
  const g0 = 4.6, g1 = 7.5, gh = 2.15, zf = 5.55;
  caja(3.74, g0, 0, 2.7, zf, 5.85, 'concreto', MORT);
  caja(g1, R, 0, 2.7, zf, 5.85, 'concreto', MORT);
  caja(g0, g1, gh, 2.7, zf, 5.85, 'concreto', MORT);
  piedras('frente', 3.78, g0, 0, 2.7, zf, -1);
  piedras('frente', g1, R, 0, 2.7, zf, -1);
  piedras('frente', g0, g1, gh, 2.7, zf, -1);
  caja(3.74, R, 2.7, 2.77, 5.52, 5.87, 'concreto', 0xcbbd9c);
  // steel gate, set back in the opening
  caja(g0, g1, 0, gh, 5.77, 5.85, 'metal', 0x3b3e43);
  caja(g0, g1, 0, 0.07, 5.7, 5.77, 'metal', OSC);
  const hojas = [[4.66, 5.12, 1.2], [5.17, 5.88, 0.95], [5.93, 6.8, 1.45], [6.85, 7.44, 0.95]];
  for (const [a, b, m] of hojas) {
    caja(a, b, 0.1, m - 0.025, 5.735, 5.77, 'metal', 0x5b5f65);
    caja(a, b, m + 0.025, gh - 0.06, 5.735, 5.77, 'metal', 0x565a60);
  }
  for (let i = 0; i < 5; i++) {
    caja(6.15, 6.58, 1.62 + i * 0.07, 1.65 + i * 0.07, 5.71, 5.735, 'metal', OSC);
  }
  caja(5.78, 5.83, 0.95, 1.15, 5.69, 5.735, 'metal', 0x26282b);
  pano('frente', 4.75, 4.98, 1.55, 1.75, 5.725, 'liso', 0xe6e2dc);
  pano('frente', 7.75, 7.97, 2.3, 2.42, 5.52, 'liso', 0x3c4a55);

  // ---------- Low covered volume behind the gate ----------
  caja(3.74, R, 0, 2.6, 5.85, 13, 'concreto', 0x85847f);
  inclinado(3.74, R, 2.65, 5.85, 3.3, 13, 'concreto', CUB);
  cuad([R, 2.55, 5.85], [R, 2.55, 13], [R, 3.3, 13], [R, 2.65, 5.85], 'concreto', 0x85847f);
  inclinado(3.8, 5.2, 2.7, 5.87, 2.83, 7.3, 'ladrillo', TEJA);
  inclinado(7.4, R, 2.7, 5.87, 2.83, 7.3, 'ladrillo', TEJA);
  for (let i = 0; i < 10; i++) {
    const x = 3.95 + i * 0.53;
    inclinado(x, x + 0.05, 2.79, 7.3, 3.32, 13, 'liso', 0x6d6b67);
  }

  // ---------- Tall blue-grey volume ----------
  const H = 6.0, zb = 4;
  caja(0, 3.8, 0, H, zb + 0.35, 21.5, 'concreto', AZUL);
  caja(0, 3.8, 4.95, H, zb, zb + 0.35, 'liso', AZUL_OSC);
  caja(0, 0.18, 2.6, 4.95, zb, zb + 0.35, 'liso', AZUL);
  caja(3.5, 3.8, 2.6, 4.95, zb, zb + 0.35, 'liso', AZUL);
  ventana('frente', 0.2, 3.48, 3.16, 4.93, zb + 0.35,
    {vidrio: 0x35454f, marco: 0x2e353b, nx: 4, ny: 2});
  // hanging banner
  caja(1.15, 3.4, 3.85, 4.8, zb + 0.18, zb + 0.35, 'liso', 0xb9bab6);
  for (let i = 0; i < 4; i++) {
    pano('frente', 1.3, 3.25 - (i % 2) * 0.35, 4.02 + i * 0.18, 4.09 + i * 0.18, zb + 0.17, 'liso', 0x73777a);
  }
  // downpipe
  caja(3.58, 3.67, 2.77, 5.9, zb - 0.08, zb, 'metal', BLANCO);
  // roof and white coping
  techo(0.1, 3.7, zb + 0.1, 21.4, H + 0.01, 'concreto', 0x8c8f8e);
  caja(3.66, 3.83, H, H + 0.1, zb, 21.5, 'liso', BLANCO);
  caja(0, 0.15, H, H + 0.1, zb, 21.5, 'liso', BLANCO);
  caja(0.15, 3.66, H, H + 0.1, zb, zb + 0.15, 'liso', BLANCO);
  caja(0.15, 3.66, H, H + 0.1, 21.35, 21.5, 'liso', BLANCO);
  // white steel truss along the parapet
  const t0 = zb + 0.05, paso = 1.7, nt = 10;
  caja(3.7, 3.78, 6.63, 6.71, t0, t0 + nt * paso + 0.08, 'metal', BLANCO);
  caja(0.05, 3.78, 6.63, 6.71, t0, t0 + 0.08, 'metal', BLANCO);
  for (let i = 0; i <= nt; i++) {
    const z = t0 + i * paso;
    caja(3.7, 3.78, H + 0.1, 6.63, z, z + 0.08, 'metal', BLANCO);
    if (i < nt) {
      const ya = i % 2 ? 6.6 : 6.1, yb = i % 2 ? 6.1 : 6.6;
      cuad([3.74, ya, z + 0.04], [3.74, yb, z + paso], [3.74, yb + 0.07, z + paso], [3.74, ya + 0.07, z + 0.04], 'metal', BLANCO);
    }
  }
  for (let i = 0; i < 3; i++) {
    caja(0.05 + i * 1.22, 0.13 + i * 1.22, H + 0.1, 6.63, t0, t0 + 0.08, 'metal', BLANCO);
  }
  caja(3.62, 3.83, H + 0.1, 6.85, zb, zb + 0.2, 'metal', BLANCO);

  // ---------- Two-storey dark house with blue roof ----------
  const zc = 13, ze = 21.5, zm = 17.2, ya = 5.0, yc = 5.65;
  caja(3.8, R, 0, ya, zc, ze, 'liso', GRIS);
  cuad([R, ya, zc], [R, ya, ze], [R, yc, zm], [R, yc, zm], 'liso', GRIS);
  inclinado(3.8, R, ya + 0.06, zc - 0.4, yc + 0.06, zm, 'metal', 0x3f6fb5);
  cuad([3.8, yc + 0.06, zm], [R, yc + 0.06, zm], [R, ya + 0.04, ze], [3.8, ya + 0.04, ze], 'metal', 0x3f6fb5);
  caja(3.8, R, ya - 0.1, ya + 0.06, zc - 0.42, zc, 'metal', 0x355f9e);
  for (let i = 0; i < 17; i++) {
    const x = 3.9 + i * 0.3;
    inclinado(x, x + 0.06, ya + 0.09, zc - 0.4, yc + 0.09, zm, 'metal', 0x5d8bcc);
  }
  ventana('frente', 4.65, 5.75, 3.75, 4.55, zc, {vidrio: 0x7d8c94, marco: 0x25282c, nx: 2, ny: 1});
  ventana('frente', 6.55, 7.4, 3.65, 4.65, zc, {vidrio: 0x7d8c94, marco: 0x25282c, nx: 2, ny: 1});
  caja(7.55, 8.35, 3.15, 4.9, zc - 0.3, zc, 'liso', 0x59616b);
  ventana('frente', 8.45, 8.92, 3.65, 4.65, zc, {vidrio: 0x6d7c86, marco: 0x25282c});
  caja(3.8, R, 3.3, 3.42, zc - 0.06, zc, 'liso', OSC);

  // ---------- Rear wings around the small courtyard ----------
  caja(0, 2.88, 0, 5.2, 21.5, 28.5, 'concreto', AZUL);
  techo(0, 2.88, 21.5, 28.5, 5.21, 'concreto', 0x858886);
  caja(0, 2.88, 5.2, 5.35, 28.35, 28.5, 'liso', BLANCO);
  caja(5.96, R, 0, 3.1, 21.5, 24.05, 'concreto', 0x8d8c86);
  caja(4.46, R, 0, 3.1, 24.05, 28.5, 'concreto', 0x8d8c86);
  techo(5.96, R, 21.5, 24.05, 3.11, 'concreto', CUB);
  techo(4.46, R, 24.05, 28.5, 3.11, 'concreto', CUB);
  caja(4.46, R, 3.1, 3.25, 28.35, 28.5, 'liso', 0xa5a49d);
  ventana('fondo', 0.7, 2.2, 1.0, 2.2, 28.5, {vidrio: 0x5d6e78, marco: OSC, nx: 2});
  ventana('fondo', 0.7, 2.2, 3.5, 4.6, 28.5, {vidrio: 0x5d6e78, marco: OSC, nx: 2});
  ventana('fondo', 5.0, 6.3, 1.0, 2.2, 28.5, {vidrio: 0x5d6e78, marco: OSC, nx: 2});
  caja(7.3, 8.2, 0, 2.1, 28.5, 28.55, 'metal', 0x55585d);
  ventana('fondo', 6.5, 8.2, 3.6, 4.6, ze, {vidrio: 0x5d6e78, marco: OSC, nx: 2});
}
