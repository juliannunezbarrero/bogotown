export const medidas = { ancho: 13.3, fondo: 11.2, alto: 10.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.3;
  const BLANCO = 0xeceded, BLANCO2 = 0xdfe0de, NEGRO = 0x2b2d32, GRIS = 0xb4b6b5;
  const VID = 0x9aa5ad, MARCO = 0xd5d8da, PANEL = 0xd3d4ce;
  const zR = 1.6;   // ground floor setback
  const yB = 3.0;   // underside of the upper volume
  const yC = 8.6;   // upper dark band
  const yT = 10.4;  // top of the front parapet
  const yR = 9.5;   // roof level

  // ---------- main volumes ----------
  caja(0, W, 0, yB, zR, 9.9, 'liso', BLANCO2);
  caja(0, W, yB, yR, 0, 9.9, 'liso', BLANCO);
  caja(8.5, W, 0, yR, 9.9, 11.0, 'liso', BLANCO2);
  caja(0, 0.2, 0, yB, 0, zR, 'liso', BLANCO2);
  caja(13.1, W, 0, yB, 0, zR, 'liso', BLANCO2);
  // soffit
  cuad([0, yB - 0.01, 0], [W, yB - 0.01, 0], [W, yB - 0.01, zR], [0, yB - 0.01, zR], 'liso', 0xcfd0ce);

  // ---------- parapets and roof ----------
  caja(0, W, yR, yT, 0, 0.2, 'liso', BLANCO);
  caja(0, W, yT, yT + 0.1, -0.08, 0.26, 'metal', 0x4b4f55);
  caja(0, 0.18, yR, yR + 0.4, 0.2, 9.9, 'liso', BLANCO2);
  caja(13.12, W, yR, yR + 0.4, 0.2, 11.0, 'liso', BLANCO2);
  caja(0.18, 8.5, yR, yR + 0.3, 9.72, 9.9, 'liso', BLANCO2);
  caja(8.5, 13.12, yR, yR + 0.3, 10.82, 11.0, 'liso', BLANCO2);
  caja(8.5, 8.68, yR, yR + 0.3, 9.9, 10.82, 'liso', BLANCO2);
  techo(0.18, 13.12, 0.2, 9.72, yR + 0.02, 'concreto', 0x8d8f8e);
  techo(8.68, 13.12, 9.72, 10.82, yR + 0.02, 'concreto', 0x8d8f8e);
  // low skylight
  caja(5.2, 8.0, yR, yR + 0.3, 4.2, 6.4, 'metal', 0x9a9d9e);
  techo(5.3, 7.9, 4.3, 6.3, yR + 0.32, 'vidrio', 0x8fa0aa);

  // ---------- dark horizontal bands ----------
  caja(0, W, yC, yC + 0.13, -0.14, 0, 'metal', NEGRO);
  caja(0, W, yB - 0.05, yB + 0.12, -0.14, 0.06, 'metal', NEGRO);

  // ---------- perforated panel ----------
  const px0 = 4.5, px1 = 9.1, py0 = yB + 0.12, py1 = yC;
  caja(px0, px1, py0, py1, -0.06, 0, 'liso', 0xdddedb);
  const nx = 38, ny = 46;
  const dx = (px1 - px0) / nx, dy = (py1 - py0) / ny;
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < ny; j++) {
      const s = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
      const h = s - Math.floor(s);
      let c = 0xb3b5b6;
      if (h < 0.26) c = 0xb08d4c;
      else if (h < 0.46) c = 0x4a474c;
      else if (h < 0.62) c = 0x85868a;
      const r = h < 0.46 ? 0.036 : 0.029;
      const cx = px0 + (i + 0.5) * dx, cy = py0 + (j + 0.5) * dy;
      pano('frente', cx - r, cx + r, cy - r, cy + r, -0.07, 'liso', c);
    }
  }

  // ---------- upper windows ----------
  const S = 0.42;
  const hoja = (xh, dir, y0, y1) => {
    // casement opened outwards, hinged at xh
    const xe = xh + dir * 0.2, ze = -0.4, zh = -0.03;
    const P = (t, y) => [xh + (xe - xh) * t, y, zh + (ze - zh) * t];
    const q = (t0, t1, a, b, m, c) => cuad(P(t0, a), P(t1, a), P(t1, b), P(t0, b), m, c);
    q(0, 0.12, y0, y1, 'metal', MARCO);
    q(0.88, 1, y0, y1, 'metal', MARCO);
    q(0.12, 0.88, y0, y0 + 0.06, 'metal', MARCO);
    q(0.12, 0.88, y1 - 0.06, y1, 'metal', MARCO);
    q(0.12, 0.88, y0 + 0.06, y1 - 0.06, 'vidrio', VID);
  };
  const ventanal = (a0, a1, y0, y1, abreIzq, abreDer) => {
    ventana('frente', a0 + S, a1 - S, y0, y1, 0, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('frente', a0, a0 + S, y0, y1, 0, {vidrio: abreIzq ? 0x33373b : 0xaab4ba, marco: MARCO, grosor: 0.05});
    ventana('frente', a1 - S, a1, y0, y1, 0, {vidrio: abreDer ? 0x33373b : 0xaab4ba, marco: MARCO, grosor: 0.05});
    caja(a0 - 0.04, a1 + 0.04, y0 - 0.06, y0, -0.09, 0, 'liso', 0xd0d1d0);
    if (abreIzq) hoja(a0, 1, y0, y1);
    if (abreDer) hoja(a1, -1, y0, y1);
  };
  ventanal(0.45, 3.3, 6.65, 8.05, false, false);
  ventanal(0.45, 3.3, 4.4, 5.8, false, true);
  ventanal(9.75, 12.7, 6.65, 8.05, false, false);
  ventanal(9.75, 12.7, 4.4, 5.8, true, true);

  // ---------- recessed ground floor ----------
  // garage door with louvred upper strip
  caja(0.25, 3.0, 0, 2.95, zR - 0.05, zR, 'metal', 0xc9cbc9);
  pano('frente', 0.32, 2.94, 0.08, 2.2, zR - 0.06, 'liso', 0xe2e3e1);
  for (let i = 0; i < 18; i++) {
    const x = 0.34 + i * 0.145;
    caja(x, x + 0.07, 2.3, 2.9, zR - 0.1, zR - 0.05, 'metal', 0xe4e4df);
  }
  caja(0.25, 3.0, 2.2, 2.28, zR - 0.1, zR - 0.05, 'metal', 0x8b8e90);
  // black columns
  caja(3.02, 3.2, 0, yB, zR - 0.22, zR, 'metal', NEGRO);
  pano('frente', 3.03, 3.19, 2.35, 2.5, zR - 0.23, 'liso', 0xd9a92c);
  caja(4.15, 4.33, 0, yB, zR - 0.22, zR, 'metal', NEGRO);
  // white door between the columns
  caja(3.28, 4.08, 0, 2.3, zR - 0.04, zR, 'liso', 0xe6e7e5);
  caja(3.92, 3.97, 1.0, 1.15, zR - 0.09, zR - 0.04, 'metal', 0x777b7e);
  // grey duct and small plate
  caja(4.85, 5.0, 2.0, 2.95, zR - 0.12, zR, 'metal', 0x8f9294);
  caja(5.12, 5.48, 2.2, 2.85, zR - 0.05, zR, 'liso', 0x25262a);
  pano('frente', 5.17, 5.43, 2.5, 2.8, zR - 0.06, 'liso', 0xd8d8d4);
  pano('frente', 5.22, 5.38, 2.56, 2.74, zR - 0.07, 'liso', 0x25262a);
  pano('frente', 5.17, 5.43, 2.26, 2.42, zR - 0.06, 'liso', 0xd6a32f);

  // large translucent panels
  const g0 = 6.5, g1 = 12.6, n = 5;
  caja(g0, g1, 0, 2.92, zR - 0.04, zR, 'liso', PANEL);
  for (let i = 0; i <= n; i++) {
    const x = g0 + (g1 - g0) * i / n;
    caja(x - 0.035, x + 0.035, 0, 2.95, zR - 0.1, zR - 0.04, 'metal', 0xf2f2f0);
  }
  caja(g0, g1, 2.4, 2.45, zR - 0.08, zR - 0.04, 'metal', 0xe9e9e6);
  caja(g0, g1, 2.88, 2.95, zR - 0.1, zR - 0.04, 'metal', 0xf2f2f0);
  caja(g0, g1, 0.06, 0.2, zR - 0.08, zR - 0.04, 'metal', 0x6c6f72);
  // security camera
  caja(12.8, 12.9, 2.6, 2.7, zR - 0.3, zR, 'metal', 0xdadada);

  // ---------- forecourt, side walls and white fence ----------
  caja(0, W, 0, 0.06, -1.3, zR, 'concreto', 0xb9b8b3);
  caja(0, 0.18, 0, 2.0, -1.3, 0, 'liso', BLANCO2);
  caja(12.6, W, 0, 1.4, -1.3, -1.05, 'liso', BLANCO);
  caja(13.12, W, 0, 1.4, -1.05, 0, 'liso', BLANCO);
  caja(0.18, 12.6, 0.06, 0.2, -1.24, -1.16, 'metal', 0xe6e7e6);
  caja(0.18, 12.6, 1.18, 1.27, -1.24, -1.16, 'metal', 0xf0f0ef);
  for (let x = 0.26; x < 12.55; x += 0.115) {
    caja(x, x + 0.05, 0.2, 1.18, -1.22, -1.18, 'metal', 0xe9eae9);
  }
  for (let i = 0; i <= 4; i++) {
    const x = 0.2 + i * 3.08;
    caja(x, x + 0.08, 0.06, 1.3, -1.26, -1.14, 'metal', 0xf0f0ef);
  }

  // ---------- back ----------
  for (const y of [4.4, 6.65]) {
    ventana('fondo', 1.0, 3.4, y, y + 1.4, 9.9, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 5.0, 7.4, y, y + 1.4, 9.9, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 9.7, 12.1, y, y + 1.4, 11.0, {vidrio: VID, marco: MARCO, nx: 3});
  }
  ventana('fondo', 1.0, 3.4, 1.0, 2.3, 9.9, {vidrio: VID, marco: MARCO, nx: 3});
  caja(5.6, 6.6, 0, 2.2, 9.9, 9.95, 'metal', GRIS);
  caja(0, 8.5, 3.0, 3.1, 9.9, 9.94, 'liso', GRIS);
  caja(8.5, W, 3.0, 3.1, 11.0, 11.04, 'liso', GRIS);
}
