export const medidas = { ancho: 14.2, fondo: 17.5, alto: 18.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9f6042, LAD2 = 0x8a5038, BLANCO = 0xd5d8d8, NEGRO = 0x24272a;
  const AZUL = 0x3f4b57, GRIS = 0xb4b9bb;
  const CORT = 0xb7bbbd, CLARO = 0x9faab3, OSC = 0x3a454e, MEDIO = 0x66737d;
  const XS = 3.0;          // step between recessed left part and projecting volume
  const ZL = 0.9;          // setback of the left part
  const base = 2.3, paso = 2.9, hb = 1.6;

  // ---------- GROUND FLOOR: recessed garages ----------
  caja(0, 13.7, 0, base, 1.7, 17.3, 'ladrillo', LAD2);
  pano('frente', 0.1, 12.8, 0, base, 1.68, 'liso', 0x1b1f23);
  caja(12.8, 13.7, 0, base, 0.6, 1.7, 'ladrillo', LAD);
  caja(0, 0.2, 0, base, 0.95, 1.7, 'ladrillo', LAD2);
  const cols = [0.2, 2.6, 5.1, 7.5, 10.1, 12.6];
  for (let i = 0; i < cols.length; i++) {
    caja(cols[i], cols[i] + 0.2, 0, base, 0.95, 1.7, 'metal', AZUL);
  }
  for (let i = 0; i < cols.length - 1; i++) {
    const a = cols[i] + 0.2, b = cols[i + 1];
    caja(a, b, 2.12, base, 0.98, 1.1, 'metal', AZUL);
    caja(a, b, 0, 0.1, 0.98, 1.1, 'metal', AZUL);
    caja(a, b, 1.05, 1.1, 1.0, 1.06, 'metal', AZUL);
    const n = Math.round((b - a) / 0.17);
    for (let j = 1; j < n; j++) {
      const x = a + (b - a) * j / n;
      caja(x - 0.012, x + 0.012, 0.1, 2.12, 1.02, 1.045, 'metal', 0x2c343c);
    }
  }
  // right side, ground floor
  caja(13.7, 13.78, 0, 2.15, 4.6, 6.0, 'metal', AZUL);
  ventana('der', 4.75, 5.85, 0.9, 2.0, 13.78, {vidrio: OSC, marco: AZUL, nx: 2});
  ventana('der', 8.0, 10.0, 1.1, 2.0, 13.7, {vidrio: OSC, marco: NEGRO, nx: 3});
  ventana('der', 12.0, 14.0, 1.1, 2.0, 13.7, {vidrio: OSC, marco: NEGRO, nx: 3});
  // back, ground floor
  ventana('fondo', 2.0, 4.6, 0.9, 2.0, 17.3, {vidrio: OSC, marco: BLANCO, nx: 3});
  ventana('fondo', 8.6, 11.2, 0.9, 2.0, 17.3, {vidrio: OSC, marco: BLANCO, nx: 3});

  // ---------- BRICK BANDS ----------
  for (let k = 0; k < 5; k++) {
    const y = base + k * paso;
    const t = k === 4 ? y + 1.0 : y + hb;
    caja(XS, 14.2, y, t, 0, 17.5, 'ladrillo', LAD);
    // the lowest band runs straight across; the upper ones step back at the left
    caja(0, XS, y, t, k === 0 ? 0 : ZL, 17.5, 'ladrillo', LAD);
    if (k < 4) {
      // dark weathered coping
      caja(XS, 14.2, t, t + 0.04, 0, 0.25, 'concreto', 0x5b4438);
      caja(0, XS, t, t + 0.04, k === 0 ? 0 : ZL, 1.15, 'concreto', 0x5b4438);
    }
  }

  // ---------- WINDOW STOREYS ----------
  // [x0, x1, glass, nx]
  const filas = [
    [[3.1, 4.0, OSC, 1], [4.0, 7.2, OSC, 2], [7.3, 10.3, CORT, 2], [10.4, 12.65, CORT, 2]],
    [[3.1, 5.5, CORT, 1], [5.5, 6.45, OSC, 1], [6.6, 8.9, CORT, 1], [8.9, 9.95, OSC, 1], [10.1, 13.93, CORT, 2]],
    [[3.1, 6.0, CLARO, 2], [6.0, 6.5, OSC, 1], [6.6, 9.6, MEDIO, 1], [9.6, 10.05, OSC, 1], [10.15, 13.93, CLARO, 2]],
    [[3.1, 6.4, MEDIO, 2], [6.5, 10.0, CLARO, 2], [10.1, 13.93, CLARO, 2]]
  ];
  for (let k = 0; k < 4; k++) {
    const y0 = base + k * paso + hb, y1 = base + (k + 1) * paso;
    // cores
    if (k === 0) {
      caja(XS, 12.7, y0, y1, 0.25, 1.6, 'liso', BLANCO);
      caja(XS, 13.95, y0, y1, 1.6, 17.3, 'ladrillo', LAD);
      // open corner: a slim post and the glazed door behind it
      caja(13.85, 13.97, y0, y1, 0.2, 0.32, 'metal', BLANCO);
      ventana('frente', 12.85, 13.75, y0 + 0.04, y1 - 0.1, 1.6, {vidrio: OSC, marco: BLANCO});
    } else {
      caja(XS, 13.95, y0, y1, 0.25, 17.3, 'liso', BLANCO);
    }
    caja(0, XS, y0, y1, 1.15, 17.3, 'ladrillo', LAD);

    // dark shadow line below each upper band
    caja(XS, k === 0 ? 12.7 : 14.02, y1 - 0.09, y1, 0.1, 0.25, 'metal', NEGRO);
    caja(0, XS, y1 - 0.09, y1, 1.0, 1.15, 'metal', NEGRO);

    // main front glazing
    const f = filas[k];
    for (let i = 0; i < f.length; i++) {
      const w = f[i];
      ventana('frente', w[0], w[1], y0 + 0.04, y1 - 0.09, 0.25,
        {vidrio: w[2], marco: BLANCO, nx: w[3], grosor: 0.06});
    }
    // recessed left glazing
    ventana('frente', 0.45, 1.8, y0 + 0.04, y1 - 0.09, 1.15,
      {vidrio: k === 1 || k === 0 ? CORT : OSC, marco: BLANCO, nx: 2});
    ventana('frente', 1.8, 2.95, y0 + 0.04, y1 - 0.09, 1.15,
      {vidrio: k === 0 ? CORT : MEDIO, marco: BLANCO});

    // right side: corner glazing returning, then brick with windows
    if (k > 0) {
      ventana('der', 0.27, 3.2, y0 + 0.04, y1 - 0.09, 13.95, {vidrio: CLARO, marco: BLANCO, nx: 2});
      caja(13.95, 14.02, y1 - 0.09, y1, 0.25, 3.3, 'metal', NEGRO);
    } else {
      ventana('der', 1.8, 3.2, y0 + 0.04, y1 - 0.09, 13.95, {vidrio: CORT, marco: BLANCO});
    }
    caja(13.95, 14.12, y0, y1, 3.3, 17.3, 'ladrillo', LAD);
    ventana('der', 5.0, 7.2, y0 + 0.05, y1 - 0.08, 14.12, {vidrio: CORT, marco: BLANCO, nx: 2});
    ventana('der', 8.8, 9.8, y0 + 0.35, y1 - 0.08, 14.12, {vidrio: OSC, marco: BLANCO});
    ventana('der', 11.4, 13.6, y0 + 0.05, y1 - 0.08, 14.12, {vidrio: CLARO, marco: BLANCO, nx: 2});

    // back
    caja(XS, 13.95, y0, y1, 17.3, 17.4, 'ladrillo', LAD);
    ventana('fondo', 0.7, 2.7, y0 + 0.05, y1 - 0.08, 17.3, {vidrio: OSC, marco: BLANCO, nx: 2});
    ventana('fondo', 4.0, 6.6, y0 + 0.05, y1 - 0.08, 17.4, {vidrio: CORT, marco: BLANCO, nx: 3});
    ventana('fondo', 7.8, 8.7, y0 + 0.4, y1 - 0.08, 17.4, {vidrio: OSC, marco: BLANCO});
    ventana('fondo', 10.0, 12.8, y0 + 0.05, y1 - 0.08, 17.4, {vidrio: CLARO, marco: BLANCO, nx: 3});
  }

  // left party wall, blank, closing the band recesses
  for (let k = 0; k < 4; k++) {
    const y0 = base + k * paso + hb;
    pano('izq', 1.15, 17.3, y0, y0 + paso - hb, 0, 'ladrillo', LAD2);
  }
  // downpipe in the joint with the neighbour
  caja(0.02, 0.12, base + hb, 15.3, 0.8, 0.9, 'metal', 0x4a3f3a);

  // ---------- TERRACE AND PARAPET ----------
  const yt = base + 4 * paso + 1.0, yp = yt + 0.55; // 14.9 / 15.45
  techo(0.2, 14.0, 1.2, 17.3, yt + 0.01, 'concreto', 0x8f8a83);
  caja(XS, 14.2, yt, yp, 0, 0.2, 'ladrillo', LAD);
  caja(XS, XS + 0.2, yt, yp, 0.2, ZL, 'ladrillo', LAD);
  caja(0, XS + 0.2, yt, yp, ZL, ZL + 0.2, 'ladrillo', LAD);
  caja(14.0, 14.2, yt, yp, 0.2, 17.3, 'ladrillo', LAD);
  caja(0, 14.2, yt, yp, 17.3, 17.5, 'ladrillo', LAD);
  caja(0, 0.2, yt, yp, ZL + 0.2, 17.3, 'ladrillo', LAD);
  caja(XS, 14.2, yp, yp + 0.05, 0, 0.22, 'concreto', 0x5b4438);
  caja(13.98, 14.2, yp, yp + 0.05, 0.22, 17.5, 'concreto', 0x5b4438);
  caja(0, XS, yp, yp + 0.05, ZL, ZL + 0.22, 'concreto', 0x5b4438);

  // ---------- SET-BACK PENTHOUSE ----------
  const px = 11.7, pz0 = 2.2, pz1 = 15.6, pt = 16.55;
  caja(0.2, px, yt, pt, pz0, pz1, 'liso', 0xc3c5c3);
  const ap = [[0.5, 2.9, MEDIO], [3.2, 5.9, CLARO], [7.0, 9.1, CLARO], [9.1, 11.5, MEDIO]];
  for (let i = 0; i < ap.length; i++) {
    ventana('frente', ap[i][0], ap[i][1], yt + 0.1, pt - 0.08, pz0, {vidrio: ap[i][2], marco: BLANCO, nx: 2});
  }
  caja(6.0, 6.9, yt, pt, pz0 - 0.1, pz0, 'ladrillo', LAD);
  ventana('der', 2.5, 5.3, yt + 0.1, pt - 0.08, px, {vidrio: CLARO, marco: BLANCO, nx: 2});
  ventana('der', 7.0, 9.4, yt + 0.1, pt - 0.08, px, {vidrio: MEDIO, marco: BLANCO, nx: 2});
  ventana('der', 11.4, 13.8, yt + 0.1, pt - 0.08, px, {vidrio: CLARO, marco: BLANCO, nx: 2});
  ventana('fondo', 1.5, 4.5, yt + 0.4, pt - 0.08, pz1, {vidrio: MEDIO, marco: BLANCO, nx: 3});
  ventana('fondo', 7.0, 10.0, yt + 0.4, pt - 0.08, pz1, {vidrio: MEDIO, marco: BLANCO, nx: 3});
  // pale metal fascia with thin dark edge
  caja(0, px + 0.35, pt, 17.15, pz0 - 0.45, pz1 + 0.3, 'liso', GRIS);
  caja(0, px + 0.4, 17.15, 17.22, pz0 - 0.5, pz1 + 0.35, 'metal', 0x596066);
  techo(0.15, px + 0.2, pz0 - 0.3, pz1 + 0.15, 17.23, 'concreto', 0x85837f);

  // chimney
  caja(6.2, 6.6, 17.2, 17.85, 3.6, 4.0, 'ladrillo', LAD2);
  caja(6.12, 6.68, 17.85, 17.95, 3.52, 4.08, 'concreto', 0x55504c);
  // stair / tank box towards the back
  caja(3.6, 6.8, 17.2, 18.2, 10.2, 13.2, 'ladrillo', LAD);
  caja(3.5, 6.9, 18.2, 18.3, 10.1, 13.3, 'concreto', 0x8f8a83);
  // TV aerial
  caja(3.0, 3.05, 17.2, 18.9, 3.6, 3.65, 'metal', 0x6d7275);
  caja(2.3, 3.8, 18.7, 18.73, 3.61, 3.64, 'metal', 0x6d7275);
  for (let i = 0; i < 6; i++) {
    const x = 2.35 + i * 0.27;
    caja(x, x + 0.02, 18.7, 18.73, 3.35, 3.9, 'metal', 0x6d7275);
  }
  // small post at the terrace corner
  caja(13.95, 13.99, yt, 16.2, 0.25, 0.29, 'metal', 0x55595c);
}
