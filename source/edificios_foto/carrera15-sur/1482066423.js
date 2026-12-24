export const medidas = { ancho: 11.9, fondo: 15.4, alto: 11.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.9, B = 15.2;
  const BLANCO = 0xd9d5c8, CREMA = 0xc4bda9, NEGRO = 0x1b1b1e, NEGRO2 = 0x29292d;
  const OSCURO = 0x2a3238, AZUL = 0x54809c, REJA = 0xe2e0d8, LATERAL = 0xb5b0a4;
  const PB = 0.5;    // ground floor recess
  const VB = -0.55;  // plane of the projecting right-hand bay
  const X0 = 7.2, X1 = 11.8;

  // ---------- massing ----------
  caja(0, W, 0, 3.1, PB, B, 'concreto', BLANCO);
  caja(0, W, 3.1, 11.3, 0, B, 'concreto', BLANCO);
  cuad([0, 3.1, 0], [W, 3.1, 0], [W, 3.1, PB], [0, 3.1, PB], 'liso', 0x8f8b82);
  caja(X0, X1, 3.2, 11.3, VB, 0, 'concreto', BLANCO);
  cuad([X0, 3.2, VB], [X1, 3.2, VB], [X1, 3.2, 0], [X0, 3.2, 0], 'liso', NEGRO2);

  // party walls
  pano('izq', 0.02, B, 3.1, 11.3, 0, 'concreto', LATERAL);
  pano('der', 0.02, B, 3.1, 11.3, W, 'concreto', LATERAL);

  // ---------- roof ----------
  techo(0.2, W - 0.2, 0.2, B - 0.2, 11.32, 'concreto', 0x85827b);
  caja(0, W, 11.3, 11.75, 0, 0.2, 'concreto', BLANCO);
  caja(0, W, 11.3, 11.75, B - 0.2, B, 'concreto', LATERAL);
  caja(0, 0.2, 11.3, 11.75, 0.2, B - 0.2, 'concreto', LATERAL);
  caja(W - 0.2, W, 11.3, 11.75, 0.2, B - 0.2, 'concreto', LATERAL);
  caja(0, X0, 11.62, 11.8, -0.1, 0.24, 'liso', NEGRO2);
  caja(X0 - 0.05, X1 + 0.05, 11.3, 11.5, VB - 0.08, 0, 'liso', NEGRO2);
  techo(X0, X1, VB, 0, 11.51, 'concreto', 0x85827b);
  // low skylight over the stairwell
  caja(4.6, 6.6, 11.3, 11.6, 7, 9, 'concreto', LATERAL);
  techo(4.7, 6.5, 7.1, 8.9, 11.62, 'vidrio', 0x6f8790);

  // ---------- black slab bands ----------
  caja(0, X0, 3.1, 3.35, -0.16, 0, 'liso', NEGRO);
  caja(0, X0, 5.7, 6.0, -0.1, 0, 'liso', NEGRO);
  caja(0, X0, 8.42, 8.72, -0.1, 0, 'liso', NEGRO);

  // slender white piers framing the window bays
  const tramos = [[3.35, 5.7], [6.0, 8.42], [8.72, 11.3]];
  for (const [a, b] of tramos) {
    caja(0, 0.22, a, b, -0.08, 0, 'concreto', BLANCO);
    caja(3.36, 3.56, a, b, -0.08, 0, 'concreto', BLANCO);
    caja(X0 - 0.16, X0, a, b, -0.08, 0, 'concreto', BLANCO);
  }

  // ---------- left and middle windows, floors 2-4 ----------
  function hueco(a0, a1, y0, y1, vidrio) {
    const t = 0.13, s = -0.15;
    caja(a0 - t, a1 + t, y1, y1 + t, s, 0, 'liso', CREMA);
    caja(a0 - t, a1 + t, y0 - t, y0, s - 0.04, 0, 'liso', CREMA);
    caja(a0 - t, a0, y0, y1, s, 0, 'liso', CREMA);
    caja(a1, a1 + t, y0, y1, s, 0, 'liso', CREMA);
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: vidrio, marco: 0xb9b6aa, grosor: 0.05, saliente: 0.05});
    const w = a1 - a0;
    for (const f of [0.22, 0.78]) {
      caja(a0 + w * f - 0.025, a0 + w * f + 0.025, y0, y1, -0.06, 0, 'metal', 0xb9b6aa);
    }
  }
  const niveles = [[4.05, 5.45, AZUL], [6.92, 8.2, OSCURO], [9.6, 10.95, OSCURO]];
  for (const [y0, y1, v] of niveles) {
    hueco(0.55, 3.1, y0, y1, v);
    hueco(3.8, 6.8, y0, y1, v);
  }
  // blinds seen as fine horizontal lines behind the blue panes
  for (const [a0, a1] of [[0.6, 3.05], [3.85, 6.75]]) {
    for (let k = 1; k < 7; k++) {
      pano('frente', a0, a1, 4.05 + k * 0.2, 4.065 + k * 0.2, -0.025, 'liso', 0x86a9bd);
    }
  }
  // posters in the middle second-floor window
  pano('frente', 4.62, 5.0, 4.45, 5.15, -0.035, 'liso', 0xc9dbe4);
  pano('frente', 5.25, 5.7, 4.4, 5.1, -0.035, 'liso', 0x3b8fc4);

  // ---------- company sign under the third-floor middle window ----------
  caja(3.6, X0, 5.98, 6.74, -0.2, 0, 'liso', NEGRO);
  aviso('frente', 3.8, 4.35, 6.05, 6.68, -0.215, 'B', {fondo: NEGRO, tinta: 0xf2f2f2});
  aviso('frente', 4.4, 7.05, 6.1, 6.64, -0.215, 'RAMGOBITAR', {fondo: NEGRO, tinta: 0xf2f2f2});

  // ---------- projecting right-hand bay ----------
  // floor 2
  caja(X0 - 0.05, X1 + 0.05, 3.2, 3.4, VB - 0.14, 0, 'liso', NEGRO);
  caja(X0 - 0.03, X1 + 0.03, 3.4, 4.08, VB - 0.08, 0, 'liso', NEGRO2);
  caja(X0 - 0.05, X1 + 0.05, 4.08, 4.16, VB - 0.12, 0, 'liso', NEGRO);
  // floor 3 parapet
  caja(X0 - 0.05, X1 + 0.05, 5.65, 6.0, VB - 0.12, 0, 'liso', NEGRO);
  caja(X0 - 0.03, X1 + 0.03, 6.0, 6.78, VB - 0.08, 0, 'liso', NEGRO2);
  caja(X0 - 0.05, X1 + 0.05, 6.78, 6.86, VB - 0.12, 0, 'liso', NEGRO);
  // floor 4 slab and pale parapet
  caja(X0 - 0.05, X1 + 0.05, 8.38, 8.72, VB - 0.12, 0, 'liso', NEGRO);
  caja(X0 - 0.03, X1 + 0.03, 9.45, 9.55, VB - 0.08, 0, 'liso', CREMA);

  for (const [y0, y1] of [[4.16, 5.65], [6.86, 8.38], [9.55, 11.0]]) {
    ventana('frente', X0 + 0.12, X1 - 0.08, y0, y1, VB, {vidrio: OSCURO, marco: 0x3a3a3c, grosor: 0.06, nx: 4});
    pano('izq', VB + 0.06, -0.1, y0 + 0.04, y1 - 0.04, X0 - 0.012, 'vidrio', OSCURO);
    pano('der', VB + 0.06, -0.04, y0 + 0.04, y1 - 0.04, X1 + 0.012, 'vidrio', OSCURO);
  }
  // fine security grid over the second-floor bay window
  for (let k = 0; k <= 22; k++) {
    const x = X0 + 0.14 + k * (4.36 / 22);
    caja(x - 0.009, x + 0.009, 4.16, 5.65, VB - 0.09, VB, 'metal', 0x77776f);
  }
  for (let k = 1; k < 7; k++) {
    const y = 4.16 + k * 0.213;
    pano('frente', X0 + 0.12, X1 - 0.08, y - 0.008, y + 0.008, VB - 0.095, 'metal', 0x77776f);
  }

  function disco(cx, cy, r, z, color) {
    const n = 24, p = [];
    for (let i = 0; i <= n; i++) {
      const t = i * Math.PI * 2 / n;
      p.push([cx + r * Math.cos(t), cy + r * Math.sin(t), z]);
    }
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p[i], p[i + 1], p[i + 2], 'liso', color);
  }
  disco(9.55, 4.88, 0.46, VB - 0.105, 0xd8d8d2);

  // ---------- ground floor: black garage gate ----------
  caja(0.2, 4.15, 0, 3.1, PB - 0.08, PB, 'metal', NEGRO);
  for (let k = 0; k <= 26; k++) {
    const x = 0.36 + k * (3.6 / 26);
    caja(x - 0.02, x + 0.02, 0.08, 2.42, PB - 0.11, PB - 0.08, 'metal', NEGRO2);
  }
  caja(0.2, 4.15, 2.42, 2.54, PB - 0.14, PB - 0.08, 'metal', 0x111113);
  caja(2.15, 2.2, 0.05, 2.42, PB - 0.125, PB - 0.08, 'metal', 0x0c0c0e);
  rejilla(0.3, 4.05, 2.56, 3.05, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, PB - 0.08, {vidrio: 0x30363a, marco: NEGRO, grosor: 0.05, saliente: 0.04});
  }, {margenX: 0.05, margenY: 0.03});
  // round logo on the gate
  disco(2.3, 1.5, 0.52, PB - 0.13, 0xeeeeea);
  aviso('frente', 2.13, 2.47, 1.56, 1.93, PB - 0.14, 'B', {fondo: 0xeeeeea, tinta: 0x222222});
  aviso('frente', 1.88, 2.72, 1.38, 1.54, PB - 0.14, 'RAMGOBITAR', {fondo: 0xeeeeea, tinta: 0x222222});
  disco(2.3, 1.2, 0.13, PB - 0.14, 0xb5382f);
  aviso('frente', 2.23, 2.37, 1.12, 1.28, PB - 0.15, 'P', {fondo: 0xeeeeea, tinta: 0x222222});

  // intercom and small plates
  caja(4.27, 4.43, 1.35, 1.65, PB - 0.06, PB, 'metal', 0x2b2b2d);
  caja(4.3, 4.72, 2.62, 2.86, PB - 0.03, PB, 'liso', 0xb9a58c);
  caja(7.4, 7.72, 2.68, 2.86, PB - 0.03, PB, 'liso', 0x5b4a3c);

  // ---------- ground floor: windows with white staggered grilles ----------
  function reja(a0, a1, y0, y1) {
    ventana('frente', a0, a1, y0, y1, PB, {vidrio: 0x343a3c, marco: REJA, grosor: 0.07, saliente: 0.1});
    const n = Math.max(4, Math.round((a1 - a0) / 0.19));
    const paso = (a1 - a0) / n;
    for (let i = 1; i < n; i++) {
      const x = a0 + i * paso;
      caja(x - 0.015, x + 0.015, y0, y1, PB - 0.09, PB, 'metal', REJA);
    }
    const filas = 5, h = (y1 - y0) / filas;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < filas; j++) {
        const y = y0 + (j + (i % 2 ? 0.3 : 0.75)) * h;
        pano('frente', a0 + i * paso, a0 + (i + 1) * paso, y - 0.018, y + 0.018, PB - 0.085, 'metal', REJA);
      }
    }
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, PB - 0.12, PB, 'concreto', CREMA);
  }
  reja(4.75, 7.3, 0.16, 2.5);
  reja(7.72, 10.05, 0.16, 2.5);
  reja(10.45, 11.5, 0.16, 2.5);

  // graffiti above the central grille
  function trazo(x0, y0, x1, y1) {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * 0.022, ny = dx / l * 0.022, z = PB - 0.012;
    cuad([x0 - nx, y0 - ny, z], [x1 - nx, y1 - ny, z], [x1 + nx, y1 + ny, z], [x0 + nx, y0 + ny, z], 'liso', 0x252528);
  }
  const g = [
    [8.2, 2.95, 8.28, 2.6], [8.28, 2.6, 8.52, 2.68], [8.52, 2.68, 8.58, 2.98],
    [8.68, 2.6, 8.84, 3.0], [8.84, 3.0, 9.0, 2.6], [8.72, 2.76, 9.0, 2.78],
    [9.4, 2.98, 9.12, 2.92], [9.12, 2.92, 9.36, 2.76], [9.36, 2.76, 9.1, 2.6],
    [9.5, 2.8, 9.86, 2.84], [9.68, 2.98, 9.68, 2.64]
  ];
  for (const s of g) trazo(s[0], s[1], s[2], s[3]);

  // ---------- back facade ----------
  for (const [y0, y1] of [[4.2, 5.5], [6.9, 8.2], [9.6, 10.9]]) {
    for (const [a0, a1] of [[0.9, 3.3], [4.9, 7.0], [8.6, 11.0]]) {
      ventana('fondo', a0, a1, y0, y1, B, {vidrio: OSCURO, marco: 0xb9b6aa, nx: 3});
      caja(a0 - 0.08, a1 + 0.08, y0 - 0.1, y0, B, B + 0.12, 'concreto', CREMA);
    }
  }
  ventana('fondo', 0.9, 3.3, 1.0, 2.4, B, {vidrio: OSCURO, marco: 0xb9b6aa, nx: 3});
  ventana('fondo', 8.6, 11.0, 1.0, 2.4, B, {vidrio: OSCURO, marco: 0xb9b6aa, nx: 3});
  caja(5.4, 6.4, 0, 2.2, B, B + 0.05, 'metal', 0x4a4a4c);
}
