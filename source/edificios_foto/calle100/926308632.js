export const medidas = { ancho: 20.4, fondo: 38.8, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x6d747a, JUNTA = 0x5b6268, CLARO = 0xa9b1bd, SURCO = 0x8b93a0;
  const BLANCO = 0xe6e7e6, VID = 0x27323b, NEGRO = 0x23282d, NAVY = 0x1b2a63, NAVY2 = 0x151c48;
  const XI = 0.3, XD = 17.4, ZL = 0.7, ZR = 0.15, ZG = 2.12;

  // ---------- Volumes ----------
  caja(1.5, XD, 0, 2.9, ZG, 15, 'liso', CLARO);            // recessed ground floor
  caja(XI, XD, 2.9, 7.4, ZL, 15, 'liso', GRIS);            // grey upper volume
  caja(10.4, XD, 2.9, 7.4, ZR, ZL, 'liso', GRIS);          // projecting right part
  caja(0.9, XD, 0, 7.0, 15, 17.5, 'liso', 0x4a5157);       // dark glazed link
  caja(1.1, XD, 0, 2.6, 17.5, 38.2, 'liso', CLARO);        // clinic ground floor
  caja(XI, XD, 2.6, 7.2, 17.5, 38.2, 'liso', BLANCO);      // clinic upper volume
  caja(XD, 20.25, 0, 5.9, ZG, 38.2, 'liso', CLARO);        // low side wing

  // soffits
  cuad([XI, 2.89, ZL], [XD, 2.89, ZL], [XD, 2.89, ZG + 0.1], [XI, 2.89, ZG + 0.1], 'liso', 0x596067);
  cuad([10.4, 2.89, ZR], [XD, 2.89, ZR], [XD, 2.89, ZL], [10.4, 2.89, ZL], 'liso', 0x596067);
  cuad([XI, 2.89, ZG], [1.6, 2.89, ZG], [1.6, 2.89, 15], [XI, 2.89, 15], 'liso', 0x596067);
  cuad([XI, 2.59, 17.5], [1.2, 2.59, 17.5], [1.2, 2.59, 38.2], [XI, 2.59, 38.2], 'liso', 0xb9bcbe);

  // rounded edge of the projecting part
  const curva = [[9.9, ZL]];
  for (let i = 0; i <= 6; i++) {
    const a = i / 6 * Math.PI / 2;
    curva.push([10.4 - 0.5 * Math.cos(a), 0.6 - 0.45 * Math.sin(a)]);
  }
  for (let i = 0; i < curva.length - 1; i++) {
    const p = curva[i], q = curva[i + 1];
    cuad([p[0], 2.9, p[1]], [q[0], 2.9, q[1]], [q[0], 7.4, q[1]], [p[0], 7.4, p[1]], 'liso', GRIS);
    if (i > 0) {
      cuad([p[0], 7.4, p[1]], [q[0], 7.4, q[1]], [q[0], 7.4, ZL], [p[0], 7.4, ZL], 'liso', GRIS);
      cuad([p[0], 2.89, p[1]], [q[0], 2.89, q[1]], [q[0], 2.89, ZL], [p[0], 2.89, ZL], 'liso', 0x596067);
    }
  }

  // copings and roof surfaces
  caja(XI, 9.9, 7.4, 7.46, ZL, ZL + 0.2, 'metal', 0x4d5358);
  caja(10.4, XD, 7.4, 7.46, ZR, ZR + 0.2, 'metal', 0x4d5358);
  caja(XI, XI + 0.2, 7.4, 7.46, ZL, 15, 'metal', 0x4d5358);
  caja(XD - 0.2, XD, 7.4, 7.46, ZR, 15, 'metal', 0x4d5358);
  techo(XI + 0.2, XD - 0.2, ZL + 0.2, 15, 7.42, 'concreto', 0x85888a);
  techo(XI + 0.2, XD - 0.2, 17.7, 38, 7.22, 'concreto', 0x9a9c9c);
  techo(17.6, 20.1, 2.4, 38, 5.92, 'concreto', 0x8f9293);

  // ---------- Panel joints on grey walls ----------
  const jl = ZL - 0.012, jr = ZR - 0.012, jx = XI - 0.012;
  pano('frente', XI, 9.9, 6.2, 6.225, jl, 'liso', JUNTA);
  for (const x of [2.4, 4.8, 7.2]) pano('frente', x, x + 0.025, 6.2, 7.4, jl, 'liso', JUNTA);
  for (const x of [7.9, 9.0]) pano('frente', x, x + 0.025, 2.9, 4.3, jl, 'liso', JUNTA);
  for (const y of [4.62, 6.08]) {
    pano('frente', 10.4, 11.35, y, y + 0.025, jr, 'liso', JUNTA);
    pano('frente', 16.1, XD, y, y + 0.025, jr, 'liso', JUNTA);
  }
  for (const x of [11.4, 13.7, 16.05]) {
    pano('frente', x, x + 0.025, 6.12, 7.4, jr, 'liso', JUNTA);
    pano('frente', x, x + 0.025, 2.9, 4.58, jr, 'liso', JUNTA);
  }
  pano('izq', ZL, 15, 6.2, 6.225, jx, 'liso', JUNTA);
  for (const z of [3, 5.4, 7.8, 10.2, 12.6]) pano('izq', z, z + 0.025, 6.2, 7.4, jx, 'liso', JUNTA);

  // ---------- Main facade window ----------
  ventana('frente', 11.4, 16.05, 4.65, 6.05, ZR, {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.03, nx: 4, ny: 1});

  // ---------- Blue / grey faceted panels ----------
  const filas = ['gBPGPBgBPGP', 'BgBPGPBgBPG', 'PBgDPGPBgBP']; // bottom to top
  const base = {B: 0x2f62e0, D: 0x1c3fae, P: 0x2350c8, G: 0x8b9094, g: 0xa0a5a7};
  const claro = {B: 0x4a80f5, D: 0x2850cc, G: 0xa2a7aa};
  function mosaico(cara, a0, a1, y0, y1, plano) {
    const frente = cara === 'frente', w = 0.89, h = (y1 - y0) / 3;
    const n = Math.ceil((a1 - a0) / w - 0.01);
    const pf = plano - 0.14;
    if (frente) caja(a0, a1, y0, y1, pf, plano, 'metal', 0x24407f);
    else caja(pf, plano, y0, y1, a0, a1, 'metal', 0x24407f);
    const P = (u, y, o) => frente ? [a0 + u, y, pf - o] : [pf - o, y, a1 - u];
    for (let j = 0; j < 3; j++) for (let i = 0; i < n; i++) {
      const t = filas[j][i % 11];
      const u0 = i * w, u1 = Math.min(a1 - a0, u0 + w);
      const v0 = y0 + j * h, v1 = v0 + h;
      cuad(P(u0, v0, 0.012), P(u1, v0, 0.012), P(u1, v1, 0.012), P(u0, v1, 0.012), 'liso', base[t]);
      if (t === 'P' || t === 'g') {
        const nx = u1 - u0 > 0.6 ? 5 : 2;
        const dx = (u1 - u0) / nx, dy = h / 3;
        for (let a = 0; a < nx; a++) for (let b = 0; b < 3; b++) {
          const r = 0.028 + 0.014 * ((a + b) % 2);
          const c = u0 + (a + 0.5) * dx, d = v0 + (b + 0.5) * dy;
          cuad(P(c - r, d, 0.022), P(c, d - r, 0.022), P(c + r, d, 0.022), P(c, d + r, 0.022), 'liso', t === 'P' ? 0x12266e : 0x3c4248);
        }
      } else {
        cuad(P(u0, v0, 0.022), P(u1, v0, 0.022), P(u1, v1, 0.022),
             P((u0 + u1) / 2, (v0 + v1) / 2, 0.022), 'liso', claro[t]);
      }
    }
  }
  mosaico('frente', 0.65, 9.88, 4.42, 5.97, ZL);
  mosaico('izq', 0.95, 14.6, 4.42, 5.97, XI);

  // ---------- Farmatodo signs ----------
  function letrero(cara, a0, a1, plano) {
    const frente = cara === 'frente', y0 = 3.1, y1 = 4.26, L = a1 - a0, pf = plano - 0.2;
    if (frente) caja(a0, a1, y0, y1, pf, plano, 'liso', NAVY);
    else caja(pf, plano, y0, y1, a0, a1, 'liso', NAVY);
    const A = u => frente ? a0 + u : a1 - u;
    const P = (u, y, o) => frente ? [A(u), y, pf - o] : [pf - o, y, A(u)];
    const R = (u0, u1) => frente ? [A(u0), A(u1)] : [A(u1), A(u0)];
    const corte = L * 0.72;
    let r = R(corte, L - 0.04);
    pano(cara, r[0], r[1], y0 + 0.04, y1 - 0.04, pf - 0.01, 'liso', NAVY2);
    // logo: white square with a blue four-petal flower
    r = R(0.1, 0.94);
    pano(cara, r[0], r[1], 3.26, 4.12, pf - 0.012, 'liso', 0xf4f6fa);
    const cx = 0.52, cy = 3.78;
    const petalo = (x1, y1b, s) => {
      const dx = x1 - cx, dy = y1b - cy;
      cuad(P(cx, cy, 0.022), P(cx + dx * 0.55 - dy * s, cy + dy * 0.55 + dx * s, 0.022),
           P(x1, y1b, 0.022), P(cx + dx * 0.55 + dy * s, cy + dy * 0.55 - dx * s, 0.022), 'liso', NAVY);
    };
    petalo(0.2, 4.06, 0.38);
    petalo(0.84, 4.06, 0.38);
    petalo(0.2, 3.6, 0.32);
    petalo(0.84, 3.6, 0.32);
    cuad(P(0.49, 3.3, 0.022), P(0.56, 3.3, 0.022), P(0.55, 3.78, 0.022), P(0.49, 3.78, 0.022), 'liso', NAVY);
    r = R(1.0, corte - 0.1);
    aviso(cara, r[0], r[1], 3.2, 4.0, pf - 0.015, 'FARMATODO', {fondo: NAVY, tinta: 0xffffff});
    r = R(corte + 0.1, L - 0.12);
    aviso(cara, r[0], r[1], 3.55, 4.1, pf - 0.02, '24 horas', {fondo: NAVY2, tinta: 0xe0304a});
    r = R(L - 1.05, L - 0.15);
    aviso(cara, r[0], r[1], 3.2, 3.42, pf - 0.02, 'Súper tienda', {fondo: NAVY2, tinta: 0xffffff});
    // small floodlights above the sign
    for (let k = 0; k < 6; k++) {
      const c = A(0.6 + k * (L - 1.2) / 5);
      if (frente) caja(c - 0.07, c + 0.07, 4.27, 4.35, plano - 0.25, plano, 'metal', 0x30353a);
      else caja(plano - 0.25, plano, 4.27, 4.35, c - 0.07, c + 0.07, 'metal', 0x30353a);
    }
  }
  letrero('frente', 0.45, 7.4, ZL);
  letrero('izq', 0.9, 9.4, XI);

  // ---------- Ground floor: pharmacy ----------
  caja(0.6, 1.3, 0, 2.9, 0.95, 1.65, 'liso', 0x5f666c);    // corner column
  ventana('frente', 1.6, 6.2, 0.12, 2.75, ZG, {vidrio: 0x3a4a52, marco: 0x8d949a, nx: 4, ny: 1});
  pano('frente', 1.75, 2.65, 0.25, 1.35, ZG - 0.075, 'liso', 0x2a9aa0);
  pano('frente', 2.85, 3.75, 0.25, 1.35, ZG - 0.075, 'liso', 0x56b5b8);
  pano('frente', 1.55, 6.25, 2.62, 2.85, ZG - 0.08, 'liso', 0x3e454b);
  ventana('izq', 2.25, 4.4, 0.12, 2.75, 1.5, {vidrio: 0x3a4a52, marco: 0x8d949a, nx: 2});
  ventana('izq', 4.5, 7.1, 0.02, 2.75, 1.5, {vidrio: 0x46565e, marco: 0xb4b9bd, nx: 4});
  ventana('izq', 7.2, 9.6, 0.12, 2.75, 1.5, {vidrio: 0x3a4a52, marco: 0x8d949a, nx: 2});
  pano('izq', 2.4, 4.2, 0.25, 1.3, 1.425, 'liso', 0x2a9aa0);
  ventana('izq', 10.3, 14.7, 0.12, 2.75, 1.5, {vidrio: 0x3a4a52, marco: 0x8d949a, nx: 3});
  aviso('izq', 10.45, 14.55, 0.25, 1.6, 1.42, 'FARMATODO', {fondo: 0x1d3f9e, tinta: 0xffffff});

  // horizontal grooves of the light grey walls
  for (let y = 0.55; y < 2.8; y += 0.55) pano('frente', 6.35, XD, y, y + 0.025, ZG - 0.012, 'liso', SURCO);
  for (let y = 0.55; y < 5.8; y += 0.55) pano('frente', XD, 20.25, y, y + 0.025, ZG - 0.012, 'liso', SURCO);
  caja(XD, 20.25, 5.9, 5.96, ZG, ZG + 0.2, 'metal', 0x8a9097);

  // small gabled roof behind the side wing wall
  cuad([17.45, 5.9, 4], [18.9, 5.9, 4], [20.2, 5.9, 4], [18.9, 6.75, 4], 'liso', 0xc3c7ca);
  cuad([17.45, 5.9, 14], [18.9, 5.9, 14], [20.2, 5.9, 14], [18.9, 6.75, 14], 'liso', 0xc3c7ca);
  cuad([17.45, 5.9, 4], [18.9, 6.75, 4], [18.9, 6.75, 14], [17.45, 5.9, 14], 'metal', 0x8f969b);
  cuad([20.2, 5.9, 4], [18.9, 6.75, 4], [18.9, 6.75, 14], [20.2, 5.9, 14], 'metal', 0x8f969b);

  // ---------- Dark glazed link ----------
  ventana('izq', 15.05, 17.45, 0.05, 6.9, 0.9, {vidrio: 0x1d262c, marco: 0x2c3237, nx: 3, ny: 5});

  // ---------- Clinic (EPS Sanitas) ----------
  ventana('izq', 18.2, 37.4, 4.2, 5.6, XI, {vidrio: 0x232c32, marco: 0x3a4045, grosor: 0.05, saliente: 0.03, nx: 14});
  caja(XI, XI + 0.2, 7.2, 7.27, 17.5, 38.2, 'metal', 0xc8cbcc);
  aviso('izq', 23.8, 27.6, 2.8, 3.7, XI - 0.02, 'EPS Sanitas', {fondo: BLANCO, tinta: 0x2b3036});
  aviso('izq', 28.9, 33, 3.25, 3.7, XI - 0.02, 'Centro Médico', {fondo: BLANCO, tinta: 0x4a5056});
  aviso('izq', 28.9, 33, 2.8, 3.25, XI - 0.02, 'Pediátrico', {fondo: BLANCO, tinta: 0x4a5056});
  cuad([XI - 0.02, 3.25, 28.6], [XI - 0.02, 3.65, 28.0], [XI - 0.02, 3.4, 27.8], [XI - 0.02, 3.2, 28.2], 'liso', 0x20262b);
  cuad([XI - 0.02, 3.25, 28.6], [XI - 0.02, 3.2, 28.2], [XI - 0.02, 3.05, 27.8], [XI - 0.02, 2.85, 28.0], 'liso', 0x20262b);
  for (let y = 0.5; y < 2.5; y += 0.5) pano('izq', 17.5, 38.2, y, y + 0.025, 1.088, 'liso', SURCO);
  ventana('izq', 18.6, 21.2, 0.9, 2.3, 1.1, {vidrio: 0x4b5a66, marco: 0xd5d8da, nx: 3});
  ventana('izq', 24.6, 27.2, 0.03, 2.4, 1.1, {vidrio: 0x39474f, marco: 0xd5d8da, nx: 3});
  pano('izq', 27.4, 28.4, 0.03, 2.4, 1.07, 'liso', 0x2c63b4);
  ventana('izq', 29.6, 32.2, 0.9, 2.3, 1.1, {vidrio: 0x4b5a66, marco: 0xd5d8da, nx: 3});
  ventana('izq', 33.8, 36.8, 0.9, 2.3, 1.1, {vidrio: 0x4b5a66, marco: 0xd5d8da, nx: 3});
  baranda('izq', 29, 38, 7.2, 0.6, {alto: 0.8, color: 0xdfe1e1, cada: 0.35});
  baranda('fondo', 0.6, 9, 7.2, 38, {alto: 0.8, color: 0xdfe1e1, cada: 0.35});

  // back facade (inferred)
  rejilla(1.2, 16.6, 4.1, 5.7, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 38.2, {vidrio: 0x2a343b, marco: 0x4a5055, nx: 2});
  }, {margenX: 0.45, margenY: 0.05});
  rejilla(1.6, 16.6, 0.9, 2.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 38.2, {vidrio: 0x3b4850, marco: 0xc9cccd, nx: 2});
  }, {margenX: 0.7, margenY: 0.05});
  pano('fondo', 18, 19.4, 0, 2.3, 38.215, 'metal', 0x6b7177);

  // ---------- Set-back third floor with white fascia ----------
  caja(5.7, 15.2, 6.95, 8.8, 4.7, 19.6, 'vidrio', 0x2b363d);
  for (let i = 0; i <= 6; i++) {
    const x = 5.7 + i * 9.42 / 6;
    caja(x, x + 0.08, 7.4, 8.8, 4.64, 4.72, 'metal', 0x343a3f);
  }
  for (let i = 0; i <= 9; i++) {
    const z = 4.7 + i * 14.8 / 9;
    caja(5.64, 5.72, 7.0, 8.8, z, z + 0.08, 'metal', 0x343a3f);
    caja(15.18, 15.26, 7.0, 8.8, z, z + 0.08, 'metal', 0x343a3f);
  }
  caja(5, 15.8, 8.8, 9.9, 3.8, 20, 'concreto', 0xe0e1e0);
  cuad([5, 8.79, 3.8], [15.8, 8.79, 3.8], [15.8, 8.79, 20], [5, 8.79, 20], 'liso', 0xb4b7b8);
  techo(5.15, 15.65, 3.95, 19.85, 9.92, 'concreto', 0x9b9d9d);
  // rain streaks on the fascia
  for (let i = 0; i < 16; i++) {
    const x = 5.4 + i * 0.64, l = 0.35 + 0.13 * ((i * 5) % 6);
    pano('frente', x, x + 0.035, 9.9 - l, 9.9, 3.788, 'liso', 0xbfc1bf);
  }
  for (let i = 0; i < 18; i++) {
    const z = 4.3 + i * 0.86, l = 0.3 + 0.12 * ((i * 7) % 6);
    pano('izq', z, z + 0.035, 9.9 - l, 9.9, 4.988, 'liso', 0xbfc1bf);
  }
  caja(11, 12.1, 9.9, 10.3, 6, 7.2, 'ladrillo', 0x7a4a40);

  // white service block and roof equipment at the rear of the terrace
  caja(3.2, 5.6, 6.95, 8.9, 16.6, 19.2, 'liso', 0xdcdedd);
  caja(8, 10, 7.2, 8.2, 25, 27, 'metal', 0xa9adaf);
  caja(12, 13.6, 7.2, 8.0, 29, 30.6, 'metal', 0xa9adaf);
}
