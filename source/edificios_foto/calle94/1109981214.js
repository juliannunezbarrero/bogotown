export const medidas = { ancho: 22, fondo: 26.9, alto: 35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9e6, W2 = 0xd9d9d6, NEG = 0x24272a, GRIS = 0x8d8f90;
  const VD = 0x39444a, VM = 0x5f6f77, VL = 0x9fadb2, CREMA = 0xd6d4cb;
  const X0 = 0.1, X1 = 21.9, ZB = 26.8, ZW = 2.3, ZG = 3.2;
  const N = 10, H = 2.78, L0 = 4.2, ROOF = L0 + N * H; // 32.0
  const R0 = 13.5, R1 = 16.5, RD = 1.3; // side recesses

  // slab with a visible underside
  const losa = (x0, x1, y0, y1, z0, z1, col) => {
    caja(x0, x1, y0, y1, z0, z1, 'liso', col);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], 'liso', W2);
  };
  // horizontal-bar railings: solid handrail, flat lower bars and posts
  const barX = (a0, a1, y, z) => {
    const zm = z + 0.025;
    caja(a0, a1, y + 0.94, y + 1.01, z, z + 0.05, 'metal', NEG);
    for (let k = 0; k < 3; k++) {
      const yy = y + 0.25 + k * 0.23;
      cuad([a0, yy, zm], [a1, yy, zm], [a1, yy + 0.05, zm], [a0, yy + 0.05, zm], 'metal', NEG);
    }
    for (let k = 0; k < 3; k++) {
      const x = a0 + (a1 - a0 - 0.05) * k / 2;
      cuad([x, y, zm], [x + 0.05, y, zm], [x + 0.05, y + 0.95, zm], [x, y + 0.95, zm], 'metal', NEG);
    }
  };
  const barZ = (z0, z1, y, x) => {
    const xm = x + 0.025;
    caja(x, x + 0.05, y + 0.94, y + 1.0, z0, z1, 'metal', NEG);
    for (let k = 0; k < 3; k++) {
      const yy = y + 0.25 + k * 0.23;
      cuad([xm, yy, z0], [xm, yy, z1], [xm, yy + 0.05, z1], [xm, yy + 0.05, z0], 'metal', NEG);
    }
  };

  // ---------- main massing ----------
  caja(X0, X1, 0, 3.7, ZG, ZB, 'liso', W);
  caja(X0, X1, 3.6, ROOF, ZW, R0, 'liso', W);
  caja(X0 + RD, X1 - RD, 3.7, ROOF, R0, R1, 'liso', W2);
  caja(X0, X1, 3.7, ROOF, R1, ZB, 'liso', W);
  cuad([X0, 3.6, ZW], [X1, 3.6, ZW], [X1, 3.6, ZG], [X0, 3.6, ZG], 'liso', W2);

  // ---------- ground floor ----------
  caja(X0, X1, 0, 0.45, 1.0, ZG, 'concreto', 0xb9b7b0);
  for (let s = 0; s < 3; s++)
    caja(9.4, 12.6, 0, 0.45 - 0.14 * (s + 1), 1.0 - 0.3 * (s + 1), 1.0 - 0.3 * s, 'concreto', 0xa9a7a0);
  const cols = [[0.1, 1.0], [3.1, 3.9], [7.6, 8.4], [13.6, 14.4], [18.1, 18.9], [21.0, 21.9]];
  for (const c of cols) caja(c[0], c[1], 0, 3.72, 1.05, 2.0, 'liso', W);
  // timber louvres in the outer bays
  for (const b of [[1.0, 3.1], [18.9, 21.0]]) {
    pano('frente', b[0], b[1], 0.45, 3.4, ZG - 0.02, 'liso', 0x2b2622);
    for (let k = 0; k < 11; k++) {
      const y = 0.6 + k * 0.25;
      caja(b[0], b[1], y, y + 0.13, ZG - 0.08, ZG, 'liso', 0xb59f80);
    }
  }
  ventana('frente', 3.9, 7.7, 0.55, 3.35, ZG, {vidrio: VD, marco: NEG, nx: 4, ny: 1});
  ventana('frente', 14.3, 18.1, 0.55, 3.35, ZG, {vidrio: VD, marco: NEG, nx: 4, ny: 1});
  // glazed lobby entrance
  ventana('frente', 8.2, 9.9, 0.5, 3.35, ZG, {vidrio: VD, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 9.95, 12.05, 0.47, 3.35, ZG, {vidrio: VM, marco: NEG, grosor: 0.1, saliente: 0.12, nx: 2, ny: 1});
  ventana('frente', 12.1, 13.8, 0.5, 3.35, ZG, {vidrio: VD, marco: NEG, nx: 2, ny: 1});
  // garden hedges against the plinth
  for (const h of [[1.0, 8.6], [13.4, 21.0]]) {
    caja(h[0], h[1], 0, 0.3, 0.3, 1.02, 'liso', W);
    caja(h[0] + 0.1, h[1] - 0.1, 0.3, 0.8, 0.38, 1.02, 'liso', 0x4b6038);
  }

  // ---------- front facade, floor by floor ----------
  const tonoIzq = [VD, VD, VD, VD, CREMA, CREMA, VL, VL, VM, VL];
  const tonoDer = [VD, VM, VD, VD, VM, VL, VM, VL, VM, VL];
  for (let i = 0; i < N; i++) {
    const L = L0 + i * H;
    const yt = L + H - 0.6;
    // open balconies: outer left, two central ones, outer right
    const bal = [[0.1, 3.0, 0.85], [8.0, 10.85, 0.95], [11.15, 14.0, 0.95], [19.0, 21.9, 0.85]];
    bal.forEach((b, j) => {
      losa(b[0], b[1], L - 0.5, L + 0.05, b[2], ZW, W);
      barX(b[0] + 0.03, b[1] - 0.03, L + 0.05, b[2] + 0.05);
      const d0 = j === 0 ? 0.6 : j === 3 ? 19.15 : b[0] + 0.25;
      const d1 = j === 0 ? 2.85 : j === 3 ? 21.4 : b[1] - 0.25;
      ventana('frente', d0, d1, L + 0.06, L + 2.2, ZW, {vidrio: (i + j) % 4 === 1 ? VM : VD, marco: NEG, nx: 2, ny: 1});
    });
    barZ(0.9, ZW, L + 0.05, 0.13);
    barZ(0.9, ZW, L + 0.05, 21.82);

    // projecting glazed bays
    [[3.0, 8.0, tonoIzq[i]], [14.0, 19.0, tonoDer[i]]].forEach((b) => {
      const a0 = b[0], a1 = b[1], col = b[2];
      losa(a0, a1, L - 0.6, L + 0.2, 0.1, ZW, W);
      const top = i === N - 1 ? ROOF : yt;
      caja(a0 + 0.08, a1 - 0.08, L + 0.2, top, 0.18, ZW, col === CREMA ? 'liso' : 'vidrio', col);
      if (col === CREMA) {
        // drawn blinds behind the glass: a glazed strip stays visible below
        pano('frente', a0 + 0.1, a1 - 0.1, L + 0.2, L + 0.95, 0.165, 'vidrio', VL);
      }
      // dark handrail and bottom rail
      caja(a0 + 0.02, a1 - 0.02, L + 0.92, L + 1.0, 0.11, 0.2, 'metal', NEG);
      caja(a0 + 0.02, a1 - 0.02, L + 0.2, L + 0.27, 0.12, 0.2, 'metal', NEG);
      for (const x of [a0 + 0.02, a1 - 0.09]) {
        caja(x, x + 0.07, L + 0.92, L + 1.0, 0.2, ZW, 'metal', NEG);
      }
      // slim glazing joints
      for (let k = 0; k <= 4; k++) {
        const x = a0 + 0.07 + k * (a1 - a0 - 0.18) / 4;
        caja(x, x + 0.04, L + 0.2, k % 4 === 0 ? top : L + 0.95, 0.14, 0.2, 'metal', k % 4 === 0 ? GRIS : NEG);
      }
    });
  }

  // central dividing wall
  caja(10.85, 11.15, 3.6, ROOF + 0.7, 0.75, ZW + 0.1, 'liso', W);

  // plants on some balconies
  const planta = (x, y, z, h) => {
    caja(x, x + 0.32, y, y + 0.32, z, z + 0.32, 'liso', 0x9a5a40);
    caja(x - 0.08, x + 0.4, y + 0.32, y + h, z - 0.04, z + 0.4, 'liso', 0x55703c);
  };
  const p0 = L0 + 0.05;
  planta(0.6, p0, 1.15, 0.95); planta(1.4, p0, 1.15, 0.85); planta(2.3, p0, 1.15, 1.05);
  planta(8.5, p0, 1.2, 1.7); planta(9.8, p0, 1.2, 1.5);
  planta(11.7, p0, 1.2, 0.9); planta(12.7, p0, 1.2, 0.8);
  planta(19.6, p0, 1.15, 0.95); planta(20.4, p0, 1.15, 0.95); planta(21.1, p0, 1.15, 0.9);
  caja(8.3, 10.6, L0 + 3 * H + 0.05, L0 + 3 * H + 1.15, 1.1, 1.45, 'liso', 0x6d7f3f);

  // ---------- side facades ----------
  for (const lado of ['izq', 'der']) {
    const der = lado === 'der';
    const p = der ? X1 : X0;
    const pr = der ? X1 - RD : X0 + RD;
    const rx0 = der ? X1 - RD : X0, rx1 = der ? X1 : X0 + RD;
    for (let i = 0; i < N; i++) {
      const L = L0 + i * H;
      ventana(lado, 3.6, 5.6, L + 0.3, L + 2.2, p, {vidrio: VD, marco: NEG, nx: 2, ny: 1});
      ventana(lado, 8.0, 10.8, L + 0.75, L + 2.2, p, {vidrio: VM, marco: NEG, nx: 3, ny: 1});
      ventana(lado, 19.4, 21.8, L + 0.75, L + 2.2, p, {vidrio: VM, marco: NEG, nx: 2, ny: 1});
      // recessed service balconies
      losa(rx0, rx1, L - 0.35, L + 0.05, R0, R1, W);
      barZ(R0, R1, L + 0.05, der ? X1 - 0.1 : X0 + 0.05);
      ventana(lado, R0 + 0.4, R1 - 0.4, L + 0.06, L + 2.15, pr, {vidrio: VD, marco: NEG, nx: 2, ny: 1});
    }
    ventana(lado, 5.0, 7.5, 1.6, 2.9, p, {vidrio: VD, marco: NEG, nx: 2, ny: 1});
    ventana(lado, 18.5, 21.0, 1.6, 2.9, p, {vidrio: VD, marco: NEG, nx: 2, ny: 1});
  }

  // ---------- back facade (inferred) ----------
  for (let i = 0; i < N; i++) {
    const L = L0 + i * H;
    for (const w of [[1.6, 4.0], [5.8, 8.6], [13.4, 16.2], [18.0, 20.4]])
      ventana('fondo', w[0], w[1], L + 0.7, L + 2.2, ZB, {vidrio: VM, marco: NEG, nx: 1, ny: 1});
    ventana('fondo', 10.4, 11.6, L + 1.0, L + 2.1, ZB, {vidrio: VD, marco: NEG});
  }
  pano('fondo', 9.8, 12.2, 0, 2.5, ZB + 0.02, 'metal', 0x55585a);
  ventana('fondo', 2.5, 6.5, 1.2, 2.8, ZB, {vidrio: VD, marco: NEG, nx: 3, ny: 1});
  ventana('fondo', 15.5, 19.5, 1.2, 2.8, ZB, {vidrio: VD, marco: NEG, nx: 3, ny: 1});

  // ---------- roof ----------
  // slab closing the side recesses and the top balconies
  losa(X0, X1, ROOF - 0.3, ROOF + 0.05, R0 - 0.05, R1 + 0.05, W);
  losa(X0, 3.0, ROOF - 0.35, ROOF + 0.1, 0.85, ZW + 0.05, W);
  losa(8.0, 14.0, ROOF - 0.35, ROOF + 0.1, 0.95, ZW + 0.05, W);
  losa(19.0, X1, ROOF - 0.35, ROOF + 0.1, 0.85, ZW + 0.05, W);
  techo(X0 + 0.15, X1 - 0.15, ZW, ZB - 0.15, ROOF + 0.07, 'concreto', 0xa7a5a0);
  // parapets
  caja(X0, X1, ROOF, ROOF + 0.7, ZW, ZW + 0.18, 'liso', W);
  caja(X0, X1, ROOF, ROOF + 0.7, ZB - 0.18, ZB, 'liso', W);
  caja(X0, X0 + 0.18, ROOF, ROOF + 0.7, ZW + 0.18, ZB - 0.18, 'liso', W);
  caja(X1 - 0.18, X1, ROOF, ROOF + 0.7, ZW + 0.18, ZB - 0.18, 'liso', W);

  // penthouse glass crowns over the two glazed bays
  for (const a0 of [3.0, 14.0]) {
    const a1 = a0 + 5, yb = ROOF - 0.02, ym = ROOF + 0.12, yt = ROOF + 1.5;
    caja(a0, a1, ROOF, yt, ZW, 7.5, 'liso', W);
    inclinado(a0 + 0.08, a1 - 0.08, ym, 0.18, yt, ZW, 'vidrio', VL);
    for (const x of [a0 + 0.08, a1 - 0.08])
      cuad([x, yb, 0.18], [x, yb, ZW], [x, yt, ZW], [x, ym, 0.18], 'vidrio', VL);
    caja(a0 + 0.03, a1 - 0.03, ROOF - 0.05, ym, 0.12, 0.22, 'metal', GRIS);
    caja(a0 + 0.03, a1 - 0.03, yt - 0.06, yt + 0.06, ZW - 0.06, ZW + 0.1, 'metal', GRIS);
    for (let k = 0; k <= 4; k++) {
      const x = a0 + 0.08 + k * (a1 - a0 - 0.22) / 4;
      cuad([x, ym + 0.02, 0.17], [x + 0.06, ym + 0.02, 0.17], [x + 0.06, yt + 0.02, ZW], [x, yt + 0.02, ZW], 'metal', GRIS);
    }
    ventana('fondo', a0 + 1, a1 - 1, ROOF + 0.2, yt - 0.15, 7.5, {vidrio: VD, marco: NEG, nx: 3, ny: 1});
  }
  // lift and stair housing
  caja(8.4, 13.6, ROOF, 34.8, 11.5, 17.5, 'liso', W);
  caja(8.25, 13.75, 34.8, 35, 11.35, 17.65, 'liso', W2);
  ventana('der', 13.2, 14.8, ROOF + 1.2, ROOF + 2.1, 13.6, {vidrio: VD, marco: NEG});
  pano('fondo', 10.3, 11.3, ROOF + 0.07, ROOF + 2.2, 17.52, 'metal', 0x6a6d6f);
  // roof-terrace planting and railing on the right edge
  caja(20.9, 21.72, ROOF, ROOF + 1.15, 8.5, 13.0, 'liso', 0x4f663b);
  baranda('der', 14.0, 26.0, ROOF + 0.7, X1 - 0.1, {alto: 0.6, color: NEG, cada: 1.0});
}
