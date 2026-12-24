export const medidas = { ancho: 19, fondo: 32, alto: 22.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0714f, LAD2 = 0xa66848, OSC = 0x74432f, MARCO = 0x352b26;
  const GRAVA = 0x8f8a82, GRIS = 0x8d9190;
  const CLARO = 0xc3c9c8, MEDIO = 0x8b9aa0, OSCURO = 0x55636a;
  const tonos = [CLARO, MEDIO, OSCURO, CLARO, CLARO, MEDIO];
  const H0 = 3.2, HP = 2.8, N = 6;
  const sill = i => H0 + HP * i + 0.75;
  const HV = 1.55;

  // volume with a real parapet and dark coping
  function cuerpo(x0, x1, y0, top, z0, z1) {
    const yr = top - 0.6, t = 0.2;
    caja(x0, x1, y0, yr, z0, z1, 'ladrillo', LAD);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, yr + 0.02, 'concreto', GRAVA);
    const lados = [
      [x0, x1, z0, z0 + t], [x0, x1, z1 - t, z1],
      [x0, x0 + t, z0 + t, z1 - t], [x1 - t, x1, z0 + t, z1 - t]
    ];
    for (const [a, b, c, d] of lados) {
      caja(a, b, yr, top - 0.1, c, d, 'ladrillo', LAD);
      caja(a - 0.03, b + 0.03, top - 0.1, top, c - 0.03, d + 0.03, 'ladrillo', OSC);
    }
  }

  // ---------- massing ----------
  const zA = 0.2, zB = 0.75, zC = 1.5, zG = 2.2;
  cuerpo(5.0, 11.8, 2.9, 21.2, zA, 7);
  cuerpo(11.8, 15.1, 2.9, 20.8, zB, 7);
  cuerpo(15.1, 18.7, 2.9, 20.45, zC, 7);
  cuerpo(4.7, 18.35, 0, 20.6, 7, 20);
  cuerpo(4.4, 18.7, 0, 20.4, 20, 28);

  // recessed ground floor
  caja(5.2, 18.5, 0, 2.9, zG, 7, 'ladrillo', LAD2);

  // low side and rear podium
  caja(0.1, 4.7, 0, 3, 6.6, 31.8, 'ladrillo', LAD2);
  caja(4.7, 18.8, 0, 3, 28, 31.8, 'ladrillo', LAD2);
  techo(0.2, 4.35, 6.7, 31.7, 3.02, 'concreto', GRAVA);
  techo(4.8, 18.7, 28.05, 31.7, 3.02, 'concreto', GRAVA);
  baranda('frente', 0.15, 4.65, 3, 6.68, {alto: 0.95, color: 0x2b2b2b, cada: 0.3});
  baranda('izq', 6.7, 31.7, 3, 0.18, {alto: 0.95, color: 0x2b2b2b, cada: 0.6});
  baranda('fondo', 0.2, 18.7, 3, 31.72, {alto: 0.95, color: 0x2b2b2b, cada: 0.6});
  pano('frente', 0.7, 4.1, 0, 2.4, 6.57, 'metal', 0x3a3633);
  for (let k = 1; k < 8; k++) caja(0.7, 4.1, k * 0.3 - 0.02, k * 0.3 + 0.02, 6.53, 6.6, 'metal', 0x25221f);

  // roof stair / machine room
  caja(9.5, 14, 19.9, 22.7, 11, 16, 'ladrillo', LAD2);
  caja(9.4, 14.1, 22.7, 22.8, 10.9, 16.1, 'concreto', GRIS);
  ventana('frente', 10.4, 11.6, 21.2, 22.2, 11, {vidrio: OSCURO, marco: MARCO});

  // ---------- projecting band over the ground floor, sloped soffit ----------
  const bandas = [[5.0, 11.8, zA], [11.8, 15.1, zB], [15.1, 18.7, zC]];
  for (const [a, b, z] of bandas) {
    caja(a, b, 2.9, 3.82, z - 0.15, z + 0.1, 'ladrillo', LAD);
    caja(a, b, 3.82, 3.93, z - 0.2, z + 0.1, 'ladrillo', OSC);
    inclinado(a, b, 2.9, z - 0.15, 2.5, zG, 'ladrillo', OSC);
    cuad([a, 2.9, z - 0.15], [a, 2.5, zG], [a, 2.9, zG], [a, 2.9, zG], 'ladrillo', LAD2);
    cuad([b, 2.9, z - 0.15], [b, 2.5, zG], [b, 2.9, zG], [b, 2.9, zG], 'ladrillo', LAD2);
  }

  // flared brick piers
  function pilar(x0, x1, zt, zb) {
    cuad([x0, 0, zb], [x1, 0, zb], [x1, 2.9, zt], [x0, 2.9, zt], 'ladrillo', LAD);
    for (const x of [x0, x1])
      cuad([x, 0, zb], [x, 0, zG + 0.1], [x, 2.9, zG + 0.1], [x, 2.9, zt], 'ladrillo', LAD2);
  }
  pilar(5.01, 5.5, zA - 0.14, 1.3);
  pilar(11.4, 11.79, zA - 0.14, 1.3);
  pilar(14.9, 15.3, zB - 0.1, 1.6);
  pilar(18.2, 18.69, zC - 0.14, 1.9);

  // ---------- entrance ----------
  caja(5.5, 10.4, 0, 0.6, 1.2, zG, 'ladrillo', 0x9a5f45);
  caja(5.5, 10.4, 0, 0.45, 0.9, 1.2, 'ladrillo', 0x9a5f45);
  caja(5.5, 10.4, 0, 0.3, 0.6, 0.9, 'ladrillo', 0x9a5f45);
  caja(5.5, 10.4, 0, 0.15, 0.3, 0.6, 'ladrillo', 0x9a5f45);
  ventana('frente', 5.8, 7.4, 0.6, 2.5, zG, {vidrio: 0x3b4347, marco: MARCO, nx: 2});
  ventana('frente', 7.7, 10.1, 0.6, 2.5, zG, {vidrio: 0x2c3336, marco: MARCO, nx: 3});
  caja(8.86, 8.92, 1.2, 1.9, zG - 0.14, zG, 'metal', 0xb09a6a);
  // brick planters
  caja(10.4, 11.4, 0, 0.9, 0.35, zG, 'ladrillo', LAD);
  techo(10.5, 11.3, 0.45, zG, 0.92, 'liso', 0x56703a);
  caja(11.8, 14.9, 0, 0.55, 0.6, zG, 'ladrillo', LAD);
  techo(11.9, 14.8, 0.7, zG, 0.57, 'liso', 0x56703a);

  // grey louvred openings
  function persiana(a, b, y0, y1, z) {
    pano('frente', a, b, y0, y1, z - 0.02, 'metal', 0x6b706f);
    const n = 9, h = (y1 - y0) / n;
    for (let k = 0; k < n; k++)
      caja(a, b, y0 + k * h, y0 + k * h + 0.07, z - 0.08, z, 'metal', 0xa2a6a3);
    caja(a - 0.06, a, y0, y1, z - 0.1, z, 'metal', MARCO);
    caja(b, b + 0.06, y0, y1, z - 0.1, z, 'metal', MARCO);
  }
  persiana(12.2, 14.5, 0.75, 2.45, zG);
  persiana(15.6, 18.0, 0.5, 2.45, zG);

  aviso('frente', 5.9, 8.9, 3.12, 3.62, zA - 0.17, 'Edificio', {fondo: LAD, tinta: 0x33221b});

  // ---------- main facade windows ----------
  function vf(a, b, i, z, tono, nx, la, lb) {
    const y = sill(i);
    ventana('frente', a, b, y, y + HV, z, {vidrio: tono, marco: MARCO, nx: nx, grosor: 0.08, saliente: 0.07});
    if (i > 0) caja(la, lb, y - 0.13, y, z - 0.14, z + 0.05, 'ladrillo', OSC);
    caja(la, lb, y + HV, y + HV + 0.07, z - 0.08, z + 0.05, 'ladrillo', OSC);
  }
  for (let i = 0; i < N; i++) {
    const t = tonos[i];
    // left bay
    if (i === N - 1) {
      vf(5.15, 9.3, i, zA, MEDIO, 2, 5.0, 11.8);
      ventana('frente', 10.2, 11.05, sill(i), sill(i) + HV, zA, {vidrio: CLARO, marco: MARCO});
    } else if (i === 0) {
      vf(5.2, 9.0, i, zA, t, 2, 5.0, 11.7);
      ventana('frente', 9.9, 11.5, sill(i), sill(i) + HV, zA, {vidrio: CLARO, marco: MARCO, nx: 2});
    } else {
      vf(5.2, 8.95, i, zA, t, 2, 5.0, 9.15);
    }
    // centre bay
    if (i === 0) vf(12.5, 13.5, i, zB, OSCURO, 1, 12.4, 13.6);
    else vf(11.95, 13.55, i, zB, i < 3 ? OSCURO : CLARO, 1, 11.85, 13.7);
    // right bay, almost edge to edge
    vf(15.22, 18.58, i, zC, tonos[(i + 3) % 6], 2, 15.1, 18.75);
  }

  // ---------- side and rear windows ----------
  function vl(cara, a, b, i, p, tono, nx) {
    const y = sill(i);
    ventana(cara, a, b, y, y + HV, p, {vidrio: tono, marco: MARCO, nx: nx});
    const s = 0.1;
    if (cara === 'der') caja(p - 0.05, p + s, y - 0.12, y, a - 0.08, b + 0.08, 'ladrillo', OSC);
    else if (cara === 'izq') caja(p - s, p + 0.05, y - 0.12, y, a - 0.08, b + 0.08, 'ladrillo', OSC);
    else caja(a - 0.08, b + 0.08, y - 0.12, y, p - 0.05, p + s, 'ladrillo', OSC);
  }
  const der = [
    [5.2, 6.1, 18.7, 1],
    [8.0, 9.8, 18.35, 2], [10.7, 11.5, 18.35, 1], [12.4, 14.2, 18.35, 2],
    [15.2, 16.0, 18.35, 1], [17.0, 18.9, 18.35, 2],
    [21.2, 22.8, 18.7, 2], [24.6, 26.6, 18.7, 2]
  ];
  const izq = [
    [8.0, 10.2, 4.7, 2], [11.8, 12.8, 4.7, 1], [14.6, 16.8, 4.7, 2],
    [18.0, 18.9, 4.7, 1], [21.3, 22.5, 4.4, 1], [24.2, 26.4, 4.4, 2]
  ];
  const fon = [[5.4, 8.2, 2], [9.4, 10.4, 1], [12.4, 13.4, 1], [14.8, 17.6, 2]];
  for (let i = 0; i < N; i++) {
    der.forEach(([a, b, p, nx], j) => vl('der', a, b, i, p, tonos[(i * 2 + j) % 6], nx));
    izq.forEach(([a, b, p, nx], j) => vl('izq', a, b, i, p, tonos[(i + j * 2) % 6], nx));
    fon.forEach(([a, b, nx], j) => vl('fondo', a, b, i, 28, tonos[(i + j) % 6], nx));
  }

  // vertical brick ribs on the right side
  caja(18.3, 18.6, 0, 20.0, 11.8, 12.15, 'ladrillo', LAD2);
  caja(18.3, 18.6, 0, 20.0, 16.3, 16.65, 'ladrillo', LAD2);

  // ground-level openings on the right side and rear
  ventana('der', 8.2, 10.8, 1.2, 2.4, 18.35, {vidrio: OSCURO, marco: MARCO, nx: 3});
  ventana('der', 12.8, 15.4, 1.2, 2.4, 18.35, {vidrio: OSCURO, marco: MARCO, nx: 3});
  pano('der', 21.5, 25.5, 0, 2.4, 18.73, 'metal', 0x7a4b33);
  pano('fondo', 8, 11, 0, 2.3, 31.83, 'metal', 0x4a4542);
}
