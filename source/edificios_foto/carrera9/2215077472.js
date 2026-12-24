export const medidas = { ancho: 7.5, fondo: 36.4, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x24379a, AZUL_OSC = 0x1a2873, AZUL_CLARO = 0x3148b4;
  const TECHO = 0x4a78b8, TECHO_LIN = 0x3a639f;
  const BLANCO = 0xdfe0de, BEIGE = 0xb9a88c, LADR = 0xa8644a, CONC = 0x9c968c, NEGRO = 0x2a2b30;
  const L = 0.08, R = 7.42;      // side wall planes
  const ZM = 20, ZF = 36.3;      // end of front shed, back wall
  const XG = 4.5, XC = 2.25;     // gate / white wall limit, ridge of the gate gable
  const E = 4.6, P = 5.2, D = 4.9;

  // ---------- front shed ----------
  caja(L, R, 0, E, 0, ZM, 'liso', BLANCO);

  // front gable infill over the gate
  cuad([L, E, 0], [XC, E, 0], [XC, P, 0], [L, E + 0.02, 0], 'liso', AZUL);
  cuad([XC, E, 0], [XG, E, 0], [XG, E + 0.02, 0], [XC, P, 0], 'liso', AZUL);
  // infill over the white wall, front and right side
  cuad([XG, E, 0], [R, E, 0], [R, D, 0], [XG, E + 0.02, 0], 'liso', BLANCO);
  cuad([R, E, 0], [R, E, ZM], [R, D, ZM], [R, D, 0], 'liso', BLANCO);

  // blue sheet-metal roof with seams
  const faldon = (xa, ya, xb, yb, z0, z1, paso, col, lin) => {
    cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'metal', col);
    const n = Math.floor((z1 - z0) / paso);
    for (let i = 1; i < n; i++) {
      const z = z0 + i * paso;
      cuad([xa, ya + 0.015, z], [xb, yb + 0.015, z], [xb, yb + 0.015, z + 0.07], [xa, ya + 0.015, z + 0.07], 'metal', lin);
    }
  };
  faldon(0, E + 0.03, XC, P + 0.03, -0.25, ZM, 0.8, TECHO, TECHO_LIN);
  faldon(XC, P + 0.03, XG, E + 0.03, -0.25, ZM, 0.8, TECHO, TECHO_LIN);
  faldon(XG, E + 0.03, 7.5, D + 0.03, -0.25, ZM, 0.8, TECHO, TECHO_LIN);
  caja(XC - 0.1, XC + 0.1, P - 0.03, P + 0.08, -0.25, ZM, 'metal', TECHO_LIN);

  // blue fascia along the front edge, with its soffit
  const cenefa = (xa, ya, xb, yb) => {
    const h = 0.2;
    cuad([xa, ya - h, -0.25], [xb, yb - h, -0.25], [xb, yb + 0.03, -0.25], [xa, ya + 0.03, -0.25], 'metal', AZUL_CLARO);
    cuad([xa, ya - h, -0.25], [xb, yb - h, -0.25], [xb, yb - h, 0], [xa, ya - h, 0], 'metal', AZUL_OSC);
  };
  cenefa(0, E, XC, P);
  cenefa(XC, P, XG, E);
  cenefa(XG, E, 7.5, D);
  // side eaves
  caja(0, L, E - 0.12, E + 0.03, -0.25, ZM, 'metal', AZUL_CLARO);
  caja(R, 7.5, D - 0.14, D + 0.03, -0.25, ZM, 'metal', AZUL_CLARO);

  // ---------- blue metal gate ----------
  const G0 = 0.3, G1 = 4.4;
  pano('frente', L, G0, 0, E, -0.012, 'liso', BEIGE);
  pano('frente', G0, G1, 0, E, -0.02, 'metal', AZUL);
  // frame
  caja(G0, G0 + 0.12, 0, E - 0.1, -0.1, 0, 'metal', AZUL_OSC);
  caja(G1 - 0.12, G1, 0, E - 0.1, -0.1, 0, 'metal', AZUL_OSC);
  caja(G0, G1, 3.5, 3.64, -0.1, 0, 'metal', AZUL_OSC);
  caja(G0, G1, 4.36, 4.48, -0.09, 0, 'metal', AZUL_OSC);
  caja(G0, G1, 0, 0.12, -0.08, 0, 'metal', AZUL_OSC);
  // vertical ribs: upper fixed panel and leaves (interrupted by the windows)
  const W = [[1.2, 2.25], [2.45, 3.5]], WY0 = 1.95, WY1 = 3.0;
  const nr = 20;
  for (let i = 1; i < nr; i++) {
    const x = G0 + (G1 - G0) * i / nr;
    caja(x - 0.025, x + 0.025, 3.64, 4.36, -0.055, 0, 'metal', AZUL_CLARO);
    let enVentana = false;
    for (const w of W) if (x > w[0] - 0.05 && x < w[1] + 0.05) enVentana = true;
    if (enVentana) {
      caja(x - 0.025, x + 0.025, 0.12, WY0 - 0.06, -0.055, 0, 'metal', AZUL_CLARO);
      caja(x - 0.025, x + 0.025, WY1 + 0.06, 3.5, -0.055, 0, 'metal', AZUL_CLARO);
    } else {
      caja(x - 0.025, x + 0.025, 0.12, 3.5, -0.055, 0, 'metal', AZUL_CLARO);
    }
  }
  // leaf joints and rails
  for (const x of [1.08, 2.35, 3.62]) caja(x - 0.05, x + 0.05, 0.12, 3.5, -0.08, 0, 'metal', AZUL_OSC);
  caja(G0, G1, 1.72, 1.82, -0.075, 0, 'metal', AZUL_OSC);
  caja(G0, G1, 3.1, 3.18, -0.075, 0, 'metal', AZUL_OSC);
  // glazed panes in the gate
  for (const w of W)
    ventana('frente', w[0], w[1], WY0, WY1, -0.03, {vidrio: 0x9aa6b4, marco: AZUL_OSC, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1});
  // handle and lock
  caja(2.44, 2.5, 1.2, 1.5, -0.13, 0, 'metal', 0xb8bcc2);
  caja(2.2, 2.26, 1.2, 1.5, -0.13, 0, 'metal', 0xb8bcc2);

  // ---------- white wall with graffiti ----------
  pano('frente', XG, R, 0, 0.35, -0.01, 'concreto', 0xa9a8a4);
  caja(XG - 0.1, XG + 0.06, 0, E - 0.1, -0.06, 0, 'liso', 0xcfd0ce);
  const trazo = (pts, g, col) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      cuad([a[0] - nx, a[1] - ny, -0.02], [b[0] - nx, b[1] - ny, -0.02],
           [b[0] + nx, b[1] + ny, -0.02], [a[0] + nx, a[1] + ny, -0.02], 'liso', col);
    }
  };
  const ovalo = (cx, cy, rx, ry, g, col) => {
    const pts = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12 * Math.PI * 2;
      pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    trazo(pts, g, col);
  };
  for (let k = 0; k < 4; k++) {
    const cx = 4.98 + k * 0.66, s = k % 2 ? 0.12 : 0;
    ovalo(cx, 1.95 + s, 0.29, 0.42, 0.05, NEGRO);
    ovalo(cx, 1.1 + s, 0.31, 0.45, 0.05, NEGRO);
    ovalo(cx, 1.98 + s, 0.09, 0.16, 0.035, 0x555963);
    ovalo(cx + 0.02, 1.1 + s, 0.1, 0.16, 0.035, 0x555963);
  }
  trazo([[4.7, 0.55], [5.3, 0.48], [6.1, 0.58], [6.8, 0.5], [7.3, 0.6]], 0.05, NEGRO);
  trazo([[4.75, 2.6], [5.1, 2.72], [5.5, 2.58], [5.9, 2.75]], 0.04, 0x6d86a8);

  // ---------- left side: exposed brick with concrete frame ----------
  pano('izq', 1.3, ZM, 0, E - 0.1, L - 0.015, 'ladrillo', LADR);
  caja(0.01, L, 0, E - 0.12, 0, 1.3, 'liso', BEIGE);
  for (let i = 1; i <= 5; i++) {
    const z = 1.3 + i * 3.7;
    caja(0.02, L, 0, E - 0.12, z - 0.13, z + 0.13, 'concreto', CONC);
  }
  caja(0.02, L, 2.45, 2.65, 1.3, ZM, 'concreto', CONC);
  caja(0.02, L, 4.25, E - 0.12, 1.3, ZM, 'concreto', CONC);
  caja(0.02, L, 0, 0.3, 1.3, ZM, 'concreto', CONC);
  // small floodlight on the plastered corner
  caja(0.12, 0.2, 4.02, 4.1, -0.3, 0, 'metal', 0x77797c);
  caja(0.09, 0.27, 3.94, 4.1, -0.42, -0.28, 'metal', 0xd8d8d4);

  // ---------- right side: party wall ----------
  for (let i = 0; i <= 4; i++) {
    const z = 0.15 + i * 4.8;
    caja(R, 7.48, 0, D - 0.14, z - 0.13, z + 0.13, 'concreto', 0xc4c3be);
  }

  // ---------- taller rear shed ----------
  const H = 5.3, HP = 6.25, XM = 3.75;
  caja(L, R, 0, H, ZM, ZF, 'liso', 0xd3d3cf);
  for (const z of [ZM, ZF]) {
    cuad([L, H, z], [XM, H, z], [XM, HP, z], [L, H + 0.02, z], 'liso', 0xd3d3cf);
    cuad([XM, H, z], [R, H, z], [R, H + 0.02, z], [XM, HP, z], 'liso', 0xd3d3cf);
  }
  faldon(0, H + 0.03, XM, HP + 0.03, ZM - 0.25, 36.4, 0.8, 0x68819f, 0x566d8a);
  faldon(XM, HP + 0.03, 7.5, H + 0.03, ZM - 0.25, 36.4, 0.8, 0x68819f, 0x566d8a);
  caja(XM - 0.12, XM + 0.12, HP - 0.03, HP + 0.09, ZM - 0.25, 36.4, 'metal', 0x566d8a);
  // dark verge of the rear gable, seen above the front roof
  cuad([0, H - 0.13, ZM - 0.25], [XM, HP - 0.13, ZM - 0.25], [XM, HP + 0.03, ZM - 0.25], [0, H + 0.03, ZM - 0.25], 'metal', 0x4a5a70);
  cuad([XM, HP - 0.13, ZM - 0.25], [7.5, H - 0.13, ZM - 0.25], [7.5, H + 0.03, ZM - 0.25], [XM, HP + 0.03, ZM - 0.25], 'metal', 0x4a5a70);

  // rear shed side walls: brick and concrete frame
  pano('izq', ZM, ZF, 0, H - 0.05, L - 0.015, 'ladrillo', LADR);
  pano('der', ZM, ZF, 0, H - 0.05, R + 0.015, 'ladrillo', LADR);
  for (let i = 0; i <= 4; i++) {
    const z = ZM + 0.15 + i * 4;
    caja(0.02, L, 0, H, z - 0.13, z + 0.13, 'concreto', CONC);
    caja(R, 7.48, 0, H, z - 0.13, z + 0.13, 'concreto', CONC);
  }
  for (const y of [2.5, 5.05]) {
    caja(0.02, L, y, y + 0.2, ZM, ZF, 'concreto', CONC);
    caja(R, 7.48, y, y + 0.2, ZM, ZF, 'concreto', CONC);
  }

  // back wall: plain, with two high windows and a service door
  rejilla(0.8, 6.7, 3.2, 4.2, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: 0x5c6a76, marco: 0x3a3d42, saliente: 0.05, nx: 3, ny: 1});
  }, {margenX: 0.6, margenY: 0});
  caja(3.2, 4.3, 0, 2.2, ZF, ZF + 0.05, 'metal', AZUL);
}
