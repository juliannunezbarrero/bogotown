export const medidas = { ancho: 10.3, fondo: 17.1, alto: 11.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xd2c69c, cremaClaro = 0xdacfaa, cornisa = 0xbfb594, rosa = 0xa8786a;
  const bronce = 0x4a4032, reja = 0x67563f, oscuro = 0x2b2620, negro = 0x34353a;
  const mancha = 0x4a3c37, gris = 0x8b8880, R = 10.3, L = 1.45;

  // ---------- Massing ----------
  caja(L, R, 0, 2.5, 0.75, 2.6, 'liso', oscuro);            // recessed ground floor
  caja(L, R, 2.5, 11.0, 0, 2.6, 'liso', crema);             // front volume
  caja(0.1, R, 0, 11.0, 2.6, 7.2, 'liso', crema);           // middle
  caja(0.15, 5.6, 0, 11.0, 7.2, 11.4, 'liso', crema);       // beside the light well
  caja(0.2, R, 0, 11.0, 11.4, 17.1, 'liso', crema);         // rear volume

  // ---------- Roof ----------
  techo(L, R, 0, 2.6, 11.02, 'concreto', gris);
  techo(0.1, R, 2.6, 7.2, 11.02, 'concreto', gris);
  techo(0.15, 5.6, 7.2, 11.4, 11.02, 'concreto', gris);
  techo(0.2, R, 11.4, 17.1, 11.02, 'concreto', gris);

  // Deep front fascia, with the bitumen-painted stretch above the balconies
  caja(L, 1.9, 10.5, 11.4, -0.65, 0.2, 'concreto', cornisa);
  caja(1.9, 5.15, 10.5, 11.4, -0.9, 0.2, 'concreto', negro);
  caja(5.15, R, 10.5, 11.4, -0.65, 0.2, 'concreto', cornisa);
  caja(1.88, 5.17, 10.46, 10.54, -0.96, -0.85, 'metal', 0xe3e5ea);

  // Remaining parapets
  caja(L, L + 0.18, 10.9, 11.4, 0.2, 2.6, 'concreto', cornisa);
  caja(0.1, L + 0.18, 10.9, 11.5, 2.6, 2.8, 'concreto', cornisa);
  caja(0.1, 0.3, 10.9, 11.65, 2.8, 7.2, 'concreto', mancha);
  caja(0.15, 0.35, 10.9, 11.45, 7.2, 11.4, 'concreto', mancha);
  caja(0.2, 0.4, 10.9, 11.25, 11.4, 17.1, 'concreto', mancha);
  caja(R - 0.18, R, 10.9, 11.4, 0.2, 7.2, 'concreto', cornisa);
  caja(R - 0.18, R, 10.9, 11.3, 11.4, 17.1, 'concreto', cornisa);
  caja(0.4, R - 0.18, 10.9, 11.3, 16.9, 17.1, 'concreto', cornisa);
  caja(5.6, R - 0.18, 10.9, 11.3, 7.02, 7.2, 'concreto', cornisa);
  caja(5.42, 5.6, 10.9, 11.3, 7.2, 11.4, 'concreto', cornisa);
  caja(5.6, R - 0.18, 10.9, 11.3, 11.4, 11.58, 'concreto', cornisa);

  // ---------- Upper storeys, main facade ----------
  const paso = 2.6;
  const cortina1 = [0x8f9298, 0x8b8d8f, 0x4c5355];
  const cortina2 = [0x858891, 0x999b9b, 0x465049];
  for (let i = 0; i < 3; i++) {
    const d = i * paso;
    const y0 = 3.85 + d, y1 = 5.15 + d;

    // Narrow slit window left of the balcony
    ventana('frente', 1.55, 1.82, y0 - 0.2, y1 + 0.02, 0, {vidrio: 0x4b5152, marco: bronce, grosor: 0.04, saliente: 0.04});

    // Two wide windows, each with a narrow side pane
    ventana('frente', 5.2, 7.2, y0, y1, 0, {vidrio: cortina1[i], marco: bronce, grosor: 0.07});
    caja(5.62, 5.68, y0, y1, -0.05, 0.02, 'metal', bronce);
    ventana('frente', 7.5, 9.55, y0, y1, 0, {vidrio: cortina2[i], marco: bronce, grosor: 0.07});
    caja(9.07, 9.13, y0, y1, -0.05, 0.02, 'metal', bronce);
    caja(5.18, 7.22, y0 - 0.06, y0, -0.08, 0.02, 'liso', cremaClaro);
    caja(7.48, 9.57, y0 - 0.06, y0, -0.08, 0.02, 'liso', cremaClaro);

    // Projecting balcony: solid parapet and bronze glazed enclosure
    const b0 = 2.8 + d, b1 = 3.95 + d;
    const b2 = i === 2 ? 10.5 : 5.4 + d;
    caja(1.9, 5.15, b0, b1, -1.0, 0.02, 'liso', cremaClaro);
    caja(1.86, 5.19, b1 - 0.07, b1, -1.04, 0.02, 'liso', 0xe0d7b8);
    caja(2.0, 5.05, b1, b2, -0.82, 0.02, 'liso', 0x3a332b);
    ventana('frente', 2.0, 5.05, b1, b2, -0.82, {vidrio: 0x57504a, marco: bronce, grosor: 0.06, nx: 3, ny: 1});
    ventana('izq', -0.8, -0.02, b1, b2, 2.0, {vidrio: 0x5d574f, marco: bronce, grosor: 0.05, saliente: 0.04});
    ventana('der', -0.8, -0.02, b1, b2, 5.05, {vidrio: 0x6b6356, marco: bronce, grosor: 0.05, saliente: 0.04});
  }

  // ---------- Ground floor: gates under the overhang ----------
  caja(L, 1.62, 0, 2.5, 0.2, 0.8, 'liso', 0x4b4a48);
  caja(9.72, R, 0, 2.5, 0.2, 0.8, 'liso', 0x3f4043);
  caja(4.42, 4.56, 0, 2.5, 0.28, 0.8, 'liso', 0xc9c3b2);
  caja(2.34, 2.44, 0, 2.5, 0.3, 0.8, 'metal', bronce);
  const portones = [[1.62, 2.34], [2.44, 4.42], [4.56, 6.28], [6.28, 8.0], [8.0, 9.72]];
  for (let k = 0; k < portones.length; k++) {
    const a = portones[k][0], b = portones[k][1];
    const c = k === 0 ? 0x453a2e : reja;
    pano('frente', a, b, 0, 2.5, 0.6, 'liso', 0x3a3026);
    caja(a, b, 2.38, 2.5, 0.38, 0.76, 'metal', c);
    caja(a, b, 0.04, 0.16, 0.38, 0.76, 'metal', c);
    caja(a, a + 0.07, 0, 2.5, 0.36, 0.76, 'metal', c);
    caja(b - 0.07, b, 0, 2.5, 0.36, 0.76, 'metal', c);
    const n = Math.round((b - a) / 0.145);
    for (let j = 1; j < n; j++) {
      const x = a + (b - a) * j / n;
      caja(x - 0.034, x + 0.034, 0.1, 2.42, 0.42, 0.5, 'metal', c);
    }
  }
  // Solid lower panels on some gate leaves
  caja(4.7, 5.5, 0.16, 1.0, 0.41, 0.62, 'metal', 0x705d43);
  caja(6.4, 7.0, 0.16, 1.0, 0.41, 0.62, 'metal', 0x705d43);

  // ---------- Left party wall: faded pink with damp stains ----------
  cuad([0.08, 0, 2.62], [0.08, 0, 7.2], [0.08, 11.0, 7.2], [0.08, 11.0, 2.62], 'concreto', rosa);
  cuad([0.13, 0, 7.2], [0.13, 0, 11.4], [0.13, 11.0, 11.4], [0.13, 11.0, 7.2], 'concreto', rosa);
  cuad([0.18, 0, 11.4], [0.18, 0, 17.08], [0.18, 11.0, 17.08], [0.18, 11.0, 11.4], 'concreto', rosa);
  const largos = [1.1, 0.6, 1.7, 0.9, 0.5, 1.4, 2.2, 0.8, 1.2, 0.6, 1.9, 1.0, 2.6, 1.3, 0.7, 1.6, 2.1, 0.9];
  for (let i = 0; i < largos.length; i++) {
    const z0 = 2.7 + i * 0.79, z1 = z0 + 0.79;
    const p = z1 <= 7.2 ? 0.06 : (z1 <= 11.4 ? 0.07 : 0.12);
    const h = largos[i];
    cuad([p, 11.0, z0], [p, 11.0, z1], [p, 11.0 - h * 0.55, z1 - 0.08], [p, 11.0 - h, z0 + 0.25], 'concreto', mancha);
  }

  // ---------- Light well and rear windows (inferred) ----------
  for (let i = 0; i < 4; i++) {
    const y = i === 0 ? 1.0 : 3.85 + (i - 1) * paso;
    const op = {vidrio: 0x6d7475, marco: bronce, nx: 2};
    ventana('fondo', 6.4, 7.8, y, y + 1.2, 7.2, op);
    ventana('frente', 6.4, 7.8, y, y + 1.2, 11.4, op);
    ventana('der', 8.4, 10.2, y, y + 1.2, 5.6, op);
    ventana('fondo', 1.0, 3.0, y, y + 1.3, 17.1, op);
    ventana('fondo', 4.2, 6.2, y, y + 1.3, 17.1, op);
    ventana('fondo', 7.4, 9.4, y, y + 1.3, 17.1, op);
  }
}
