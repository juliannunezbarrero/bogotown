export const medidas = { ancho: 25.2, fondo: 14.0, alto: 34.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x71757b, BANDA = 0x868b92, FASCIA = 0x7b8087, OSC = 0x2c2e32, MURO = 0x5d6167;
  const SOF = 0x81786b, PIEDRA = 0x9b8a6b, VOSC = 0x38424a, VCLA = 0x7f8d9b, MARCO = 0x25272a;
  const NAR = 0xff5a2a, ROJO = 0xb3202c, ROSA = 0xff4fa8, BLANCO = 0xf2f2f2;
  const letras = (txt, a0, a1, yTop, h, p, fondo, tinta) => {
    for (let i = 0; i < txt.length; i++)
      aviso('frente', a0, a1, yTop - (i + 1) * h, yTop - i * h, p, txt[i], {fondo: fondo, tinta: tinta});
  };

  // ---------- Plinth and lower cores ----------
  caja(0.1, 15.5, 0, 0.9, 0.4, 5.2, 'concreto', MURO);
  caja(15.5, 21.7, 0, 0.9, 1.1, 5.3, 'concreto', PIEDRA);
  caja(0.6, 14.6, 0, 4.4, 3.2, 14, 'liso', GRIS);
  caja(14.6, 21.7, 0, 4.4, 5.2, 14, 'liso', MURO);
  caja(0.6, 21.7, 4.4, 7.2, 3.6, 14, 'liso', GRIS);

  // Street steps
  caja(15.5, 19.9, 0, 0.3, 0.4, 1.1, 'concreto', PIEDRA);
  caja(15.5, 19.9, 0.3, 0.6, 0.75, 1.1, 'concreto', PIEDRA);
  // Wall and glass railing beside the garage ramp
  caja(19.9, 21.7, 0, 1.0, 0.4, 1.5, 'concreto', GRIS);
  baranda('frente', 19.9, 21.65, 1.0, 0.5, {alto: 1.0, color: OSC, vidrio: 0x59636a});
  baranda('izq', 0.5, 1.5, 1.0, 19.95, {alto: 1.0, color: OSC, vidrio: 0x59636a});

  // ---------- Left corner shop ----------
  caja(0.35, 3.7, 0.9, 1.15, 0.9, 3.2, 'concreto', PIEDRA);
  caja(0.6, 3.7, 0.9, 7.2, 1.3, 3.7, 'liso', GRIS);
  ventana('frente', 0.95, 3.45, 1.2, 3.65, 1.3, {vidrio: 0x4b555a, marco: MARCO, nx: 3});
  caja(0.55, 3.7, 3.7, 4.8, 1.15, 1.3, 'liso', OSC);
  aviso('frente', 0.7, 3.6, 3.75, 4.32, 1.13, "DUNKIN'", {fondo: 0x1d1d1f, tinta: NAR});
  aviso('frente', 0.7, 2.1, 4.36, 4.78, 1.13, 'PLANETA', {fondo: BLANCO, tinta: 0x151515});
  aviso('frente', 2.1, 3.6, 4.36, 4.78, 1.13, 'SEX SHOP', {fondo: 0xd77f92, tinta: BLANCO});
  ventana('frente', 0.95, 3.45, 4.88, 7.05, 1.3, {vidrio: 0x3b3337, marco: MARCO, nx: 2});

  // Left side of the two lower floors
  for (let k = 0; k < 4; k++) {
    const a = 1.6 + k * 3.05;
    ventana('izq', a, a + 2.7, 1.2, 3.6, 0.6, {vidrio: 0x4b555a, marco: MARCO, nx: 2});
    ventana('izq', a, a + 2.7, 4.9, 7.0, 0.6, {vidrio: VOSC, marco: MARCO, nx: 2});
  }
  caja(0.45, 0.6, 3.7, 4.75, 1.3, 13.9, 'liso', OSC);
  aviso('izq', 1.6, 4.4, 3.8, 4.35, 0.43, "DUNKIN'", {fondo: 0xe4572e, tinta: BLANCO});
  aviso('izq', 4.8, 8.0, 3.8, 4.5, 0.43, 'SEX SHOP', {fondo: BLANCO, tinta: ROJO});

  // ---------- Exterior stair rising to the terrace ----------
  const N = 18, xs = 3.9, xe = 9.7, dx = (xe - xs) / N, dy = 4.4 / N;
  for (let i = 0; i < N; i++) {
    const x = xs + i * dx, y = 0.9 + (i + 1) * dy;
    const b = x < 7.25 ? 0.9 : Math.max(2.9, y - 0.75);
    caja(x, x + dx, b, y, 1.3, 2.5, 'concreto', i % 2 ? 0x74777a : 0x7c7f82);
  }
  cuad([xs, 0.9, 1.27], [xe, 4.55, 1.27], [xe, 5.6, 1.27], [xs, 1.3, 1.27], 'liso', GRIS);
  cuad([xs, 1.3, 1.27], [xe, 5.6, 1.27], [xe, 6.15, 1.27], [xs, 2.0, 1.27], 'vidrio', 0x66777a);
  cuad([xs, 2.0, 1.25], [xe, 6.15, 1.25], [xe, 6.23, 1.25], [xs, 2.08, 1.25], 'metal', OSC);
  cuad([7.2, 2.89, 1.3], [9.7, 2.89, 1.3], [9.7, 2.89, 3.2], [7.2, 2.89, 3.2], 'liso', OSC);

  // Cafe tucked below the stair
  ventana('frente', 7.6, 10.1, 1.75, 2.85, 3.2, {vidrio: 0x2b2a28, marco: MARCO, nx: 3});
  caja(7.6, 10.1, 0.9, 1.75, 2.9, 3.2, 'liso', 0x8a5a35);
  for (let i = 0; i < 9; i++) caja(7.65 + i * 0.27, 7.75 + i * 0.27, 0.9, 1.72, 2.86, 2.9, 'liso', 0x5b3a24);
  caja(7.3, 10.3, 2.85, 3.4, 1.12, 1.3, 'liso', 0x292522);
  aviso('frente', 7.4, 10.2, 2.9, 3.35, 1.1, 'FOOD MONSTER', {fondo: 0x292522, tinta: 0xe8e2d6});
  caja(10.1, 10.3, 0.9, 4.4, 1.2, 3.2, 'liso', OSC);

  // ---------- Terrace slab ----------
  caja(9.7, 21.7, 4.4, 5.3, 0.5, 3.6, 'concreto', FASCIA);
  caja(3.7, 9.7, 4.4, 5.1, 2.5, 3.6, 'concreto', GRIS);
  cuad([9.7, 4.39, 0.5], [21.7, 4.39, 0.5], [21.7, 4.39, 5.2], [9.7, 4.39, 5.2], 'liso', SOF);
  cuad([3.7, 4.39, 2.5], [9.7, 4.39, 2.5], [9.7, 4.39, 3.2], [3.7, 4.39, 3.2], 'liso', SOF);
  baranda('frente', 9.7, 21.7, 5.3, 0.6, {alto: 0.85, color: 0x4a4f52, vidrio: 0x7d9390});
  baranda('frente', 3.75, 8.3, 5.1, 2.55, {alto: 0.85, color: 0x4a4f52, vidrio: 0x7d9390});

  // ---------- Middle ground-floor shop ----------
  ventana('frente', 10.5, 14.2, 1.0, 3.55, 3.2, {vidrio: 0x46423c, marco: MARCO, nx: 4});
  caja(10.3, 14.4, 3.6, 4.39, 2.3, 3.2, 'liso', 0x1c1c1e);
  aviso('frente', 10.8, 14.0, 3.66, 4.32, 2.28, "DUNKIN'", {fondo: 0x1c1c1e, tinta: NAR});
  caja(14.4, 14.9, 0.9, 4.39, 1.0, 5.2, 'liso', MURO);
  letras('7140', 14.45, 14.85, 4.2, 0.42, 0.98, MURO, 0xd9dcdf);

  // ---------- Entrance stair ----------
  for (let i = 0; i < 8; i++)
    caja(14.9, 20.9, 0.9 + i * 0.175, 0.9 + (i + 1) * 0.175, 2.2 + i * 0.3, 5.2, 'concreto', i % 2 ? 0x8f7f61 : 0xa08f70);
  caja(17.2, 17.7, 0.9, 4.39, 1.9, 2.5, 'liso', MURO);
  letras('VALPARAISO', 17.25, 17.65, 4.3, 0.29, 1.88, MURO, 0xd9dcdf);
  caja(20.9, 21.7, 0.9, 4.4, 1.5, 5.2, 'liso', MURO);
  ventana('frente', 15.2, 17.0, 2.35, 4.25, 5.2, {vidrio: 0x24282b, marco: MARCO, nx: 2});
  ventana('frente', 17.9, 19.3, 2.35, 4.25, 5.2, {vidrio: 0x7c2c4d, marco: MARCO});
  aviso('frente', 18.0, 19.2, 3.2, 3.8, 5.1, 'MY LOVE', {fondo: 0xa8325f, tinta: BLANCO});
  pano('frente', 19.5, 20.7, 2.32, 4.25, 5.15, 'liso', 0x5c4635);
  // Handrails
  for (const x of [16.6, 19.3]) {
    caja(x, x + 0.05, 0.9, 1.9, 2.1, 2.15, 'metal', 0x9a9c9e);
    caja(x, x + 0.05, 2.3, 3.2, 4.3, 4.35, 'metal', 0x9a9c9e);
    cuad([x + 0.02, 1.84, 2.1], [x + 0.02, 1.9, 2.1], [x + 0.02, 3.2, 4.35], [x + 0.02, 3.14, 4.35], 'metal', 0x9a9c9e);
  }

  // ---------- Recessed second-floor shops ----------
  const tiendas = [
    [3.9, 6.2, 'ARRIENDO', 0x1e1e20, BLANCO, 0x25282b],
    [6.3, 9.2, 'TU DESEO', ROJO, BLANCO, 0x3a2730],
    [10.0, 12.5, 'SEX SHOP', ROJO, 0xffc4d4, 0x3a2730],
    [12.8, 17.0, 'ODONTOLOGIA ESTETICA', 0x2f6f73, BLANCO, 0x9fb0ae],
    [17.3, 20.0, 'TATTOO', 0x141416, BLANCO, 0x2a2430]
  ];
  for (const t of tiendas) {
    ventana('frente', t[0], t[1], 5.32, 6.5, 3.6, {vidrio: t[5], marco: MARCO, nx: 3});
    caja(t[0], t[1], 6.53, 7.1, 3.4, 3.6, 'liso', t[3]);
    aviso('frente', t[0] + 0.05, t[1] - 0.05, 6.56, 7.07, 3.38, t[2], {fondo: t[3], tinta: t[4]});
  }
  aviso('frente', 13.6, 16.4, 5.6, 6.3, 3.5, 'ODONTOLOGIA', {fondo: 0xd5dedb, tinta: 0x2f6f73});
  for (const x of [9.3, 12.5]) caja(x, x + 0.4, 5.1, 7.2, 3.0, 3.6, 'liso', MURO);
  caja(20.1, 20.6, 5.3, 7.2, 2.0, 3.6, 'liso', 0x2b2c30);
  letras('PIERCING', 20.15, 20.55, 7.1, 0.22, 1.98, 0x2b2c30, 0xdedede);
  aviso('frente', 20.3, 21.4, 5.45, 6.05, 0.5, 'SE ARRIENDA', {fondo: BLANCO, tinta: 0xc02a2a});

  // ---------- Recessed right bay ----------
  caja(21.7, 25.1, 0, 7.7, 2.1, 14, 'concreto', GRIS);
  pano('frente', 21.95, 24.9, 0.05, 2.35, 2.07, 'metal', 0x2f2a26);
  for (let i = 0; i < 15; i++) caja(21.97 + i * 0.2, 22.07 + i * 0.2, 0.05, 2.35, 2.0, 2.08, 'metal', 0x4a423a);
  aviso('frente', 23.3, 23.75, 1.5, 2.1, 1.97, 'P', {fondo: BLANCO, tinta: 0xc02a2a});
  ventana('frente', 21.95, 24.95, 2.85, 4.4, 2.1, {vidrio: 0x4a3a45, marco: MARCO, nx: 2});
  caja(21.95, 24.95, 4.4, 4.85, 2.0, 2.1, 'liso', 0x1d1a1f);
  aviso('frente', 22.0, 23.3, 4.43, 4.82, 1.98, 'MY LOVE', {fondo: 0x1d1a1f, tinta: ROSA});
  aviso('frente', 23.6, 24.9, 4.43, 4.82, 1.98, 'SEX SHOP', {fondo: 0x1d1a1f, tinta: ROSA});
  caja(21.7, 25.1, 4.9, 5.4, 1.95, 2.1, 'concreto', FASCIA);
  ventana('frente', 21.85, 24.95, 5.45, 7.6, 2.1, {vidrio: 0x55625f, marco: MARCO, nx: 2});
  aviso('frente', 23.0, 24.1, 6.3, 7.1, 2.0, 'ARRIENDO', {fondo: BLANCO, tinta: 0xc8202a});

  // ---------- Large cantilevered fascia ----------
  caja(0.1, 21.7, 7.2, 8.7, 0.1, 14, 'concreto', FASCIA);
  cuad([0.1, 7.19, 0.1], [21.7, 7.19, 0.1], [21.7, 7.19, 3.6], [0.1, 7.19, 3.6], 'liso', SOF);
  cuad([0.1, 7.19, 3.6], [0.6, 7.19, 3.6], [0.6, 7.19, 14], [0.1, 7.19, 14], 'liso', SOF);
  for (let i = 0; i < 9; i++)
    cuad([1.5 + i * 2.3, 7.17, 1.8], [1.65 + i * 2.3, 7.17, 1.8], [1.65 + i * 2.3, 7.17, 1.95], [1.5 + i * 2.3, 7.17, 1.95], 'liso', 0xfff2cf);
  caja(21.7, 25.1, 7.7, 8.7, 1.95, 14, 'concreto', FASCIA);

  // ---------- Upper office floors (3 to 10) ----------
  const P = 2.9, HV = 1.6, Y0 = 8.7, XT = 19.4;
  caja(0.35, 21.5, Y0, Y0 + 3 * P - 0.1, 0.65, 13.75, 'liso', GRIS);
  caja(21.5, 25.0, Y0, Y0 + 3 * P - 0.1, 2.35, 13.75, 'liso', GRIS);
  caja(0.35, XT - 0.25, Y0 + 3 * P - 0.1, Y0 + 8 * P - 0.1, 0.65, 13.75, 'liso', GRIS);

  for (let i = 0; i < 8; i++) {
    const y = Y0 + i * P, yb = y + HV, yt = y + P;
    const ancha = i < 3, xr = ancha ? 21.7 : XT;
    const vid = i < 2 ? VOSC : VCLA;
    const cb = i < 3 ? BANDA : 0x8f959d;
    caja(0.1, xr, yb, yt, 0.4, 14, 'concreto', cb);
    cuad([0.1, yb - 0.01, 0.4], [xr, yb - 0.01, 0.4], [xr, yb - 0.01, 0.65], [0.1, yb - 0.01, 0.65], 'liso', 0x5a5e63);
    cuad([0.1, yb - 0.01, 0.65], [0.35, yb - 0.01, 0.65], [0.35, yb - 0.01, 14], [0.1, yb - 0.01, 14], 'liso', 0x5a5e63);

    // Wide panes broken by a narrow vent near the right end
    const cortes = [0.4, 3.7, 6.9, 10.0, 13.1, 16.4, 16.95, xr - 0.3];
    for (let k = 0; k < cortes.length - 1; k++)
      ventana('frente', cortes[k], cortes[k + 1], y + 0.02, yb - 0.02, 0.65,
        {vidrio: k === 5 ? 0x5d6870 : vid, marco: k === 5 ? 0x8b8f93 : MARCO, grosor: 0.05});

    // Left side
    for (let k = 0; k < 4; k++)
      ventana('izq', 0.75 + k * 3.25, 4.0 + k * 3.25, y + 0.02, yb - 0.02, 0.35, {vidrio: vid, marco: MARCO, grosor: 0.05});
    // Back
    const nb = ancha ? 6 : 5, wb = (xr - 1.6) / nb;
    for (let k = 0; k < nb; k++)
      ventana('fondo', 0.8 + k * wb + 0.15, 0.8 + (k + 1) * wb - 0.15, y + 0.1, yb - 0.05, 13.75, {vidrio: vid, marco: MARCO, nx: 2});

    if (ancha) {
      caja(21.7, 25.1, yb, yt, 2.1, 14, 'concreto', cb);
      cuad([21.7, yb - 0.01, 2.1], [25.1, yb - 0.01, 2.1], [25.1, yb - 0.01, 2.35], [21.7, yb - 0.01, 2.35], 'liso', 0x5a5e63);
      ventana('frente', 21.75, 24.8, y + 0.02, yb - 0.02, 2.35, {vidrio: vid, marco: MARCO, nx: 2});
      pano('der', 0.75, 2.3, y + 0.05, yb - 0.05, 21.53, 'vidrio', vid);
    } else {
      // Tower side above the lower right wing
      for (let k = 0; k < 3; k++)
        ventana('der', 1.0 + k * 4.2, 4.6 + k * 4.2, y + 0.05, yb - 0.02, XT - 0.25, {vidrio: vid, marco: MARCO, nx: 2});
    }
  }
  aviso('frente', 10.15, 11.75, 14.75, 15.95, 0.56, 'ARRIENDO 310 779', {fondo: 0xe6e3e0, tinta: 0xb03038});

  // Projecting window surround on the eighth floor
  const yf = Y0 + 5 * P;
  caja(6.6, 14.6, yf - 0.25, yf + 0.02, 0.15, 0.65, 'concreto', BANDA);
  caja(6.6, 14.6, yf + HV - 0.02, yf + HV + 0.25, 0.15, 0.65, 'concreto', BANDA);
  caja(6.6, 6.85, yf, yf + HV, 0.15, 0.65, 'concreto', BANDA);
  caja(14.35, 14.6, yf, yf + HV, 0.15, 0.65, 'concreto', BANDA);
  cuad([6.6, yf + HV - 0.03, 0.15], [14.6, yf + HV - 0.03, 0.15], [14.6, yf + HV - 0.03, 0.65], [6.6, yf + HV - 0.03, 0.65], 'liso', 0x5a5e63);

  // ---------- Roofs ----------
  const T = Y0 + 8 * P;
  techo(0.3, XT - 0.2, 0.6, 13.8, T + 0.02, 'concreto', 0x6d6c69);
  caja(0.1, XT, T, T + 0.5, 0.4, 0.62, 'concreto', 0x8f959d);
  caja(0.1, XT, T, T + 0.5, 13.78, 14, 'concreto', 0x8f959d);
  caja(0.1, 0.32, T, T + 0.5, 0.62, 13.78, 'concreto', 0x8f959d);
  caja(XT - 0.22, XT, T, T + 0.5, 0.62, 13.78, 'concreto', 0x8f959d);
  caja(8, 13.5, T, 34.3, 7.5, 12.3, 'concreto', GRIS);
  caja(7.9, 13.6, 34.2, 34.4, 7.4, 12.4, 'concreto', 0x64676b);
  pano('frente', 8.6, 9.5, T + 0.03, T + 2.1, 7.47, 'metal', 0x3d4145);
  caja(15, 16.6, T, T + 1.1, 8.5, 10.1, 'metal', 0x9da1a4);
  caja(4, 5.6, T, T + 1.1, 9, 10.6, 'metal', 0x9da1a4);

  // Roof of the lower right wing
  const R = Y0 + 3 * P;
  techo(XT, 24.9, 2.4, 13.8, R + 0.02, 'concreto', 0x6d6c69);
  caja(24.9, 25.1, R, R + 0.4, 2.1, 14, 'concreto', BANDA);
  caja(XT, 25.1, R, R + 0.4, 13.8, 14, 'concreto', BANDA);
  caja(21.7, 24.9, R, R + 0.4, 2.1, 2.3, 'concreto', BANDA);
  caja(XT, 21.7, R, R + 0.4, 0.4, 0.6, 'concreto', BANDA);
  caja(21.5, 21.7, R, R + 0.4, 0.6, 2.3, 'concreto', BANDA);
}
