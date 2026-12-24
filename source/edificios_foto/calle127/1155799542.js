export const medidas = { ancho: 18.0, fondo: 21.3, alto: 44.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PANEL = 0x4b4b50, PANEL2 = 0x424247, JUNTA = 0x2b2b2f, OSC = 0x24272c;
  const ALU = 0x8d9088, VID = 0x7390b2, VID2 = 0x66829f, PIEDRA = 0x7b7773;
  const X0 = 6.3, X1 = 17.8, ZB = 20.9;   // tower
  const W0 = 0.2, WZ = 1.15;              // left wing
  const YF0 = 4.5, YF1 = 7.5, YT = 8.7, YR = 42.3;

  // bar attached to a wall plane, projecting outwards
  const barra = (cara, a0, a1, y0, y1, p, s, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + s, mat, col);
    else if (cara === 'izq') caja(p - s, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + s, y0, y1, a0, a1, mat, col);
  };
  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  const juntas = (cara, a0, a1, y0, y1, p, nx, ny) => {
    const q = fuera(cara, p, 0.012);
    for (let i = 1; i < nx; i++) {
      const a = a0 + (a1 - a0) * i / nx;
      pano(cara, a - 0.015, a + 0.015, y0, y1, q, 'liso', JUNTA);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      pano(cara, a0, a1, y - 0.015, y + 0.015, q, 'liso', JUNTA);
    }
  };

  // ---------- TOWER VOLUMES ----------
  caja(X0, X1, 0, YF0, 0.35, ZB, 'liso', PANEL2);
  caja(X0, X1, YF0, YF1, -0.15, ZB, 'liso', PANEL);
  caja(X0, X1, YF1, YT, 1.2, ZB, 'liso', OSC);
  caja(X0, X1, YT, YR, 0, ZB, 'liso', 0x3a4048);
  // soffits
  cuad([X0, YT - 0.01, 0], [X1, YT - 0.01, 0], [X1, YT - 0.01, 1.2], [X0, YT - 0.01, 1.2], 'liso', 0x77766f);
  cuad([X0, YF0 - 0.01, -0.15], [X1, YF0 - 0.01, -0.15], [X1, YF0 - 0.01, 0.35], [X0, YF0 - 0.01, 0.35], 'liso', OSC);

  // ---------- CURTAIN WALL ----------
  const mayores = [13.9, 21.1, 28.3, 35.5];
  const tramos = [[YT, 13.9, [10.25]]];
  mayores.forEach((m, i) => {
    tramos.push([m, i < 3 ? mayores[i + 1] : YR, [m + 2.9, m + 4.2]]);
  });
  const cortina = (cara, a0, a1, p, n, desde, s, e0, e1) => {
    const paso = (a1 - a0) / n;
    for (let t = desde; t < tramos.length; t++) {
      const [b, c, med] = tramos[t];
      const ys = [b].concat(med, [c]);
      for (let k = 0; k < ys.length - 1; k++) {
        const corto = ys[k + 1] - ys[k] < 1.7;
        for (let i = 0; i < n; i++) {
          const v = (i * 5 + k * 3 + t * 7) % 4;
          const col = corto ? VID2 : (v === 0 ? 0x7894b5 : v === 1 ? 0x6f8cae : VID);
          pano(cara, a0 + i * paso, a0 + (i + 1) * paso, ys[k], ys[k + 1], fuera(cara, p, 0.025), 'vidrio', col);
        }
      }
      for (let i = 0; i <= n; i++) {
        const a = Math.min(a1 - 0.04, Math.max(a0, a0 + i * paso - 0.02));
        barra(cara, a, a + 0.04, b, c, p, 0.06, 'metal', 0x3d4650);
      }
      // thin fins at both edges of the spandrel
      med.forEach(y => {
        barra(cara, a0 - e0 * 0.7, a1 + e1 * 0.7, y - 0.09, y + 0.03, p, s * 0.7, 'metal', OSC);
        barra(cara, a0 - e0 * 0.7, a1 + e1 * 0.7, y + 0.03, y + 0.09, p, s * 0.75, 'metal', ALU);
      });
      // heavy double ledge every two storeys
      if (t > 0) {
        barra(cara, a0 - e0, a1 + e1, b - 0.2, b - 0.02, p, s, 'metal', ALU);
        barra(cara, a0 - e0 * 0.6, a1 + e1 * 0.6, b - 0.02, b + 0.14, p, s * 0.6, 'metal', OSC);
        barra(cara, a0 - e0, a1 + e1, b + 0.14, b + 0.22, p, s, 'metal', ALU);
      }
    }
  };
  cortina('frente', X0, X1, 0, 9, 0, 0.38, 0.24, 0.14);
  cortina('izq', 0, ZB, X0, 15, 1, 0.24, 0, 0);
  cortina('der', 0, ZB, X1, 15, 0, 0.14, 0, 0);

  // exposed left return of the tower, in front of the wing
  pano('izq', 0, WZ, YT, 13.9, X0 - 0.025, 'vidrio', VID);
  barra('izq', 0, WZ, 10.16, 10.34, X0, 0.17, 'metal', OSC);
  // bottom lip of the glass box
  caja(X0 - 0.25, X1 + 0.14, YT - 0.02, YT + 0.32, -0.42, 0, 'metal', ALU);
  caja(X0 - 0.25, X0, YT - 0.02, YT + 0.32, 0, WZ, 'metal', ALU);
  caja(X1, X1 + 0.14, YT - 0.02, YT + 0.32, 0, ZB, 'metal', ALU);
  cuad([X0 - 0.25, YT - 0.03, -0.42], [X1 + 0.14, YT - 0.03, -0.42], [X1 + 0.14, YT - 0.03, 0], [X0 - 0.25, YT - 0.03, 0], 'metal', 0x6f716b);

  // ---------- RECESSED MEZZANINE STRIP ----------
  for (let i = 0; i < 9; i++) {
    const w = (X1 - X0) / 9;
    ventana('frente', X0 + i * w, X0 + (i + 1) * w, YF1 + 0.08, YT - 0.12, 1.2, {vidrio: i < 5 ? 0x8f9ba3 : 0x4d4a4a, marco: 0x1f2125, grosor: 0.05});
  }

  // ---------- FASCIA WITH MAIN SIGN ----------
  caja(X0 - 0.25, X0, YF0, YF1, -0.15, WZ, 'liso', PANEL);
  juntas('frente', X0 - 0.25, X1, YF0, YF1, -0.15, 9, 4);
  juntas('der', -0.15, ZB, YF0, YF1, X1, 14, 4);
  const logo = (x, y, w, h, z, c1, c2, linea) => {
    const P = (u, v, d) => [x + u * w, y + v * h, z - (d || 0)];
    cuad(P(0, .5), P(.5, 1), P(1, 1), P(.6, .5), 'liso', c1);
    cuad(P(0, .5), P(.5, 0), P(1, 0), P(.6, .5), 'liso', c2);
    const L = (u0, v0, u1, v1) => {
      const dx = (u1 - u0) * w, dy = (v1 - v0) * h, l = Math.sqrt(dx * dx + dy * dy);
      const a = -dy / l * 0.018, b = dx / l * 0.018, q = z - 0.012;
      const xa = x + u0 * w, ya = y + v0 * h, xb = x + u1 * w, yb = y + v1 * h;
      cuad([xa - a, ya - b, q], [xb - a, yb - b, q], [xb + a, yb + b, q], [xa + a, ya + b, q], 'liso', linea);
    };
    L(0, .5, .6, .5);
    L(.27, .77, .6, .5);
    L(.27, .23, .6, .5);
    L(.5, 1, .5, .5);
  };
  logo(6.75, 5.4, 1.05, 1.4, -0.18, 0xdedfda, 0xcfd0cb, PANEL2);
  aviso('frente', 7.85, 12.75, 5.45, 6.75, -0.175, 'Colsubsidio', {fondo: PANEL, tinta: 0xf0f0ec});
  aviso('frente', 13.35, 17.55, 5.45, 6.75, -0.175, 'Clínica 127', {fondo: PANEL, tinta: 0xe4e4e0});

  // ---------- GROUND FLOOR OF THE TOWER ----------
  const G = 0.35;
  // louvred transom
  pano('frente', 7.4, X1, 4.12, YF0, G - 0.015, 'liso', 0x33322f);
  for (let i = 0; i <= 26; i++) {
    const x = 7.4 + (X1 - 7.44) * i / 26;
    pano('frente', x, x + 0.04, 4.12, YF0, G - 0.03, 'metal', 0x77746c);
  }
  caja(7.4, X1, 4.05, 4.13, G - 0.08, G, 'metal', 0x8b8880);
  // parking pillar with P sign
  caja(X0, 7.35, 0, YF0, 0, G, 'liso', 0x3a3a3f);
  juntas('frente', X0, 7.35, 0, YF0, 0, 1, 5);
  aviso('frente', 6.52, 7.13, 2.55, 3.25, -0.02, 'P', {fondo: 0x55565a, tinta: 0xf2f2f2});
  aviso('frente', 6.52, 7.13, 2.3, 2.53, -0.02, 'Parqueadero', {fondo: 0x1d1d1f, tinta: 0xd9c93a});
  // two tall frosted panels
  caja(7.35, 10.95, 0, 0.14, G - 0.1, G, 'liso', 0x3c3c3f);
  ventana('frente', 7.4, 9.15, 0.14, 4.05, G, {vidrio: 0xc6d8d6, marco: 0xa9b1b0, grosor: 0.05});
  ventana('frente', 9.15, 10.9, 0.14, 4.05, G, {vidrio: 0xc6d8d6, marco: 0xa9b1b0, grosor: 0.05});
  // stone-panelled wall
  caja(10.95, 14.1, 0, 4.05, G - 0.12, G, 'concreto', PIEDRA);
  juntas('frente', 10.95, 14.1, 0, 4.05, G - 0.12, 2, 6);
  // red fire-department connection
  caja(11.7, 12.45, 0.92, 1.04, G - 0.24, G - 0.12, 'metal', 0xb03a30);
  caja(11.98, 12.17, 0.84, 1.18, G - 0.32, G - 0.12, 'metal', 0xc0392f);
  caja(11.2, 11.36, 0.88, 1.04, G - 0.22, G - 0.12, 'metal', 0xa8493c);
  // glazed entrance
  ventana('frente', 14.15, 15.2, 0.1, 4.0, G, {vidrio: 0x4d5a62, marco: 0x9a9c98, ny: 3});
  ventana('frente', 15.2, 17.35, 2.75, 4.0, G, {vidrio: 0x56646c, marco: 0x9a9c98, nx: 2});
  ventana('frente', 15.2, 16.275, 0.03, 2.65, G, {vidrio: 0x39444b, marco: 0xa5a7a3, grosor: 0.06});
  ventana('frente', 16.275, 17.35, 0.03, 2.65, G, {vidrio: 0x39444b, marco: 0xa5a7a3, grosor: 0.06});
  caja(16.12, 16.16, 0.9, 1.6, G - 0.12, G, 'metal', 0xc8cac6);
  caja(16.39, 16.43, 0.9, 1.6, G - 0.12, G, 'metal', 0xc8cac6);
  caja(15.1, 17.4, 2.65, 2.77, -0.25, G, 'metal', 0x8b8e8a);
  caja(17.4, X1, 0, 4.05, G - 0.15, G, 'concreto', PIEDRA);

  // ---------- LEFT WING (dark panels, garage underneath) ----------
  const HW = 14.5, V0 = 3.7, VY0 = 6.9, VY1 = 12.5, WR = 1.5;
  caja(W0, X0, YF0, HW, WR, ZB, 'liso', PANEL);
  caja(W0, V0, YF0, HW, WZ, WR, 'liso', PANEL);
  caja(V0, X0, YF0, VY0, WZ, WR, 'liso', PANEL);
  caja(V0, X0, VY1, HW, WZ, WR, 'liso', PANEL);
  cuad([V0, VY1 - 0.01, WZ], [X0, VY1 - 0.01, WZ], [X0, VY1 - 0.01, WR], [V0, VY1 - 0.01, WR], 'liso', OSC);
  // panel joints around the window
  for (let j = 1; j <= 9; j++) {
    const y = YF0 + 1.03 * j;
    const xf = (y > VY0 && y < VY1) ? V0 : X0;
    pano('frente', W0, xf, y - 0.015, y + 0.015, WZ - 0.012, 'liso', JUNTA);
  }
  [1.37, 2.53].forEach(x => pano('frente', x - 0.015, x + 0.015, YF0, HW, WZ - 0.012, 'liso', JUNTA));
  [3.7, 5.0].forEach(x => {
    pano('frente', x - 0.015, x + 0.015, YF0, VY0, WZ - 0.012, 'liso', JUNTA);
    pano('frente', x - 0.015, x + 0.015, VY1, HW, WZ - 0.012, 'liso', JUNTA);
  });
  juntas('izq', WZ, ZB, YF0, HW, W0, 12, 9);
  // recessed corner window
  [[V0, 5.4], [5.4, X0]].forEach(([a, b]) => {
    ventana('frente', a, b, VY0, 8.45, WR, {vidrio: 0x9aa6ac, marco: 0x202226});
    ventana('frente', a, b, 8.65, 9.8, WR, {vidrio: 0xa9b3b8, marco: 0x202226, grosor: 0.05});
    ventana('frente', a, b, 9.8, VY1, WR, {vidrio: 0xb0babf, marco: 0x202226, grosor: 0.05});
  });
  caja(V0, X0, 8.43, 8.67, WR - 0.12, WR, 'metal', 0x202226);
  // wing parapet
  caja(W0, X0, HW, 14.8, WZ, WZ + 0.2, 'liso', PANEL);
  caja(W0, W0 + 0.2, HW, 14.8, WZ + 0.2, ZB, 'liso', PANEL);
  caja(W0 + 0.2, X0, HW, 14.8, ZB - 0.2, ZB, 'liso', PANEL);
  techo(W0 + 0.2, X0, WZ + 0.2, ZB - 0.2, HW + 0.02, 'concreto', 0x85837e);

  // garage: real recess
  const ZG = 9;
  caja(W0, X0, 0, YF0, ZG, ZB, 'concreto', 0x55514b);
  caja(W0, W0 + 0.3, 0, YF0, WZ, ZG, 'concreto', 0x857b6c);
  caja(W0 + 0.3, 1.45, 0, YF0, WZ, 2.1, 'liso', PANEL2);
  pano('frente', W0, 1.45, 0, YF0, WZ - 0.008, 'liso', PANEL2);
  juntas('frente', W0, 1.45, 0, YF0, WZ - 0.008, 1, 5);
  pano('izq', 0.36, ZG, 0, YF0, X0 - 0.012, 'concreto', 0x8b8070);
  cuad([W0, YF0 - 0.01, WZ], [X0, YF0 - 0.01, WZ], [X0, YF0 - 0.01, ZG], [W0, YF0 - 0.01, ZG], 'liso', 0x6d6960);
  for (let i = 0; i < 3; i++) {
    const z = 2.8 + i * 2;
    cuad([3.2, YF0 - 0.03, z], [4.6, YF0 - 0.03, z], [4.6, YF0 - 0.03, z + 0.18], [3.2, YF0 - 0.03, z + 0.18], 'liso', 0xf4f0dc);
  }
  pano('frente', 2.3, 5.5, 0, 3.0, ZG - 0.02, 'liso', 0x24221f);
  caja(1.45, X0, 4.1, YF0, WZ + 0.1, WZ + 0.35, 'liso', 0x5f5b52);
  aviso('frente', 2.0, 3.3, 4.17, 4.42, WZ + 0.08, 'ENTRADA', {fondo: 0x5f5b52, tinta: 0xd8bf3a});
  aviso('frente', 4.3, 5.6, 4.17, 4.42, WZ + 0.08, 'SALIDA', {fondo: 0x5f5b52, tinta: 0xd8bf3a});
  aviso('frente', 0.38, 0.76, 1.6, 2.8, WZ - 0.03, 'P', {fondo: 0x6a6b6e, tinta: 0xf0f0f0});
  aviso('frente', 0.88, 1.28, 1.3, 2.8, WZ - 0.03, 'Tarifas', {fondo: 0x5c5d60, tinta: 0xe8e8e8});
  // barrier, standing on a kerb that is built into the garage side wall
  caja(W0 + 0.25, 2.05, 0, 0.15, 2.85, 3.3, 'concreto', 0x857b6c);
  caja(1.65, 2.0, 0, 1.15, 2.9, 3.25, 'metal', 0x2a2a2c);
  for (let i = 0; i < 6; i++) caja(2.0 + i * 0.42, 2.42 + i * 0.42, 0.98, 1.08, 3.02, 3.08, 'metal', i % 2 ? 0xe8e6e0 : 0xb83a30);

  // ---------- TOP SIGN ----------
  logo(7.35, 40.45, 1.15, 1.5, -0.1, 0xf2bd35, 0xe5a51f, 0x3b4654);
  aviso('frente', 8.6, 12.95, 40.55, 41.85, -0.09, 'Colsubsidio', {fondo: 0x4c607a, tinta: 0xffffff});
  aviso('frente', 13.45, 17.45, 40.55, 41.85, -0.09, 'Clínica 127', {fondo: 0x4c607a, tinta: 0xffffff});

  // ---------- ROOF ----------
  caja(X0 - 0.12, X1 + 0.1, YR, 42.75, -0.2, 0.2, 'metal', 0x5d646b);
  caja(X0 - 0.12, X0 + 0.2, YR, 42.75, 0.2, ZB, 'metal', 0x5d646b);
  caja(X1 - 0.2, X1 + 0.1, YR, 42.75, 0.2, ZB, 'metal', 0x5d646b);
  caja(X0 + 0.2, X1 - 0.2, YR, 42.75, ZB - 0.2, ZB, 'metal', 0x5d646b);
  techo(X0 + 0.2, X1 - 0.2, 0.2, ZB - 0.2, YR + 0.02, 'concreto', 0x8d8b86);
  caja(11.2, 17.3, YR, 44.25, 2.4, 13, 'metal', 0x59616c);
  caja(11.05, 17.45, 44.25, 44.4, 2.25, 13.15, 'metal', 0x3f4a63);
  for (let i = 0; i < 6; i++) {
    const y = 42.6 + i * 0.27;
    caja(11.2, 17.3, y, y + 0.07, 2.33, 2.4, 'metal', 0x7c8590);
    caja(11.13, 11.2, y, y + 0.07, 2.4, 13, 'metal', 0x7c8590);
  }
  caja(8, 11.5, YR, 44.0, 15, 19, 'concreto', 0x77767a);
  caja(7.4, 9.0, YR, 43.4, 6, 8, 'metal', 0x9a9d9e);
  caja(7.4, 9.0, YR, 43.4, 9, 11, 'metal', 0x9a9d9e);

  // ---------- BACK (inferred) ----------
  for (let f = 0; f < 9; f++) {
    const y = 9.9 + f * 3.6;
    rejilla(X0 + 0.4, X1 - 0.4, y, y + 1.9, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x647d98, marco: 0x2c3138, nx: 2});
    }, {margenX: 0.12, margenY: 0});
    barra('fondo', X0, X1, y - 1.2, y - 1.08, ZB, 0.06, 'metal', 0x5d646b);
  }
  rejilla(X0 + 0.4, X1 - 0.4, 5.2, 7.0, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x5a6f86, marco: 0x2c3138, nx: 2});
  }, {margenX: 0.12, margenY: 0});
  for (let f = 0; f < 3; f++) {
    ventana('fondo', 1.2, 5.3, 5.4 + f * 3.1, 7.0 + f * 3.1, ZB, {vidrio: 0x5a6f86, marco: 0x2c3138, nx: 3});
  }
  pano('fondo', 8, 10, 0, 2.6, ZB + 0.02, 'metal', 0x6c7075);
}
