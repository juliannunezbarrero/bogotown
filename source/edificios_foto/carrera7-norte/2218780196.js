export const medidas = { ancho: 18, fondo: 7, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xa4967c, PIEDRA2 = 0x8c7f69, PIEDRA3 = 0xb5a88e;
  const NEGRO = 0x2d3137, BLANCO = 0xe6e8e8, GRIS = 0xb4bac0, ROJO = 0xc8352f;
  const B = 1.1; // terrace level

  // ---------- Stone terrace following the lot outline ----------
  const lote = [[18, 7], [18, 0], [0, 0], [0.6, 3.9], [3.2, 7]];
  for (let i = 0; i < lote.length; i++) {
    const a = lote[i], b = lote[(i + 1) % lote.length];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], B, b[1]], [a[0], B, a[1]], 'concreto', PIEDRA);
  }
  cuad([0, B, 0], [18, B, 0], [18, B, 3.9], [0.6, B, 3.9], 'concreto', 0xa7a39a);
  cuad([0.6, B, 3.9], [18, B, 3.9], [18, B, 7], [3.2, B, 7], 'concreto', 0xa7a39a);
  // irregular masonry on the street face
  for (let f = 0; f < 3; f++) {
    let x = 0.05 + f * 0.13, k = f * 2;
    while (x < 17.3) {
      const w = 0.42 + ((k * 7 + f * 3) % 5) * 0.09;
      const col = [PIEDRA2, PIEDRA3, PIEDRA, 0x978a70][(k * 3 + f) % 4];
      pano('frente', x, x + w, 0.04 + f * 0.35, 0.35 + f * 0.35, -0.015, 'concreto', col);
      x += w + 0.05;
      k++;
    }
  }
  caja(0, 18, B, B + 0.08, 0, 0.25, 'concreto', 0xb3aa98);

  // ---------- Enclosed service building under the canopy ----------
  const X0 = 3.4, X1 = 17.9, ZF = 3.0, ZB = 6.95, Y1 = 5.7;
  caja(X0, X1, B, Y1, ZF, ZB, 'liso', 0xd6d8d6);
  caja(X0, X1, B, B + 0.25, ZF - 0.05, ZF, 'concreto', 0x777873);

  // glazed ground floor, separated by dark piers
  const n = 6, paso = (X1 - X0) / n;
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso, b = a + paso;
    if (i === 2) {
      // glazed entrance
      ventana('frente', a + 0.2, b - 0.2, B + 0.05, 4.0, ZF - 0.05, {vidrio: 0x5d7078, marco: NEGRO, nx: 2, ny: 1});
      caja(a + paso / 2 - 0.16, a + paso / 2 - 0.11, 2.0, 2.7, ZF - 0.16, ZF - 0.04, 'metal', GRIS);
      caja(a + paso / 2 + 0.11, a + paso / 2 + 0.16, 2.0, 2.7, ZF - 0.16, ZF - 0.04, 'metal', GRIS);
    } else if (i === 4) {
      // workshop roller door
      pano('frente', a + 0.2, b - 0.2, B + 0.02, 4.0, ZF - 0.06, 'metal', 0x9da3a6);
      for (let k = 1; k < 10; k++) {
        caja(a + 0.2, b - 0.2, B + k * 0.29, B + k * 0.29 + 0.035, ZF - 0.09, ZF, 'metal', 0x7d8387);
      }
    } else {
      ventana('frente', a + 0.2, b - 0.2, B + 0.3, 4.0, ZF, {vidrio: 0x53666f, marco: NEGRO, nx: 3, ny: 2});
    }
  }
  for (let i = 0; i <= n; i++) {
    const x = Math.min(X1 - 0.2, Math.max(X0, X0 + i * paso - 0.1));
    caja(x, x + 0.2, B, 4.2, ZF - 0.12, ZF, 'metal', 0x444a50);
  }

  // pale fascia with lettering
  caja(X0, X1, 4.2, 5.05, ZF - 0.25, ZF, 'liso', 0xd0d6d9);
  caja(X0, X1, 4.12, 4.2, ZF - 0.28, ZF, 'metal', 0x6c747a);
  aviso('frente', 4.0, 6.8, 4.32, 4.94, ZF - 0.27, 'TOYOTA', {fondo: 0xd0d6d9, tinta: ROJO});
  aviso('frente', 10.0, 12.8, 4.32, 4.94, ZF - 0.27, 'Servicio', {fondo: 0xf0f2f2, tinta: 0x3c4247});

  // sides and back
  ventana('izq', 3.5, 5.0, 2.1, 3.9, X0, {vidrio: 0x53666f, marco: NEGRO, nx: 2});
  ventana('izq', 5.3, 6.6, 2.1, 3.9, X0, {vidrio: 0x53666f, marco: NEGRO, nx: 2});
  rejilla(X0 + 0.4, X1 - 0.4, 3.5, 4.6, 6, 1, (a0, a1, y0, y1) => {
    // the frame projects toward the lot edge, so keep it shallow
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x5b6c74, marco: 0x555c62, saliente: 0.03, nx: 2});
  }, {margenX: 0.35, margenY: 0.05});
  pano('fondo', 14.2, 15.3, B, 3.2, ZB + 0.015, 'metal', 0x6f777c);

  // ---------- Large dark steel canopy ----------
  const CX0 = 2.95, CY = 5.7, CT = 6.05;
  caja(CX0, 18, CY, CT, 0, 3.9, 'metal', NEGRO);
  caja(3.3, 18, CY, CT, 3.9, 7, 'metal', NEGRO);
  cuad([CX0, CY - 0.01, 0], [18, CY - 0.01, 0], [18, CY - 0.01, 3], [CX0, CY - 0.01, 3], 'metal', 0x3a3e43);
  techo(CX0 + 0.12, 17.88, 0.12, 3.9, CT + 0.015, 'metal', 0x5a5f64);
  techo(3.42, 17.88, 3.9, 6.88, CT + 0.015, 'metal', 0x5a5f64);
  // edge flanges
  caja(CX0, 18, CT, CT + 0.07, 0, 0.1, 'metal', 0x40454b);
  caja(CX0, 18, CY - 0.06, CY, 0, 0.12, 'metal', 0x40454b);
  // purlins and cross beams under the roof
  for (let i = 0; i <= 12; i++) {
    const x = CX0 + 0.05 + i * 1.235;
    caja(x, x + 0.09, CY - 0.2, CY, 0.12, ZF, 'metal', 0x24282d);
  }
  caja(CX0, 18, CY - 0.32, CY, 0.42, 0.58, 'metal', 0x24282d);
  caja(CX0, 18, CY - 0.26, CY, 1.8, 1.92, 'metal', 0x24282d);
  // columns, paired at the left end as in the photos
  const cols = [3.1, 3.9, 8.6, 13.2, 17.6];
  for (const x of cols) {
    caja(x, x + 0.22, B, CY, 0.39, 0.61, 'metal', NEGRO);
    caja(x - 0.08, x + 0.3, B, B + 0.12, 0.31, 0.69, 'concreto', 0x8a8a86);
  }
  // diagonal knee braces
  for (const x of [8.6, 13.2]) {
    cuad([x + 0.22, 4.6, 0.5], [x + 0.22, 4.78, 0.5], [x + 1.1, CY, 0.5], [x + 1.28, CY, 0.5], 'metal', NEGRO);
    cuad([x, 4.6, 0.5], [x, 4.78, 0.5], [x - 0.88, CY, 0.5], [x - 1.06, CY, 0.5], 'metal', NEGRO);
  }

  // ---------- White corrugated shed roof rising to the right ----------
  const RX0 = 8.5, RX1 = 17.9, RZ0 = 4.1, RZ1 = 6.9, RY0 = 6.05, RY1 = 8.5;
  const alt = x => RY0 + 0.15 + (RY1 - RY0 - 0.15) * (x - RX0) / (RX1 - RX0);
  for (const z of [RZ0, RZ1]) {
    cuad([RX0, RY0, z], [RX1, RY0, z], [RX1, alt(RX1), z], [RX0, alt(RX0), z], 'metal', BLANCO);
  }
  cuad([RX1, RY0, RZ0], [RX1, RY0, RZ1], [RX1, RY1, RZ1], [RX1, RY1, RZ0], 'metal', BLANCO);
  cuad([RX0, RY0, RZ0], [RX0, RY0, RZ1], [RX0, alt(RX0), RZ1], [RX0, alt(RX0), RZ0], 'metal', BLANCO);
  cuad([RX0, alt(RX0), RZ0], [RX1, RY1, RZ0], [RX1, RY1, RZ1], [RX0, alt(RX0), RZ1], 'metal', 0xd3d7d9);
  for (let i = 0; i < 31; i++) {
    const x = RX0 + 0.08 + i * 0.3;
    caja(x, x + 0.07, RY0, alt(x), RZ0 - 0.05, RZ0, 'metal', 0xc2c8cb);
  }
  for (let i = 0; i < 9; i++) {
    const z = RZ0 + 0.1 + i * 0.32;
    caja(RX1, RX1 + 0.04, RY0, RY1, z, z + 0.07, 'metal', 0xc2c8cb);
  }
  // sloping dark verge
  cuad([RX0, alt(RX0) - 0.08, RZ0 - 0.06], [RX1, RY1 - 0.08, RZ0 - 0.06],
       [RX1, RY1 + 0.06, RZ0 - 0.06], [RX0, alt(RX0) + 0.06, RZ0 - 0.06], 'metal', 0x7b8287);
  cuad([RX0, alt(RX0) + 0.06, RZ0 - 0.06], [RX1, RY1 + 0.06, RZ0 - 0.06],
       [RX1, RY1, RZ0 + 0.1], [RX0, alt(RX0), RZ0 + 0.1], 'metal', 0x7b8287);

  // ---------- Toyota signs at the left end ----------
  // helpers: flat strokes and elliptical rings on a z plane
  const trazo = (x0, y0, x1, y1, g, z, color) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', color);
  };
  const anillo = (cx, cy, rx, ry, g, z, color) => {
    const N = 18;
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
      cuad([cx + rx * Math.cos(a), cy + ry * Math.sin(a), z],
           [cx + rx * Math.cos(b), cy + ry * Math.sin(b), z],
           [cx + (rx - g) * Math.cos(b), cy + (ry - g) * Math.sin(b), z],
           [cx + (rx - g) * Math.cos(a), cy + (ry - g) * Math.sin(a), z], 'liso', color);
    }
  };

  // red blade sign on a dark post
  caja(0.98, 1.14, B, 4.0, 0.3, 0.46, 'metal', NEGRO);
  caja(0.5, 1.62, 3.9, 8.3, 0.24, 0.52, 'liso', ROJO);
  caja(0.46, 0.5, 3.87, 8.33, 0.22, 0.54, 'metal', 0x8f2825);
  caja(1.62, 1.66, 3.87, 8.33, 0.22, 0.54, 'metal', 0x8f2825);
  // lettering reads bottom to top, as on the real sign
  const letras = {
    T: [[0, 1, 1, 1], [0.5, 0, 0.5, 1]],
    Y: [[0, 1, 0.5, 0.45], [1, 1, 0.5, 0.45], [0.5, 0, 0.5, 0.5]],
    A: [[0, 0, 0.5, 1], [1, 0, 0.5, 1], [0.22, 0.32, 0.78, 0.32]]
  };
  const ZS = 0.225, W = 0.36, H = 0.5, BX = 1.31;
  'TOYOTA'.split('').forEach((c, i) => {
    const yb = 5.3 + i * 0.48;
    if (c === 'O') {
      anillo(BX - H / 2, yb + W / 2, H / 2 + 0.03, W / 2 + 0.03, 0.09, ZS, 0xffffff);
    } else {
      for (const s of letras[c]) {
        trazo(BX - s[1] * H, yb + s[0] * W, BX - s[3] * H, yb + s[2] * W, 0.09, ZS, 0xffffff);
      }
    }
  });
  const logo = (cx, cy, r, z, color) => {
    anillo(cx, cy, r, r * 0.68, r * 0.13, z, color);
    anillo(cx, cy + r * 0.32, r * 0.62, r * 0.26, r * 0.1, z, color);
    anillo(cx, cy, r * 0.27, r * 0.6, r * 0.1, z, color);
  };
  logo(1.06, 4.6, 0.42, ZS, 0xffffff);

  // white information totem beside it
  caja(1.78, 2.82, B, 9.0, 0.5, 0.75, 'liso', 0xf0f1f0);
  caja(1.76, 2.84, 9.0, 9.06, 0.48, 0.77, 'metal', GRIS);
  logo(2.3, 8.45, 0.36, 0.485, 0x555b60);
  aviso('frente', 1.86, 2.74, 7.72, 8.06, 0.48, 'TOYOTA', {fondo: 0xf0f1f0, tinta: ROJO});
  caja(1.78, 2.82, 7.5, 7.54, 0.47, 0.5, 'metal', 0x777d82);
  aviso('frente', 1.86, 2.74, 7.12, 7.4, 0.48, 'Distoyota', {fondo: 0xf0f1f0, tinta: 0x555b60});
  caja(1.78, 2.82, 6.95, 6.99, 0.47, 0.5, 'metal', 0x777d82);
  aviso('frente', 1.86, 2.74, 6.58, 6.84, 0.48, 'Servicio', {fondo: 0xf0f1f0, tinta: 0x555b60});
  caja(1.78, 2.82, 6.4, 6.44, 0.47, 0.5, 'metal', 0x777d82);

  // ---------- Light galvanised perimeter fence on the terrace ----------
  baranda('frente', 0.15, 17.85, B + 0.08, 0.13, {alto: 1.7, color: 0x9ba3a8, cada: 1.47});
}
