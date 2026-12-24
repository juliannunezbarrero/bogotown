export const medidas = { ancho: 15.1, fondo: 18.7, alto: 13.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xc9bd9f, PILAR = 0xa39880, MARRON = 0x74483a, MURO = 0xb5ab95;
  const BLANCO = 0xe4e4de, OSCURO = 0x25272a, ROJO = 0x8a1f24, ALU = 0xb4b8b9;
  const X0 = 0.1, X1 = 14.98, ZF = 0.25, H = 11.2;

  // ---------- Massing (with the light well on the right side) ----------
  caja(X0, X1, 2.7, H, ZF, 7.8, 'concreto', MURO);
  caja(X0, X1, 0, 2.7, 0.6, 7.8, 'concreto', 0x5a5650);
  caja(0.3, 11.8, 0, H, 7.8, 11.1, 'concreto', MURO);
  caja(0.3, 15.08, 0, H, 11.1, 18.58, 'concreto', MURO);

  // ---------- Roof ----------
  techo(X0, X1, 0.3, 7.8, H + 0.02, 'concreto', 0x77746e);
  techo(0.3, 11.8, 7.8, 11.1, H + 0.02, 'concreto', 0x77746e);
  techo(0.3, 15.08, 11.1, 18.58, H + 0.02, 'concreto', 0x77746e);
  caja(X0, X0 + 0.18, H, 11.5, 0.3, 7.8, 'concreto', PILAR);
  caja(0.3, 0.48, H, 11.5, 7.8, 18.58, 'concreto', PILAR);
  caja(X1 - 0.18, X1, H, 11.5, 0.3, 7.8, 'concreto', PILAR);
  caja(14.9, 15.08, H, 11.5, 11.1, 18.58, 'concreto', PILAR);
  caja(0.48, 14.9, H, 11.5, 18.4, 18.58, 'concreto', PILAR);
  caja(11.8, X1 - 0.18, H, 11.5, 7.62, 7.8, 'concreto', PILAR);
  caja(11.62, 11.8, H, 11.5, 7.8, 11.1, 'concreto', PILAR);
  caja(11.8, 14.9, H, 11.5, 11.1, 11.28, 'concreto', PILAR);
  // stair head, set far back
  caja(5.2, 8.2, H, 12.9, 12.5, 16, 'concreto', MURO);
  caja(5.1, 8.3, 12.9, 13.0, 12.4, 16.1, 'concreto', 0x77746e);
  pano('frente', 6.2, 7.1, H + 0.05, 12.7, 12.48, 'metal', 0x6b6f70);
  // TV antenna
  caja(9.78, 9.82, H, 12.9, 2, 2.04, 'metal', 0x6c6e70);
  caja(9.25, 10.35, 12.78, 12.81, 2, 2.03, 'metal', 0x6c6e70);
  for (let i = 0; i < 6; i++) {
    const x = 9.3 + i * 0.2;
    caja(x, x + 0.02, 12.65, 12.95, 2, 2.03, 'metal', 0x6c6e70);
  }

  // ---------- Main facade: frame ----------
  const ejes = [0.1, 3.68, 7.22, 10.9, 14.66];
  const PW = 0.32;
  for (let i = 0; i < ejes.length; i++) {
    caja(ejes[i], ejes[i] + PW, 2.7, H, 0, 0.3, 'concreto', PILAR);
    caja(ejes[i], ejes[i] + PW, 0, 2.7, 0.1, 0.65, 'concreto', i < 2 ? 0x8d8371 : 0x4a4240);
  }
  // brown slab edges and roof fascia
  caja(X0, X1, 2.72, 3.08, -0.1, 0.65, 'liso', MARRON);
  caja(X0, X1, 5.76, 6.14, -0.06, 0.3, 'liso', MARRON);
  caja(X0, X1, 8.62, 9.02, -0.06, 0.3, 'liso', MARRON);
  caja(X0, X1, 11.16, 11.55, -0.2, 0.35, 'liso', MARRON);
  caja(X0, X1, 11.55, 11.61, -0.26, 0.38, 'metal', 0x50403a);

  // ---------- Main facade: upper storeys ----------
  // [panel bottom, sill, window head]
  const pisos = [[3.08, 3.9, 5.76], [6.14, 6.9, 8.62], [9.02, 9.65, 11.16]];
  const vidrios = [
    [0x7d878a, 0x6f797c, 0x747e81, 0x566064],
    [0xa3abac, 0x78848a, 0xb0b5b3, 0x8f9698],
    [0xc3c9c9, 0xc9cecd, 0xbfc6c7, 0xccd1d1]
  ];
  for (let f = 0; f < 3; f++) {
    const yb = pisos[f][0], ys = pisos[f][1], yt = pisos[f][2];
    for (let b = 0; b < 4; b++) {
      const a0 = ejes[b] + PW, a1 = ejes[b + 1];
      caja(a0, a1, yb, ys, 0.08, 0.3, 'concreto', CREMA);
      caja(a0, a1, ys - 0.06, ys, 0.02, 0.3, 'concreto', 0x9c917b);
      const v = vidrios[f][b], n = 0.78;
      const o = { vidrio: v, marco: BLANCO, grosor: 0.06, saliente: 0.06 };
      ventana('frente', a0, a0 + n, ys, yt, ZF, { ...o, nx: 1, ny: 2 });
      ventana('frente', a0 + n, a1 - n, ys, yt, ZF, o);
      ventana('frente', a1 - n, a1, ys, yt, ZF, { ...o, nx: 1, ny: 2 });
    }
  }
  // horizontal blinds, third storey, right bay
  for (let k = 1; k < 12; k++) {
    const y = 6.95 + k * 0.135;
    pano('frente', 12.08, 13.8, y, y + 0.025, 0.225, 'liso', 0x777d7f);
  }
  // white security grilles on the second storey
  for (let b = 0; b < 4; b++) {
    const a0 = ejes[b] + PW, a1 = ejes[b + 1];
    for (let k = 1; k < 18; k++) {
      const x = a0 + (a1 - a0) * k / 18;
      caja(x - 0.01, x + 0.01, 3.9, 5.76, 0.15, 0.17, 'metal', 0xd5d5ce);
    }
    for (let k = 1; k < 4; k++) {
      const y = 3.9 + 1.86 * k / 4;
      caja(a0, a1, y - 0.01, y + 0.01, 0.15, 0.17, 'metal', 0xd5d5ce);
    }
  }
  // "for rent" notice
  caja(12.95, 13.88, 4.45, 5.02, 0.11, 0.16, 'liso', 0xf0eeea);
  aviso('frente', 12.97, 13.86, 4.47, 5.0, 0.1, 'ARRIENDO', { fondo: 0xf0eeea, tinta: 0xc62f45 });

  // ---------- Ground floor ----------
  // bay 1: cream ribbed garage door
  pano('frente', 0.42, 3.68, 0, 2.5, 0.56, 'metal', 0xd2c391);
  for (let k = 0; k < 17; k++) {
    const x = 0.45 + k * 0.19;
    caja(x, x + 0.09, 0.05, 2.45, 0.5, 0.6, 'metal', 0xdfd1a0);
  }
  caja(0.42, 3.68, 2.45, 2.72, 0.35, 0.65, 'liso', 0x5b4a3f);
  caja(2.02, 2.06, 0.05, 2.45, 0.47, 0.6, 'metal', 0x8f8461);

  // bay 2: dark shopfront with canopy
  ventana('frente', 4.0, 5.1, 0, 2.3, 0.6, { vidrio: 0x202427, marco: 0x3a3836, ny: 1, nx: 1 });
  ventana('frente', 5.1, 7.22, 0, 2.3, 0.6, { vidrio: 0x2b2f31, marco: 0x3a3836, nx: 2, ny: 1 });
  caja(4.0, 7.22, 2.3, 2.72, 0.02, 0.65, 'liso', OSCURO);
  caja(3.75, 7.3, 2.62, 2.74, -0.7, 0.1, 'metal', 0x4b4039);
  pano('frente', 5.4, 7.0, 2.38, 2.56, 0.01, 'liso', 0xd8d4c8);

  // bays 3 and 4: cafe with aluminium sliding doors
  caja(7.54, 9.05, 0, 0.5, 0.45, 0.62, 'liso', 0x4b3029);
  ventana('frente', 7.54, 8.25, 0.5, 2.3, 0.6, { vidrio: 0x6a5f55, marco: ALU, ny: 2 });
  ventana('frente', 8.25, 9.05, 0.5, 2.3, 0.6, { vidrio: 0x34383a, marco: ALU });
  const puertas = [9.05, 9.8, 10.9];
  for (let k = 0; k < 2; k++) {
    ventana('frente', puertas[k], puertas[k + 1], 0, 2.3, 0.6, { vidrio: k ? 0x2a2e30 : 0x59666a, marco: ALU, grosor: 0.08 });
  }
  const puertas2 = [11.22, 12.1, 12.95, 13.75, 14.66];
  for (let k = 0; k < 4; k++) {
    ventana('frente', puertas2[k], puertas2[k + 1], 0, 2.3, 0.6, { vidrio: k % 2 ? 0x59666a : 0x2a2e30, marco: ALU, grosor: 0.08 });
  }
  // red sign band
  caja(7.4, 14.85, 2.28, 2.72, -0.3, 0.65, 'liso', ROJO);
  caja(7.35, 14.9, 2.7, 2.78, -0.55, 0.1, 'metal', 0x5a2a26);
  for (let k = 0; k < 4; k++) {
    const x = 7.95 + k * 1.8;
    pano('frente', x, x + 0.32, 2.36, 2.62, -0.31, 'liso', 0xe5d9cd);
    pano('frente', x + 0.42, x + 1.1, 2.45, 2.54, -0.31, 'liso', 0xd9b9ae);
  }
  // small plates on the slab edge
  pano('frente', 10.85, 11.4, 2.84, 3.0, -0.11, 'liso', 0x3f7d4c);
  pano('frente', 11.6, 11.85, 2.82, 3.03, -0.11, 'liso', 0xd6b545);
  pano('frente', 12.3, 12.65, 2.84, 3.0, -0.11, 'liso', 0x3f7d4c);

  // ---------- Party walls: exposed slab lines ----------
  const losas = [2.8, 5.8, 8.7];
  for (const y of losas) {
    pano('izq', 0.65, 7.8, y, y + 0.28, 0.09, 'concreto', 0x91887a);
    pano('der', 0.65, 7.8, y, y + 0.28, 14.99, 'concreto', 0x91887a);
    pano('izq', 11.1, 18.58, y, y + 0.28, 0.29, 'concreto', 0x91887a);
    pano('der', 11.1, 18.58, y, y + 0.28, 15.09, 'concreto', 0x91887a);
    pano('fondo', 0.3, 15.08, y, y + 0.28, 18.59, 'concreto', 0x91887a);
  }

  // ---------- Light well ----------
  for (let f = 0; f < 3; f++) {
    const y0 = pisos[f][1], y1 = y0 + 1.4;
    ventana('der', 8.6, 10.3, y0, y1, 11.8, { vidrio: 0x7d878a, marco: BLANCO, nx: 2 });
    ventana('fondo', 12.6, 14.2, y0, y1, 7.8, { vidrio: 0x7d878a, marco: BLANCO, nx: 2 });
    ventana('frente', 12.6, 14.2, y0, y1, 11.1, { vidrio: 0x7d878a, marco: BLANCO, nx: 2 });
  }

  // ---------- Back facade ----------
  for (let f = 0; f < 3; f++) {
    for (let b = 0; b < 4; b++) {
      const a = 0.95 + b * 3.65;
      ventana('fondo', a, a + 2.5, pisos[f][1], pisos[f][1] + 1.4, 18.58, { vidrio: 0x808a8d, marco: BLANCO, nx: 3, ny: 1, saliente: 0.05 });
    }
  }
  for (let b = 0; b < 3; b++) {
    const a = 0.95 + b * 3.65;
    ventana('fondo', a, a + 2.5, 1.0, 2.3, 18.58, { vidrio: 0x6d777a, marco: BLANCO, nx: 3, ny: 1, saliente: 0.05 });
  }
  pano('fondo', 12.4, 13.4, 0, 2.2, 18.6, 'metal', 0x6b5a4c);
}
