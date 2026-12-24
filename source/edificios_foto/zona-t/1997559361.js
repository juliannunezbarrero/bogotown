export const medidas = { ancho: 15.2, fondo: 19.2, alto: 28.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x877d6e, MURO2 = 0x7d7466, BANDA = 0x8b8171, BLANCO = 0xd9dad6;
  const LADR = 0x9a6f5a, LADR2 = 0x80594a, OSC = 0x20262b, ACERO = 0xb4b8ba;
  const VID = [0x8fa0a8, 0xa3afb3, 0x7f929c, 0x98a7ad];
  const N = 8, Y0 = 3.9, H = 2.7, YT = Y0 + N * H, YP = YT + 0.75;

  // ---------- Main massing ----------
  caja(0.2, 14.5, 0, YT, 3.7, 15.6, 'concreto', MURO);
  caja(1.3, 13.9, 0, YT, 15.6, 19.2, 'concreto', MURO);
  caja(2.0, 12.9, 0, YT, 2.5, 3.7, 'concreto', MURO);
  // rear step of the right side
  caja(14.5, 14.78, 0, YP - 0.3, 8.5, 15.6, 'concreto', MURO2);
  // blank oblique corners
  cuad([12.9, 0, 2.5], [14.5, 0, 3.7], [14.5, YP, 3.7], [12.9, YP, 2.5], 'concreto', MURO);
  cuad([0.2, 0, 3.7], [2.0, 0, 2.5], [2.0, YP, 2.5], [0.2, YP, 3.7], 'concreto', MURO);

  // ---------- Roof and parapets ----------
  cuad([2.0, YT + 0.03, 2.5], [12.9, YT + 0.03, 2.5], [14.5, YT + 0.03, 3.7], [0.2, YT + 0.03, 3.7], 'concreto', 0x77756f);
  techo(0.2, 14.5, 3.7, 15.6, YT + 0.03, 'concreto', 0x77756f);
  techo(1.3, 13.9, 15.6, 19.2, YT + 0.03, 'concreto', 0x77756f);
  caja(0.2, 0.4, YT, YP, 3.7, 15.6, 'concreto', MURO);
  caja(14.3, 14.5, YT, YP, 3.7, 15.6, 'concreto', MURO);
  caja(0.4, 1.5, YT, YP, 15.4, 15.6, 'concreto', MURO);
  caja(13.7, 14.3, YT, YP, 15.4, 15.6, 'concreto', MURO);
  caja(1.3, 1.5, YT, YP, 15.6, 19.2, 'concreto', MURO);
  caja(13.7, 13.9, YT, YP, 15.6, 19.2, 'concreto', MURO);
  caja(1.5, 13.7, YT, YP, 19.0, 19.2, 'concreto', MURO);
  // lift and stair housing
  caja(5.0, 10.0, YT, 28.2, 8.5, 13.0, 'concreto', MURO2);
  caja(4.9, 10.1, 28.2, 28.4, 8.4, 13.1, 'concreto', 0x918a7d);
  ventana('frente', 6.0, 7.6, YT + 1.1, YT + 2.0, 8.5, {vidrio: 0x74858e, marco: BLANCO, nx: 2});
  caja(11.2, 12.8, YT, YT + 1.2, 10.5, 12.2, 'concreto', 0x8f897e);

  // ---------- Projecting window bay, 8 storeys ----------
  const mods = [0.55, 3.0, 0.5, 2.56, 0.5, 3.0, 0.55];
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    // textured spandrel band
    caja(2.0, 12.9, y - 0.25, y + 0.95, 1.9, 2.5, 'concreto', BANDA);
    // thin sill
    caja(2.0, 12.9, y + 0.95, y + 1.0, 1.9, 2.5, 'liso', 0xa49b8c);
    // recessed ribbon window
    const a = y + 1.0, b = y + H - 0.25;
    caja(2.12, 12.78, a, b, 2.06, 2.5, 'liso', BLANCO);
    let x = 2.12;
    for (let j = 0; j < mods.length; j++) {
      const w = mods[j];
      ventana('frente', x, x + w, a, b, 2.06, {
        vidrio: VID[(i * 3 + j * 2 + (j > 3 ? 1 : 0)) % 4],
        marco: BLANCO, grosor: 0.055, saliente: 0.05,
        nx: w > 2 ? 2 : 1, ny: 1
      });
      x += w;
    }
    // glazed corner returns
    ventana('der', 2.1, 2.48, a, b, 12.78, {vidrio: VID[i % 4], marco: BLANCO, grosor: 0.05, saliente: 0.04});
    ventana('izq', 2.1, 2.48, a, b, 2.12, {vidrio: VID[(i + 1) % 4], marco: BLANCO, grosor: 0.05, saliente: 0.04});
  }
  // crowning band
  caja(2.0, 12.9, YT - 0.25, YP, 1.9, 2.5, 'concreto', BANDA);
  caja(2.0, 12.9, YP, YP + 0.06, 1.9, 2.55, 'liso', 0x6f6a61);

  // ---------- Side and rear windows ----------
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    const o = {vidrio: VID[(i + 2) % 4], marco: BLANCO, grosor: 0.05};
    // narrow slits and small service windows on the right
    ventana('der', 5.4, 5.95, y + 0.8, y + 2.3, 14.5, o);
    ventana('der', 7.1, 7.65, y + 0.8, y + 2.3, 14.5, o);
    ventana('der', 10.2, 11.4, y + 1.0, y + 2.3, 14.78, {vidrio: VID[i % 4], marco: BLANCO, nx: 2});
    ventana('der', 13.0, 14.2, y + 1.0, y + 2.3, 14.78, {vidrio: VID[(i + 1) % 4], marco: BLANCO, nx: 2});
    // left side
    ventana('izq', 5.4, 5.95, y + 0.8, y + 2.3, 0.2, o);
    ventana('izq', 7.1, 7.65, y + 0.8, y + 2.3, 0.2, o);
    ventana('izq', 10.2, 11.4, y + 1.0, y + 2.3, 0.2, {vidrio: VID[i % 4], marco: BLANCO, nx: 2});
    ventana('izq', 13.0, 14.2, y + 1.0, y + 2.3, 0.2, {vidrio: VID[(i + 1) % 4], marco: BLANCO, nx: 2});
  }
  rejilla(1.8, 13.4, Y0, YT, 4, N, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.95, y1 - 0.3, 19.2, {vidrio: VID[(i + j * 3) % 4], marco: BLANCO, nx: 2});
  }, {margenX: 0, margenY: 0});

  // ---------- Ground floor ----------
  // high strip window on the right side
  ventana('der', 4.2, 8.2, 2.5, 3.3, 14.5, {vidrio: 0x8c9ba0, marco: BLANCO, nx: 6});
  ventana('izq', 4.2, 8.2, 2.5, 3.3, 0.2, {vidrio: 0x8c9ba0, marco: BLANCO, nx: 6});
  // back door
  caja(6.8, 8.0, 0, 2.2, 19.12, 19.2, 'metal', 0x55565a);
  ventana('fondo', 3.0, 5.0, 1.2, 2.5, 19.2, {vidrio: 0x7f929c, marco: BLANCO, nx: 2});
  ventana('fondo', 10.0, 12.0, 1.2, 2.5, 19.2, {vidrio: 0x7f929c, marco: BLANCO, nx: 2});

  // brick entrance steps, wrapping round the right end
  for (let i = 0; i < 4; i++) {
    const y = i * 0.17, xr = 10.0 - i * 0.28, zf = 0.1 + i * 0.3;
    caja(5.0, xr, y, y + 0.17, zf, 2.5, 'ladrillo', i === 3 ? LADR2 : LADR);
    // brick nosing
    pano('frente', 5.0, xr, y + 0.12, y + 0.165, zf - 0.01, 'liso', 0xb08c78);
  }
  techo(5.0, 9.16, 1.3, 2.5, 0.69, 'liso', 0x65483f);

  // white-framed glazed entrance
  const D0 = 0.68, D1 = 3.2;
  caja(5.05, 9.1, D0, D1, 2.36, 2.5, 'liso', BLANCO);
  const doors = [[5.12, 5.85], [5.9, 6.78], [6.83, 7.7]];
  for (const d of doors) {
    ventana('frente', d[0], d[1], D0 + 0.05, D1 - 0.12, 2.36, {vidrio: OSC, marco: BLANCO, grosor: 0.08, saliente: 0.05});
  }
  // narrow lights and white panel with intercom
  ventana('frente', 7.76, 7.98, D0 + 0.05, D1 - 0.12, 2.36, {vidrio: OSC, marco: BLANCO, grosor: 0.04, saliente: 0.04});
  ventana('frente', 8.03, 8.25, D0 + 0.05, D1 - 0.12, 2.36, {vidrio: OSC, marco: BLANCO, grosor: 0.04, saliente: 0.04});
  ventana('frente', 8.3, 8.72, 2.5, D1 - 0.12, 2.36, {vidrio: OSC, marco: BLANCO, grosor: 0.04, saliente: 0.04});
  ventana('frente', 8.3, 8.72, 1.95, 2.4, 2.36, {vidrio: OSC, marco: BLANCO, grosor: 0.04, saliente: 0.04});
  caja(8.32, 8.7, D0 + 0.1, 1.88, 2.32, 2.36, 'liso', 0xe6e7e4);
  caja(8.4, 8.62, 1.35, 1.42, 2.29, 2.32, 'metal', 0x4a4d50);
  ventana('frente', 8.77, 9.06, D0 + 0.05, D1 - 0.12, 2.36, {vidrio: OSC, marco: BLANCO, grosor: 0.04, saliente: 0.04});
  caja(8.0, 8.1, 1.95, 2.3, 2.28, 2.36, 'metal', 0x90959a);
  // door pulls
  caja(6.66, 6.7, 1.4, 2.1, 2.26, 2.36, 'metal', ACERO);
  caja(6.92, 6.96, 1.4, 2.1, 2.26, 2.36, 'metal', ACERO);

  // thin canopy
  caja(5.0, 10.0, 3.3, 3.45, 1.35, 2.5, 'concreto', 0x9a9183);
  caja(5.0, 10.0, 3.28, 3.47, 1.3, 1.35, 'liso', 0xb9b3a7);
  caja(8.6, 8.75, 3.2, 3.3, 1.7, 1.85, 'metal', 0xe8e8e4);
  caja(6.0, 6.15, 3.2, 3.3, 1.7, 1.85, 'metal', 0xe8e8e4);

  // stainless handrail following the steps
  const xr = 7.3;
  const posts = [[0.2, 0.17], [0.65, 0.34], [1.25, 0.68]];
  for (const p of posts) {
    caja(xr, xr + 0.05, p[1] - 0.02, p[1] + 0.92, p[0], p[0] + 0.05, 'metal', ACERO);
  }
  for (const h of [0.45, 0.68, 0.9]) {
    cuad([xr + 0.025, 0.17 + h - 0.03, 0.2], [xr + 0.025, 0.68 + h - 0.03, 1.3],
         [xr + 0.025, 0.68 + h + 0.03, 1.3], [xr + 0.025, 0.17 + h + 0.03, 0.2], 'metal', ACERO);
    cuad([xr - 0.01, 0.17 + h + 0.03, 0.2], [xr + 0.06, 0.17 + h + 0.03, 0.2],
         [xr + 0.06, 0.68 + h + 0.03, 1.3], [xr - 0.01, 0.68 + h + 0.03, 1.3], 'metal', ACERO);
  }

  // dark plinth on the front walls
  caja(2.0, 5.0, 0, 0.25, 2.44, 2.5, 'concreto', 0x6d655a);
  caja(10.0, 12.9, 0, 0.25, 2.44, 2.5, 'concreto', 0x6d655a);
}
