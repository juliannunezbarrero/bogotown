export const medidas = { ancho: 20.5, fondo: 19.1, alto: 15.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x929daa, GRIS2 = 0x7d8794, AZUL = 0x213c94, AZUL2 = 0x182c70;
  const LAD = 0xa66b4d, LAD2 = 0x87523a, MARCO = 0x2a2725, VID = 0x7f8f98, VID2 = 0xa9b2b3;
  const OSC = 0x25272b, REMATE = 0xa9b0b8, CUB = 0x6f7072;
  const XL = 0.15, XR = 20.25;      // side wall planes
  const NL = 5.0, NR = 15.4;        // side courtyards
  const HR = 14.6, HP = 15.25;      // roof slab, parapet top
  const PISO = 2.6, N = 5;
  const F1 = 7.4, F2 = 11.7;        // inner faces of the front and back bars
  const T = 0.18;

  // Main volumes (H-shaped plan)
  caja(XL, XR, 0, HR, 2.2, F1, 'concreto', GRIS);
  caja(XL, XR, 0, HR, F2, 16.5, 'concreto', GRIS);
  caja(NL, NR, 0, HR, F1, F2, 'liso', AZUL);
  techo(XL + T, XR - T, 2.2, F1 - T, HR + 0.02, 'concreto', CUB);
  techo(XL + T, XR - T, F2 + T, 16.5, HR + 0.02, 'concreto', CUB);
  techo(NL + T, NR - T, F1 - T, F2 + T, HR + 0.03, 'concreto', CUB);

  // Side and courtyard parapets
  for (const [z0, z1] of [[2.2, F1], [F2, 16.5]]) {
    caja(XL, XL + T, HR, HP, z0, z1, 'concreto', GRIS);
    caja(XR - T, XR, HR, HP, z0, z1, 'concreto', GRIS);
  }
  for (const [x0, x1] of [[XL + T, NL], [NR, XR - T]]) {
    caja(x0, x1, HR, HP, F1 - T, F1, 'concreto', GRIS);
    caja(x0, x1, HR, HP, F2, F2 + T, 'concreto', GRIS);
  }
  caja(NL, NL + T, HR, HP, F1, F2, 'liso', AZUL);
  caja(NR - T, NR, HR, HP, F1, F2, 'liso', AZUL);

  // Long facades: front, and an equivalent one at the back
  function fachada(cara, Z) {
    const s = cara === 'frente' ? 1 : -1;
    const C = (x0, x1, y0, y1, d0, d1, m, c) =>
      caja(x0, x1, y0, y1, Math.min(Z(d0), Z(d1)), Math.max(Z(d0), Z(d1)), m, c);
    const P = (x0, x1, y0, y1, d, m, c) => pano(cara, x0, x1, y0, y1, Z(d), m, c);
    const V = (x0, x1, y0, y1, d, o) => ventana(cara, x0, x1, y0, y1, Z(d), o);
    const dS = 2.2, dG = 1.1, dA = 1.3, dB = 0.5;

    // Grey projecting bodies and the blue central recess
    for (const [x0, x1] of [[2.1, 8.1], [12.4, 18.4]]) {
      C(x0, x1, 0, HR, dG, dS, 'concreto', GRIS);
      C(x0, x1, HR, HP, dG, dG + T, 'concreto', GRIS);
    }
    C(2.1, 2.1 + T, HR, HP, dG + T, dS + T, 'concreto', GRIS);
    C(18.4 - T, 18.4, HR, HP, dG + T, dS + T, 'concreto', GRIS);
    C(8.1, 12.4, 0, HR, dA, dS, 'liso', AZUL);
    C(8.1, 12.4, HR, HP - 0.1, dA, dA + T, 'liso', AZUL);
    C(XL + T, 2.1, HR, HP, dS, dS + T, 'concreto', GRIS);
    C(18.4, XR - T, HR, HP, dS, dS + T, 'concreto', GRIS);

    // Metal flashing on the parapets
    C(2.1, 4.1, HP, HP + 0.05, dG, dG + T, 'metal', REMATE);
    C(16.4, 18.4, HP, HP + 0.05, dG, dG + T, 'metal', REMATE);
    C(XL, 2.1, HP, HP + 0.05, dS, dS + T, 'metal', REMATE);
    C(18.4, XR, HP, HP + 0.05, dS, dS + T, 'metal', REMATE);

    // Brick and glass bays
    for (const [x0, x1] of [[4.1, 8.1], [12.4, 16.4]]) {
      P(x0 + 0.1, x1 - 0.1, 0.12, 0.6, dG - 0.015, 'liso', OSC);
      C(x0, x1, 0.7, 1.4, dB, dG, 'ladrillo', LAD);
      P(x0, x1, 0.7, 0.86, dB - 0.012, 'ladrillo', LAD2);
      for (let k = 0; k < N; k++) {
        const y0 = 1.4 + k * PISO, y1 = y0 + 1.87;
        const top = k === N - 1 ? HP : y0 + PISO;
        const vid = k % 2 ? VID : VID2;
        const g = dB + 0.13;
        // Glazed body, recessed slightly behind the brick bands
        C(x0 + 0.1, x1 - 0.1, y0, y1, g, dG, 'liso', MARCO);
        const ym = y0 + 0.62;
        V(x0 + 0.12, x1 - 0.12, ym, y1 - 0.02, g, {vidrio: vid, marco: MARCO, grosor: 0.06, nx: 4});
        V(x0 + 0.12, x1 - 0.12, y0 + 0.02, ym, g, {vidrio: vid, marco: MARCO, grosor: 0.06, nx: 4});
        const za = Math.min(Z(g + 0.03), Z(dG - 0.03)), zb = Math.max(Z(g + 0.03), Z(dG - 0.03));
        ventana('izq', za, zb, y0 + 0.02, y1 - 0.02, x0 + 0.1, {vidrio: vid, marco: MARCO, grosor: 0.05, saliente: 0.04});
        ventana('der', za, zb, y0 + 0.02, y1 - 0.02, x1 - 0.1, {vidrio: vid, marco: MARCO, grosor: 0.05, saliente: 0.04});
        // Brick band above, with its soldier course
        C(x0, x1, y1, top, dB, dG, 'ladrillo', LAD);
        P(x0, x1, y1, y1 + 0.2, dB - 0.012, 'ladrillo', LAD2);
        if (k === N - 1) P(x0, x1, HP - 0.1, HP, dB - 0.012, 'ladrillo', LAD2);
      }
    }

    // Central strip: windows alternating with brick on the blue wall
    const c0 = 8.75, c1 = 11.75;
    for (let k = 0; k < N; k++) {
      const y0 = 1.95 + k * PISO, y1 = y0 + 1.25;
      V(c0, c1, y0, y1, dA, {vidrio: k % 2 ? VID : VID2, marco: MARCO, grosor: 0.07, nx: 4});
      if (k < N - 1) {
        C(c0, c1, y1, y0 + PISO, dA - 0.06, dA, 'ladrillo', LAD);
        P(c0, c1, y0 + PISO - 0.12, y0 + PISO, dA - 0.072, 'ladrillo', LAD2);
      }
    }
    // Dark ventilation grilles at ground level
    for (const [a, b] of [[8.4, 9.75], [10.75, 12.1]]) {
      C(a, b, 0.72, 1.16, dA - 0.1, dA, 'metal', OSC);
      rejilla(a, b, 0.76, 1.12, 5, 1, (u0, u1, v0, v1) => {
        P(u0, u1, v0, v1, dA - 0.112, 'liso', AZUL2);
      }, {margenX: 0.05, margenY: 0.05});
    }
    P(8.2, 12.3, 0.08, 0.42, dA - 0.012, 'liso', OSC);
    // Downpipes in the blue recess
    C(8.2, 8.29, 0, HR, dA - 0.09, dA, 'metal', AZUL2);
    C(12.21, 12.3, 0, HR, dA - 0.09, dA, 'metal', AZUL2);

    // Narrow window strips in the set-back ends
    for (const [a, b] of [[1.3, 2.07], [18.43, 19.2]]) {
      for (let k = 0; k < N; k++) {
        const y0 = 1.75 + k * PISO, y1 = y0 + 1.4;
        V(a, b, y0, y1, dS, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2});
        if (k < N - 1) C(a, b, y1, y0 + PISO, dS - 0.04, dS, 'ladrillo', LAD);
      }
    }

    // Fine construction joints in the grey render
    for (let k = 1; k <= N; k++) {
      const y = 0.75 + k * PISO;
      P(2.1, 4.1, y, y + 0.03, dG - 0.008, 'liso', GRIS2);
      P(16.4, 18.4, y, y + 0.03, dG - 0.008, 'liso', GRIS2);
      P(XL, 1.3, y, y + 0.03, dS - 0.008, 'liso', GRIS2);
      P(19.2, XR, y, y + 0.03, dS - 0.008, 'liso', GRIS2);
    }
    P(2.1, 4.1, 0, 0.3, dG - 0.01, 'concreto', GRIS2);
    P(16.4, 18.4, 0, 0.3, dG - 0.01, 'concreto', GRIS2);
  }
  fachada('frente', d => d);
  fachada('fondo', d => 18.7 - d);

  // Side facades: grey walls with one vertical brick and window strip
  for (const [cara, p, s] of [['izq', XL, -1], ['der', XR, 1]]) {
    for (const [a, b, w0, w1] of [[5.4, 6.6, 2.2, F1], [12.1, 13.3, F2, 16.5]]) {
      const q0 = Math.min(p, p + s * 0.04), q1 = Math.max(p, p + s * 0.04);
      for (let k = 0; k < N; k++) {
        const y0 = 1.65 + k * PISO, y1 = y0 + 1.45;
        const top = k === N - 1 ? HP : y0 + PISO;
        ventana(cara, a, b, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2});
        caja(q0, q1, y1, top, a, b, 'ladrillo', LAD);
      }
      for (let k = 1; k <= N; k++) {
        const y = 0.75 + k * PISO;
        pano(cara, w0, a, y, y + 0.03, p + s * 0.008, 'liso', GRIS2);
        pano(cara, b, w1, y, y + 0.03, p + s * 0.008, 'liso', GRIS2);
      }
      const t0 = s > 0 ? p - T : p;
      caja(t0, t0 + T, HP, HP + 0.05, w0 + T, w1 - T, 'metal', REMATE);
    }
  }

  // Blue side courtyards
  for (const [cara, p, s] of [['izq', NL, -1], ['der', NR, 1]]) {
    const q0 = Math.min(p, p + s * 0.06), q1 = Math.max(p, p + s * 0.06);
    for (let k = 0; k < N; k++) {
      const y0 = 1.95 + k * PISO, y1 = y0 + 1.25;
      if (k > 0 || s < 0) {
        ventana(cara, 8.3, 10.8, y0, y1, p, {vidrio: VID, marco: MARCO, nx: 3});
      }
      if (k < N - 1) {
        const b0 = k === 0 && s > 0 ? 3.15 : y1;
        caja(q0, q1, b0, y0 + PISO, 8.3, 10.8, 'ladrillo', LAD);
      }
    }
  }
  // Small service windows facing the courtyards
  for (const [a, b] of [[2.2, 3.4], [17.0, 18.2]]) {
    for (let k = 0; k < N; k++) {
      if (k === 0 && a > 10) continue;
      const y0 = 2.0 + k * PISO;
      ventana('fondo', a, b, y0, y0 + 1.1, F1, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('frente', a, b, y0, y0 + 1.1, F2, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }

  // Entrance portico in the right-hand courtyard
  caja(NR, 20.2, 2.65, 3.1, 7.75, 11.35, 'concreto', 0xb4bac0);
  caja(NR, 20.2, 0, 0.12, 7.75, 11.35, 'concreto', 0x8d8a85);
  caja(19.8, 20.1, 0.12, 2.65, 7.85, 8.15, 'concreto', GRIS);
  caja(19.8, 20.1, 0.12, 2.65, 10.95, 11.25, 'concreto', GRIS);
  caja(19.85, 20.05, 0.12, 1.0, 8.15, 8.75, 'ladrillo', LAD);
  caja(19.85, 20.05, 0.12, 1.0, 10.35, 10.95, 'ladrillo', LAD);
  ventana('der', 8.4, 10.7, 0.12, 2.6, NR, {vidrio: 0x4d5a62, marco: MARCO, nx: 3});

  // Discreet roof equipment, hidden behind the parapet
  caja(9.2, 11.2, HR, HR + 0.6, 8.6, 10.4, 'concreto', GRIS2);
  caja(6.4, 7.4, HR, HR + 0.3, 4.4, 5.4, 'metal', 0x9aa0a4);
  caja(13.1, 14.1, HR, HR + 0.3, 4.4, 5.4, 'metal', 0x9aa0a4);
  caja(6.4, 7.4, HR, HR + 0.3, 13.5, 14.5, 'metal', 0x9aa0a4);
  caja(13.1, 14.1, HR, HR + 0.3, 13.5, 14.5, 'metal', 0x9aa0a4);
}
