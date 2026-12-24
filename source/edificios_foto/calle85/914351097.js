export const medidas = { ancho: 19.4, fondo: 21.9, alto: 30.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0826a, BR2 = 0xa67861, CO = 0xaaa394, CO2 = 0x969081, CP = 0xb9b19c;
  const NEG = 0x24262a, OSC = 0x39434a, AZUL = 0x7f97a8, CORT = 0xc9cac5, BLANCO = 0xdcddd8, GRIS = 0x8f9896;
  const Y0 = 2.9, H = 2.75, N = 8, SP = 1.28;
  const yTop = Y0 + N * H; // 24.9

  // ---------- main volumes ----------
  // tall left brick pier
  caja(2.5, 6.7, 0, 28, 0, 2.3, 'ladrillo', BR);
  caja(2.44, 6.76, 28, 28.12, -0.05, 2.36, 'concreto', CO2);
  // body behind the pier (back of the vertical slot)
  caja(3.1, 6.6, 0, 27.9, 2.3, 4.6, 'ladrillo', BR2);
  // left brick block and rooftop concrete tank room
  caja(0.9, 6.6, 0, 28, 4.6, 9, 'ladrillo', BR);
  caja(0.95, 6.55, 28, 30.2, 4.65, 8.9, 'concreto', CP);
  caja(0.9, 6.6, 30.1, 30.3, 4.6, 8.95, 'concreto', CO2);
  // rear left body
  caja(0.9, 6.6, 0, 25.3, 9, 21.7, 'ladrillo', BR);
  // centre body
  caja(6.6, 14.5, 0, 25.3, 2.3, 21.7, 'ladrillo', BR);
  caja(6.7, 14.5, Y0, 25.3, 1.3, 2.3, 'concreto', CO);
  caja(10.4, 14.5, 0, Y0, 1.3, 2.3, 'ladrillo', BR2);
  // right brick wing
  caja(14.5, 19.2, 0, 26.2, 1.3, 11, 'ladrillo', BR);
  caja(14.5, 19.25, 26.2, 26.3, 1.25, 11.05, 'concreto', CO2);

  // ---------- main facade: projecting bay ----------
  caja(6.7, 16.0, Y0, 25.2, 0.3, 1.3, 'concreto', CO2);
  // [end of pane as a fraction of the width, glass colour], bottom to top
  const patrones = [
    [[0.24, OSC], [0.62, BLANCO], [1, BLANCO]],
    [[0.24, OSC], [0.45, OSC], [1, BLANCO]],
    [[0.45, CORT], [0.78, OSC], [1, OSC]],
    [[0.5, OSC], [0.78, GRIS], [1, OSC]],
    [[0.5, CORT], [0.84, OSC], [1, CORT]],
    [[0.28, CORT], [0.62, CORT], [1, CORT]],
    [[0.33, AZUL], [0.7, AZUL], [1, AZUL]],
    [[0.3, AZUL], [0.62, GRIS], [1, AZUL]]
  ];
  const bx0 = 6.78, bx1 = 15.95;
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    // concrete spandrel, wrapping around the right end
    caja(6.7, 16.25, y, y + SP, 0, 0.3, 'concreto', CO);
    caja(16.0, 16.25, y, y + SP, 0.3, 1.3, 'concreto', CO);
    // dark sill
    caja(6.7, 16.28, y + SP, y + SP + 0.06, -0.04, 0.3, 'metal', NEG);
    caja(16.0, 16.28, y + SP, y + SP + 0.06, 0.3, 1.3, 'metal', NEG);
    let a = bx0;
    for (const [f, c] of patrones[i]) {
      const b = bx0 + (bx1 - bx0) * f;
      ventana('frente', a, b, y + SP + 0.06, y + H, 0.3, {vidrio: c, marco: NEG, grosor: 0.05, saliente: 0.05});
      a = b;
    }
    ventana('der', 0.36, 1.26, y + SP + 0.06, y + H, 16.0, {vidrio: OSC, marco: NEG, grosor: 0.05, saliente: 0.05});
  }
  // top parapet of the bay
  caja(6.7, 16.25, yTop, 26.0, 0, 0.3, 'concreto', CO);
  caja(16.0, 16.25, yTop, 26.0, 0.3, 1.3, 'concreto', CO);
  caja(6.7, 16.28, 25.94, 26.04, -0.03, 0.33, 'concreto', CO2);

  // ---------- ground floor: recessed entrance ----------
  ventana('frente', 6.85, 8.5, 0.05, 2.75, 2.3, {vidrio: OSC, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 8.5, 10.3, 0.05, 2.75, 2.3, {vidrio: 0x2c343a, marco: NEG, nx: 2, ny: 1});
  caja(9.32, 9.38, 0.8, 1.7, 2.16, 2.3, 'metal', 0xb8babc);
  caja(6.7, 10.4, 0, 0.05, 1.3, 2.3, 'concreto', CO2);
  aviso('frente', 10.9, 14.1, 2.05, 2.45, 1.27, 'EDIFICIO ANDRES', {fondo: BR2, tinta: 0x3a2c26});
  // street plate and lamp on the pier
  aviso('frente', 2.75, 3.45, 2.9, 3.2, -0.03, 'Calle 85', {fondo: 0x1f5a4c, tinta: 0xffffff});
  caja(6.0, 6.2, 4.4, 4.6, -0.2, 0, 'metal', 0x6b5a50);

  // ---------- vertical slot on the left ----------
  caja(1.7, 3.1, 0, 0.3, 3.6, 4.6, 'concreto', CO2);
  caja(1.75, 3.1, 0.3, yTop, 3.65, 4.6, 'vidrio', 0x7e8f99);
  for (let k = 0; k <= 18; k++) {
    const y = 0.3 + k * (yTop - 0.36) / 18;
    caja(1.7, 3.1, y, y + 0.06, 3.6, 4.6, 'metal', 0x5d666b);
  }
  caja(1.69, 1.76, 0.3, yTop, 3.59, 3.66, 'metal', 0x5d666b);
  ventana('izq', 2.4, 3.55, 0.1, 2.5, 3.1, {vidrio: 0x2c343a, marco: NEG});
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    caja(2.55, 3.1, y - 0.1, y + 0.75, 2.3, 3.6, 'concreto', CO);
    ventana('izq', 2.4, 3.55, y + 0.78, y + H - 0.15, 3.1, {vidrio: 0x2f383e, marco: NEG});
  }
  caja(1.5, 3.1, yTop, 25.7, 2.3, 4.6, 'concreto', CO2);

  // ---------- left side: continuous window bands ----------
  const lz0 = 7.4, lz1 = 20.4;
  caja(0.3, 0.9, Y0, 25.2, lz0 + 0.25, lz1 - 0.25, 'concreto', CO2);
  for (let i = 0; i <= N; i++) {
    const y = Y0 + i * H;
    const yt = i === N ? 26.0 : y + SP;
    caja(0, 0.3, y, yt, lz0, lz1, 'concreto', CO);
    caja(0.3, 0.9, y, yt, lz0, lz0 + 0.25, 'concreto', CO);
    caja(0.3, 0.9, y, yt, lz1 - 0.25, lz1, 'concreto', CO);
    if (i === N) break;
    caja(0, 0.3, yt, yt + 0.06, lz0, lz1, 'metal', NEG);
    for (let k = 0; k < 4; k++) {
      const w = (lz1 - lz0 - 0.6) / 4, a = lz0 + 0.3 + k * w;
      const c = (i * 3 + k * 2) % 5;
      ventana('izq', a, a + w, yt + 0.06, y + H, 0.3,
        {vidrio: c < 2 ? CORT : (c === 2 ? AZUL : OSC), marco: NEG, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
    }
    ventana('frente', 0.33, 0.88, yt + 0.06, y + H, lz0 + 0.25, {vidrio: OSC, marco: NEG, grosor: 0.05});
  }
  rejilla(8.2, 19.8, 0.9, 2.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.9, {vidrio: OSC, marco: NEG, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0});

  // ---------- right side: brick wall, small windows ----------
  for (let i = 1; i < N; i++) {
    const y = Y0 + i * H;
    if (y > 6) {
      ventana('der', 8.7, 10.1, y + 1.25, y + 2.15, 19.2, {vidrio: OSC, marco: 0xd0cec6, nx: 2, ny: 1});
    }
  }
  // dark metal lattice at the base
  caja(19.2, 19.32, 0, 6.2, 1.6, 9.6, 'metal', 0x2b2e33);
  for (let k = 0; k <= 5; k++) {
    const z = 1.6 + k * 1.58;
    caja(19.32, 19.39, 0, 6.2, z, z + 0.08, 'metal', 0x474b50);
  }
  for (let k = 0; k <= 8; k++) {
    const y = 0.1 + k * 0.75;
    caja(19.32, 19.37, y, y + 0.05, 1.6, 9.6, 'metal', 0x474b50);
  }
  // set-back rear part of the right side
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    ventana('der', 12.4, 14.8, y + 0.95, y + 2.35, 14.5, {vidrio: OSC, marco: NEG, nx: 2, ny: 1});
    ventana('der', 17.0, 19.8, y + 0.95, y + 2.35, 14.5, {vidrio: i % 3 ? GRIS : CORT, marco: NEG, nx: 2, ny: 1});
  }

  // ---------- back ----------
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    caja(0.9, 14.5, y - 0.12, y + 0.12, 21.7, 21.78, 'concreto', CO);
    ventana('fondo', 1.8, 4.6, y + 0.95, y + 2.4, 21.7, {vidrio: OSC, marco: NEG, nx: 2, ny: 1});
    ventana('fondo', 6.2, 7.4, y + 1.2, y + 2.3, 21.7, {vidrio: GRIS, marco: NEG});
    ventana('fondo', 9.4, 13.2, y + 0.95, y + 2.4, 21.7, {vidrio: i % 2 ? CORT : OSC, marco: NEG, nx: 3, ny: 1});
    ventana('fondo', 15.8, 17.6, y + 0.95, y + 2.3, 11, {vidrio: OSC, marco: NEG, nx: 2, ny: 1});
  }
  ventana('fondo', 9.4, 11.4, 0.05, 2.4, 21.7, {vidrio: OSC, marco: NEG, nx: 2, ny: 1});

  // ---------- roof ----------
  techo(6.65, 14.45, 2.4, 21.45, 25.33, 'concreto', 0x85827a);
  techo(1.2, 6.65, 9.05, 21.45, 25.33, 'concreto', 0x85827a);
  techo(14.7, 19.0, 1.5, 10.8, 26.33, 'concreto', 0x85827a);
  caja(0.9, 14.5, 25.3, 26.0, 21.45, 21.7, 'ladrillo', BR);
  caja(0.9, 1.15, 25.3, 26.0, 9, 21.45, 'ladrillo', BR);
  caja(14.25, 14.5, 25.3, 26.0, 11, 21.45, 'ladrillo', BR);
  // lift machine room and services
  caja(8.2, 11.6, 25.3, 27.6, 9.5, 13.5, 'concreto', CP);
  caja(8.1, 11.7, 27.6, 27.75, 9.4, 13.6, 'concreto', CO2);
  ventana('der', 10.6, 11.6, 25.35, 27.3, 11.6, {vidrio: OSC, marco: NEG});
  caja(4.2, 5.4, 25.3, 26.3, 15, 16.4, 'metal', 0x9a9d9f);
  caja(10.5, 11.1, 25.3, 26.5, 17, 17.6, 'ladrillo', BR2);
}
