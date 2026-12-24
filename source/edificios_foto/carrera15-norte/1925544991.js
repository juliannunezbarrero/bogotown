export const medidas = { ancho: 25.9, fondo: 14.0, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x25252a, NEGRO2 = 0x303036, JUNTA = 0x141417;
  const DURAZNO = 0xd9a272, DURAZNO2 = 0xc48f62;
  const BLANCO = 0xd9dadb, PLATA = 0xc3c7cb, VIDRIO = 0x39454b, GRIS = 0x77787a;

  // ---- main volumes ----
  caja(0.1, 25.75, 0, 7.3, 0.5, 13.85, 'liso', NEGRO2);
  caja(0.1, 24.2, 7.3, 9.75, 1.2, 13.85, 'liso', DURAZNO);
  caja(24.2, 25.75, 7.3, 9.75, 2.2, 13.85, 'liso', DURAZNO);

  // black fascia over the showroom
  caja(0, 23.9, 5.6, 7.6, 0, 1.25, 'liso', NEGRO);
  for (let i = 1; i < 8; i++) {
    const x = i * 23.9 / 8;
    pano('frente', x - 0.015, x + 0.015, 5.62, 7.55, -0.012, 'liso', JUNTA);
  }
  pano('frente', 0, 23.9, 6.58, 6.61, -0.012, 'liso', JUNTA);
  caja(0, 23.9, 7.6, 7.68, 0, 1.25, 'metal', 0x3a3a3f);

  // light frame around the glass
  caja(0, 0.38, 0, 5.6, 0, 0.55, 'liso', BLANCO);
  caja(0.38, 23.9, 5.42, 5.6, 0, 0.55, 'liso', BLANCO);
  caja(23.6, 23.9, 0, 5.42, 0, 0.55, 'liso', BLANCO);
  caja(0.38, 23.6, 0, 0.14, 0.2, 0.55, 'concreto', GRIS);

  // ---- double-height glazing, recessed behind the frame ----
  const n = 10, gx0 = 0.38, gx1 = 23.6, paso = (gx1 - gx0) / n;
  for (let i = 0; i < n; i++) {
    const a = gx0 + i * paso, b = a + paso;
    if (i === 3) {
      ventana('frente', a, a + paso / 2, 0.14, 3.0, 0.5, {vidrio: VIDRIO, marco: PLATA, grosor: 0.06});
      ventana('frente', a + paso / 2, b, 0.14, 3.0, 0.5, {vidrio: VIDRIO, marco: PLATA, grosor: 0.06});
      const m = a + paso / 2;
      caja(m - 0.2, m - 0.14, 0.7, 2.4, 0.36, 0.5, 'metal', PLATA);
      caja(m + 0.14, m + 0.2, 0.7, 2.4, 0.36, 0.5, 'metal', PLATA);
    } else {
      ventana('frente', a, b, 0.14, 3.0, 0.5, {vidrio: VIDRIO, marco: 0x4a4e52, grosor: 0.035, saliente: 0.04});
    }
    ventana('frente', a, b, 3.2, 5.42, 0.5, {vidrio: VIDRIO, marco: 0x4a4e52, grosor: 0.035, saliente: 0.04});
  }
  // mezzanine edge
  caja(gx0, gx1, 3.0, 3.2, 0.42, 0.52, 'metal', 0x43474b);

  // shop lettering
  aviso('frente', 5.2, 19.8, 4.1, 5.25, 0.4, 'AUTOS BOUTIQUE', {fondo: 0x2b3438, tinta: 0xdfe3e6});
  caja(5.2, 19.8, 4.04, 4.1, 0.4, 0.52, 'metal', 0x4a4e52);
  caja(5.2, 19.8, 5.25, 5.3, 0.4, 0.52, 'metal', 0x4a4e52);
  caja(5.2, 5.24, 4.1, 5.25, 0.41, 0.52, 'metal', 0x4a4e52);
  caja(19.76, 19.8, 4.1, 5.25, 0.41, 0.52, 'metal', 0x4a4e52);

  // ---- chrome car silhouette on the fascia ----
  const trazo = (pts, g) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const p = pts[i], q = pts[i + 1];
      const g0 = g * (i === 0 ? 0.3 : 1), g1 = g * (i === pts.length - 2 ? 0.3 : 1);
      cuad([p[0], p[1] - g0, -0.05], [q[0], q[1] - g1, -0.05],
           [q[0], q[1] + g1, -0.05], [p[0], p[1] + g0, -0.05], 'metal', 0xd4d8dc);
    }
  };
  trazo([[8.6, 6.62], [9.8, 6.72], [11.4, 6.74], [12.8, 6.8], [14.0, 7.02], [15.2, 7.22],
         [16.5, 7.3], [17.8, 7.24], [19.0, 7.04], [20.2, 6.74], [21.3, 6.42], [21.9, 6.08]], 0.055);
  trazo([[8.6, 6.62], [10.2, 6.56], [12.0, 6.5], [13.4, 6.36], [14.6, 6.2]], 0.04);
  trazo([[13.6, 6.76], [15.0, 6.86], [16.6, 6.88], [18.2, 6.78], [19.6, 6.56], [20.8, 6.26], [21.9, 6.08]], 0.04);
  trazo([[16.4, 7.26], [16.9, 7.08], [17.2, 6.84]], 0.035);
  // small stand-offs behind the logo
  for (const s of [[9.8, 6.72], [12.8, 6.8], [16.5, 7.3], [20.2, 6.74], [13.4, 6.36], [18.2, 6.78]])
    caja(s[0] - 0.03, s[0] + 0.03, s[1] - 0.03, s[1] + 0.03, -0.05, 0.01, 'metal', PLATA);

  // ---- black totem at the right end ----
  caja(23.9, 25.9, 0, 10.2, 0, 2.2, 'liso', NEGRO);
  // peach slots at its left edge, above and below the word
  for (let i = 0; i < 4; i++) {
    const y = 9.72 - i * 0.24;
    pano('frente', 24.0, 24.8, y, y + 0.12, -0.015, 'liso', DURAZNO);
  }
  for (let i = 0; i < 3; i++) {
    const y = 8.12 - i * 0.24;
    pano('frente', 24.0, 24.8, y, y + 0.12, -0.015, 'liso', DURAZNO);
  }
  aviso('frente', 24.35, 25.75, 8.38, 8.85, -0.02, 'Autos', {fondo: NEGRO, tinta: 0xf2f2f2});
  // column of brand emblems
  for (let i = 0; i < 7; i++) {
    const y = 1.1 + i * 0.78, c = 24.9, r = 0.25, z = -0.02;
    if (i % 3 === 0) {
      cuad([c - r, y, z], [c, y - r, z], [c + r, y, z], [c, y + r, z], 'liso', PLATA);
      cuad([c - 0.14, y, z - 0.012], [c, y - 0.14, z - 0.012], [c + 0.14, y, z - 0.012], [c, y + 0.14, z - 0.012], 'liso', NEGRO);
    } else if (i % 3 === 1) {
      pano('frente', c - 0.32, c + 0.32, y + 0.05, y + 0.13, z, 'liso', PLATA);
      pano('frente', c - 0.32, c + 0.32, y - 0.13, y - 0.05, z, 'liso', PLATA);
    } else {
      for (let k = 0; k < 10; k++) {
        const t0 = k * Math.PI / 5, t1 = (k + 1) * Math.PI / 5;
        const P = (t, q) => [c + q * Math.cos(t), y + q * Math.sin(t), z];
        cuad(P(t0, r), P(t1, r), P(t1, 0.18), P(t0, 0.18), 'liso', PLATA);
      }
    }
  }

  // ---- right side ----
  pano('der', 2.2, 13.85, 0, 0.5, 25.765, 'concreto', GRIS);
  for (let i = 0; i < 4; i++) {
    const z = 3.2 + i * 2.65;
    ventana('der', z, z + 1.7, 3.7, 5.1, 25.75, {vidrio: VIDRIO, marco: 0x4a4e52, nx: 2});
  }
  pano('der', 2.2, 13.85, 7.27, 7.35, 25.765, 'liso', DURAZNO2);

  // ---- left side: blank party wall ----
  pano('izq', 1.25, 13.85, 0, 7.3, 0.085, 'concreto', 0x8b8782);

  // ---- back ----
  pano('fondo', 0.1, 25.75, 0, 7.3, 13.865, 'concreto', 0x9a948b);
  rejilla(1.2, 24.6, 3.7, 5.3, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 13.87, {vidrio: VIDRIO, marco: 0x4a4e52, nx: 2});
  }, {margenX: 0.8, margenY: 0.1});
  caja(3.0, 5.6, 0, 2.7, 13.8, 13.93, 'metal', 0x5b5f63);
  caja(20.5, 21.5, 0, 2.2, 13.8, 13.93, 'metal', 0x5b5f63);

  // ---- roof: slab, parapet and equipment ----
  techo(0.3, 25.55, 1.4, 13.65, 9.77, 'concreto', 0x85827d);
  caja(0.1, 23.9, 9.75, 9.95, 1.2, 1.4, 'liso', DURAZNO);
  caja(0.1, 25.75, 9.75, 9.95, 13.65, 13.85, 'liso', DURAZNO);
  caja(0.1, 0.3, 9.75, 9.95, 1.4, 13.65, 'liso', DURAZNO);
  caja(25.55, 25.75, 9.75, 9.95, 2.2, 13.65, 'liso', DURAZNO);
  pano('frente', 0.1, 23.9, 9.87, 9.95, 1.185, 'liso', DURAZNO2);
  for (let i = 0; i < 3; i++) {
    const x = 4 + i * 6.5;
    caja(x, x + 2.6, 9.75, 9.98, 5.5, 8.5, 'metal', 0x9a9d9f);
    techo(x + 0.12, x + 2.48, 5.62, 8.38, 9.995, 'vidrio', 0x8fa3ad);
  }
  caja(21.5, 22.6, 9.75, 10.18, 10.5, 11.6, 'metal', 0xa9acae);
}
