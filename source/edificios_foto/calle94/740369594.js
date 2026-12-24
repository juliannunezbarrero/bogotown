export const medidas = { ancho: 18, fondo: 32.6, alto: 20.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8654a, BR2 = 0x98583f, CO = 0xa39a8c, COP = 0xb98a72, OSC = 0x2b2826;
  const MAR = 0x4a4038, COL = 0x6e5a48, TECHO = 0x7d7871;
  const N = 5, Y0 = 4.55, H = 2.85, HV = 1.5;

  // ---------- Podium / ground floor ----------
  caja(0, 11.4, 0, 3.1, 0.6, 11.1, 'ladrillo', BR2);
  caja(11.4, 14.5, 0, 3.1, 3.6, 11.1, 'ladrillo', BR2);
  caja(0, 14.5, 3.0, 3.8, 0, 11.1, 'ladrillo', BR);
  techo(0.25, 3.6, 0.25, 11.1, 3.82, 'concreto', 0x8f8378);
  // terrace parapet with coping
  caja(0, 14.5, 3.8, 4.35, 0, 0.3, 'ladrillo', BR);
  caja(0, 0.25, 3.8, 4.35, 0.3, 11.1, 'ladrillo', BR);
  caja(14.2, 14.5, 3.8, 4.35, 0.3, 11.1, 'ladrillo', BR);
  caja(0, 14.5, 4.35, 4.42, -0.05, 0.35, 'concreto', COP);
  // piers
  caja(0, 0.6, 0, 3.0, 0, 0.6, 'ladrillo', BR);
  caja(11.0, 11.6, 0, 3.0, 0, 3.6, 'ladrillo', BR);
  caja(13.7, 14.5, 0, 3.0, 0, 0.9, 'ladrillo', BR);
  caja(14.1, 14.5, 0, 3.0, 2.3, 3.6, 'ladrillo', BR);
  // steps
  caja(0.6, 11.0, 0, 0.15, -0.3, 0.6, 'concreto', 0x9a9389);
  caja(0.6, 11.0, 0.15, 0.3, 0.05, 0.6, 'concreto', 0xa59d92);
  caja(11.6, 13.7, 0, 0.15, 0.1, 3.6, 'concreto', 0x9a9389);
  // shopfront
  pano('frente', 0.6, 11.0, 0.3, 3.0, 0.58, 'liso', 0x171519);
  ventana('frente', 0.75, 2.7, 0.3, 2.4, 0.56, {vidrio: 0x1d2024, marco: 0x111111, nx: 2});
  rejilla(2.85, 10.9, 0.35, 2.4, 6, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.56, {vidrio: i % 2 ? 0x2a2529 : 0x3a3034, marco: 0x111111});
    if (i % 2 === 0) {
      const m = (a0 + a1) / 2;
      pano('frente', m - 0.38, m + 0.38, y0 + 0.2, y1 - 0.2, 0.48, 'liso', 0x8d6a60);
      pano('frente', m - 0.38, m + 0.38, y0 + 0.2, y0 + 0.5, 0.46, 'liso', 0xb0202c);
    }
  }, {margenX: 0.04, margenY: 0});
  aviso('frente', 2.9, 5.7, 2.5, 2.92, 0.5, 'BOUTIQUE SENSUAL', {fondo: 0x171519, tinta: 0xd8405a});
  aviso('frente', 5.9, 8.3, 2.5, 2.92, 0.5, 'guiasensual.com', {fondo: 0x171519, tinta: 0xf2f2f2});
  aviso('frente', 8.5, 10.8, 2.5, 2.92, 0.5, '304 2710649', {fondo: 0x171519, tinta: 0xf2f2f2});
  // recessed lobby entrance
  ventana('frente', 11.8, 13.9, 0.15, 2.6, 3.58, {vidrio: 0x23282b, marco: 0x3a2d24, nx: 3});
  aviso('frente', 11.7, 13.9, 3.45, 4.05, -0.03, 'Cavalieri', {fondo: BR, tinta: 0xe2d3c2});
  // podium side openings
  ventana('der', 5.0, 6.4, 0.1, 2.4, 14.5, {vidrio: 0x25272a, marco: 0x3a2d24});
  ventana('der', 7.6, 10.2, 1.2, 2.4, 14.5, {vidrio: 0x30363a, marco: MAR, nx: 3});

  // ---------- Rear single-storey annex ----------
  caja(0, 18, 0, 3.3, 11.1, 32.6, 'ladrillo', BR2);
  techo(0.2, 17.8, 11.3, 32.4, 3.33, 'concreto', 0x55514d);
  caja(14.2, 18, 3.3, 3.55, 11.1, 26, 'liso', 0x3a3634);
  caja(0, 18, 3.3, 3.8, 32.35, 32.6, 'ladrillo', BR);
  caja(0, 0.25, 3.3, 3.8, 11.1, 32.35, 'ladrillo', BR);
  caja(17.75, 18, 3.55, 3.8, 11.1, 32.35, 'ladrillo', BR);
  ventana('frente', 15.0, 17.5, 0.1, 2.5, 11.1, {vidrio: 0x2a2d30, marco: 0x3a2d24, nx: 3});
  rejilla(1, 17, 0.9, 2.5, 5, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 32.6, {vidrio: 0x5b666c, marco: MAR, nx: 2}), {margenX: 0.5, margenY: 0});
  rejilla(12.5, 31.5, 1.2, 2.5, 5, 1, (a0, a1, y0, y1) =>
    ventana('der', a0, a1, y0, y1, 18, {vidrio: 0x5b666c, marco: MAR, nx: 2}), {margenX: 0.8, margenY: 0});

  // ---------- Tower, front volume ----------
  caja(3.6, 14.2, 3.0, 18.1, 1.6, 9, 'ladrillo', BR);
  techo(4.0, 13.8, 1.9, 9, 18.13, 'concreto', TECHO);
  // tall side walls and corner pylons
  caja(3.6, 4.05, 18.1, 20.4, 1.6, 9, 'ladrillo', BR);
  caja(13.75, 14.2, 18.1, 20.4, 1.6, 9, 'ladrillo', BR);
  caja(4.05, 4.5, 18.1, 20.4, 1.6, 2.6, 'ladrillo', BR);
  caja(13.3, 13.75, 18.1, 20.4, 1.6, 2.6, 'ladrillo', BR);
  caja(3.58, 4.52, 20.4, 20.5, 1.57, 2.65, 'concreto', COP);
  caja(13.28, 14.22, 20.4, 20.5, 1.57, 2.65, 'concreto', COP);
  caja(3.58, 4.07, 20.4, 20.47, 2.65, 9, 'concreto', COP);
  caja(13.73, 14.22, 20.4, 20.47, 2.65, 9, 'concreto', COP);

  // projecting front bays: continuous brick bands and glazing
  const izqV = [0xc9ccc4, 0x3b444a, 0x7c878b, 0xa7b0b0, 0xb9c0c2];
  const derV = [0xc4c8c1, 0x343d43, 0xa2aaab, 0xb0b8b7, 0x929da1];
  caja(3.9, 13.9, 3.8, Y0, 0.5, 1.6, 'ladrillo', BR);
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H, t = y + HV;
    const top = i === N - 1 ? 18.7 : y + H;
    caja(4.05, 13.75, y, t, 0.7, 1.6, 'liso', OSC);
    caja(3.9, 13.9, t, top, 0.5, 1.6, 'ladrillo', BR);
    caja(3.86, 13.94, top - 0.08, top + 0.02, 0.45, 1.6, 'concreto', COP);
    caja(3.88, 13.92, t - 0.02, t + 0.08, 0.47, 1.6, 'concreto', COP);
    // central column
    caja(8.4, 9.0, y, t, 0.6, 0.75, 'concreto', COL);
    caja(8.62, 8.78, y, t, 0.55, 0.62, 'metal', 0x3d332b);
    ventana('frente', 4.08, 8.4, y + 0.03, t - 0.03, 0.7, {vidrio: izqV[i], marco: MAR, nx: i === 0 ? 2 : 3, grosor: 0.05});
    ventana('frente', 9.0, 13.72, y + 0.03, t - 0.03, 0.7, {vidrio: derV[i], marco: MAR, nx: i === 0 ? 2 : 3, grosor: 0.05});
    // wrap-around corner glazing
    ventana('der', 0.74, 1.55, y + 0.03, t - 0.03, 13.75, {vidrio: 0x69757a, marco: MAR, grosor: 0.05});
    ventana('izq', 0.74, 1.55, y + 0.03, t - 0.03, 4.05, {vidrio: 0x69757a, marco: MAR, grosor: 0.05});
  }
  // rental banner, top right window
  aviso('frente', 9.7, 11.9, Y0 + 4 * H + 0.2, Y0 + 4 * H + 1.4, 0.6, 'RENTO OFICINA', {fondo: 0xeeeae4, tinta: 0xc0282c});

  // rooftop terrace: beams, central post and set-back glazing
  caja(8.45, 8.95, 18.1, 20.1, 1.3, 1.9, 'ladrillo', BR);
  caja(4.5, 13.3, 19.35, 19.8, 1.65, 1.95, 'concreto', 0x7c7468);
  caja(4.05, 13.75, 19.35, 19.8, 4.4, 4.7, 'concreto', 0x7c7468);
  for (let k = 0; k < 9; k++) {
    const x = 4.95 + k * 0.97;
    caja(x - 0.06, x + 0.06, 19.5, 19.7, 1.9, 4.45, 'concreto', 0x81786b);
  }
  caja(4.05, 13.75, 18.1, 19.8, 4.7, 9, 'ladrillo', BR2);
  techo(4.05, 13.75, 4.7, 9, 19.83, 'concreto', TECHO);
  ventana('frente', 4.6, 8.4, 18.2, 19.3, 4.7, {vidrio: 0x3b4448, marco: MAR, nx: 3});
  ventana('frente', 9.0, 13.2, 18.2, 19.3, 4.7, {vidrio: 0x3b4448, marco: MAR, nx: 3});

  // ---------- Tower, rear volume ----------
  caja(4.6, 13.2, 0, 19.0, 9, 26, 'ladrillo', BR2);
  techo(4.7, 13.1, 9.1, 25.9, 19.03, 'concreto', TECHO);
  caja(4.6, 13.2, 19.0, 19.5, 25.75, 26, 'ladrillo', BR);
  caja(7, 11, 19.0, 20.4, 14, 18, 'ladrillo', BR2);
  techo(7, 11, 14, 18, 20.43, 'concreto', TECHO);

  // both flanks share the same rhythm
  for (const s of [1, -1]) {
    const cara = s > 0 ? 'der' : 'izq';
    const P = s > 0 ? 14.2 : 3.6;
    const box = (o, y0, y1, z0, z1, m, c) => { // from the core out to P minus inset o
      if (s > 0) caja(13.2, P - o, y0, y1, z0, z1, m, c);
      else caja(P + o, 4.6, y0, y1, z0, z1, m, c);
    };
    // brick shafts
    box(0, 3.0, 20.0, 13.4, 16.2, 'ladrillo', BR);
    box(0, 3.0, 19.5, 20.2, 26, 'ladrillo', BR);
    box(-0.03, 20.0, 20.08, 13.37, 16.23, 'concreto', COP);
    box(-0.03, 19.5, 19.58, 20.17, 26, 'concreto', COP);
    // concrete strip holding the front window column
    pano(cara, 6.2, 8.2, 4.4, 18.0, P + s * 0.02, 'concreto', CO);
    // bases of rear bays
    box(0, 3.0, Y0, 9, 13.4, 'ladrillo', BR);
    box(0, 3.0, Y0, 16.2, 20.2, 'ladrillo', BR);
    for (let i = 0; i < N; i++) {
      const y = Y0 + i * H, t = y + HV;
      const top = i === N - 1 ? 18.9 : y + H;
      // narrow slot by the front corner
      ventana(cara, 1.75, 2.2, y, t, P, {vidrio: 0x2c3236, marco: 0x3a322c, grosor: 0.05});
      // window column
      ventana(cara, 6.35, 7.75, y - 0.05, t, P + s * 0.02, {vidrio: i % 2 ? 0x74838c : 0x9aa5a8, marco: MAR});
      // recessed balcony
      box(0, t + 0.2, top, 9, 10.9, 'ladrillo', BR);
      ventana(cara, 9.2, 10.7, y + 0.05, t, s > 0 ? 13.2 : 4.6, {vidrio: 0x3b454a, marco: MAR, nx: 2});
      baranda(cara, 9.05, 10.85, y, P - s * 0.08, {alto: 0.45, color: 0x3a322c, cada: 0.3});
      // glazed bays
      box(0.15, y, t, 10.9, 13.4, 'liso', OSC);
      box(0, t, top, 10.9, 13.4, 'ladrillo', BR);
      ventana(cara, 11.0, 13.3, y + 0.03, t - 0.03, P - s * 0.15, {vidrio: i % 2 ? 0xa5afb0 : 0x7f8c92, marco: MAR, nx: 2});
      box(0.15, y, t, 16.2, 20.2, 'liso', OSC);
      box(0, t, top, 16.2, 20.2, 'ladrillo', BR);
      ventana(cara, 16.35, 20.05, y + 0.03, t - 0.03, P - s * 0.15, {vidrio: i % 2 ? 0x7f8c92 : 0xa5afb0, marco: MAR, nx: 3});
      // small windows in the last shaft
      ventana(cara, 22.4, 23.8, y, t, P, {vidrio: 0x86939a, marco: MAR});
    }
  }

  // back facade
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    rejilla(4.6, 13.2, y, y + HV, 3, 1, (a0, a1, y0, y1, k) =>
      ventana('fondo', a0, a1, y0, y1, 26, {vidrio: (i + k) % 2 ? 0x7f8c92 : 0xa5afb0, marco: MAR, nx: 2}),
      {margenX: 0.35, margenY: 0});
    caja(4.6, 13.2, y - 0.15, y - 0.03, 25.9, 26.08, 'concreto', COP);
  }

  // ---------- Left terrace pergola ----------
  const PG = 0x33291f;
  for (const z of [1.5, 4.7, 7.9]) {
    caja(0.3, 0.45, 3.8, 5.6, z, z + 0.15, 'metal', PG);
    caja(3.45, 3.62, 3.8, 6.4, z, z + 0.15, 'metal', PG);
    cuad([0.3, 5.4, z], [3.62, 6.2, z], [3.62, 6.42, z], [0.3, 5.62, z], 'liso', PG);
  }
  caja(0.28, 0.47, 5.45, 5.62, 1.5, 8.05, 'metal', PG);
  cuad([0.28, 5.62, 1.4], [3.62, 6.42, 1.4], [3.62, 6.42, 8.1], [0.28, 5.62, 8.1], 'liso', 0x3b3129);
  for (let k = 0; k < 6; k++) {
    const x = 0.6 + k * 0.52, yy = 5.62 + (x - 0.28) * 0.2395;
    caja(x - 0.04, x + 0.04, yy - 0.12, yy + 0.03, 1.4, 8.1, 'metal', PG);
  }
}
