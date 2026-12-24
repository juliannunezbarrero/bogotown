export const medidas = { ancho: 10.1, fondo: 7.7, alto: 12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d2cb, MURO = 0xc9c7bf, GRIS = 0xa9a9a4, SUCIO = 0x85847d;
  const VERDE = 0x5fa567, VERDEOSC = 0x2f6b4a, NEGRO = 0x17181b, VID = 0x5d6b73;
  const X0 = 0.25, X1 = 10.1, F = 7.7;

  // ---------- main volume ----------
  caja(X0, X1, 0, 10.0, 0.12, F, 'concreto', MURO);
  techo(X0, X1, 0.12, F, 10.01, 'concreto', 0x94938c);
  // parapets
  caja(X1 - 0.15, X1, 10.0, 10.15, 0.12, F, 'concreto', BLANCO);
  caja(X0, X0 + 0.15, 10.0, 10.15, 0.12, 4.6, 'concreto', BLANCO);
  caja(7.8, X1 - 0.15, 10.0, 10.15, F - 0.15, F, 'concreto', BLANCO);

  // ---------- front frame: slabs, piers ----------
  const bandas = [[2.5, 3.1], [5.35, 5.7], [7.75, 8.1], [9.9, 10.15]];
  for (const [a, b] of bandas) {
    caja(X0, X1, a, b, 0, 0.14, 'concreto', BLANCO);
    caja(X0, X1, b - 0.07, b, -0.08, 0, 'concreto', 0xb9b8b1);
    pano('frente', X0, X1, a, a + 0.05, -0.006, 'liso', SUCIO);
  }
  const ejes = [0.25, 3.5, 6.8, 9.95];
  for (let i = 0; i < 4; i++) {
    caja(ejes[i], ejes[i] + 0.15, 3.1, 9.9, 0, 0.14, 'concreto', BLANCO);
  }
  caja(X0, 0.55, 0, 2.5, 0, 0.14, 'concreto', BLANCO);
  caja(9.9, X1, 0, 2.5, 0, 0.14, 'concreto', BLANCO);

  // ---------- front glazing ----------
  const pisos = [[3.1, 5.35], [5.7, 7.75], [8.1, 9.9]];
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 3; i++) {
      const a = ejes[i] + 0.15, b = ejes[i + 1];
      const y0 = pisos[j][0], y1 = pisos[j][1];
      if (i === 0) {
        ventana('frente', a, b, y0, y1, 0.12, {vidrio: VID, marco: 0xb4b7b5, grosor: 0.06, saliente: 0.05});
      } else {
        const c = i === 1 ? a + 0.5 : a + 0.85;
        ventana('frente', a, c, y0, y1, 0.12, {vidrio: VID, marco: 0xb4b7b5, grosor: 0.05, saliente: 0.05});
        ventana('frente', c, b, y0, y1, 0.12, {vidrio: VID, marco: 0xb4b7b5, grosor: 0.05, saliente: 0.05});
      }
    }
  }

  // ---------- torn posters behind / on the glass ----------
  const Z = 0.085;
  const poli = (x0, y0, x1, y1, x2, y2, x3, y3, z, c) =>
    cuad([x0, y0, z], [x1, y1, z], [x2, y2, z], [x3, y3, z], 'liso', c);
  // top floor, left bay
  poli(0.48, 8.17, 2.75, 8.17, 2.6, 9.83, 0.48, 9.83, Z, 0xa9c9bd);
  poli(0.7, 8.2, 2.35, 8.25, 2.5, 9.8, 1.15, 9.8, Z - 0.008, 0xc7d67c);
  poli(1.0, 8.75, 2.0, 8.45, 2.3, 9.3, 1.4, 9.6, Z - 0.014, 0xdbe39a);
  poli(0.5, 8.2, 0.85, 8.2, 1.0, 8.95, 0.55, 9.2, Z - 0.016, 0xc6a477);
  poli(2.75, 8.17, 3.4, 8.17, 3.3, 8.75, 2.85, 9.1, Z, 0xb4ca79);
  poli(2.9, 9.15, 3.4, 8.95, 3.4, 9.8, 3.05, 9.8, Z, 0x9fb9b0);
  // top floor, middle and right bays
  poli(4.9, 8.17, 5.6, 8.17, 5.55, 8.65, 5.0, 8.55, Z, 0xd3dcd8);
  poli(6.1, 8.17, 6.7, 8.17, 6.5, 8.4, 6.2, 8.45, Z, 0xc3cf74);
  poli(7.05, 8.17, 8.4, 8.17, 8.75, 9.0, 7.05, 9.83, Z, 0xbdd17d);
  poli(7.05, 9.0, 8.7, 8.95, 8.25, 9.83, 7.05, 9.83, Z - 0.008, 0xcbdc93);
  // third floor
  poli(0.5, 5.77, 3.35, 5.8, 3.4, 7.45, 0.48, 7.3, Z, 0xa6d0d2);
  poli(0.6, 6.45, 1.45, 6.45, 1.45, 6.65, 0.6, 6.65, Z - 0.008, 0x58a9ab);
  poli(1.4, 6.0, 1.6, 6.0, 1.45, 7.15, 1.25, 7.15, Z - 0.012, 0x4fa1a5);
  poli(1.55, 6.35, 2.15, 6.35, 2.0, 6.62, 1.6, 6.62, Z - 0.008, 0x58a9ab);
  aviso('frente', 2.3, 3.32, 6.45, 6.95, Z - 0.015, 'HIP', {fondo: 0xa6d0d2, tinta: 0x24565e});
  aviso('frente', 2.0, 3.32, 7.02, 7.28, Z - 0.015, 'MEDICINA', {fondo: 0xa6d0d2, tinta: 0x3b9298});
  poli(4.85, 5.77, 6.45, 5.77, 6.4, 7.5, 4.8, 7.4, Z, 0x9fcdd0);
  aviso('frente', 4.9, 6.35, 6.45, 6.95, Z - 0.015, 'RATE', {fondo: 0x9fcdd0, tinta: 0x35636b});
  aviso('frente', 5.2, 6.35, 6.18, 6.42, Z - 0.015, '+PREMENE', {fondo: 0x9fcdd0, tinta: 0x35636b});
  poli(7.05, 5.77, 7.72, 5.77, 7.72, 7.65, 7.2, 7.65, Z, 0x8fbfc3);
  pano('frente', 7.85, 9.9, 5.76, 7.69, Z, 'liso', 0xc3dedb);
  aviso('frente', 7.95, 9.85, 7.05, 7.6, Z - 0.015, '7721758', {fondo: 0xc3dedb, tinta: 0x23373b});
  aviso('frente', 8.75, 9.75, 6.45, 6.98, Z - 0.015, '321', {fondo: 0xc3dedb, tinta: 0x23373b});
  aviso('frente', 7.95, 9.85, 5.84, 6.38, Z - 0.015, '3883931', {fondo: 0xc3dedb, tinta: 0x23373b});
  poli(8.35, 6.55, 8.65, 6.55, 8.65, 6.88, 8.35, 6.88, Z - 0.015, 0x3aa655);
  // second floor
  poli(0.48, 3.17, 1.4, 3.17, 1.15, 4.75, 0.48, 4.4, Z, 0x9dbfc0);
  poli(1.5, 3.17, 3.4, 3.17, 3.4, 4.6, 1.75, 4.75, Z, 0x86a9ab);
  poli(3.75, 3.17, 6.7, 3.17, 6.6, 5.0, 3.95, 5.15, Z, 0xa8c7a4);
  poli(7.05, 3.17, 7.6, 3.17, 7.5, 5.1, 7.05, 4.8, Z, 0xb9cf78);
  // dog face poster
  poli(7.9, 3.17, 9.88, 3.17, 9.88, 4.6, 7.9, 4.5, Z, 0xb6a695);
  poli(8.35, 3.25, 9.4, 3.25, 9.7, 4.2, 8.1, 4.2, Z - 0.01, 0xd9a583);
  poli(8.1, 4.15, 8.7, 4.15, 8.4, 4.85, 8.0, 4.95, Z - 0.01, 0xcf9674);
  poli(9.1, 4.15, 9.7, 4.15, 9.8, 4.95, 9.4, 4.85, Z - 0.01, 0xcf9674);
  poli(8.6, 3.3, 9.2, 3.3, 9.1, 3.7, 8.7, 3.7, Z - 0.018, 0xe9cdb7);
  poli(8.78, 3.62, 9.02, 3.62, 9.05, 3.78, 8.75, 3.78, Z - 0.024, NEGRO);
  poli(8.45, 3.88, 8.65, 3.85, 8.65, 3.98, 8.45, 4.02, Z - 0.018, NEGRO);
  poli(9.15, 3.85, 9.35, 3.88, 9.35, 4.02, 9.15, 3.98, Z - 0.018, NEGRO);

  // ---------- ground floor roller shutter ----------
  pano('frente', 0.55, 9.9, 0, 2.5, 0.07, 'metal', 0xb7b8b8);
  caja(0.55, 9.9, 0, 0.08, 0.05, 0.13, 'metal', 0x777873);
  for (let i = 1; i < 20; i++) {
    const y = 0.08 + i * 0.121;
    pano('frente', 0.55, 9.9, y, y + 0.025, 0.064, 'liso', 0x92959a);
  }
  caja(0.55, 9.9, 2.4, 2.5, 0.02, 0.13, 'metal', 0x9b9c99);

  // ---------- graffiti, built from strokes ----------
  const L = {
    A: [[0,0,.45,1],[.45,1,1,0],[.2,.38,.8,.38]],
    C: [[1,.85,.3,1],[.3,1,0,.5],[0,.5,.3,0],[.3,0,1,.15]],
    E: [[0,0,0,1],[0,1,1,.9],[0,.5,.8,.5],[0,0,1,.1]],
    H: [[0,0,0,1],[1,0,1,1],[0,.5,1,.5]],
    I: [[.5,0,.5,1],[.15,1,.85,1],[.15,0,.85,0]],
    K: [[0,0,0,1],[0,.45,1,1],[.2,.55,1,0]],
    L: [[0,1,0,0],[0,0,1,.05]],
    M: [[0,0,.1,1],[.1,1,.5,.4],[.5,.4,.9,1],[.9,1,1,0]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    O: [[.3,0,0,.5],[0,.5,.3,1],[.3,1,.8,1],[.8,1,1,.5],[1,.5,.8,0],[.8,0,.3,0]],
    R: [[0,0,0,1],[0,1,.9,.85],[.9,.85,.8,.5],[.8,.5,0,.45],[.35,.45,1,0]],
    S: [[1,.9,.2,1],[.2,1,.05,.6],[.05,.6,.95,.4],[.95,.4,.8,0],[.8,0,0,.1]],
    T: [[.5,0,.5,1],[0,.9,1,1]],
    U: [[0,1,.1,.1],[.1,.1,.85,0],[.85,0,1,1]],
    Y: [[0,1,.5,.5],[1,1,.5,.5],[.5,.5,.4,0]],
    Z: [[0,1,1,.95],[1,.95,0,.05],[0,.05,1,0]]
  };
  const trazo = (x0, y0, x1, y1, w, z, c) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const ux = dx / l * w / 2, uy = dy / l * w / 2;
    const ax = x0 - ux, ay = y0 - uy, bx = x1 + ux, by = y1 + uy;
    cuad([ax - uy, ay + ux, z], [bx - uy, by + ux, z], [bx + uy, by - ux, z], [ax + uy, ay - ux, z], 'liso', c);
  };
  const palabra = (t, x0, x1, y0, y1, w, z, c, sep, inc) => {
    const paso = (x1 - x0) / t.length;
    for (let k = 0; k < t.length; k++) {
      const s = L[t[k]];
      if (!s) continue;
      const bx = x0 + k * paso, an = paso * sep, dy = (k % 2) * inc;
      for (const q of s) {
        trazo(bx + q[0] * an + q[1] * inc, y0 + dy + q[1] * (y1 - y0),
              bx + q[2] * an + q[3] * inc, y0 + dy + q[3] * (y1 - y0), w, z, c);
      }
    }
  };
  // big silver piece on the shutter
  palabra('ZINSTER', 2.05, 8.75, 0.55, 1.85, 0.46, 0.054, 0x7f868e, 0.8, 0.12);
  palabra('ZINSTER', 2.0, 8.7, 0.55, 1.85, 0.38, 0.046, NEGRO, 0.8, 0.12);
  palabra('ZINSTER', 2.0, 8.7, 0.55, 1.85, 0.25, 0.038, 0xc5c9cd, 0.8, 0.12);
  palabra('ZINSTER', 2.0, 8.7, 0.55, 1.85, 0.03, 0.03, 0x5b626a, 0.8, 0.12);
  // globe and characters at both ends
  for (const [cx, cy, r] of [[1.25, 0.95, 0.6], [1.2, 1.85, 0.3], [9.3, 1.75, 0.33], [9.3, 0.95, 0.42]]) {
    for (let k = 0; k < 12; k++) {
      const a = k * Math.PI / 6, b = (k + 1) * Math.PI / 6;
      trazo(cx + r * Math.cos(a), cy + r * Math.sin(a), cx + r * Math.cos(b), cy + r * Math.sin(b), 0.05, 0.046, NEGRO);
    }
    trazo(cx - r, cy, cx + r, cy, 0.03, 0.046, NEGRO);
    trazo(cx, cy - r, cx, cy + r, 0.03, 0.046, NEGRO);
    trazo(cx - r * 0.8, cy + r * 0.5, cx + r * 0.8, cy + r * 0.5, 0.03, 0.046, NEGRO);
    trazo(cx - r * 0.8, cy - r * 0.5, cx + r * 0.8, cy - r * 0.5, 0.03, 0.046, NEGRO);
  }
  palabra('CHROME', 2.4, 5.2, 0.17, 0.36, 0.04, 0.046, 0x3b3f45, 0.7, 0.03);
  // pink piece, second floor left
  palabra('AUORE', 0.75, 3.45, 3.35, 4.25, 0.34, 0.052, NEGRO, 0.74, 0.06);
  palabra('AUORE', 0.75, 3.45, 3.35, 4.25, 0.23, 0.044, 0xcfae9d, 0.74, 0.06);
  // two black throw-ups with white outline, centre
  for (const [a, b, y0, y1] of [[3.6, 6.9, 5.1, 6.05], [4.0, 7.2, 3.25, 4.2]]) {
    palabra('KYES', a, b, y0, y1, 0.52, -0.09, 0xe6e8e6, 0.76, 0.1);
    palabra('KYES', a, b, y0, y1, 0.43, -0.1, NEGRO, 0.76, 0.1);
    palabra('KYES', a, b, y0, y1, 0.04, -0.11, 0xdfe2e2, 0.76, 0.1);
  }
  // tags on the lintel band
  palabra('CHULO', 0.75, 1.95, 2.72, 2.92, 0.035, -0.012, NEGRO, 0.65, 0.02);
  palabra('MERRY', 1.65, 2.5, 2.53, 2.64, 0.022, -0.012, NEGRO, 0.65, 0.01);
  palabra('CRIMES', 2.6, 3.6, 2.53, 2.64, 0.022, -0.012, NEGRO, 0.65, 0.01);
  palabra('SENOK', 3.9, 5.3, 2.68, 2.92, 0.055, -0.012, NEGRO, 0.75, 0.04);
  palabra('TOSE', 6.0, 7.1, 2.68, 2.94, 0.04, -0.012, 0x8c83ad, 0.75, 0.04);
  palabra('KRES', 7.8, 9.0, 2.66, 2.94, 0.07, -0.012, NEGRO, 0.78, 0.04);

  // ---------- left side: lower white wall with pilasters ----------
  const zA = 1.3;
  caja(0.1, X0, 0, 6.4, zA, F, 'concreto', BLANCO);
  cuad([0.1, 6.4, zA], [0.1, 6.55, zA], [0.1, 7.1, F], [0.1, 6.4, F], 'concreto', BLANCO);
  cuad([0.1, 6.55, zA], [X0, 6.55, zA], [X0, 7.1, F], [0.1, 7.1, F], 'concreto', SUCIO);
  cuad([0.1, 6.4, zA], [X0, 6.4, zA], [X0, 6.55, zA], [0.1, 6.55, zA], 'concreto', BLANCO);
  const pil = [1.3, 3.35, 5.4, 7.42];
  for (const z of pil) {
    caja(0.02, 0.1, 0, 6.4, z, z + 0.28, 'concreto', 0xdad9d3);
    caja(0.005, 0.1, 0, 1.2, z - 0.0, z + 0.28, 'liso', VERDE);
    caja(0.005, 0.1, 1.35, 1.55, z, z + 0.28, 'liso', VERDEOSC);
  }
  caja(0.05, 0.1, 3.45, 3.62, zA, F, 'concreto', 0xb9b8b1);
  pano('izq', zA, F, 0, 1.2, 0.092, 'liso', VERDE);
  pano('izq', zA, F, 1.35, 1.55, 0.092, 'liso', VERDEOSC);
  pano('izq', zA, F, 3.38, 3.45, 0.092, 'liso', 0xa3a29b);
  aviso('izq', 2.3, 2.7, 2.0, 2.45, 0.09, 'P', {fondo: 0x2f8a4c, tinta: 0xffffff});
  // front strip: green base, peeling render
  pano('izq', 0.14, zA, 0, 1.2, 0.243, 'liso', VERDE);
  pano('izq', 0.75, zA, 2.5, 5.5, 0.243, 'concreto', 0xb7a88c);
  pano('izq', 0.95, 1.2, 3.0, 5.0, 0.237, 'concreto', 0x8d7c66);
  for (const y of [5.52, 7.9]) pano('izq', 0.14, zA, y, y + 0.08, 0.243, 'liso', SUCIO);

  // side windows
  ventana('izq', 0.35, 1.05, 6.15, 7.3, X0, {vidrio: VID, marco: 0xc4c4be, nx: 2});
  ventana('izq', 0.35, 1.05, 8.55, 9.65, X0, {vidrio: VID, marco: 0xc4c4be, nx: 2});
  ventana('izq', 1.45, 4.45, 8.6, 9.65, X0, {vidrio: VID, marco: 0xc4c4be, nx: 4});
  caja(0.15, X0, 8.48, 8.58, 1.4, 4.5, 'concreto', 0xaaa9a2);
  caja(0.15, X0, 9.74, 9.84, 0.2, 4.55, 'concreto', 0xaaa9a2);
  // damp stains
  for (let i = 0; i < 5; i++) {
    const z = 4.9 + i * 0.55;
    pano('izq', z, z + 0.16, 7.4 + (i % 3) * 0.4, 10.3, 0.244, 'concreto', 0xb7b5ac);
  }

  // ---------- set-back top volume ----------
  const zP = 4.6, xP = 7.8;
  caja(X0, xP, 10.0, 11.6, zP, F, 'concreto', MURO);
  caja(X0, xP, 11.6, 11.84, zP, zP + 0.12, 'metal', 0x77787a);
  for (const x of [X0, xP]) {
    cuad([x, 11.6, zP], [x, 11.84, zP], [x, 11.63, F], [x, 11.6, F], 'metal', 0x8a8b88);
  }
  ventana('izq', zP + 0.12, F - 0.1, 10.65, 11.55, X0, {vidrio: 0x77868c, marco: 0xc9c9c3, nx: 6});
  ventana('frente', X0 + 0.15, xP - 0.15, 10.6, 11.55, zP, {vidrio: 0x55636a, marco: 0xa4a5a1, nx: 9});
  pano('frente', X0 + 0.1, xP - 0.1, 10.05, 10.5, zP - 0.01, 'liso', 0x6b6c69);
  baranda('frente', X0 + 0.1, xP, 10.0, 4.25, {alto: 0.6, color: 0x6d6e6b, cada: 0.35});

  // corrugated roof, slightly pitched
  const n = 34, rx0 = 0.02, rx1 = 8.1, d = (rx1 - rx0) / n;
  const yF = 11.88, yB = 11.65, zF = 4.15;
  for (let i = 0; i < n; i++) {
    const a = rx0 + i * d, m = a + d / 2, b = a + d;
    cuad([a, yF, zF], [m, yF + 0.09, zF], [m, yB + 0.09, F], [a, yB, F], 'metal', 0x8b8a83);
    cuad([m, yF + 0.09, zF], [b, yF, zF], [b, yB, F], [m, yB + 0.09, F], 'metal', 0x73726c);
  }
  cuad([rx0, yF - 0.02, zF], [rx1, yF - 0.02, zF], [rx1, yB - 0.02, F], [rx0, yB - 0.02, F], 'metal', 0x5f5f5b);

  // ---------- right side: blank party wall ----------
  for (const y of [2.8, 5.5, 7.9]) pano('der', 0.12, F, y, y + 0.2, X1 - 0.001 + 0.001, 'concreto', GRIS);

  // ---------- back ----------
  for (let j = 0; j < 3; j++) {
    rejilla(0.9, 9.5, pisos[j][0] + 0.7, pisos[j][1] - 0.15, 3, 1, (a0, a1, y0, y1) => {
      // recessed-looking panes kept within the lot depth
      pano('fondo', a0, a1, y0, y1, F, 'vidrio', VID);
    }, {margenX: 0.7, margenY: 0.05});
  }
}
