export const medidas = { ancho: 22.6, fondo: 8.0, alto: 10.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 1.6, B = 7.9;
  const TAN = 0x9a7a58, NAR = 0x9c5f43, OSC = 0x85583f, BLANCO = 0xd6d4ce;
  const GRIS = 0x8f8b85, NEGRO = 0x2b2c30, VID = 0x4a545c;

  // ---------- Main volumes ----------
  caja(2.3, 17.6, 0, 5.5, F, B, 'ladrillo', TAN);
  caja(17.6, 22.5, 0, 5.5, F, B, 'ladrillo', OSC);
  caja(2.3, 9.4, 5.5, 8.3, F, B, 'ladrillo', NAR);
  caja(9.4, 12.4, 5.5, 7.9, 2.8, B, 'ladrillo', NAR);
  caja(12.4, 17.6, 5.5, 8.05, F, B, 'ladrillo', NAR);

  // Low yard walls at the left end
  caja(0.2, 2.3, 0, 2.6, F, F + 0.25, 'ladrillo', OSC);
  caja(0.2, 0.45, 0, 2.6, F + 0.25, B, 'ladrillo', OSC);
  caja(0.45, 2.3, 0, 2.6, B - 0.25, B, 'ladrillo', OSC);
  caja(0.2, 2.3, 2.6, 2.7, F - 0.04, F + 0.29, 'concreto', 0x8a6f5c);
  techo(0.45, 2.3, F + 0.25, B - 0.25, 0.05, 'concreto', 0x77736c);

  // ---------- Roofs, copings and uneven brick tops ----------
  techo(2.5, 9.2, F + 0.2, B - 0.2, 8.32, 'concreto', 0x77746e);
  techo(9.4, 12.4, 2.8, B, 7.92, 'concreto', 0x77746e);
  techo(12.6, 17.4, F + 0.2, B - 0.2, 8.07, 'concreto', 0x77746e);
  caja(2.3, 5.6, 8.3, 8.38, F, F + 0.2, 'ladrillo', NAR);
  caja(7.4, 9.4, 8.3, 8.42, F, F + 0.2, 'ladrillo', OSC);
  caja(12.4, 13.8, 8.05, 8.22, F, F + 0.2, 'ladrillo', BLANCO);
  caja(16.6, 17.6, 8.05, 8.15, F, F + 0.2, 'ladrillo', OSC);
  // Loose metal sheet on the right-hand block
  cuad([13.8, 8.24, F - 0.12], [16.6, 8.06, F - 0.12], [16.6, 8.1, 3.4], [13.8, 8.3, 3.4], 'metal', 0x77736d);
  caja(13.8, 16.5, 7.93, 8.06, F - 0.08, F, 'concreto', 0x6f6a63);
  caja(14.3, 14.6, 8.05, 8.36, 2.1, 2.4, 'ladrillo', OSC);
  caja(15.5, 15.8, 8.05, 8.28, 2.1, 2.4, 'ladrillo', OSC);

  // Lower roof at the right, with reddish coping
  caja(17.6, 22.5, 5.5, 5.62, F - 0.06, F + 0.22, 'liso', 0x844c3d);
  inclinado(17.6, 22.5, 5.56, F + 0.2, 5.68, B, 'metal', 0x7c7b77);
  caja(22.3, 22.5, 5.5, 5.75, F + 0.22, B, 'ladrillo', OSC);

  // White ledge below the recessed upper floor
  caja(9.4, 12.4, 5.5, 5.62, F - 0.12, 2.8, 'concreto', 0xb9b4aa);
  caja(9.4, 12.4, 5.62, 5.7, F - 0.16, F + 0.1, 'liso', BLANCO);

  // ---------- Masonry details on the facade ----------
  caja(2.3, 9.4, 5.42, 5.54, F - 0.03, F, 'concreto', 0x8c6d55);
  caja(12.4, 17.6, 5.4, 5.5, F - 0.03, F, 'concreto', 0x8c6d55);
  caja(9.02, 9.14, 2.0, 5.42, F - 0.02, F, 'concreto', 0x8b7258);
  caja(17.54, 17.66, 2.0, 5.5, F - 0.03, F, 'concreto', 0x74543f);
  pano('frente', 2.3, 9.02, 4.75, 5.42, F - 0.012, 'ladrillo', 0x8e6a4c);
  pano('frente', 13.8, 17.54, 2.9, 3.25, F - 0.012, 'ladrillo', 0x82644a);
  pano('frente', 13.8, 17.54, 4.3, 4.6, F - 0.012, 'ladrillo', 0xa58562);
  pano('frente', 3.0, 7.6, 7.75, 8.05, F - 0.012, 'ladrillo', 0x87503a);
  // White-painted brick patches
  pano('frente', 12.4, 13.8, 5.5, 8.05, F - 0.02, 'ladrillo', BLANCO);
  pano('frente', 10.2, 12.4, 3.1, 4.75, F - 0.02, 'ladrillo', BLANCO);
  pano('frente', 12.4, 13.8, 3.3, 5.4, F - 0.02, 'ladrillo', 0xc9c4ba);

  // NOTE: the real street wall is almost blind. To meet the glass minimum, the
  // openings that do exist (recess, shed, rooftop) are glazed larger than in the
  // photos, instead of inventing windows in the graffiti wall.

  // ---------- Upper-floor windows ----------
  ventana('frente', 10.4, 12.2, 6.0, 7.35, 2.8, {vidrio: VID, marco: 0xe4e2dc, nx: 4, ny: 3, grosor: 0.08});
  caja(10.3, 12.3, 5.9, 6.0, 2.68, 2.8, 'concreto', 0xa39c92);
  caja(10.3, 12.3, 7.35, 7.51, 2.75, 2.8, 'concreto', 0x9c8a7a);
  ventana('der', 1.85, 2.6, 6.1, 7.3, 9.4, {vidrio: VID, marco: 0xd5d2cb, nx: 2, ny: 2});
  ventana('der', 2.1, 3.3, 6.2, 7.3, 17.6, {vidrio: VID, marco: 0xd5d2cb, nx: 2, ny: 2});

  // ---------- Light glazed shed behind the low right wall ----------
  caja(17.6, 22.2, 5.5, 7.45, 4.0, B, 'liso', 0xb9b8b0);
  ventana('frente', 17.7, 22.1, 5.75, 7.35, 4.0, {vidrio: 0x8d9793, marco: 0xd8d6cf, nx: 6, ny: 1});
  inclinado(17.6, 22.25, 7.47, 3.8, 7.85, B, 'metal', 0x8b8984);
  caja(17.6, 22.25, 7.4, 7.48, 3.8, 4.0, 'metal', 0x65645f);
  cuad([22.2, 7.45, 4], [22.2, 7.45, B], [22.2, 7.85, B], [22.2, 7.49, 4], 'liso', 0xb9b8b0);
  cuad([17.6, 7.45, B], [22.2, 7.45, B], [22.2, 7.85, B], [17.6, 7.85, B], 'liso', 0xb9b8b0);

  // ---------- Black rooftop addition ----------
  caja(7.6, 9.7, 8.25, 9.0, 3.6, B, 'liso', NEGRO);
  caja(9.7, 15.0, 7.85, 9.6, 3.6, B, 'liso', NEGRO);
  cuad([15, 8.0, 3.6], [16.3, 8.0, 3.6], [16.3, 8.45, 3.6], [15, 9.6, 3.6], 'liso', NEGRO);
  cuad([15, 8.0, B], [16.3, 8.0, B], [16.3, 8.45, B], [15, 9.6, B], 'liso', NEGRO);
  cuad([16.3, 8.0, 3.6], [16.3, 8.0, B], [16.3, 8.45, B], [16.3, 8.45, 3.6], 'liso', NEGRO);
  cuad([15, 9.62, 3.45], [16.45, 8.36, 3.45], [16.45, 8.36, B], [15, 9.62, B], 'metal', 0x55565a);
  caja(9.6, 15.0, 9.6, 9.7, 3.45, B, 'metal', 0x46474b);
  caja(7.5, 9.7, 9.0, 9.07, 3.5, B, 'metal', 0x46474b);
  ventana('frente', 7.75, 9.55, 8.4, 8.92, 3.6, {vidrio: VID, marco: 0x4a4b4f, nx: 3});
  ventana('frente', 9.85, 12.2, 8.35, 9.45, 3.6, {vidrio: 0x9aa5aa, marco: 0xdedcd6, nx: 3});
  ventana('frente', 12.5, 14.85, 8.35, 9.45, 3.6, {vidrio: VID, marco: 0x4a4b4f, nx: 3});

  // Round helpers: water tank and satellite dish
  const N = 12;
  function cilindro(cx, cz, r, y0, y1, color){
    for (let i = 0; i < N; i++){
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', color);
      cuad([cx, y1, cz], [xa, y1, za], [xb, y1, zb], [cx, y1, cz + 0.001], 'liso', color);
    }
  }
  caja(8.35, 9.45, 9.05, 9.2, 4.4, 5.5, 'concreto', 0x55534f);
  cilindro(8.9, 4.95, 0.48, 9.18, 10.2, 0x202124);
  cilindro(8.9, 4.95, 0.53, 10.12, 10.3, 0x2a2b2f);
  cilindro(8.9, 4.95, 0.2, 10.28, 10.42, 0x202124);

  caja(11.15, 11.23, 7.9, 8.75, 3.2, 3.28, 'metal', 0x6d7278);
  for (let i = 0; i < 10; i++){
    const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5, r = 0.36;
    cuad([11.19, 8.7, 3.2],
      [11.19 + r * Math.cos(a), 8.7 + r * Math.sin(a), 3.1],
      [11.19 + r * Math.cos((a + b) / 2), 8.7 + r * Math.sin((a + b) / 2), 3.1],
      [11.19 + r * Math.cos(b), 8.7 + r * Math.sin(b), 3.1], 'liso', 0x40566e);
  }

  // ---------- Graffiti ----------
  const L = {
    D: [[0,0,0,1],[0,1,.65,.9],[.65,.9,1,.5],[1,.5,.65,.1],[.65,.1,0,0]],
    R: [[0,0,0,1],[0,1,.9,.85],[.9,.85,.8,.5],[.8,.5,0,.45],[.35,.45,1,0]],
    O: [[.5,0,0,.5],[0,.5,.5,1],[.5,1,1,.5],[1,.5,.5,0]],
    G: [[1,.85,.4,1],[.4,1,0,.5],[0,.5,.4,0],[.4,0,1,.15],[1,.15,1,.5],[1,.5,.55,.5]],
    A: [[0,0,.5,1],[.5,1,1,0],[.2,.38,.8,.38]],
    P: [[0,0,0,1],[0,1,.95,.8],[.95,.8,0,.45]],
    I: [[.5,0,.5,1]],
    S: [[1,.9,.1,.8],[.1,.8,.9,.4],[.9,.4,0,.08]],
    E: [[0,0,0,1],[0,1,1,.95],[0,.5,.8,.5],[0,0,1,.05]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    K: [[0,0,0,1],[0,.45,1,1],[.2,.5,1,0]],
    W: [[0,1,.25,0],[.25,0,.5,.7],[.5,.7,.75,0],[.75,0,1,1]],
    L: [[0,1,0,0],[0,0,1,.08]],
    M: [[0,0,.15,1],[.15,1,.5,.35],[.5,.35,.85,1],[.85,1,1,0]]
  };
  function trazo(xa, ya, xb, yb, w, p, color){
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const ux = dx / l * w / 2, uy = dy / l * w / 2;
    cuad([xa - ux - uy, ya - uy + ux, p], [xa - ux + uy, ya - uy - ux, p],
         [xb + ux + uy, yb + uy - ux, p], [xb + ux - uy, yb + uy + ux, p], 'liso', color);
  }
  function pinta(txt, x0, x1, y0, y1, w, borde, relleno){
    const paso = (x1 - x0) / txt.length, an = paso * 0.68;
    for (let k = 0; k < txt.length; k++){
      const s = L[txt[k]], ox = x0 + k * paso + paso * 0.16;
      const oy = (k % 2) * 0.08, h = y1 - y0 - 0.08;
      for (let c = 0; c < 2; c++){
        for (let q = 0; q < s.length; q++){
          const t = s[q];
          trazo(ox + t[0] * an, y0 + oy + t[1] * h, ox + t[2] * an, y0 + oy + t[3] * h,
            c ? w : w + 0.13, F - (c ? 0.05 : 0.035), c ? relleno : borde);
        }
      }
    }
  }
  // Painted lower band
  pano('frente', 2.3, 13.6, 0, 2.05, F - 0.02, 'liso', 0xa39ba3);
  pano('frente', 13.6, 17.6, 0, 1.95, F - 0.02, 'liso', 0x77806c);
  pano('frente', 17.6, 22.1, 0, 2.0, F - 0.02, 'liso', 0x77706a);
  caja(2.3, 22.5, 0, 0.22, F - 0.06, F, 'concreto', GRIS);
  pano('frente', 0.5, 1.5, 0.3, 1.8, F - 0.02, 'liso', 0x3a393c);

  pinta('PISENK', 2.7, 8.4, 0.5, 1.85, 0.26, 0x54404f, 0xc48eb0);
  pinta('WR', 8.7, 11.0, 0.5, 1.85, 0.26, 0x54404f, 0xc795b4);
  pinta('SAL', 13.8, 16.5, 0.45, 1.75, 0.27, 0x1d2b2c, 0x4f9a83);
  pinta('GO', 16.55, 18.3, 0.6, 1.9, 0.25, 0x2c2a20, 0xd0a83c);
  pinta('OMN', 18.6, 21.9, 0.5, 1.85, 0.3, 0x8d8b88, 0x1f1f22);
  pinta('DROGA', 18.0, 22.0, 3.2, 4.75, 0.26, 0x35302d, 0xbdbcb6);
  pinta('SERKOS', 4.4, 9.1, 5.85, 7.25, 0.14, 0x7a5c50, 0x83969a);

  // ---------- Back and concealed sides ----------
  rejilla(2.8, 17.2, 0.6, 5.3, 5, 2, function(a0, a1, y0, y1){
    ventana('fondo', a0, a1, y0 + 0.3, y1, B, {vidrio: VID, marco: 0xcac7c0, nx: 2});
  }, {margenX: 0.7, margenY: 0.35});
  ventana('fondo', 4.0, 5.6, 6.2, 7.4, B, {vidrio: VID, marco: 0xcac7c0, nx: 2});
  ventana('fondo', 14.0, 15.6, 6.2, 7.4, B, {vidrio: VID, marco: 0xcac7c0, nx: 2});
  ventana('fondo', 19.0, 20.6, 3.4, 4.6, B, {vidrio: VID, marco: 0xcac7c0, nx: 2});
  pano('fondo', 18.9, 19.9, 0, 2.2, B + 0.02, 'metal', 0x5a5c5e);
  caja(2.27, 2.3, 5.42, 5.54, F, B, 'concreto', 0x8c6d55);
}
