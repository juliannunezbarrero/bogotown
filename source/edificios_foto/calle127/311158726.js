export const medidas = { ancho: 10, fondo: 18.7, alto: 20.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8f7a69, BRD = 0x6b5a50, BRL = 0xa08a76;
  const NEG = 0x1d1a1b, NEG2 = 0x2b2728, BLA = 0xc9c8c2, MAR = 0x25221f;
  const GRIS = 0x77736e, TEC = 0x8a857e;
  const L = 0.05, R = 9.93, RG = 9.65, F = 18.55;
  const S = 2.7, T = 18.25, P = 18.75, ZG = 0.9;

  // Ground floor, set back under the overhang
  caja(L, RG, 0, S, ZG, 8.6, 'ladrillo', BR);
  caja(2.42, 9.28, 0, S, 8.6, 11.7, 'ladrillo', BR);
  caja(L, R, 0, S, 11.7, F, 'ladrillo', BR);
  caja(9.28, R, 0, S, 10.95, 11.7, 'ladrillo', BR);

  // Upper floors, with the two light wells
  caja(L, R, S, T, 0, 8.6, 'ladrillo', BR);
  caja(2.42, 9.28, S, T, 8.6, 11.7, 'ladrillo', BR);
  caja(L, R, S, T, 11.7, F, 'ladrillo', BR);
  caja(9.28, R, S, T, 10.95, 11.7, 'ladrillo', BR);

  // Roof surfaces
  techo(L, R, 0, 8.6, T + 0.02, 'concreto', TEC);
  techo(2.42, 9.28, 8.6, 11.7, T + 0.02, 'concreto', TEC);
  techo(L, R, 11.7, F, T + 0.02, 'concreto', TEC);

  // Parapets and coping
  const muro = (x0, x1, z0, z1) => {
    caja(x0, x1, T, P - 0.08, z0, z1, 'ladrillo', BR);
    caja(Math.max(0.01, x0 - 0.04), Math.min(9.98, x1 + 0.04), P - 0.08, P, z0 - 0.05, z1 + 0.04, 'concreto', GRIS);
  };
  muro(L, R, 0, 0.18);
  muro(L, L + 0.18, 0.18, 8.55);
  muro(R - 0.18, R, 0.18, 8.5);
  muro(L, 2.42, 8.42, 8.6);
  muro(2.42, 2.6, 8.6, 11.7);
  muro(9.1, 9.28, 8.6, 10.95);
  muro(L, 2.42, 11.75, 11.93);
  muro(L, L + 0.18, 11.93, F - 0.18);
  muro(R - 0.18, R, 11.0, F - 0.18);
  muro(L, R, F - 0.18, F);

  // Stair core and water tank, set back
  caja(4.2, 7.2, T, 20.3, 11.9, 15.2, 'ladrillo', BR);
  caja(4.1, 7.3, 20.3, 20.4, 11.8, 15.3, 'concreto', GRIS);
  pano('fondo', 5.2, 6.1, T, 20.2, 15.22, 'metal', 0x4a4846);
  caja(7.7, 9.2, T, 19.5, 13, 14.5, 'concreto', 0x9a978f);

  // Projecting brick course at the base of the overhang
  caja(L, R, S, 2.92, -0.07, 0, 'ladrillo', BRD);
  caja(L, R, 2.92, 2.98, -0.1, 0, 'ladrillo', BRL);
  pano('der', 0, 8.6, S, 2.95, R + 0.015, 'ladrillo', BRD);

  // Main facade windows
  const y0 = 4.0, paso = 2.55, alto = 1.3, bajo = 0.62;
  const vid = [0x74807f, 0x8a9698, 0x4c565a, 0x455056, 0x7b888c, 0x68767c];
  const marcoLadrillo = (a0, a1, b, t) => {
    caja(a0 - 0.1, a1, t + 0.05, t + 0.25, -0.025, 0, 'ladrillo', BRD);
    caja(a0 - 0.1, a1, b - 0.17, b - 0.05, -0.06, 0, 'ladrillo', BRD);
  };
  const rejas = (a0, a1, b, t, n) => {
    for (let k = 1; k < n; k++) {
      const x = a0 + (a1 - a0) * k / n;
      caja(x - 0.012, x + 0.012, b + 0.06, t - 0.06, -0.045, 0, 'metal', 0xc4c6c2);
    }
    for (let k = 1; k < 3; k++) {
      const y = b + (t - b) * k / 3;
      caja(a0 + 0.06, a1 - 0.06, y - 0.012, y + 0.012, -0.045, 0, 'metal', 0xc4c6c2);
    }
  };
  for (let i = 0; i < 6; i++) {
    const b = y0 + i * paso, t = b + alto, bs = t - bajo;
    const o = { vidrio: vid[i], marco: MAR, nx: 2, ny: 1, grosor: 0.06 };
    const s = { vidrio: vid[(i + 2) % 6], marco: MAR, nx: 2, ny: 1, grosor: 0.05 };
    ventana('frente', 0.8, 2.4, b, t, 0, o);
    ventana('frente', 3.45, 4.4, bs, t, 0, s);
    ventana('frente', 5.35, 7.0, b, t, 0, o);
    marcoLadrillo(0.8, 2.5, b, t);
    marcoLadrillo(3.45, 4.5, bs, t);
    marcoLadrillo(5.35, 7.1, b, t);
    // Small window wrapping the right-hand corner
    ventana('frente', 9.1, R, bs, t, 0, s);
    ventana('der', 0, 0.7, bs, t, R, { vidrio: vid[(i + 2) % 6], marco: MAR, grosor: 0.05, saliente: 0.05 });
    marcoLadrillo(9.1, R, bs, t);
    if (i === 0) {
      rejas(0.8, 2.4, b, t, 10);
      rejas(3.45, 4.4, bs, t, 7);
      rejas(5.35, 7.0, b, t, 10);
      rejas(9.1, R, bs, t, 6);
    }

    // Right side
    const d = { vidrio: vid[(i + 1) % 6], marco: MAR, nx: 2, ny: 1, grosor: 0.06, saliente: 0.05 };
    ventana('der', 3.2, 4.6, b, t, R, d);
    ventana('der', 6.2, 7.0, bs, t, R, d);
    ventana('der', 13.4, 14.8, b, t, R, d);
    pano('der', 3.1, 4.7, t + 0.05, t + 0.25, R + 0.015, 'ladrillo', BRD);
    pano('der', 6.1, 7.1, t + 0.05, t + 0.25, R + 0.015, 'ladrillo', BRD);
    pano('der', 13.3, 14.9, t + 0.05, t + 0.25, R + 0.015, 'ladrillo', BRD);

    // Light wells
    ventana('izq', 9.4, 10.8, b, t, 2.42, d);
    ventana('der', 9.3, 10.2, bs, t, 9.28, d);

    // Back
    ventana('fondo', 0.9, 2.5, b, t, F, o);
    ventana('fondo', 3.6, 4.5, bs, t, F, s);
    ventana('fondo', 5.5, 6.4, bs, t, F, s);
    ventana('fondo', 7.5, 9.1, b, t, F, o);
  }

  // Garage doors: black horizontal slats
  const porton = (a0, a1) => {
    const h = 2.52;
    caja(a0, a1, 0, h, ZG - 0.05, ZG, 'metal', 0x100f10);
    const n = 11, m = (a0 + a1) / 2;
    for (let k = 0; k < n; k++) {
      const b = 0.05 + k * (h - 0.08) / n;
      const t = b + (h - 0.08) / n - 0.045;
      caja(a0 + 0.06, m - 0.025, b, t, ZG - 0.09, ZG - 0.05, 'metal', NEG2);
      caja(m + 0.025, a1 - 0.06, b, t, ZG - 0.09, ZG - 0.05, 'metal', NEG2);
    }
    caja(a0, a0 + 0.06, 0, h, ZG - 0.1, ZG - 0.05, 'metal', NEG);
    caja(a1 - 0.06, a1, 0, h, ZG - 0.1, ZG - 0.05, 'metal', NEG);
    caja(m - 0.025, m + 0.025, 0, h, ZG - 0.1, ZG - 0.05, 'metal', NEG);
    caja(m + 0.08, m + 0.14, 1.75, 1.81, ZG - 0.12, ZG - 0.05, 'metal', 0xb9b9b5);
  };
  porton(0.25, 4.45);
  porton(4.8, 8.8);

  // White piers and brick lintel
  caja(L, 0.25, 0, S, ZG - 0.12, ZG, 'liso', BLA);
  caja(4.45, 4.8, 0, S, ZG - 0.18, ZG, 'liso', BLA);
  caja(8.8, 9.2, 0, S, ZG - 0.18, ZG, 'liso', BLA);
  caja(0.25, 4.45, 2.52, S, ZG - 0.12, ZG, 'ladrillo', BRD);
  caja(4.8, 8.8, 2.52, S, ZG - 0.12, ZG, 'ladrillo', BRD);

  // No-parking signs on the doors
  const letrero = (x) => {
    const z = ZG - 0.1;
    caja(x, x + 0.62, 1.2, 1.78, z, ZG - 0.05, 'liso', 0xe6e4de);
    aviso('frente', x + 0.03, x + 0.59, 1.22, 1.36, z - 0.008, 'NO PARQUEAR', { fondo: 0xe6e4de, tinta: 0x2a2a2a });
    aviso('frente', x + 0.06, x + 0.34, 1.4, 1.72, z - 0.008, 'P', { fondo: 0xb8322c, tinta: 0xffffff });
    pano('frente', x + 0.38, x + 0.59, 1.58, 1.74, z - 0.008, 'liso', 0xd8bd35);
  };
  letrero(3.55);
  letrero(7.15);

  // Lamps under the overhang
  caja(9.3, 9.42, 2.55, S, 0.45, 0.6, 'liso', 0xe2e2de);
  caja(9.52, 9.64, 2.55, S, 0.45, 0.6, 'liso', 0xe2e2de);
  caja(2.3, 2.42, 2.6, S, 0.4, 0.52, 'liso', 0xb5333a);
  caja(6.4, 6.52, 2.6, S, 0.4, 0.52, 'liso', 0xb5333a);

  // Ground-floor openings on the side and back
  ventana('der', 3.2, 4.4, 1.5, 2.2, RG, { vidrio: 0x4c565a, marco: MAR, nx: 2, ny: 1 });
  ventana('fondo', 0.9, 2.5, 0.95, 2.25, F, { vidrio: 0x4c565a, marco: MAR, nx: 2, ny: 1 });
  ventana('fondo', 7.5, 9.1, 0.95, 2.25, F, { vidrio: 0x4c565a, marco: MAR, nx: 2, ny: 1 });
  caja(4.5, 5.4, 0, 2.15, F, F + 0.05, 'metal', 0x3a3634);
}
