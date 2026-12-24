export const medidas = { ancho: 10.2, fondo: 13.5, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NARANJA = 0xb9754f, ROJO = 0x8a4535, CONC = 0x9d9488, CREMA = 0xc4b8a4;
  const OSCURO = 0x24211f, BLANCO = 0xd8d8d2, BEIGE = 0xa8977a, TUBO = 0xcdb98f;
  const XR = 9.85, ZF = -0.7;

  // ---------- Ground floor, with a recessed entrance ----------
  caja(0, XR, 0, 2.95, 1.3, 13.5, 'ladrillo', 0xa9674a);
  caja(0, 1.7, 0, 2.95, 0, 1.3, 'ladrillo', ROJO);
  caja(4.1, XR, 0, 2.95, 0, 1.3, 'concreto', 0x91867a);
  pano('frente', 1.7, 4.1, 0, 2.9, 1.28, 'liso', OSCURO);
  caja(2.6, 3.6, 0, 2.2, 1.2, 1.29, 'metal', 0x4a423b);
  ventana('frente', 2.75, 3.45, 1.2, 2.0, 1.19, {vidrio: 0x3c4448, marco: 0x5a5148, grosor: 0.05, saliente: 0.03, nx: 2, ny: 2});
  caja(0.75, 1.25, 1.35, 1.95, -0.12, 0, 'metal', 0xd2d0c8);
  pano('frente', 0.85, 1.15, 1.6, 1.85, -0.13, 'liso', 0x555b5e);
  caja(1.55, 1.75, 0, 2.95, -0.05, 0.2, 'concreto', CONC);

  // beige metal garage doors
  caja(4.3, 9.3, 0, 2.7, -0.06, 0, 'metal', BEIGE);
  for (let i = 0; i <= 8; i++) {
    const x = 4.3 + i * 0.6125;
    caja(x, x + 0.06, 0, 2.7, -0.1, -0.06, 'metal', 0x8f7f64);
  }
  caja(4.3, 9.3, 1.2, 1.28, -0.1, -0.06, 'metal', 0x8f7f64);
  caja(4.3, 9.3, 2.62, 2.7, -0.1, -0.06, 'metal', 0x8f7f64);
  ventana('frente', 4.8, 6.6, 1.35, 2.5, -0.1, {vidrio: 0x59636a, marco: 0xb8aa90, grosor: 0.06, saliente: 0.04, nx: 6, ny: 4});
  ventana('frente', 7.2, 9.0, 1.35, 2.5, -0.1, {vidrio: 0x59636a, marco: 0xb8aa90, grosor: 0.06, saliente: 0.04, nx: 6, ny: 4});

  // ---------- Upper floors, cantilevered and stepped at the rear ----------
  caja(0, XR, 2.9, 5.7, ZF, 13.5, 'ladrillo', NARANJA);
  caja(0, XR, 5.7, 8.2, ZF, 13.15, 'ladrillo', NARANJA);
  caja(0, XR, 8.2, 10.7, ZF, 12.8, 'ladrillo', 0xb87350);
  caja(0, XR, 10.7, 12.5, ZF, 12.4, 'ladrillo', 0xb57052);
  techo(0, XR, 13.15, 13.5, 5.72, 'concreto', CONC);

  // sloping top of the walls and metal roof
  const yF = 13.0, yB = 12.55, zB = 12.4;
  caja(0, XR, 12.5, yF - 0.03, ZF, ZF + 0.12, 'ladrillo', 0xb57052);
  for (const x of [0.01, XR - 0.01]) {
    cuad([x, 12.48, ZF], [x, 12.48, zB], [x, yB, zB], [x, yF, ZF], 'ladrillo', 0xb57052);
  }
  pano('fondo', 0, XR, 12.48, yB, zB, 'ladrillo', 0xb57052);
  inclinado(0, XR + 0.12, yF, ZF - 0.25, yB, zB + 0.1, 'metal', 0x8d8f8e);
  for (let i = 0; i <= 14; i++) {
    const x = 0.05 + i * 0.69;
    inclinado(x, x + 0.07, yF + 0.03, ZF - 0.25, yB + 0.03, zB + 0.1, 'metal', 0x747776);
  }
  caja(0, XR + 0.12, yF - 0.13, yF + 0.04, ZF - 0.3, ZF + 0.02, 'metal', 0xa4a6a3);
  cuad([XR + 0.12, yF - 0.13, ZF - 0.25], [XR + 0.12, yB - 0.13, zB + 0.1],
       [XR + 0.12, yB + 0.03, zB + 0.1], [XR + 0.12, yF + 0.03, ZF - 0.25], 'metal', 0x6c5a4e);
  cuad([XR - 0.01, yF - 0.13, ZF - 0.25], [XR + 0.12, yF - 0.13, ZF - 0.25],
       [XR + 0.12, yB - 0.13, zB + 0.1], [XR - 0.01, yB - 0.13, zB + 0.1], 'metal', 0x6c5a4e);

  // ---------- Main facade finishes ----------
  pano('frente', 0.02, XR - 0.02, 3.2, 5.6, ZF - 0.015, 'ladrillo', ROJO);
  pano('frente', 0.02, XR - 0.02, 5.85, 8.2, ZF - 0.015, 'ladrillo', ROJO);
  pano('frente', 0.02, XR - 0.02, 8.2, 8.95, ZF - 0.015, 'ladrillo', 0x934a37);
  pano('frente', 8.0, XR - 0.02, 8.95, 10.6, ZF - 0.015, 'ladrillo', 0xa95f42);
  pano('frente', 0.02, XR - 0.02, 10.7, 11.3, ZF - 0.015, 'ladrillo', 0xc27449);
  caja(0, XR, 2.9, 3.18, ZF - 0.08, ZF, 'concreto', CREMA);
  caja(0, XR, 5.6, 5.83, ZF - 0.08, ZF, 'concreto', CREMA);
  caja(0, XR, 8.17, 8.32, ZF - 0.05, ZF, 'concreto', 0xa58c78);
  caja(0, XR, 10.58, 10.74, ZF - 0.06, ZF, 'concreto', 0xa39384);
  caja(0, 1.15, 8.95, 10.58, ZF - 0.06, ZF, 'concreto', 0x8f8c87);
  caja(9.45, XR, 8.32, 12.87, ZF - 0.04, ZF, 'concreto', 0xa08f80);
  caja(0, 0.35, 10.74, 12.87, ZF - 0.04, ZF, 'concreto', 0xa08f80);

  // floor 2: pale curtains behind a security grille
  caja(1.25, 7.65, 3.72, 3.83, ZF - 0.12, ZF, 'concreto', 0xa99b8a);
  ventana('frente', 1.35, 7.55, 3.83, 5.45, ZF - 0.02, {vidrio: 0xb5b1a3, marco: 0x6f6a62, grosor: 0.08, nx: 4, ny: 1});
  for (let i = 1; i < 16; i++) {
    const x = 1.35 + i * 6.2 / 16;
    caja(x - 0.015, x + 0.015, 3.85, 5.43, ZF - 0.11, ZF - 0.07, 'metal', 0x77736a);
  }
  for (let j = 1; j < 5; j++) {
    const y = 3.83 + j * 0.324;
    caja(1.38, 7.52, y - 0.015, y + 0.015, ZF - 0.11, ZF - 0.07, 'metal', 0x77736a);
  }

  // floor 3: yellow-green curtains
  caja(1.15, 7.65, 6.27, 6.38, ZF - 0.12, ZF, 'concreto', 0xa99b8a);
  ventana('frente', 1.25, 7.55, 6.38, 8.0, ZF - 0.02, {vidrio: 0xb4bd3c, marco: 0xc9c9bd, grosor: 0.08, nx: 4, ny: 1});
  for (let i = 0; i < 4; i++) {
    const x = 1.95 + i * 1.575;
    pano('frente', x, x + 0.12, 6.48, 7.9, ZF - 0.035, 'vidrio', 0x929d2e);
  }

  // floor 4: white curtains, open dark leaf at left
  caja(1.15, 8.0, 8.88, 8.99, ZF - 0.12, ZF, 'concreto', 0xa99b8a);
  ventana('frente', 1.2, 2.75, 8.99, 10.52, ZF - 0.02, {vidrio: 0x25292c, marco: BLANCO, grosor: 0.07});
  ventana('frente', 2.75, 7.9, 8.99, 10.52, ZF - 0.02, {vidrio: 0xc6cac6, marco: BLANCO, grosor: 0.07, nx: 3, ny: 1});

  // floor 5: almost full-width band below the eave
  ventana('frente', 0.4, 2.1, 11.3, 12.78, ZF - 0.02, {vidrio: 0x3b4044, marco: 0x85898a, grosor: 0.07});
  ventana('frente', 2.1, 9.4, 11.3, 12.78, ZF - 0.02, {vidrio: 0x86929a, marco: 0x85898a, grosor: 0.07, nx: 5, ny: 1});
  for (let i = 1; i < 20; i++) {
    const x = 2.1 + i * 0.365;
    caja(x - 0.015, x + 0.015, 11.33, 12.75, ZF - 0.11, ZF - 0.07, 'metal', 0xa4a9aa);
  }
  for (let j = 1; j < 4; j++) {
    const y = 11.3 + j * 0.37;
    caja(2.13, 9.37, y - 0.015, y + 0.015, ZF - 0.11, ZF - 0.07, 'metal', 0xa4a9aa);
  }

  // ---------- Right side: exposed brick and concrete frame ----------
  const pisos = [[3.1, 5.7, 13.5], [5.7, 8.2, 13.15], [8.2, 10.7, 12.8], [10.7, 12.5, 12.4]];
  const tonos = [0xb98362, 0xbd7850, 0xb46a49, 0xc07b56, 0xad694c];
  const ejes = [-0.7, 2.4, 5.6, 8.8, 12.0];
  pisos.forEach((f, k) => {
    for (let i = 0; i < 4; i++) {
      pano('der', ejes[i] + 0.1, ejes[i + 1], f[0] + 0.1, f[1] - 0.1, XR + 0.01, 'ladrillo', tonos[(i * 2 + k * 3) % 5]);
    }
    for (const z of ejes) caja(XR - 0.05, XR + 0.03, f[0], f[1], z, z + 0.22, 'concreto', 0xa58f7c);
    caja(XR - 0.05, XR + 0.03, f[1] - 0.12, f[1] + 0.08, ZF, f[2], 'concreto', 0xa3917f);
    // thin intermediate tie beam
    caja(XR - 0.05, XR + 0.025, f[0] + 1.25, f[0] + 1.33, ZF, 8.8, 'concreto', 0xad8468);
  });
  // worn render on floor 2
  pano('der', 0.2, 5.5, 3.35, 5.45, XR + 0.032, 'concreto', 0xb7a58a);
  pano('der', 5.9, 8.7, 3.35, 5.0, XR + 0.032, 'concreto', 0xa99a80);

  // small irregular windows
  const vs = [[9.2, 10.2, 11.0, 12.1], [10.4, 11.3, 8.8, 9.95], [11.0, 11.9, 6.3, 7.5],
              [7.9, 8.5, 6.5, 7.5], [9.2, 10.0, 3.8, 5.0], [12.35, 13.2, 3.6, 4.8]];
  for (const v of vs) {
    ventana('der', v[0], v[1], v[2], v[3], XR + 0.03, {vidrio: 0x46545a, marco: 0x6f7770, grosor: 0.06, nx: 2, ny: 2});
    caja(XR - 0.02, XR + 0.12, v[2] - 0.09, v[2], v[0] - 0.08, v[1] + 0.08, 'concreto', CONC);
  }

  // ground-floor ledge, buttresses and base
  caja(XR - 0.05, 10.2, 2.88, 3.1, 0, 13.5, 'concreto', 0x81786d);
  for (const z of [0, 1.5, 4.9, 8.5, 11.4, 13.15]) {
    caja(XR - 0.05, 10.1, 0, 2.9, z, z + 0.33, 'concreto', 0x90867a);
    cuad([10.1, 2.3, z], [10.1, 2.3, z + 0.33], [10.19, 2.9, z + 0.33], [10.19, 2.9, z], 'concreto', 0x90867a);
  }
  caja(XR - 0.05, 9.98, 0, 0.25, 0, 13.5, 'concreto', 0x8b8278);
  caja(XR - 0.05, 10.2, 0, 0.45, 1.83, 4.9, 'concreto', 0x99948b);
  pano('der', 0.4, 1.4, 0.4, 1.7, XR + 0.015, 'liso', 0x5c7486);

  // ---------- Graffiti ----------
  const trazos = (z0, y0, w, h, p, g, color, lista) => {
    for (const s of lista) {
      const az = z0 + s[0] * w, ay = y0 + s[1] * h, bz = z0 + s[2] * w, by = y0 + s[3] * h;
      const L = Math.sqrt((bz - az) * (bz - az) + (by - ay) * (by - ay));
      const nz = -(by - ay) / L * g / 2, ny = (bz - az) / L * g / 2;
      cuad([p, ay + ny, az + nz], [p, by + ny, bz + nz], [p, by - ny, bz - nz], [p, ay - ny, az - nz], 'liso', color);
    }
  };
  const S = [[1,1,0,.85],[0,.85,.1,.55],[.1,.55,.95,.45],[.95,.45,.9,.1],[.9,.1,0,0]];
  const E = [[.1,0,.1,1],[.1,1,1,.95],[.1,.5,.8,.52],[.1,0,1,.05]];
  const K = [[.1,0,.1,1],[.1,.45,1,1],[.1,.55,1,0]];
  const M = [[0,0,.1,1],[.1,1,.5,.4],[.5,.4,.9,1],[.9,1,1,0]];
  const O = [[.1,.1,0,.8],[0,.8,.6,1],[.6,1,1,.6],[1,.6,.8,0],[.8,0,.1,.1]];
  const pinta = (letras, z, y, w, h, p, fuera, dentro) => {
    letras.forEach((l, i) => {
      trazos(z + i * w * 1.2, y, w, h, p, 0.28, fuera, l);
      trazos(z + i * w * 1.2, y, w, h, p + 0.012, 0.14, dentro, l);
    });
  };
  const PU = XR + 0.045, PB = XR + 0.02;
  pinta([S, E, K], 4.9, 6.1, 0.8, 1.05, PU, 0x25232a, 0xd9d8d8);
  pinta([O, E, S, O], 1.0, 6.75, 0.65, 0.7, PU, 0x8a6a96, 0xc3adc6);
  pinta([M, S, E], 0.6, 3.7, 1.15, 1.25, PU, 0x2a2927, 0xcfc8b6);
  pinta([K, O], 6.2, 3.6, 0.9, 1.15, PU, 0x26302a, 0x71806c);
  pinta([K, E], 2.3, 0.85, 0.9, 1.4, PB, 0x9c4a4a, 0xc99a90);
  pinta([O, S, E], 5.5, 0.65, 0.8, 1.6, PB, 0x232523, 0xb9bda9);
  pinta([M], 9.4, 0.7, 1.2, 1.4, PB, 0x5f2f35, 0xb35a5c);

  // ---------- Cream downpipe at the front corner ----------
  caja(XR - 0.01, XR + 0.11, 3.1, 12.75, -0.42, -0.3, 'liso', TUBO);
  caja(XR - 0.01, XR + 0.11, 2.62, 3.1, -0.42, -0.3, 'liso', TUBO);
  caja(XR - 0.01, XR + 0.11, 2.62, 2.74, -0.42, 0.02, 'liso', TUBO);
  caja(10.08, 10.19, 0.1, 2.7, 0.05, 0.16, 'liso', TUBO);
  caja(XR, 10.19, 2.62, 2.74, 0, 0.16, 'liso', TUBO);

  // ---------- Left party wall ----------
  for (const f of pisos) {
    caja(-0, 0.03, f[1] - 0.12, f[1], ZF, f[2], 'concreto', 0xa3917f);
  }

  // ---------- Rear facade (inferred) ----------
  for (const f of pisos) {
    const alto = f[1] - f[0];
    caja(0, XR, f[1] - 0.15, f[1], f[2] - 0.05, f[2] + (f[2] < 13.4 ? 0.03 : 0), 'concreto', 0xa3917f);
    for (const x of [1.4, 6.2]) {
      const y0 = f[0] + alto * 0.36, y1 = f[1] - 0.3;
      ventana('fondo', x, x + 2, y0, y1, f[2] - (f[2] > 13.4 ? 0.02 : 0), {vidrio: 0x56636a, marco: 0x8b8f8c, grosor: 0.06, saliente: 0.02, nx: 2, ny: 1});
    }
  }
}
