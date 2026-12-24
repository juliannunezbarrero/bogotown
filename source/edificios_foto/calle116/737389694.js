export const medidas = { ancho: 10.7, fondo: 26.2, alto: 11.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2a2c, NEGRO2 = 0x38373a, NARANJA = 0xd9783c, MARCO = 0x1b1c1e;
  const BLANCO = 0xe4e4e0, GRIS = 0xa3a6a9, LOSA = 0x8d8a84, AZUL = 0x1a2450;
  const VID = 0x5f6d75, VCLARO = 0xa9b1b3, PERSIANA = 0xd0d1cc, OSCURO = 0x23272b;

  // ---------- Ground floor (recessed under the upper storeys) ----------
  caja(0, 4.3, 0, 3.1, 1.0, 19, 'liso', 0x2a2a2c);
  caja(4.3, 10.0, 0, 3.3, 1.0, 7.5, 'liso', 0x4a4c4e);
  caja(4.3, 10.5, 0, 3.3, 7.5, 19, 'liso', GRIS);
  // rear single-storey annex
  caja(0, 10.5, 0, 3.0, 19, 26.2, 'concreto', 0x77777a);
  techo(0.1, 10.4, 19.1, 26.1, 3.02, 'concreto', 0x8b8a86);

  // ---------- Black volume with chamfered left corner ----------
  const H = 10.0, cx = 0.7, cz = 1.0;
  caja(cx, 4.3, 3.1, H, 0, cz, 'liso', NEGRO);
  caja(0, 4.3, 3.1, 9.3, cz, 19, 'liso', NEGRO);
  caja(0, 4.3, 9.3, H, cz, 1.5, 'liso', NEGRO);
  cuad([0, 3.1, cz], [cx, 3.1, 0], [cx, H, 0], [0, H, cz], 'liso', NEGRO2);
  for (const y of [3.1, H])
    cuad([0, y, cz], [cx / 2, y, cz / 2], [cx, y, 0], [cx, y, cz], 'liso', NEGRO);
  // fine horizontal cladding joints
  for (let y = 4.6; y < 9.9; y += 0.3) {
    if ((y > 5.35 && y < 6.25) || (y > 7.25 && y < 9.05)) continue;
    pano('frente', cx, 4.25, y, y + 0.018, -0.008, 'liso', 0x211f21);
  }

  // third-floor corner window: three front panes plus the oblique pane
  const wx = [0.78, 1.72, 2.68, 3.75];
  for (let i = 0; i < 3; i++) ventana('frente', wx[i], wx[i + 1], 7.4, 8.95, 0, { vidrio: VID, marco: MARCO });
  // curtains at both ends
  pano('frente', 1.2, 1.62, 7.75, 8.86, -0.035, 'liso', 0xc3c5c3);
  pano('frente', 3.3, 3.66, 7.5, 8.86, -0.035, 'liso', 0xc3c5c3);
  // open vent, lower left
  ventana('frente', 0.85, 1.7, 7.42, 7.72, -0.04, { vidrio: 0x8b979c, marco: MARCO, grosor: 0.05 });
  const ch = (t, y, o) => [cx * t - o * 0.82, y, cz * (1 - t) - o * 0.57];
  const chq = (t0, t1, y0, y1, o, m, c) => cuad(ch(t0, y0, o), ch(t1, y0, o), ch(t1, y1, o), ch(t0, y1, o), m, c);
  chq(0.25, 0.98, 7.4, 8.95, 0.02, 'vidrio', VID);
  chq(0.25, 0.98, 7.4, 7.47, 0.035, 'liso', MARCO);
  chq(0.25, 0.98, 8.88, 8.95, 0.035, 'liso', MARCO);
  chq(0.25, 0.32, 7.4, 8.95, 0.035, 'liso', MARCO);
  chq(0.91, 0.98, 7.4, 8.95, 0.035, 'liso', MARCO);

  // second-floor strip window with two tilted sashes
  ventana('frente', 1.25, 3.95, 5.5, 6.12, 0, { vidrio: OSCURO, marco: MARCO, nx: 2 });
  for (const [a, b] of [[1.32, 2.55], [2.66, 3.88]]) {
    cuad([a, 6.05, -0.05], [b, 6.05, -0.05], [b, 5.62, -0.28], [a, 5.62, -0.28], 'vidrio', 0x93a09f);
    cuad([a, 5.66, -0.265], [b, 5.66, -0.265], [b, 5.6, -0.295], [a, 5.6, -0.295], 'liso', MARCO);
  }

  // white joint / downpipe between both volumes
  caja(4.25, 4.38, 3.1, 9.4, -0.05, 0.05, 'liso', BLANCO);

  // ---------- Restaurant shopfront ----------
  ventana('frente', 0.35, 1.55, 0.35, 2.75, 1.0, { vidrio: OSCURO, marco: MARCO, nx: 2 });
  ventana('frente', 1.65, 2.75, 0.03, 2.75, 1.0, { vidrio: 0x30363a, marco: 0x111214, nx: 2 });
  ventana('frente', 2.85, 4.05, 0.35, 2.75, 1.0, { vidrio: OSCURO, marco: MARCO, nx: 2 });
  caja(1.6, 2.8, 0, 0.06, 0.6, 1.0, 'concreto', 0x55565a);
  caja(4.12, 4.45, 0, 3.3, 0.55, 1.05, 'liso', BLANCO);
  // steel extraction duct beside the awning
  caja(0.42, 0.78, 2.45, 3.65, 0.1, 1.05, 'metal', 0xb4b7b8);
  caja(0.36, 0.8, 3.35, 3.72, -0.25, 0.4, 'metal', 0xc2c5c6);

  // awning
  const ax0 = 0.85, ax1 = 4.55, yT = 4.3, yB = 3.1, zB = -1.2;
  cuad([ax0, yT, -0.02], [ax1, yT, -0.02], [ax1, yB, zB], [ax0, yB, zB], 'liso', AZUL);
  for (const x of [ax0, ax1])
    cuad([x, yT, -0.02], [x, (yT + yB) / 2, zB / 2 - 0.01], [x, yB, zB], [x, yB, -0.02], 'liso', 0x151d42);
  caja(ax0, ax1, 2.84, 3.1, zB - 0.02, zB + 0.02, 'liso', AZUL);
  aviso('frente', ax0 + 0.08, 2.1, 2.87, 3.07, zB - 0.035, '100% NUESTRO', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 2.35, ax1 - 0.08, 2.87, 3.07, zB - 0.035, '@HERENCIA.ARGENTINA', { fondo: AZUL, tinta: 0xffffff });

  // logo drawn on the sloping canvas (x, s = distance up the slope)
  const L = Math.hypot(yT - yB, 1.18), uy = (yT - yB) / L, uz = 1.18 / L;
  const P = (x, s) => [x, yB + s * uy + 0.02 * uz, zB + s * uz - 0.02 * uy];
  const trazo = (xa, sa, xb, sb, g) => {
    const d = Math.hypot(xb - xa, sb - sa), nx = -(sb - sa) / d * g / 2, ns = (xb - xa) / d * g / 2;
    cuad(P(xa + nx, sa + ns), P(xb + nx, sb + ns), P(xb - nx, sb - ns), P(xa - nx, sa - ns), 'liso', 0xf4f4f2);
  };
  const F = {
    H: [[0,0,0,1],[1,0,1,1],[0,.5,1,.5]],
    E: [[0,0,0,1],[0,0,1,0],[0,.5,.8,.5],[0,1,1,1]],
    R: [[0,0,0,1],[0,1,1,1],[1,1,1,.5],[1,.5,0,.5],[.4,.5,1,0]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    C: [[0,0,0,1],[0,0,1,0],[0,1,1,1]],
    I: [[.5,0,.5,1]],
    A: [[0,0,.5,1],[.5,1,1,0],[.22,.38,.78,.38]],
    G: [[0,0,0,1],[0,0,1,0],[0,1,1,1],[1,0,1,.5],[1,.5,.5,.5]],
    T: [[.5,0,.5,1],[0,1,1,1]]
  };
  const palabra = (txt, xc, s, w, h, paso, g) => {
    let x = xc - (paso * txt.length - (paso - w)) / 2;
    for (const c of txt) {
      for (const q of F[c]) trazo(x + q[0] * w, s + q[1] * h, x + q[2] * w, s + q[3] * h, g);
      x += paso;
    }
  };
  const lc = 2.7;
  palabra('HERENCIA', lc, 0.8, 0.17, 0.32, 0.235, 0.05);
  palabra('ARGENTINA', lc, 0.42, 0.12, 0.22, 0.17, 0.032);
  for (let i = 0; i < 10; i++) { // arch above the name
    const a = -1 + i / 5, b = a + 0.2;
    trazo(lc + a * 1.1, 1.4 - 0.22 * a * a, lc + b * 1.1, 1.4 - 0.22 * b * b, 0.03);
  }
  trazo(lc - 0.3, 1.42, lc - 0.08, 1.54, 0.03);
  trazo(lc - 0.08, 1.54, lc + 0.06, 1.46, 0.03);
  trazo(lc + 0.06, 1.46, lc + 0.16, 1.51, 0.03);
  trazo(lc + 0.16, 1.51, lc + 0.34, 1.41, 0.03);
  for (const k of [-1, 1]) {
    trazo(lc + k * 0.85, 0.53, lc + k * 1.25, 0.53, 0.03);
    trazo(lc + k * 0.95, 0.44, lc + k * 1.15, 0.62, 0.025);
    trazo(lc + k * 0.95, 0.62, lc + k * 1.15, 0.44, 0.025);
  }

  // ---------- Orange corner volume ----------
  const yo0 = 3.3, yg0 = 4.0, yg1 = 8.6, yo1 = 9.3, XG = 10.5, ZG = 0.12;
  caja(4.3, XG, yg0, yg1, ZG, 7.5, 'liso', 0x3a3c3e);
  caja(4.3, 10.62, yo0, yg0, 0, 7.5, 'liso', NARANJA);
  caja(4.3, 10.62, yg1, yo1, 0, 7.5, 'liso', NARANJA);
  caja(4.3, 5.2, yg0, yg1, 0, 0.3, 'liso', NARANJA);
  caja(10.3, 10.62, yg0, yg1, 6.75, 7.5, 'liso', NARANJA);
  caja(10.41, 10.58, yg0, yg1, 0.04, 0.21, 'metal', MARCO);
  // dark spandrel at the slab
  caja(5.2, 10.56, 6.2, 6.55, 0.07, 0.4, 'liso', 0x303236);
  caja(10.2, 10.56, 6.2, 6.55, 0.07, 6.75, 'liso', 0x303236);

  const vidriera = (cara, cortes, chicas, p, fuera) => {
    for (let i = 0; i < cortes.length - 1; i++) {
      const a = cortes[i], b = cortes[i + 1];
      for (let f = 0; f < 2; f++) {
        const y0 = f ? 6.55 : yg0, y1 = f ? yg1 : 6.2;
        const chica = chicas.indexOf(i) >= 0;
        ventana(cara, a, b, y0, y1, p, { vidrio: VCLARO, marco: MARCO, grosor: 0.055 });
        // blinds seen as pale horizontal bands
        const paso = f ? 0.17 : 0.2;
        for (let y = y0 + 0.1; y < y1 - 0.14; y += paso)
          pano(cara, a + 0.06, b - 0.06, y, y + paso * 0.5, p + fuera * 0.035, 'liso', PERSIANA);
        if (chica) {
          const alta = cara === 'frente';
          const v0 = alta ? y1 - 1.1 : y0 + 0.02;
          ventana(cara, a + 0.02, b - 0.02, v0, v0 + (alta ? 1.08 : 0.8), p + fuera * 0.03,
            { vidrio: 0x7d898e, marco: MARCO, grosor: 0.065, saliente: 0.04 });
        }
      }
    }
  };
  vidriera('frente', [5.2, 5.75, 6.7, 7.75, 8.3, 9.35, 10.42], [0, 3], ZG, -1);
  vidriera('der', [0.2, 1.75, 3.3, 4.15, 5.45, 6.75], [2], XG, 1);

  // small lettering plates on the lower orange band
  caja(7.5, 8.5, 3.5, 3.8, -0.03, 0.01, 'liso', 0x5a3524);
  caja(9.7, 10.4, 3.42, 3.6, -0.03, 0.01, 'liso', 0x4a3026);

  // ground floor under the orange volume
  rejilla(4.55, 9.9, 0.25, 3.0, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 1.0, { vidrio: 0x3c4a52, marco: MARCO, ny: 2 });
  }, { margenX: 0.05, margenY: 0 });
  pano('frente', 5.0, 6.8, 2.45, 2.85, 0.92, 'liso', 0x2b6fa8);
  rejilla(1.2, 7.3, 0.25, 3.0, 4, 1, (a, b, c, d) => {
    ventana('der', a, b, c, d, 10.0, { vidrio: 0x3c4a52, marco: MARCO });
  }, { margenX: 0.08, margenY: 0 });
  caja(9.75, 10.15, 0, 3.3, 0.85, 1.25, 'concreto', 0x8a8a88);

  // ---------- Rear wing on the side street ----------
  caja(4.3, 10.5, 3.3, 6.3, 7.5, 19, 'liso', GRIS);
  caja(4.3, 10.55, 6.3, 9.5, 7.5, 19, 'liso', 0x3b3b3f);
  ventana('der', 8.9, 10.9, 7.2, 8.6, 10.55, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('der', 12.6, 14.6, 7.2, 8.6, 10.55, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('der', 16.2, 18.2, 7.2, 8.6, 10.55, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('der', 8.9, 10.4, 4.2, 5.5, 10.5, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('der', 12.6, 14.6, 4.2, 5.5, 10.5, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('der', 16.2, 18.2, 4.2, 5.5, 10.5, { vidrio: VID, marco: BLANCO, nx: 2 });
  // side entrance, white pier and dark slatted screen
  ventana('der', 7.8, 9.6, 0.03, 2.8, 10.5, { vidrio: OSCURO, marco: MARCO, nx: 2 });
  caja(10.4, 10.65, 0, 3.3, 9.75, 10.15, 'liso', BLANCO);
  caja(10.45, 10.58, 0, 2.7, 10.3, 26.1, 'liso', 0x242427);
  for (let z = 10.4; z < 26; z += 0.3) caja(10.57, 10.64, 0.05, 2.68, z, z + 0.12, 'liso', 0x37363a);

  // ---------- Back facade ----------
  for (const y of [4.2, 7.1]) {
    ventana('fondo', 0.8, 3.6, y, y + 1.4, 19, { vidrio: VID, marco: MARCO, nx: 3 });
    ventana('fondo', 5.2, 7.2, y, y + 1.4, 19, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('fondo', 8.0, 10.0, y, y + 1.4, 19, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  ventana('fondo', 1.0, 3.2, 1.0, 2.4, 26.2 - 0.08, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.07 });
  caja(6.5, 7.5, 0, 2.2, 26.1, 26.2, 'metal', 0x4a4b4e);

  // ---------- Terrace, penthouse and roof ----------
  techo(4.4, 10.5, 0.1, 7.5, 9.32, 'concreto', 0x99948b);
  techo(4.4, 10.45, 7.5, 18.9, 9.52, 'concreto', 0x99948b);
  techo(0.1, 4.3, 1.5, 18.9, 9.32, 'concreto', 0x8d8a84);

  caja(0.1, 6.1, 9.3, 11.1, 2.2, 13, 'liso', 0xd3d4d1);
  caja(0, 6.6, 11.1, 11.38, 1.6, 13.4, 'concreto', LOSA);
  techo(0.15, 6.45, 1.75, 13.25, 11.4, 'concreto', 0x9b978f);
  rejilla(0.2, 6.05, 9.5, 11.05, 7, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 2.2, { vidrio: 0x6b777d, marco: BLANCO, grosor: 0.05 });
  }, { margenX: 0.1, margenY: 0 });
  rejilla(2.4, 12.8, 9.6, 11.0, 6, 1, (a, b, c, d) => {
    ventana('der', a, b, c, d, 6.1, { vidrio: 0x6b777d, marco: MARCO });
  }, { margenX: 0.12, margenY: 0 });
  ventana('fondo', 1.2, 4.8, 9.8, 10.9, 13, { vidrio: VID, marco: MARCO, nx: 3 });

  // terrace pergola along the side street
  const px0 = 6.1, px1 = 10.55, pz0 = 7.8, pz1 = 17.8;
  const yp = x => 11.2 + (x - px0) / (px1 - px0) * 0.4;
  cuad([px0, yp(px0), pz0], [px1, yp(px1), pz0], [px1, yp(px1), pz1], [px0, yp(px0), pz1], 'liso', 0x8f8778);
  for (let i = 0; i <= 8; i++) {
    const z = pz0 + (pz1 - pz0 - 0.08) * i / 8;
    cuad([px0, yp(px0) - 0.14, z], [px1, yp(px1) - 0.14, z], [px1, yp(px1) + 0.03, z], [px0, yp(px0) + 0.03, z], 'metal', 0x3a3835);
  }
  caja(px1 - 0.08, px1, 11.44, 11.64, pz0, pz1, 'metal', 0x3a3835);
  caja(px0, px0 + 0.08, 11.04, 11.24, pz0, pz1, 'metal', 0x3a3835);
  caja(8.3, 8.38, 11.24, 11.4, pz0, pz1, 'metal', 0x3a3835);
  for (const z of [7.85, 11.1, 14.4, 17.65]) {
    caja(10.4, 10.5, 9.5, 11.5, z, z + 0.1, 'metal', 0x2c2b2a);
    if (z > 13) caja(6.12, 6.22, 9.5, 11.1, z, z + 0.1, 'metal', 0x2c2b2a);
  }

  // railings
  baranda('frente', 4.4, 10.5, 9.3, 0.14, { alto: 1.0, color: MARCO, vidrio: 0xb9c6ca });
  baranda('der', 0.14, 7.5, 9.3, 10.5, { alto: 1.0, color: MARCO, vidrio: 0xb9c6ca });
  baranda('der', 7.5, 18.9, 9.5, 10.45, { alto: 1.0, color: MARCO, vidrio: 0xb9c6ca });
  baranda('fondo', 0.1, 10.45, 9.3, 18.88, { alto: 1.1, color: MARCO, cada: 0.6 });
  for (let i = 0; i <= 5; i++) {
    const x = 4.45 + i * 1.2;
    caja(x, x + 0.05, 9.3, 10.36, 0.1, 0.16, 'metal', MARCO);
  }
  for (let i = 1; i <= 6; i++) {
    const z = 0.1 + i * 1.2;
    caja(10.46, 10.52, 9.3, 10.36, z, z + 0.05, 'metal', MARCO);
  }
}
