export const medidas = { ancho: 11.8, fondo: 8.1, alto: 5.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedbd0, ZOCALO = 0xb3ab9b, MADERA = 0x4a2f25, PUERTA = 0x55352a;
  const OSCURO = 0x2b211c, VID = 0x2a3032, PIEDRA = 0x77706a;
  const TEJAS = [0x8d6c58, 0x7b6050, 0x9b7b65, 0x6f5d51, 0x86705f, 0x94664f];

  // ---------- walls ----------
  const XI = 0.12, XM = 3.3, XD = 11.4, ZB = 7.6, ZW = 4.4, HM = 2.6;
  caja(XM, XD, 0, HM, 0, ZB, 'liso', BLANCO);
  caja(XI, XM, 0, HM, 0, ZW, 'liso', BLANCO);

  // ---------- roof geometry ----------
  const E = 2.45, H = 1.75;
  const X0 = 2.9, X1 = 11.8, R1 = 5.6, R2 = 9.0;
  const ZF = -0.5, ZT = 8.0, ZR = 3.75;
  const WX = 0.1, WZ = 4.8, WR = 2.15;
  const HW = H * (WR - ZF) / (ZR - ZF);
  const XH = X0 + (R1 - X0) * HW / H;
  const BASE = 0x5f493c;

  // main hipped roof
  cuad([X0, E, ZF], [X1, E, ZF], [R2, E + H, ZR], [R1, E + H, ZR], 'liso', BASE);
  cuad([X0, E, ZT], [X1, E, ZT], [R2, E + H, ZR], [R1, E + H, ZR], 'liso', BASE);
  cuad([X1, E, ZF], [X1, E, ZT], [R2, E + H, ZR], [R2, E + H, ZR], 'liso', BASE);
  cuad([X0, E, WR], [X0, E, ZT], [R1, E + H, ZR], [XH, E + HW, WR], 'liso', BASE);
  // lower left wing roof, continuous with the front slope
  cuad([WX, E, ZF], [X0, E, ZF], [XH, E + HW, WR], [WX, E + HW, WR], 'liso', BASE);
  cuad([WX, E, WZ], [X0, E, WZ], [XH, E + HW, WR], [WX, E + HW, WR], 'liso', BASE);
  // gable on the left end
  cuad([XI, E - 0.05, 0], [XI, E - 0.05, ZW], [XI, E + HW - 0.02, WR], [XI, E + HW - 0.02, WR], 'liso', BLANCO);
  cuad([XI, E - 0.05, ZF + 0.02], [XI, E - 0.05, WZ - 0.02], [XI, E + HW - 0.02, WR], [XI, E + HW - 0.02, WR], 'liso', BLANCO);

  // a row of barrel tiles from point a (low) to point b (high)
  const hilera = (a, b, s, alto, paso, semilla) => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const L = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]);
    if (L < 0.12) return;
    const n = Math.max(1, Math.round(L / paso));
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const p = [a[0] + d[0] * t0, a[1] + d[1] * t0, a[2] + d[2] * t0];
      const q = [a[0] + d[0] * t1, a[1] + d[1] * t1, a[2] + d[2] * t1];
      const c = TEJAS[(semilla * 7 + i * 5 + ((semilla * i) % 4)) % TEJAS.length];
      const pc = [p[0], p[1] + alto + 0.03, p[2]], qc = [q[0], q[1] + alto, q[2]];
      cuad([p[0] - s[0], p[1] + 0.01, p[2] - s[2]], pc, qc, [q[0] - s[0], q[1] + 0.01, q[2] - s[2]], 'liso', c);
      cuad(pc, [p[0] + s[0], p[1] + 0.01, p[2] + s[2]], [q[0] + s[0], q[1] + 0.01, q[2] + s[2]], qc, 'liso', c);
    }
  };

  // front slope (wing + main)
  const NF = 46, dx = (X1 - WX) / NF;
  for (let i = 0; i < NF; i++) {
    const x = WX + (i + 0.5) * dx;
    let t;
    if (x < XH) t = HW / H;
    else t = Math.min(1, (x - X0) / (R1 - X0), (X1 - x) / (X1 - R2));
    hilera([x, E, ZF], [x, E + H * t, ZF + (ZR - ZF) * t], [0.092, 0, 0], 0.075, 0.6, i + 1);
  }
  // rear slope, main volume
  const NB = 32, db = (X1 - X0) / NB;
  for (let i = 0; i < NB; i++) {
    const x = X0 + (i + 0.5) * db;
    const t = Math.min(1, (x - X0) / (R1 - X0), (X1 - x) / (X1 - R2));
    hilera([x, E, ZT], [x, E + H * t, ZT + (ZR - ZT) * t], [0.1, 0, 0], 0.075, 0.95, i + 3);
  }
  // right hip and left hip
  const NS = 32, dz = (ZT - ZF) / NS;
  for (let i = 0; i < NS; i++) {
    const z = ZF + (i + 0.5) * dz;
    const t = Math.min(1, (z - ZF) / (ZR - ZF), (ZT - z) / (ZT - ZR));
    hilera([X1, E, z], [X1 + (R2 - X1) * t, E + H * t, z], [0, 0, 0.095], 0.075, 0.7, i + 2);
    if (z > WR) {
      const u = z < WZ ? (WZ - z) / (WZ - WR) * HW / H : 0;
      if (t > u) {
        hilera([X0 + (R1 - X0) * u, E + H * u, z], [X0 + (R1 - X0) * t, E + H * t, z], [0, 0, 0.095], 0.075, 0.8, i + 5);
      }
    }
  }
  // rear slope of the wing
  const NW = 16, dw = (XH - WX) / NW;
  for (let i = 0; i < NW; i++) {
    const x = WX + (i + 0.5) * dw;
    const u = x > X0 ? Math.min(1, (x - X0) / (XH - X0)) : 0;
    hilera([x, E + HW * u, WZ + (WR - WZ) * u], [x, E + HW, WR], [0.1, 0, 0], 0.075, 0.8, i + 4);
  }
  // ridge and hip caps
  hilera([R1, E + H, ZR], [R2, E + H, ZR], [0, 0, 0.15], 0.13, 0.42, 3);
  hilera([WX, E + HW, WR], [XH, E + HW, WR], [0, 0, 0.14], 0.12, 0.42, 4);
  hilera([X1 - 0.1, E + 0.05, ZF + 0.12], [R2, E + H, ZR], [0.09, 0, 0.09], 0.13, 0.42, 5);
  hilera([X1 - 0.1, E + 0.05, ZT - 0.12], [R2, E + H, ZR], [0.09, 0, -0.09], 0.13, 0.42, 2);
  hilera([X0 + 0.1, E + 0.05, ZT - 0.12], [R1, E + H, ZR], [0.09, 0, 0.09], 0.13, 0.42, 1);
  hilera([XH, E + HW, WR], [R1, E + H, ZR], [0.09, 0, -0.09], 0.13, 0.42, 6);

  // ---------- timber eaves ----------
  caja(WX, X1, E - 0.08, E, ZF + 0.02, 0, 'liso', MADERA);
  caja(XD, X1 - 0.02, E - 0.08, E, 0, ZT - 0.02, 'liso', MADERA);
  caja(X0 + 0.02, XD, E - 0.08, E, ZB, ZT - 0.02, 'liso', MADERA);
  caja(X0 + 0.02, XM, E - 0.08, E, WZ, ZB, 'liso', MADERA);
  caja(WX, XM, E - 0.08, E, ZW, WZ - 0.02, 'liso', MADERA);
  for (let i = 0; i < 24; i++) {
    const x = 0.2 + i * 0.49;
    caja(x, x + 0.08, E - 0.17, E - 0.08, ZF + 0.08, 0, 'liso', OSCURO);
  }
  for (let i = 0; i < 13; i++) {
    const z = 0.3 + i * 0.58;
    caja(XD, X1 - 0.08, E - 0.17, E - 0.08, z, z + 0.08, 'liso', OSCURO);
  }

  // ---------- main facade ----------
  // reddish timber glazed screen: four leaves of small panes
  const SA = 0.34, SB = 3.34, hoja = (SB - SA) / 4;
  caja(SA - 0.06, SB + 0.06, 2.14, 2.26, -0.07, 0, 'liso', MADERA);
  caja(SA - 0.06, SB + 0.06, 0, 0.1, -0.07, 0, 'liso', MADERA);
  for (let i = 0; i < 4; i++) {
    const a = SA + i * hoja;
    caja(a, a + hoja, 0.1, 0.42, -0.04, 0, 'liso', 0x60352b);
    ventana('frente', a + 0.01, a + hoja - 0.01, 0.42, 2.14, 0,
      { vidrio: VID, marco: 0x60352b, grosor: 0.065, saliente: 0.06, nx: 3, ny: 5 });
  }

  // weathered base of the white wall
  caja(3.42, 6.36, 0, 0.22, -0.025, 0, 'liso', ZOCALO);
  caja(7.74, XD, 0, 0.22, -0.025, 0, 'liso', ZOCALO);

  // small dark window
  ventana('frente', 4.42, 5.05, 1.35, 2.15, 0, { vidrio: VID, marco: OSCURO, grosor: 0.06, saliente: 0.05 });

  // plank entrance door
  caja(6.4, 7.7, 0, 2.24, -0.05, 0, 'liso', OSCURO);
  for (let i = 0; i < 7; i++) {
    const a = 6.48 + i * 0.163;
    caja(a, a + 0.145, 0.04, 2.16, -0.085, -0.05, 'liso', i % 2 ? PUERTA : 0x5e3c2f);
  }
  caja(7.42, 7.48, 0.98, 1.12, -0.12, -0.085, 'metal', 0x9b8247);

  // three small windows at the right end
  for (let i = 0; i < 3; i++) {
    const a = 9.12 + i * 0.75;
    ventana('frente', a, a + 0.6, 1.35, 2.15, 0, { vidrio: VID, marco: MADERA, grosor: 0.06, saliente: 0.05 });
  }
  caja(9.06, 11.28, 1.28, 1.35, -0.07, 0, 'liso', BLANCO);

  // wall lanterns
  const farol = (x, y, c) => {
    caja(x - 0.03, x + 0.03, y + 0.26, y + 0.36, -0.16, 0, 'metal', OSCURO);
    caja(x - 0.09, x + 0.09, y, y + 0.26, -0.22, -0.04, 'liso', c);
    caja(x - 0.12, x + 0.12, y + 0.24, y + 0.29, -0.25, -0.01, 'metal', OSCURO);
    caja(x - 0.05, x + 0.05, y - 0.06, y, -0.18, 0, 'metal', OSCURO);
  };
  farol(3.88, 1.6, 0x4b4d4c);
  farol(8.2, 1.62, 0xa58a35);

  // ---------- right side ----------
  caja(XD, XD + 0.025, 0, 0.22, 0, ZB, 'liso', ZOCALO);
  ventana('der', 0.9, 1.9, 1.1, 2.15, XD, { vidrio: VID, marco: MADERA, nx: 2, ny: 2 });
  ventana('der', 3.6, 4.6, 1.1, 2.15, XD, { vidrio: VID, marco: MADERA, nx: 2, ny: 2 });
  ventana('der', 5.9, 6.6, 1.35, 2.15, XD, { vidrio: VID, marco: MADERA });

  // ---------- back ----------
  ventana('fondo', 4.1, 5.5, 1.0, 2.15, ZB, { vidrio: VID, marco: MADERA, nx: 3, ny: 2 });
  caja(6.6, 7.5, 0, 2.15, ZB, ZB + 0.05, 'liso', PUERTA);
  ventana('fondo', 8.4, 9.8, 1.0, 2.15, ZB, { vidrio: VID, marco: MADERA, nx: 3, ny: 2 });
  ventana('fondo', 10.4, 11.0, 1.4, 2.15, ZB, { vidrio: VID, marco: MADERA });
  ventana('fondo', 0.9, 2.3, 1.0, 2.15, ZW, { vidrio: VID, marco: MADERA, nx: 3, ny: 2 });

  // left return behind the wing
  ventana('izq', 5.5, 6.6, 1.0, 2.15, XM, { vidrio: VID, marco: MADERA, nx: 2, ny: 2 });

  // ---------- chimneys ----------
  // large stone chimney behind the ridge
  caja(4.3, 5.2, 2.4, 4.35, 4.5, 5.4, 'concreto', PIEDRA);
  caja(4.45, 5.08, 4.35, 5.42, 4.63, 5.27, 'concreto', 0x6d625b);
  caja(4.38, 5.15, 5.42, 5.54, 4.56, 5.34, 'concreto', 0x5b5551);
  for (let j = 0; j < 7; j++) {
    for (let i = 0; i < 2; i++) {
      const y = 3.6 + j * 0.25;
      const ancho = y > 4.3;
      const a = (ancho ? 4.47 : 4.33) + i * (ancho ? 0.31 : 0.43);
      const w = (ancho ? 0.27 : 0.38);
      const zf = ancho ? 4.63 : 4.5;
      caja(a, a + w, y, y + 0.2, zf - 0.025, zf, 'concreto', [0x8a8078, 0x7d6a5c, 0x6b6764][(i + j * 2) % 3]);
    }
  }
  // slim white chimney at the right end
  caja(10.75, 11.2, 2.4, 3.75, 2.6, 3.05, 'liso', BLANCO);
  caja(10.8, 11.15, 3.75, 3.95, 2.65, 3.0, 'liso', OSCURO);
  caja(10.68, 11.27, 3.95, 4.04, 2.53, 3.12, 'liso', 0x6f5d51);
}
