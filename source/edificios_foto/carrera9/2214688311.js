export const medidas = { ancho: 15.9, fondo: 42.6, alto: 15.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8f8b7d, GRIS2 = 0x817e72, LAD = 0xa9583c, LAD2 = 0xb4614a;
  const CREMA = 0xd9d3c5, TEJA = 0xb9bab6, OSC = 0x2b2d2f, VID = 0x46535c, MAR = 0xc9c8c2;
  const H = 2.5, N = 5, B = 13.0;
  const XL = 0.45, XR = 15.45, ZN = 39.1, ZF = 42.4;

  // ---------- Massing ----------
  caja(0.5, 13.2, 0, B, 0, ZN, 'concreto', GRIS);
  caja(13.2, 15.4, 0, B, 2.5, ZN, 'concreto', GRIS2);
  caja(0.5, 6.6, 0, B, ZN, ZF, 'concreto', GRIS);
  caja(9.3, 15.4, 0, B, ZN, ZF, 'concreto', GRIS);
  // brick skins of the long sides
  caja(XL, 0.5, 0, B, 0.04, ZF, 'ladrillo', LAD);
  caja(15.4, XR, 0, B, 2.54, ZF, 'ladrillo', LAD);

  // ---------- Roof: stepped gable running the full depth ----------
  function faldon(x0, y0, x1, y1, z0, z1) {
    cuad([x0, y0, z0], [x1, y1, z0], [x1, y1, z1], [x0, y0, z1], 'metal', TEJA);
    cuad([x0, B, z0], [x1, B, z0], [x1, y1, z0], [x0, y0, z0], 'concreto', GRIS);
    cuad([x0, B, z1], [x1, B, z1], [x1, y1, z1], [x0, y0, z1], 'concreto', GRIS);
    cuad([x0, B, z0], [x0, B, z1], [x0, y0, z1], [x0, y0, z0], 'concreto', GRIS);
    cuad([x1, B, z0], [x1, B, z1], [x1, y1, z1], [x1, y1, z0], 'concreto', GRIS);
  }
  const yA = x => 13.1 + (x - XL) * (1.0 / (7.3 - XL));
  const yB = x => 14.7 + (x - 7.3) * (0.6 / 2.9);
  faldon(XL, yA(XL), 7.3, yA(7.3), 0, ZN);
  faldon(XL, yA(XL), 6.6, yA(6.6), ZN, ZF);
  faldon(7.3, yB(7.3), 10.2, yB(10.2), 0, ZN);
  faldon(9.3, yB(9.3), 10.2, yB(10.2), ZN, ZF);
  faldon(10.2, 15.3, 13.2, 14.3, 0, ZF);
  faldon(13.2, 13.5, XR, 13.1, 2.5, ZF);

  // pale flashing along the front gable
  function remate(x0, y0, x1, y1, z) {
    cuad([x0, y0 - 0.12, z], [x1, y1 - 0.12, z], [x1, y1 + 0.03, z], [x0, y0 + 0.03, z], 'liso', CREMA);
    cuad([x0, y0 + 0.03, z], [x1, y1 + 0.03, z], [x1, y1 + 0.03, z + 0.3], [x0, y0 + 0.03, z + 0.3], 'liso', CREMA);
  }
  remate(XL, yA(XL), 7.3, yA(7.3), -0.04);
  remate(7.3, 14.7, 10.2, 15.3, -0.04);
  remate(10.2, 15.3, 13.2, 14.3, -0.04);
  remate(13.2, 13.5, XR, 13.1, 2.46);
  // eaves / gutters on the long sides
  caja(0.2, 0.52, 12.95, 13.13, 0, ZF, 'liso', CREMA);
  caja(15.38, 15.6, 12.95, 13.13, 2.5, ZF, 'liso', CREMA);
  // dark skylights and roof units by the step
  caja(5.3, 7.3, 13.6, 14.4, 0.5, 2.6, 'metal', 0x3a3c3e);
  caja(5.5, 7.3, 13.6, 14.35, 13.6, 15.6, 'metal', 0x3a3c3e);
  caja(5.5, 7.3, 13.6, 14.35, 26.6, 28.6, 'metal', 0x3a3c3e);

  // ---------- Front (grey gable end) ----------
  const cort = [0x59636a, 0x7d8890, 0x9c2436, 0x39434b, 0x2f8088];
  for (let f = 0; f < N; f++) {
    const y = f * H;
    // single window column
    ventana('frente', 4.4, 5.7, y + 0.85, y + 2.2, 0, {vidrio: cort[f], marco: MAR, nx: 2});
    caja(4.3, 5.8, y + 0.74, y + 0.84, -0.1, 0.02, 'concreto', 0xa5a193);
    // wide window strip with brick parapets
    caja(8.6, 12.9, y, y + 1.05, -0.12, 0.02, 'ladrillo', LAD2);
    caja(8.6, 12.9, y + 1.05, y + 1.11, -0.15, 0.02, 'liso', CREMA);
    ventana('frente', 8.7, 10.7, y + 1.13, y + 2.38, 0, {vidrio: 0x353f45, marco: 0xb8b2a2, nx: 2});
    ventana('frente', 10.8, 12.8, y + 1.13, y + 2.38, 0, {vidrio: 0x353f45, marco: 0xb8b2a2, nx: 2});
    // recessed right section
    ventana('frente', 13.8, 14.9, y + 0.95, y + 2.2, 2.5, {vidrio: VID, marco: MAR, nx: 2});
  }
  // slim piers framing the brick strip
  caja(8.45, 8.6, 0, B, -0.12, 0.02, 'concreto', GRIS2);
  caja(12.9, 13.05, 0, B, -0.12, 0.02, 'concreto', GRIS2);

  // ---------- Long brick sides ----------
  const P = 13;
  function costado(cara, p, s) {
    // s: outward direction in x
    const izq = s < 0;
    const cj = (d0, d1, y0, y1, z0, z1, m, c) => {
      const a = p + s * d0, b = p + s * d1;
      caja(Math.min(a, b), Math.max(a, b), y0, y1, z0, z1, m, c);
    };
    for (let k = 0; k < 4; k++) {
      const z0 = 0.3 + k * P, z1 = z0 + 2.6;
      const saltar = !izq && k === 0; // front right corner is recessed
      if (!saltar) {
        const desde = k === 0 ? 4 : 3;
        // projecting grey bay on the upper storeys
        const sal = izq ? 0.3 : 0.12;
        cj(-0.03, sal, desde * H, B - 0.05, z0, z1, 'concreto', GRIS2);
        for (let f = 0; f < N; f++) {
          const y = f * H;
          if (f >= desde) {
            ventana(cara, z0 + 0.25, z1 - 0.25, y + 0.6, y + 2.25, p + s * sal,
              {vidrio: 0x3d5562, marco: 0x55585a, nx: 3, ny: 2});
          } else if (f === 0 && (k === 1 || k === 2)) {
            // stair entrance
            ventana(cara, z0 + 0.5, z1 - 0.5, 0.05, 2.2, p, {vidrio: 0x2c3336, marco: 0x4a4c4d, nx: 2});
            cj(-0.03, izq ? 0.38 : 0.14, 2.28, 2.42, z0 + 0.2, z1 - 0.2, 'concreto', 0xa5a193);
          } else {
            ventana(cara, z0 + 0.45, z1 - 0.45, y + 0.35, y + 2.2, p, {vidrio: 0x323b40, marco: 0x4a4c4d, nx: 2});
            if (f > 0) {
              const v = izq ? 0.26 : 0.12;
              cj(-0.03, v, y + 0.16, y + 0.28, z0 + 0.3, z1 - 0.3, 'concreto', GRIS2);
              baranda(cara, z0 + 0.35, z1 - 0.35, y + 0.28, p + s * (v - 0.04), {alto: 0.85, color: OSC, cada: 0.2});
            }
          }
        }
      }
      if (k < 3) {
        // two window pairs with a white vertical strip between them
        const b = z1;
        const vs = [[0.9, 2.2], [2.9, 4.2], [6.2, 7.5], [8.2, 9.5]];
        for (let f = 0; f < N; f++) {
          const y = f * H;
          for (let i = 0; i < 4; i++) {
            const a0 = b + vs[i][0], a1 = b + vs[i][1];
            ventana(cara, a0, a1, y + 0.8, y + 2.2, p,
              {vidrio: (f + i + k) % 3 === 0 ? 0x8a949a : VID, marco: MAR, nx: 2});
            cj(-0.02, 0.09, y + 0.7, y + 0.79, a0 - 0.05, a1 + 0.05, 'concreto', 0xa89d90);
          }
        }
        cj(-0.02, 0.1, 0, 12.96, b + 5.08, b + 5.32, 'liso', CREMA);
      }
    }
    // concrete plinth
    const zi = izq ? 0.05 : 2.55;
    cj(-0.02, 0.04, 0, 0.3, zi, ZF, 'concreto', GRIS2);
  }
  costado('izq', XL, -1);
  costado('der', XR, 1);

  // ---------- Back ----------
  for (let f = 0; f < N; f++) {
    const y = f * H;
    ventana('fondo', 1.6, 2.9, y + 0.85, y + 2.2, ZF, {vidrio: VID, marco: MAR, nx: 2});
    ventana('fondo', 4.4, 5.5, y + 0.95, y + 2.2, ZF, {vidrio: VID, marco: MAR, nx: 2});
    ventana('fondo', 10.4, 11.5, y + 0.95, y + 2.2, ZF, {vidrio: VID, marco: MAR, nx: 2});
    ventana('fondo', 13.0, 14.3, y + 0.85, y + 2.2, ZF, {vidrio: VID, marco: MAR, nx: 2});
    ventana('fondo', 7.4, 8.5, y + 1.0, y + 2.1, ZN, {vidrio: VID, marco: MAR});
  }
}
