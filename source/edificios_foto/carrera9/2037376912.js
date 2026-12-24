export const medidas = { ancho: 10.5, fondo: 15.5, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa6a9ad, RANURA = 0x85888d, NEGRO = 0x2b2c30, MARCO = 0x25262a;
  const AZUL = 0x1c2cb4, VIDRIO = 0x4a565c, BLANCO = 0xf2f2f2, MURO = 0x8d8f91;
  const XW = 10.35;   // side cladding plane
  const XC = 10.15;   // core side plane
  const ZC = 0.2;     // core front plane
  const H = 6.5, B = 4.55;

  // ---------- main volume ----------
  caja(0, XC, 0, 6.2, ZC, 15.5, 'concreto', MURO);
  // parapets on the party walls
  caja(0, 0.2, 6.2, H, ZC, 15.3, 'liso', GRIS);
  caja(0, XC, 6.2, H, 15.3, 15.5, 'liso', GRIS);
  // roof sheet and ribs
  techo(0.2, XC, ZC, 15.3, 6.215, 'metal', 0x8f9396);
  for (let i = 1; i < 14; i++) {
    const z = ZC + i * 1.08;
    caja(0.2, XC, 6.2, 6.25, z - 0.03, z + 0.03, 'metal', 0x7d8184);
  }

  // ---------- corrugated grey cladding ----------
  caja(0, XW, B, H, 0, ZC, 'liso', GRIS);
  caja(0, 1.1, 0, B, 0, ZC, 'liso', GRIS);
  caja(9.45, XW, 0, B, 0, ZC, 'liso', GRIS);
  caja(XC, XW, B, H, ZC, 15.5, 'liso', GRIS);
  caja(XC, XW, 0, B, ZC, 1.2, 'liso', GRIS);
  for (let k = 1; k < 41; k++) {
    const y = k * 0.16;
    if (y > H - 0.06) break;
    if (y > B) {
      caja(0, XW, y, y + 0.03, -0.012, 0, 'liso', RANURA);
      caja(XW, XW + 0.012, y, y + 0.03, 0, 15.5, 'liso', RANURA);
    } else {
      caja(0, 1.1, y, y + 0.03, -0.012, 0, 'liso', RANURA);
      caja(9.45, XW, y, y + 0.03, -0.012, 0, 'liso', RANURA);
      caja(XW, XW + 0.012, y, y + 0.03, 0, 1.2, 'liso', RANURA);
    }
  }
  // corner trim and top flashing
  caja(XW - 0.05, XW + 0.02, 0, H, -0.02, 0.05, 'metal', 0xb9bcc0);
  caja(0, XW, H - 0.06, H, -0.025, 0, 'metal', 0xb9bcc0);
  caja(XW, XW + 0.025, H - 0.06, H, 0, 15.5, 'metal', 0xb9bcc0);

  // ---------- main facade glazing: 3 bays x 2 levels ----------
  const bahias = [[1.18, 3.65], [3.95, 6.52], [6.82, 9.37]];
  for (let i = 0; i < 3; i++) {
    const a = bahias[i][0], b = bahias[i][1];
    ventana('frente', a, b, 2.68, 4.47, ZC, {vidrio: VIDRIO, marco: MARCO, grosor: 0.06});
    ventana('frente', a, b, 0.1, 2.3, ZC, {vidrio: VIDRIO, marco: MARCO, grosor: 0.06, nx: i === 1 ? 2 : 1});
  }
  caja(1.1, 1.18, 0, B, 0.06, ZC, 'metal', MARCO);
  caja(3.65, 3.95, 0, B, 0.04, ZC, 'metal', MARCO);
  caja(6.52, 6.82, 0, B, 0.04, ZC, 'metal', MARCO);
  caja(9.37, 9.45, 0, B, 0.06, ZC, 'metal', MARCO);
  caja(1.1, 9.45, 2.3, 2.68, 0.05, ZC, 'metal', MARCO);
  caja(1.1, 9.45, 4.47, B, 0.05, ZC, 'metal', MARCO);
  caja(1.1, 9.45, 0, 0.1, 0.05, ZC, 'metal', MARCO);
  // door pulls
  caja(3.4, 3.44, 0.6, 1.8, 0.09, ZC, 'metal', 0xd4d6d8);
  caja(5.07, 5.11, 0.6, 1.8, 0.09, ZC, 'metal', 0xd4d6d8);
  caja(5.35, 5.39, 0.6, 1.8, 0.09, ZC, 'metal', 0xd4d6d8);
  aviso('frente', 7.0, 9.1, 2.34, 2.64, 0.035, 'Autocolombiana', {fondo: MARCO, tinta: BLANCO});

  // ---------- right side: corner showcase ----------
  ventana('der', 1.28, 3.6, 2.68, 4.47, XC, {vidrio: VIDRIO, marco: MARCO, grosor: 0.06});
  ventana('der', 1.28, 3.6, 0.1, 2.3, XC, {vidrio: VIDRIO, marco: MARCO, grosor: 0.06});
  caja(XC, 10.29, 0, B, 1.2, 1.28, 'metal', MARCO);
  caja(XC, 10.3, 2.3, 2.68, 1.28, 3.65, 'metal', MARCO);
  caja(XC, 10.3, 4.47, B, 1.28, 3.65, 'metal', MARCO);
  caja(XC, 10.3, 0, 0.1, 1.28, 3.65, 'metal', MARCO);

  // ---------- right side: black panelled wall ----------
  caja(XC, 10.25, 0, B, 3.6, 6.85, 'liso', NEGRO);
  caja(XC, 10.25, 2.55, B, 6.85, 15.5, 'liso', NEGRO);
  const juntas = [3.05, 3.42, 3.9, 4.25];
  for (let i = 0; i < juntas.length; i++) {
    caja(10.25, 10.265, juntas[i], juntas[i] + 0.03, 8.3, 15.5, 'liso', 0x17181b);
  }
  caja(10.25, 10.3, 2.55, 2.63, 7.95, 15.5, 'metal', 0x1d1e21);

  // roller-shutter door in its projecting box
  caja(XC, 10.3, 0, 3.05, 6.85, 7.95, 'metal', 0x222327);
  for (let i = 0; i < 20; i++) {
    const y = 0.08 + i * 0.13;
    caja(10.3, 10.325, y, y + 0.08, 6.97, 7.83, 'metal', 0x3a3c41);
  }

  // glazed side entrance
  ventana('der', 8.0, 11.35, 0.06, 2.5, XC, {vidrio: VIDRIO, marco: MARCO, grosor: 0.08, nx: 2});
  caja(XC, 10.27, 0, 2.55, 11.32, 11.42, 'metal', MARCO);
  caja(XC, 10.25, 0, 0.06, 7.95, 11.35, 'metal', MARCO);
  caja(XC, 10.25, 0.7, 1.7, 9.5, 9.54, 'metal', 0xd4d6d8);
  caja(XC, 10.25, 0.7, 1.7, 9.8, 9.84, 'metal', 0xd4d6d8);

  // white painted brick
  caja(XC, 10.27, 0, 2.55, 11.42, 15.5, 'ladrillo', 0xdedcd5);

  // ---------- raised POLARIS lettering ----------
  const punto = (cara, a, y, d) => cara === 'frente' ? [a, y, -d] : [XW + d, y, a];
  const estrella = (cara, ca, cy, r, d, color) => {
    for (let k = 0; k < 8; k++) {
      const t = k * Math.PI / 4;
      const R = k % 2 === 0 ? r : r * 0.68;
      const s = r * 0.27;
      cuad(
        punto(cara, ca, cy, d),
        punto(cara, ca + s * Math.cos(t - 0.39), cy + s * Math.sin(t - 0.39), d),
        punto(cara, ca + R * Math.cos(t), cy + R * Math.sin(t), d),
        punto(cara, ca + s * Math.cos(t + 0.39), cy + s * Math.sin(t + 0.39), d),
        'liso', color);
    }
  };
  const letras = [
    [1.0, [[0, 0.28, 0, 1], [0.28, 0.94, 0.76, 1], [0.72, 1, 0.38, 0.88], [0.28, 0.94, 0.26, 0.5]]],
    [1.15, [[0.1, 0.9, 0, 1], [0, 0.1, 0.13, 0.87], [0.9, 1, 0.13, 0.87]]],
    [0.85, [[0, 0.32, 0, 1], [0.32, 1, 0, 0.25]]],
    [1.0, [[0, 0.28, 0, 0.86], [0.72, 1, 0, 0.86], [0.1, 0.9, 0.76, 1], [0.28, 0.72, 0.22, 0.44]]],
    [1.0, [[0, 0.28, 0, 1], [0.28, 0.94, 0.76, 1], [0.72, 1, 0.5, 0.88], [0.28, 0.92, 0.3, 0.52], [0.7, 1, 0, 0.36]]],
    [0.32, [[0, 1, 0, 1]]],
    [1.0, [[0.06, 1, 0.77, 1], [0, 0.28, 0.45, 0.92], [0.06, 0.94, 0.39, 0.61], [0.72, 1, 0.08, 0.55], [0, 0.94, 0, 0.23]]]
  ];
  const polaris = (cara, a0, a1, y0, y1) => {
    const e = (a1 - a0) / 6.92, h = y1 - y0, d = 0.12;
    const bloque = (p, q, r, s) => {
      if (cara === 'frente') caja(p, q, r, s, -d, 0, 'liso', AZUL);
      else caja(XW, XW + d, r, s, p, q, 'liso', AZUL);
    };
    let a = a0;
    for (let i = 0; i < letras.length; i++) {
      const w = letras[i][0] * e, partes = letras[i][1];
      for (let j = 0; j < partes.length; j++) {
        const t = partes[j];
        bloque(a + t[0] * w, a + t[1] * w, y0 + t[2] * h, y0 + t[3] * h);
      }
      if (i === 1) estrella(cara, a + w / 2, y0 + h / 2, h * 0.36, d + 0.01, 0xc3c6cb);
      a += w + 0.1 * e;
    }
    bloque(a1 + 0.04, a1 + 0.14, y1 - 0.1, y1);
  };
  polaris('frente', 2.6, 8.5, 5.15, 6.0);
  polaris('der', 4.6, 10.5, 5.2, 6.02);

  // ---------- blue badge and brand names on the black wall ----------
  caja(10.25, 10.4, 3.25, 4.35, 4.35, 5.45, 'liso', AZUL);
  caja(10.25, 10.4, 3.35, 4.25, 4.27, 5.53, 'liso', AZUL);
  estrella('der', 4.9, 3.8, 0.43, 0.06, 0x11131c);
  aviso('der', 6.1, 8.25, 3.46, 3.82, 10.275, 'Autocolombiana', {fondo: NEGRO, tinta: BLANCO});
  const marcas = [
    ['RZR', 2.5, 3.05], ['GENERAL', 2.02, 2.42], ['SPORTSMAN', 1.53, 1.9],
    ['RANGER', 1.04, 1.42], ['XPEDITION', 0.46, 0.9]
  ];
  for (let i = 0; i < marcas.length; i++) {
    aviso('der', 3.95, 6.15, marcas[i][1], marcas[i][2], 10.265, marcas[i][0], {fondo: NEGRO, tinta: BLANCO});
  }

  // ---------- small fixtures ----------
  caja(0.45, 0.65, 3.6, 3.85, -0.1, 0, 'liso', 0xe6e6e4);
  caja(XW, 10.47, 4.72, 4.84, 15.0, 15.2, 'liso', 0xe6e6e4);
}
