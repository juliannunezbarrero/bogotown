export const medidas = { ancho: 16.3, fondo: 29.9, alto: 15.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb06a45, BANDA = 0xa7623f, BAJO = 0xa85f3c, OSC = 0x7d4a33;
  const MARCO = 0x2b2725, V1 = 0x39434a, V2 = 0x98a09f, V3 = 0x5b666b;
  const VERDE = 0x5d6b35, SECO = 0x86623c;
  const X0 = 0.7, X1 = 16.0, XN = 13.3, ZN = 15, ZF = 29.4, ZB = 5.5, XR = 2.0;

  // ---- Main volumes ----
  // ground floor, slightly recessed under the upper storeys
  caja(1.0, 15.8, 0, 3.5, 0.35, ZN, 'liso', BAJO);
  caja(1.0, XN - 0.2, 0, 3.5, ZN, ZF - 0.1, 'liso', BAJO);
  // upper storeys: front block and rear wing set back behind the balconies
  caja(X0, X1, 3.4, 12.4, 0, ZB, 'liso', MURO);
  caja(XR, X1, 3.4, 12.4, ZB, ZN, 'liso', MURO);
  caja(XR, XN, 3.4, 12.4, ZN, ZF, 'liso', MURO);
  // projecting top band
  caja(0, 16.3, 12.3, 13.75, -0.5, ZN + 0.3, 'liso', BANDA);
  caja(0, XN + 0.3, 12.3, 13.75, ZN + 0.3, 29.9, 'liso', BANDA);
  techo(0.5, 15.8, 0, ZN, 13.77, 'concreto', 0x8d8074);
  techo(0.5, XN, ZN, 29.4, 13.77, 'concreto', 0x8d8074);

  // ---- Window with an upper transom ----
  function vent(cara, a0, a1, y0, y1, p, vidrio, nx) {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: vidrio, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: nx, ny: 1});
    const t = y0 + (y1 - y0) * 0.74;
    if (cara === 'frente') caja(a0, a1, t, t + 0.06, p - 0.06, p + 0.02, 'metal', MARCO);
    else if (cara === 'fondo') caja(a0, a1, t, t + 0.06, p - 0.02, p + 0.06, 'metal', MARCO);
    else if (cara === 'izq') caja(p - 0.06, p + 0.02, t, t + 0.06, a0, a1, 'metal', MARCO);
    else caja(p - 0.02, p + 0.06, t, t + 0.06, a0, a1, 'metal', MARCO);
  }

  // ---- Main facade: 4 columns by 4 storeys ----
  const cols = [[2.0, 4.5, 2], [5.0, 8.0, 3], [8.65, 10.95, 2], [11.7, 15.3, 3]];
  const pisos = [[4.65, 6.45], [7.55, 9.25], [10.4, 12.05]];
  const tonos = [[V2, V3, V3, V2], [V2, V1, V2, V2], [V1, V1, V1, V3]];
  for (let f = 0; f < 3; f++) {
    for (let c = 0; c < 4; c++) {
      vent('frente', cols[c][0], cols[c][1], pisos[f][0], pisos[f][1], 0, tonos[f][c], cols[c][2]);
      caja(cols[c][0] - 0.05, cols[c][1] + 0.05, pisos[f][0] - 0.1, pisos[f][0], -0.08, 0.02, 'liso', OSC);
    }
  }
  const bajos = [[1.8, 4.7, 4], [5.0, 8.3, 5], [8.6, 11.3, 4], [11.6, 15.4, 5]];
  for (let c = 0; c < 4; c++) {
    vent('frente', bajos[c][0], bajos[c][1], 1.5, 3.3, 0.35, c === 3 ? V3 : V1, bajos[c][2]);
  }

  // ---- Left side: corner wall with one narrow window per floor ----
  for (let f = 0; f < 3; f++) vent('izq', 2.3, 3.6, pisos[f][0], pisos[f][1], X0, f === 0 ? V3 : V1, 1);
  vent('izq', 2.2, 3.7, 1.3, 3.2, 1.0, V1, 2);
  vent('izq', 5.6, 8.8, 1.3, 3.2, 1.0, V1, 4);
  vent('izq', 10, 12.6, 1.3, 3.2, 1.0, V1, 3);
  vent('izq', 16.2, 19.6, 1.3, 3.2, 1.0, V1, 4);
  vent('izq', 21.8, 25.6, 1.3, 3.2, 1.0, V1, 4);
  // secondary door on the left side
  ventana('izq', 13.6, 14.9, 0, 2.5, 1.0, {vidrio: V1, marco: MARCO, nx: 2, ny: 1});

  // long balconies with solid parapets and recessed glazing
  const base = [3.4, 6.4, 9.3];
  const tramos = [[ZB, 12.5], [15.5, 21.6], [22.0, 29.0]];
  caja(X0, XR, 3.4, 12.4, 12.5, 15.5, 'liso', MURO);
  caja(X0, XR, 3.4, 12.4, 21.6, 22.0, 'liso', MURO);
  caja(X0, XR, 3.4, 12.4, 29.0, ZF, 'liso', MURO);
  for (let f = 0; f < 3; f++) {
    vent('izq', 13.0, 15.0, pisos[f][0], pisos[f][1], X0, V1, 2);
    for (let t = 0; t < 3; t++) {
      const a = tramos[t][0], b = tramos[t][1];
      caja(X0, XR, base[f], base[f] + 0.22, a, b, 'liso', MURO);
      caja(X0, X0 + 0.18, base[f], base[f] + 1.2, a, b, 'liso', BANDA);
      const m = (a + b) / 2;
      ventana('izq', a + 0.4, m - 0.2, base[f] + 0.25, base[f] + 2.6, XR, {vidrio: V1, marco: MARCO, nx: 2, ny: 1});
      ventana('izq', m + 0.2, b - 0.4, base[f] + 0.25, base[f] + 2.6, XR, {vidrio: V3, marco: MARCO, nx: 2, ny: 1});
      // balcony planting
      if ((f + t) % 2 === 0) {
        caja(X0 - 0.12, X0 + 0.3, base[f] + 1.0, base[f] + 1.4, a + 0.8, a + 2.8, 'liso', VERDE);
      }
    }
  }

  // ---- Right side: windows, AC units and the main entrance ----
  for (let f = 0; f < 3; f++) {
    vent('der', 2.2, 3.6, pisos[f][0], pisos[f][1], X1, V1, 1);
    vent('der', 6.0, 8.0, pisos[f][0], pisos[f][1], X1, V3, 2);
    vent('der', 10.6, 12.8, pisos[f][0], pisos[f][1], X1, V1, 2);
    caja(X1 - 0.02, X1 + 0.28, pisos[f][0], pisos[f][0] + 0.55, 4.4, 5.2, 'metal', 0xb9b6ae);
    vent('der', 17, 19.4, pisos[f][0], pisos[f][1], XN, V1, 2);
    vent('der', 21.4, 23.8, pisos[f][0], pisos[f][1], XN, V3, 2);
    vent('der', 25.8, 28, pisos[f][0], pisos[f][1], XN, V1, 2);
    // wall of the rear-right setback
    ventana('fondo', 14.0, 15.3, pisos[f][0], pisos[f][1], ZN, {vidrio: V1, marco: MARCO, nx: 1, ny: 1});
  }
  vent('der', 2.2, 4.4, 1.5, 3.2, 15.8, V1, 2);
  caja(15.7, 16.3, 0, 0.3, 7.2, 10.4, 'concreto', 0x7b6a5e);
  caja(15.7, 16.05, 0.3, 0.6, 7.4, 10.2, 'concreto', 0x7b6a5e);
  ventana('der', 7.7, 9.9, 0.6, 2.85, 15.8, {vidrio: 0x2a2522, marco: 0x3a2a20, grosor: 0.1, nx: 2, ny: 1});
  caja(15.7, 16.3, 2.95, 3.2, 7.2, 10.4, 'liso', OSC);
  vent('der', 17, 19.4, 1.5, 3.2, XN - 0.2, V1, 2);
  vent('der', 21.4, 23.8, 1.5, 3.2, XN - 0.2, V1, 2);

  // ---- Back ----
  const atras = [[2.8, 5.2], [6.2, 8.8], [10, 12.4]];
  for (let c = 0; c < 3; c++) {
    for (let f = 0; f < 3; f++) {
      vent('fondo', atras[c][0], atras[c][1], pisos[f][0], pisos[f][1], ZF, (c + f) % 2 ? V3 : V1, 2);
    }
    vent('fondo', atras[c][0], atras[c][1], 1.5, 3.2, ZF - 0.1, V1, 2);
  }

  // ---- Top band: joints, rain stains, coping and roof planters ----
  const manchas = [1.7, 3.1, 4.9, 6.4, 7.7, 8.1, 9.8, 11.5, 13.2, 14.8];
  for (let i = 0; i < manchas.length; i++) {
    const h = 0.55 + (i * 7 % 5) * 0.14;
    pano('frente', manchas[i], manchas[i] + 0.09, 13.7 - h, 13.7, -0.51, 'liso', OSC);
  }
  for (let i = 0; i < 12; i++) {
    const h = 0.5 + (i * 3 % 5) * 0.14;
    pano('izq', 1 + i * 2.35, 1.09 + i * 2.35, 13.7 - h, 13.7, -0.01, 'liso', OSC);
  }
  caja(0, 16.3, 13.7, 13.88, -0.5, -0.2, 'liso', 0xb87955);
  caja(0, 0.3, 13.7, 13.88, -0.2, 29.9, 'liso', 0xb87955);
  caja(16.0, 16.3, 13.7, 13.88, -0.2, ZN + 0.3, 'liso', 0xb87955);
  caja(XN, XN + 0.3, 13.7, 13.88, ZN, 29.9, 'liso', 0xb87955);
  caja(0.3, XN, 13.7, 13.88, 29.6, 29.9, 'liso', 0xb87955);
  for (let i = 0; i < 26; i++) {
    const h = 0.2 + (i * 5 % 7) * 0.04;
    const x = 0.35 + i * 0.6;
    caja(x, x + 0.5, 13.7, 13.85 + h, -0.3 + (i % 3) * 0.06, 0.3, 'liso', i % 3 === 0 ? SECO : VERDE);
  }
  for (let i = 0; i < 36; i++) {
    const h = 0.22 + (i * 5 % 8) * 0.07;
    const z = 0.4 + i * 0.8;
    caja(0.1 + (i % 3) * 0.06, 0.75, 13.7, 13.85 + h, z, z + 0.68, 'liso', i % 4 === 0 ? SECO : VERDE);
  }

  // ---- Set-back rooftop volume, chimneys and tanks ----
  caja(3.0, 15.0, 13.7, 14.75, 2.2, 13.5, 'liso', 0x9c6044);
  caja(2.85, 15.15, 14.7, 14.85, 2.05, 13.65, 'liso', OSC);
  caja(3.4, 11.8, 13.7, 14.7, 16.5, 26, 'liso', 0x9c6044);
  caja(3.25, 11.95, 14.65, 14.8, 16.35, 26.15, 'liso', OSC);
  for (let i = 0; i < 3; i++) {
    ventana('izq', 3.4 + i * 3.4, 5.6 + i * 3.4, 13.95, 14.6, 3.0, {vidrio: V1, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 17.2 + i * 3, 19.2 + i * 3, 13.95, 14.55, 3.4, {vidrio: V1, marco: MARCO, nx: 2, ny: 1});
  }
  caja(7.4, 9.6, 14.8, 15.25, 4, 6, 'concreto', 0x77706a);
  caja(3.6, 4.4, 14.8, 15.4, 9, 9.8, 'liso', BANDA);
  caja(3.5, 4.5, 15.38, 15.5, 8.9, 9.9, 'concreto', 0x5a504a);
  caja(4.4, 5.2, 14.75, 15.35, 20, 20.8, 'liso', BANDA);
  caja(4.3, 5.3, 15.33, 15.45, 19.9, 20.9, 'concreto', 0x5a504a);
}
