export const medidas = { ancho: 52, fondo: 16.2, alto: 32 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x9b8f78, CLARO = 0xb3ab99, CLARO2 = 0xa9a08c, JUNTA = 0x7f745f;
  const LAD = 0xa75a42, MARCO = 0xc6d3d9, VID = 0x4f5d68, VID2 = 0x8fa6b3, OSC = 0x3b3831;
  const N = 12, P = 2.42, H = 30.5, R = 29.9;
  const X0 = 0.03, X1 = 51.97, Z1 = 9.6, Z2 = 16.15;
  const T = 3.7, G = 4.2;

  // ---------- Massing ----------
  caja(X0, T, 0, R, 0, Z1, 'concreto', CON);             // blank tower at the left
  caja(T, G, 0, R - 0.3, 1.6, Z1, 'concreto', OSC);      // dark recessed joint
  caja(G, X1, 0, R, 0, 3.8, 'concreto', CON);
  caja(G, 50.7, 0, R, 3.8, 5.8, 'concreto', CON);        // notch on the right side
  caja(G, X1, 0, R, 5.8, Z1, 'concreto', CON);
  caja(X0, 9.7, 0, R, Z1, Z2, 'concreto', CON);          // rear wing

  // ---------- Parapets and roof ----------
  const e = 0.2;
  const par = (a, b, c, d) => caja(a, b, R, H, c, d, 'concreto', CON);
  par(X0, T, 0, e);
  par(G, X1, 0, e);
  par(X0, X0 + e, e, Z2 - e);
  par(X0, 9.7, Z2 - e, Z2);
  par(9.7 - e, 9.7, Z1, Z2 - e);
  par(9.7, X1, Z1 - e, Z1);
  par(X1 - e, X1, e, 3.8);
  par(50.7 - e, 50.7, 3.8, 5.8);
  par(X1 - e, X1, 5.8, Z1 - e);
  par(T - e, T, e, 1.6);
  par(G, G + e, e, 1.6);
  techo(X0 + e, T - e, e, 1.6, R + 0.02, 'concreto', 0x77736a);
  techo(G + e, 50.5, e, Z1 - e, R + 0.02, 'concreto', 0x77736a);
  techo(X0 + e, 9.5, Z1 - e, Z2 - e, R + 0.02, 'concreto', 0x77736a);
  // brick box on the roof
  caja(22.4, 25.2, R, 31.88, 1, 4.2, 'ladrillo', LAD);
  caja(22.3, 25.3, 31.88, 32, 0.9, 4.3, 'concreto', CON);

  // ---------- Window columns (measured rhythm) ----------
  const crudo = [5.7, 7.75, 10.25, 12.45, 14.95, 17.0, 19.65, 21.75, 24.25, 26.45, 28.95,
    31.0, 33.65, 35.75, 38.3, 40.5, 43.05, 45.15, 47.6, 50.2, 52.3];
  const cols = crudo.map(v => G + (v - G) * 0.9637);
  const hojaDer = [1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 0];
  const W = 0.57, SILL = 0.8, DINTEL = 2.25;

  for (let f = 0; f < N; f++) {
    const y0 = f * P + SILL, y1 = f * P + DINTEL;
    for (let i = 0; i < cols.length; i++) {
      const c = cols[i];
      ventana('frente', c - W, c + W, y0, y1, 0, { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.06 });
      // light sliding leaf on one side
      const a = hojaDer[i] ? c + 0.04 : c - W + 0.05;
      const b = hojaDer[i] ? c + W - 0.05 : c - 0.04;
      pano('frente', a, b, y0 + 0.05, y1 - 0.05, -0.045, 'metal', MARCO);
      pano('frente', a + 0.07, b - 0.07, y0 + 0.12, y1 - 0.12, -0.056, 'vidrio', VID2);
    }
  }

  // ---------- Brick bands and frames ----------
  const mid = i => (cols[i] + cols[i + 1]) / 2;
  const B = [mid(0), mid(4), mid(6), mid(10), mid(12), mid(16), mid(19)];
  const bw = 0.35, bz = -0.08;
  const arcoBajo = 10 * P + DINTEL + 0.1, arcoAlto = 11 * P + SILL - 0.08;
  for (let i = 0; i < B.length; i++) {
    const top = (i === 2 || i === 3) ? arcoAlto : H;
    caja(B[i] - bw, B[i] + bw, 0, top, bz, 0, 'ladrillo', LAD);
  }
  const dintelTop = 11 * P + DINTEL + 0.12;
  caja(B[0] + bw, B[1] - bw, dintelTop, H, bz, 0, 'ladrillo', LAD);
  caja(B[2] + bw, B[3] - bw, arcoBajo, arcoAlto, bz, 0, 'ladrillo', LAD);
  caja(B[4] + bw, B[5] - bw, dintelTop, H, bz, 0, 'ladrillo', LAD);

  // ---------- Slab joints ----------
  for (let f = 1; f <= N; f++) {
    const y = f * P;
    pano('frente', X0, T, y - 0.04, y + 0.04, -0.012, 'concreto', JUNTA);
    pano('frente', G, X1, y - 0.04, y + 0.04, -0.012, 'concreto', JUNTA);
    pano('izq', 0, Z2, y - 0.04, y + 0.04, 0.012, 'concreto', JUNTA);
    pano('der', 0, 3.8, y - 0.04, y + 0.04, 51.988, 'concreto', JUNTA);
    pano('der', 5.8, Z1, y - 0.04, y + 0.04, 51.988, 'concreto', JUNTA);
    pano('fondo', 9.7, X1, y - 0.04, y + 0.04, Z1 + 0.012, 'concreto', JUNTA);
    pano('fondo', X0, 9.7, y - 0.04, y + 0.04, Z2 + 0.012, 'concreto', JUNTA);
  }

  // ---------- Pale patched strips of the raw concrete ----------
  const huecos = [1, 2, 3, 5, 7, 8, 9, 11, 13, 14, 15, 17, 18];
  for (let f = 0; f < N; f++) {
    const y = f * P;
    for (let k = 0; k < huecos.length; k++) {
      const m = mid(huecos[k]);
      for (let s = 0; s < 2; s++) {
        const v = (f * 7 + k * 5 + s * 3) % 5;
        const c = m + (s ? 0.22 : -0.22);
        const w = 0.11 + v * 0.012;
        pano('frente', c - w, c + w, y + 0.4 + v * 0.07, y + 1.75 + ((v * 3) % 5) * 0.08, -0.008,
          'concreto', v % 2 ? CLARO : CLARO2);
      }
    }
    // blank tower: five strips per storey
    for (let k = 0; k < 5; k++) {
      const v = (f * 3 + k * 7) % 5;
      const c = 0.6 + k * 0.63;
      pano('frente', c - 0.2, c + 0.2, y + 0.5 + v * 0.05, y + 1.8 + ((v * 2) % 5) * 0.06, -0.008,
        'concreto', v % 2 ? CLARO : CLARO2);
    }
    // blank side walls
    for (let k = 0; k < 7; k++) {
      const v = (f * 3 + k * 4) % 5;
      const c = 1.3 + k * 2.25;
      pano('izq', c - 0.45, c + 0.45, y + 0.5 + v * 0.05, y + 1.85 + v * 0.05, 0.018,
        'concreto', v % 2 ? CLARO : CLARO2);
    }
    for (let k = 0; k < 4; k++) {
      const v = (f * 2 + k * 3) % 5;
      const c = [1, 2.6, 6.8, 8.5][k];
      pano('der', c - 0.35, c + 0.35, y + 0.5 + v * 0.05, y + 1.85 + v * 0.05, 51.982,
        'concreto', v % 2 ? CLARO : CLARO2);
    }
  }

  // ---------- Rear windows (inferred, same rhythm, simplified) ----------
  const simple = (cara, c, y0, y1, p) => {
    pano(cara, c - W, c + W, y0, y1, p + 0.02, 'metal', MARCO);
    pano(cara, c - W + 0.06, c - 0.03, y0 + 0.06, y1 - 0.06, p + 0.035, 'vidrio', VID);
    pano(cara, c + 0.03, c + W - 0.06, y0 + 0.06, y1 - 0.06, p + 0.035, 'vidrio', VID2);
  };
  for (let f = 0; f < N; f++) {
    const y0 = f * P + SILL, y1 = f * P + DINTEL;
    for (let i = 0; i < cols.length; i++) {
      if (cols[i] > 10.6) simple('fondo', cols[i], y0, y1, Z1);
    }
    simple('fondo', 1.8, y0, y1, Z2);
    simple('fondo', 4.85, y0, y1, Z2);
    simple('fondo', 7.9, y0, y1, Z2);
    simple('der', 11.6, y0, y1, 9.7);
    simple('der', 14.2, y0, y1, 9.7);
  }
}
