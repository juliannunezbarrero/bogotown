export const medidas = { ancho: 45.1, fondo: 8.6, alto: 15.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c6a4c, LAD2 = 0x875840, CON = 0xa59d8e, OSC = 0x2b2724;
  const VID = 0x46525a, TEJA = 0x7d4c3a, LOSA = 0x8b8178;
  const F = 8.45, M = 9.02, N = 5;
  const yBase = 5.6, yDintel = 11.5, yCuerpo = 13.3, yIzq = 13.6, yPico = 15.3, yBajo = 12.8;

  for (let i = 0; i < N; i++) {
    const o = i * M;
    const ultimo = i === N - 1;
    const x0 = i === 0 ? 0.1 : o;
    const b0 = o + 0.55, b1 = o + 3.6, xs = o + 6.02;
    const x1 = ultimo ? 45.0 : o + M;

    // Tall volume, with a recessed window bay
    caja(x0, xs, 0, yBase, 0, F, 'ladrillo', LAD);
    caja(x0, b0, yBase, yDintel, 0, F, 'ladrillo', LAD);
    caja(b1, xs, yBase, yDintel, 0, F, 'ladrillo', LAD);
    caja(b0, b1, yBase, yDintel, 1.0, F, 'ladrillo', LAD2);
    caja(x0, xs, yDintel, yCuerpo, 0, F, 'ladrillo', LAD);

    // Sloping top, rising to the right
    cuad([x0, yCuerpo, 0], [xs, yCuerpo, 0], [xs, yPico, 0], [x0, yIzq, 0], 'ladrillo', LAD);
    cuad([x0, yCuerpo, F], [xs, yCuerpo, F], [xs, yPico, F], [x0, yIzq, F], 'ladrillo', LAD);
    pano('izq', 0, F, yCuerpo, yIzq, x0, 'ladrillo', LAD);
    pano('der', 0, F, yCuerpo, yPico, xs, 'ladrillo', LAD2);
    cuad([x0, yIzq, 0], [xs, yPico, 0], [xs, yPico, F], [x0, yIzq, F], 'ladrillo', TEJA);
    caja(xs - 0.12, xs + 0.1, yPico - 0.15, yPico + 0.06, 0, F, 'metal', OSC);
    ventana('der', 0.8, F - 0.8, 13.15, 14.95, xs, {vidrio: 0x30383d, marco: OSC, nx: 5});

    // Lower volume to the right
    if (!ultimo) {
      caja(xs, x1, 0, yBajo, 0, F, 'ladrillo', LAD);
      techo(xs, x1, 0, F, yBajo + 0.01, 'concreto', LOSA);
    } else {
      caja(xs, x1, 0, 10.0, 0, F, 'ladrillo', LAD);
      caja(xs, 43.9, 10.0, 11.6, 0, F, 'ladrillo', LAD);
      caja(xs, 44.6, 11.6, yBajo, 0, F, 'ladrillo', LAD);
      caja(43.9, 44.6, 10.0, 11.6, 3.2, F, 'ladrillo', LAD2);
      ventana('der', 0.3, 3.0, 10.1, 11.5, 43.9, {vidrio: VID, marco: OSC, nx: 2});
      baranda('der', 0.05, 3.15, 10.0, 44.85, {alto: 0.7, color: OSC, cada: 0.3});
      techo(xs, 44.6, 0, F, yBajo + 0.01, 'concreto', LOSA);
    }
    const xb = ultimo ? 44.6 : x1;
    caja(xs, xb, yBajo, yBajo + 0.1, 0, 0.25, 'ladrillo', LAD2);
    caja(xs, xb, yBajo, yBajo + 0.1, F - 0.25, F, 'ladrillo', LAD2);

    // Window bay: concrete parapets, strip window, open balcony
    caja(b0, b1, yBase, 7.7, 0.02, 1.0, 'concreto', CON);
    caja(b0, b1, 7.7, 8.55, 0.25, 1.0, 'liso', OSC);
    ventana('frente', b0, b1, 7.7, 8.55, 0.25, {vidrio: VID, marco: OSC, nx: 4});
    caja(b0, b1 - 0.16, 8.65, 10.2, -0.12, 0.12, 'concreto', CON);
    caja(b0, b1, 8.55, 8.7, 0.0, 1.0, 'concreto', 0x8d867a);
    ventana('frente', b0, b1, 8.7, 11.45, 1.0, {vidrio: VID, marco: OSC, nx: 3, ny: 2});
    baranda('frente', b0, b1 - 0.16, 10.2, 0, {alto: 0.25, color: OSC, cada: 0.8});
    caja(b0 + 1.6, b1 - 0.25, 10.1, 10.42, 0.1, 0.45, 'liso', 0x5d7238);

    // Construction joint and downpipe on the blank brick wall
    pano('frente', xs - 0.02, xs + 0.02, 1.0, yBajo, -0.01, 'liso', 0x5e4031);
    pano('frente', xs, x1 - 0.5, yBase + 0.4, yBase + 0.44, -0.01, 'liso', 0x6d4936);
    caja(xs + 0.42, xs + 0.47, 0.3, 12.1, -0.05, 0.02, 'metal', 0xa08a70);
    caja(xs + 0.34, xs + 0.55, 12.0, 12.2, -0.1, 0.02, 'metal', 0x4a3a30);

    // Inferred rear facade
    rejilla(o + 0.4, o + 8.6, 0.3, 12.3, 3, 4, (a0, a1, y0, y1, c, f) => {
      if (f === 0 && c === 1) {
        caja(a0 + 0.6, a1 - 0.6, 0, 2.5, F - 0.02, F + 0.07, 'metal', OSC);
      } else {
        ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.9, y1 - 0.5, F, {vidrio: VID, marco: OSC, nx: 2});
        pano('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.2, y0 + 0.85, F + 0.02, 'concreto', CON);
      }
    });
  }

  // Left end wall: mostly blank, with small windows
  for (let f = 1; f < 4; f++) {
    const y = 0.3 + f * 3;
    ventana('izq', 5.6, 7.2, y + 0.9, y + 2.3, 0.1, {vidrio: VID, marco: OSC, nx: 2});
  }
  // Right end wall
  for (let f = 1; f < 3; f++) {
    const y = 0.3 + f * 3;
    ventana('der', 5.4, 7.0, y + 0.9, y + 2.3, 45.0, {vidrio: VID, marco: OSC, nx: 2});
  }
}
