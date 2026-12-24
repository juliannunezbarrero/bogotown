export const medidas = { ancho: 9.1, fondo: 23.6, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.1, D = 23.6, H = 7.8;
  const XG = 2.9, XV = 7.8, YO = 4.6, ZR = 7, YB = 6.6;
  const negro = 0x23252a, negro2 = 0x2e3036, gris = 0xb4b8ba, gris2 = 0x9da2a5;
  const azul = 0x1c4fa8, led = 0x3f9cf0, amarillo = 0xe0b020, lamina = 0x8d9294;

  // ---- Massing ----
  caja(0, W, 0, YB, ZR, D, 'concreto', 0xa3a39e);          // rear shed
  caja(0, XG, 0, YB, 0, ZR, 'liso', gris);                 // light grey bay
  caja(XG, W, YO, YB, 0.3, ZR, 'liso', negro);             // volume above the car entrance
  caja(XV, W, 0, YO, 0.12, ZR, 'liso', negro);             // body behind the blue glass
  caja(XG, XV, 0, 0.05, 0, ZR, 'concreto', 0x77787a);      // entrance floor

  // ---- Front parapets ----
  caja(0, XG, YB, 7.65, 0, 0.3, 'liso', gris);
  caja(XG, W, YO, H, 0, 0.3, 'liso', negro);
  caja(0, XG, 7.65, 7.73, -0.04, 0.34, 'metal', 0x85898b);
  caja(XG, W, H - 0.08, H, -0.05, 0.34, 'metal', 0x18191c);

  // ---- Grey bay: sheet joints, plinth, small rusty hatch ----
  for (let i = 1; i < 4; i++) {
    const x = i * XG / 4;
    caja(x - 0.015, x + 0.015, 0.4, 7.62, -0.02, 0.01, 'liso', gris2);
  }
  caja(0, XG, 3.75, 3.8, -0.025, 0.01, 'liso', gris2);
  caja(0, XG, 0, 0.4, -0.04, 0.01, 'concreto', 0x85868a);
  caja(0.85, 1.75, 4.25, 4.75, -0.05, 0.01, 'liso', 0x7a5638);
  caja(0.8, 1.8, 4.75, 4.81, -0.09, 0.01, 'metal', 0x777b7d);

  // Low brick planter with railing against the grey bay
  caja(0.2, 2.65, 0, 0.65, -0.8, 0, 'ladrillo', 0x8b3f33);
  caja(0.15, 2.7, 0.65, 0.72, -0.85, 0, 'concreto', 0x9a918a);
  baranda('frente', 0.2, 2.65, 0.72, -0.78, {alto: 0.7, color: 0x3a3532, cada: 0.2});

  // ---- Black fascia: vertical cladding ribs ----
  for (let i = 0; i <= 20; i++) {
    const x = XG + 0.05 + i * (W - XG - 0.1) / 20;
    caja(x - 0.02, x + 0.02, YO + 0.05, H - 0.1, -0.025, 0.01, 'liso', negro2);
  }
  caja(XG, W, YO - 0.08, YO + 0.06, -0.05, 0.3, 'metal', 0x15161a);

  // Logo: white LAVA, blue 5
  aviso('frente', 4.75, 7.75, 5.95, 7.15, -0.05, 'LAVA', {fondo: negro, tinta: 0xffffff});
  aviso('frente', 7.75, 8.75, 5.8, 7.25, -0.05, '5', {fondo: negro, tinta: 0x58b4f0});
  aviso('frente', 6.35, 8.0, 5.5, 5.78, -0.05, 'Autolavado', {fondo: negro, tinta: 0x58b4f0});
  for (let i = 0; i < 3; i++) {
    caja(4.9 + i * 0.12, 6.3, 5.55 + i * 0.09, 5.58 + i * 0.09, -0.04, 0.01, 'liso', i === 1 ? 0x58b4f0 : 0xd8dde2);
  }

  // ---- Recessed car entrance ----
  caja(XG, XG + 0.2, 0, YO, 0, 0.3, 'liso', negro);
  caja(XV - 0.12, XV + 0.05, 0, YO, 0, 0.3, 'metal', 0x15161a);
  pano('der', 0.3, ZR, 0.05, YO, XG + 0.01, 'liso', 0x24272d);
  pano('izq', 0.3, ZR, 0.05, YO, XV - 0.01, 'liso', 0x24272d);
  pano('frente', XG, XV, 0.05, YO, ZR - 0.01, 'liso', 0x1b1e24);
  ventana('frente', 5.5, 7.4, 1.0, 2.7, ZR - 0.02, {vidrio: 0x243f63, marco: 0x15161a, nx: 2});
  caja(3.5, 4.5, 0.05, 2.35, ZR - 0.07, ZR, 'metal', 0x4a4f56);
  // Angular blue light strip on the inner back wall
  const zl = ZR - 0.04;
  cuad([4.0, 4.5, zl], [4.12, 4.5, zl], [4.92, 3.5, zl], [4.8, 3.5, zl], 'liso', led);
  cuad([4.8, 3.5, zl], [4.92, 3.5, zl], [4.92, 2.5, zl], [4.8, 2.5, zl], 'liso', led);
  // Ceiling light strips
  for (let i = 0; i < 3; i++) {
    caja(3.5, 7.2, YO - 0.05, YO, 1.6 + i * 1.9, 1.7 + i * 1.9, 'liso', 0xbcdcf5);
  }

  // Yellow and black hazard strip at the threshold
  caja(XG + 0.2, XV - 0.12, 0.04, 0.06, 0.05, 1.25, 'liso', 0x1d1d1d);
  const n = 9, x0 = XG + 0.2, paso = (XV - 0.12 - x0 - 0.3) / n;
  for (let i = 0; i < n; i++) {
    const a = x0 + i * paso;
    cuad([a, 0.068, 0.05], [a + paso * 0.5, 0.068, 0.05],
         [a + paso * 0.5 + 0.3, 0.068, 1.25], [a + 0.3, 0.068, 1.25], 'liso', amarillo);
  }

  // ---- Blue glazed screen at the right ----
  caja(XV, W, 0, 0.15, 0, 0.14, 'metal', 0x15161a);
  ventana('frente', XV + 0.05, W - 0.03, 0.15, YO - 0.08, 0.1, {vidrio: azul, marco: 0x16244a, grosor: 0.06, nx: 2, ny: 2});

  // ---- Side parapets and rear parapet ----
  caja(0, 0.2, YB, 7.0, 0.3, D, 'concreto', 0x9b9b96);
  caja(W - 0.2, W, YB, 7.0, 0.3, D, 'concreto', 0x9b9b96);
  caja(0, W, YB, 7.6, D - 0.2, D, 'concreto', 0x9b9b96);

  // ---- Low gabled sheet-metal roof behind the parapets ----
  const xa = 0.2, xb = W - 0.2, xm = W / 2, ya = 6.65, ym = 7.4, za = 0.3, zb = D - 0.2;
  cuad([xa, ya, za], [xm, ym, za], [xm, ym, zb], [xa, ya, zb], 'metal', lamina);
  cuad([xm, ym, za], [xb, ya, za], [xb, ya, zb], [xm, ym, zb], 'metal', lamina);
  caja(xm - 0.15, xm + 0.15, ym - 0.06, ym + 0.05, za, zb, 'metal', 0x74797b);
  const yr = (x) => ya + (ym - ya) * (1 - Math.abs(x - xm) / (xm - xa)) + 0.02;
  // Translucent roof sheets
  for (let i = 0; i < 4; i++) {
    const z = 3.2 + i * 5;
    const tramos = [[1.1, 3.7], [5.4, 8.0]];
    for (const [a, b] of tramos) {
      cuad([a, yr(a), z], [b, yr(b), z], [b, yr(b), z + 1], [a, yr(a), z + 1], 'vidrio', 0xb9c9cc);
    }
  }
  // Sheet seams
  for (let i = 1; i < 16; i++) {
    const z = za + i * (zb - za) / 16;
    cuad([xa, yr(xa), z], [xm, yr(xm), z], [xm, yr(xm), z + 0.05], [xa, yr(xa), z + 0.05], 'metal', 0x767b7d);
    cuad([xm, yr(xm), z], [xb, yr(xb), z], [xb, yr(xb), z + 0.05], [xm, yr(xm), z + 0.05], 'metal', 0x767b7d);
  }

  // ---- Back facade: service door and high windows ----
  caja(1.0, 2.1, 0, 2.3, D - 0.05, D, 'metal', 0x555b60);
  pano('fondo', 1.0, 2.1, 0, 2.3, D, 'metal', 0x555b60);
  rejilla(3.0, 8.4, 3.9, 5.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.08, {vidrio: 0x4a5b66, marco: 0x55595c, nx: 2});
  }, {margenX: 0.25, margenY: 0.1});
}
