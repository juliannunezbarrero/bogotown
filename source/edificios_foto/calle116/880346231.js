export const medidas = { ancho: 10.5, fondo: 13.9, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2d33, MARCO = 0x1d1f23, BLANCO = 0xe2e3e0, AMAR = 0xe6dc1e;
  const VID = 0x5b6d78, VOSC = 0x2c363d, PLATA = 0xd5d8da, BASE = 0x3a3b3f;

  // ---------- Massing ----------
  caja(0, 10.4, 0, 0.5, 0, 13.9, 'concreto', BASE);            // raised plinth
  caja(0.1, 10.0, 0.5, 6.8, 0.6, 13.9, 'liso', BLANCO);        // main body
  techo(0.1, 10.0, 0.6, 13.9, 6.82, 'concreto', 0x85868a);     // roof deck

  // Dark fascia / parapet
  caja(0, 10.42, 5.6, 7.2, 0, 0.62, 'liso', NEGRO);
  caja(9.9, 10.42, 5.6, 7.2, 0.62, 8.3, 'liso', NEGRO);
  caja(9.9, 10.45, 5.5, 7.25, 8.3, 11.9, 'liso', NEGRO);
  caja(0, 0.2, 5.6, 7.2, 0.62, 13.9, 'liso', NEGRO);
  caja(0.2, 9.9, 6.7, 7.2, 13.65, 13.9, 'liso', 0xb9bab8);
  // White end block on the right side
  caja(9.8, 10.42, 3.3, 7.1, 11.9, 13.9, 'liso', 0xeeeeeb);
  // Metal cap on the parapet
  caja(0, 10.44, 7.2, 7.25, 0, 0.1, 'metal', 0x45474c);
  caja(10.34, 10.44, 7.2, 7.25, 0.1, 8.3, 'metal', 0x45474c);

  // ---------- Main facade: glazed, set back under the fascia ----------
  const xs = [0.2, 2.1, 4.0, 6.0, 8.0, 9.9];
  for (let i = 0; i < 5; i++) {
    const a = xs[i] + 0.06, b = xs[i + 1] - 0.06;
    if (i < 2) {
      // White upper panels with dark windows
      ventana('frente', a + 0.35, b - 0.35, 4.1, 5.45, 0.6, {vidrio: VOSC, marco: MARCO, grosor: 0.05});
    } else {
      ventana('frente', a, b, 3.45, 5.58, 0.6, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2});
    }
    if (i !== 2) {
      ventana('frente', a, b, 0.55, 3.2, 0.6, {vidrio: i === 1 ? VOSC : VID, marco: MARCO, grosor: 0.06, nx: i === 1 ? 1 : 2});
    }
  }
  // Entrance: double glass door with transom
  ventana('frente', 4.06, 5.94, 0.5, 2.7, 0.6, {vidrio: VOSC, marco: MARCO, grosor: 0.09, nx: 2});
  ventana('frente', 4.06, 5.94, 2.7, 3.2, 0.6, {vidrio: VID, marco: MARCO, grosor: 0.06});
  caja(4.9, 4.94, 1.2, 2.0, 0.46, 0.6, 'metal', PLATA);
  caja(5.06, 5.1, 1.2, 2.0, 0.46, 0.6, 'metal', PLATA);
  // Mid beam and slim dark posts
  caja(0.1, 10.15, 3.2, 3.42, 0.42, 0.6, 'metal', MARCO);
  for (let i = 0; i < 6; i++) {
    caja(xs[i] - 0.06, xs[i] + 0.06, 0.5, 5.6, 0.4, 0.6, 'metal', MARCO);
  }
  // Yellow entrance portal panel
  caja(2.85, 3.95, 0.5, 3.75, 0.3, 0.6, 'liso', AMAR);
  aviso('frente', 3.0, 3.8, 3.2, 3.5, 0.28, 'OPEL', {fondo: AMAR, tinta: 0x222222});
  // Promotional banner
  caja(6.1, 9.8, 2.85, 4.3, 0.3, 0.44, 'liso', 0xdfe8ee);
  aviso('frente', 6.2, 8.2, 3.3, 4.15, 0.28, 'OPEL MOKKA', {fondo: 0xdfe8ee, tinta: 0x2a3440});
  pano('frente', 8.3, 9.8, 2.85, 4.3, 0.28, 'liso', 0x5d8fb5);
  // Green car printed on the banner
  cuad([8.4, 3.15, 0.26], [9.7, 3.15, 0.26], [9.65, 3.5, 0.26], [8.45, 3.45, 0.26], 'liso', 0x62c433);
  cuad([8.7, 3.45, 0.26], [9.5, 3.45, 0.26], [9.3, 3.78, 0.26], [8.95, 3.78, 0.26], 'liso', 0x23292d);

  // Perimeter railing on the plinth, open at the entrance
  baranda('frente', 0.05, 4.1, 0.5, 0.06, {alto: 0.95, color: MARCO, cada: 0.3});
  baranda('frente', 5.9, 10.3, 0.5, 0.06, {alto: 0.95, color: MARCO, cada: 0.3});
  // Entrance steps
  caja(4.2, 5.8, 0, 0.17, -0.6, 0, 'concreto', 0x8a8580);
  caja(4.2, 5.8, 0.17, 0.34, -0.3, 0, 'concreto', 0x8a8580);

  // ---------- Right facade ----------
  // Fully glazed corner bay
  ventana('der', 0.68, 2.5, 0.55, 3.2, 10.0, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2});
  ventana('der', 0.68, 2.5, 3.42, 5.55, 10.0, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2});
  // White wall with two rows of dark windows
  const z0 = 2.6, paso = 1.84;
  for (let i = 0; i < 5; i++) {
    const a = z0 + i * paso + 0.3, b = z0 + (i + 1) * paso - 0.3;
    ventana('der', a, b, 3.95, 5.15, 10.0, {vidrio: VOSC, marco: MARCO, grosor: 0.06, nx: 2});
    ventana('der', a, b, 0.95, 2.75, 10.0, {vidrio: VOSC, marco: MARCO, grosor: 0.06, nx: 2});
  }
  for (let i = 0; i <= 5; i++) {
    const z = z0 + i * paso;
    caja(10.0, 10.18, 0.5, 5.6, z - 0.05, z + 0.05, 'metal', MARCO);
  }
  caja(10.0, 10.15, 0.5, 5.6, 0.6, 0.7, 'metal', MARCO);
  caja(10.0, 10.15, 3.2, 3.42, 0.6, 11.9, 'metal', MARCO);
  // Service door below the white end block
  ventana('der', 12.2, 13.5, 0.5, 3.1, 10.0, {vidrio: VOSC, marco: MARCO, grosor: 0.09, nx: 2});
  baranda('der', 0.1, 4.4, 0.5, 10.34, {alto: 0.95, color: MARCO, cada: 0.3});

  // ---------- Fascia signs ----------
  const punto = (cara, a, y, s) => cara === 'frente' ? [a, y, -0.03 - s] : [10.45 + s, y, a];
  const barra = (cara, a0, b0, a1, b1, a2, b2, a3, b3, col, s) =>
    cuad(punto(cara, a0, b0, s), punto(cara, a1, b1, s), punto(cara, a2, b2, s), punto(cara, a3, b3, s), 'liso', col);

  const logo = (cara, c, y, r) => {
    const n = 28, ri = r * 0.84;
    for (let k = 0; k < n; k++) {
      const t0 = k / n * Math.PI * 2, t1 = (k + 1) / n * Math.PI * 2;
      barra(cara,
        c + r * Math.cos(t0), y + r * Math.sin(t0),
        c + r * Math.cos(t1), y + r * Math.sin(t1),
        c + ri * Math.cos(t1), y + ri * Math.sin(t1),
        c + ri * Math.cos(t0), y + ri * Math.sin(t0), PLATA, 0);
    }
    // Lightning bolt
    const h = r * 0.09;
    barra(cara, c - r * 1.3, y + h * 1.8, c + r * 0.25, y + h * 1.8, c + r * 0.05, y, c - r * 1.3, y, PLATA, 0.01);
    barra(cara, c - r * 0.25, y - h * 1.8, c + r * 1.3, y - h * 1.8, c + r * 1.3, y, c - r * 0.05, y, PLATA, 0.01);
    barra(cara, c - r * 0.3, y - h * 1.8, c - r * 0.02, y - h * 1.8, c + r * 0.3, y + h * 1.8, c + r * 0.02, y + h * 1.8, PLATA, 0.015);
  };

  // Front: DEMCAUTOS / OPEL (logo) Demcautos /
  aviso('frente', 0.2, 2.75, 6.05, 6.8, -0.03, 'DEMCAUTOS', {fondo: NEGRO, tinta: 0xe9e4df});
  barra('frente', 2.8, 5.62, 3.0, 5.62, 3.6, 7.18, 3.4, 7.18, AMAR, 0);
  aviso('frente', 3.75, 5.85, 6.1, 6.7, -0.03, 'O P E L', {fondo: NEGRO, tinta: 0xe4e6e7});
  logo('frente', 6.65, 6.4, 0.52);
  aviso('frente', 7.65, 9.1, 6.2, 6.6, -0.03, 'Demcautos', {fondo: NEGRO, tinta: 0xb9bcc0});
  barra('frente', 9.55, 5.62, 9.78, 5.62, 10.4, 7.18, 10.17, 7.18, AMAR, 0);

  // Right side: OPEL (logo) Demcautos DEMCAUTOS
  aviso('der', 0.7, 3.4, 6.1, 6.75, 10.45, 'O P E L', {fondo: NEGRO, tinta: 0xe4e6e7});
  logo('der', 4.35, 6.4, 0.55);
  aviso('der', 5.9, 7.6, 6.2, 6.6, 10.45, 'Demcautos', {fondo: NEGRO, tinta: 0xb9bcc0});
  aviso('der', 8.45, 11.75, 5.95, 6.85, 10.48, 'DEMCAUTOS', {fondo: NEGRO, tinta: 0xf2f2f0});

  // ---------- Left side: party wall with structural joints ----------
  for (let i = 0; i < 4; i++) {
    const z = 0.6 + i * 4.35;
    caja(0.02, 0.1, 0.5, 5.6, z, z + 0.2, 'concreto', 0xc4c5c2);
  }
  caja(0.02, 0.1, 3.2, 3.42, 0.6, 13.85, 'concreto', 0xc4c5c2);

  // ---------- Back: plain wall, small high windows, service door ----------
  rejilla(0.8, 9.4, 3.9, 5.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 13.84, {vidrio: VOSC, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2});
    pano('fondo', a0, a1, y0, y1, 13.9, 'vidrio', VOSC);
  }, {margenX: 0.4, margenY: 0});
  pano('fondo', 1.2, 2.3, 0.5, 2.7, 13.9, 'metal', 0x6b6e72);

  // ---------- Roof equipment ----------
  caja(3.0, 4.6, 6.8, 7.7, 8.6, 9.8, 'metal', 0xa7abad);
  caja(5.4, 6.6, 6.8, 7.6, 8.7, 9.7, 'metal', 0xa7abad);
  techo(3.2, 4.4, 8.8, 9.6, 7.72, 'metal', 0x55595c);
  caja(2.0, 8.0, 6.8, 7.05, 4.0, 5.4, 'metal', 0x8f9496);
  techo(2.1, 7.9, 4.1, 5.3, 7.07, 'vidrio', 0x7d929e);
}
