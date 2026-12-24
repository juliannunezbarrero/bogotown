export const medidas = { ancho: 21.5, fondo: 20.7, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdfe0de, BLANCO2 = 0xcfd0cc, AZUL = 0x1b2a86, AZULF = 0x23348f;
  const TEJA = 0x8f8b84, TEJA2 = 0x7d7973, OSCURO = 0x20242c, VID = 0x9aa5a3, MARCO = 0xd3d5d1;
  const XL = 0.2, XR = 21.4, F = 3.0;

  // ---------- ground slab: front garden and paths ----------
  caja(XL, XR, 0, 0.1, 0.02, 8.7, 'concreto', 0x9a968c);
  techo(2.4, 15.3, 0.3, 2.3, 0.115, 'liso', 0x55703a);

  // ---------- main single-storey house ----------
  caja(2.0, 18.4, 0.1, 2.9, F, 8.7, 'liso', BLANCO);
  caja(XL, 2.0, 0.1, 2.9, F + 1.4, 8.7, 'liso', BLANCO);
  caja(18.4, XR, 0.1, 2.9, F + 1.4, 8.7, 'liso', BLANCO);
  caja(XL, XL + 0.18, 0.1, 2.9, F, F + 1.4, 'liso', BLANCO);
  caja(XR - 0.25, XR, 0.1, 2.9, F, F + 1.4, 'liso', BLANCO);
  caja(XL, XR, 2.88, 3.36, 2.45, 8.7, 'liso', BLANCO2);
  // blue fascia
  caja(XL - 0.05, XR + 0.05, 2.86, 3.38, 2.33, 2.46, 'liso', AZUL);
  caja(XL - 0.05, XL + 0.02, 2.86, 3.38, 2.46, 8.7, 'liso', AZUL);
  caja(XR - 0.02, XR + 0.05, 2.86, 3.38, 2.46, 8.7, 'liso', AZUL);
  // white plinth and slim pilasters
  caja(2.0, 13.5, 0.1, 0.4, F - 0.05, F, 'liso', 0xbfc0bc);
  caja(14.8, 18.4, 0.1, 0.4, F - 0.05, F, 'liso', 0xbfc0bc);
  for (const x of [2.0, 6.93, 9.55, 13.1, 14.95, 17.85]) {
    caja(x, x + 0.28, 0.1, 2.88, F - 0.08, F, 'liso', 0xe6e7e5);
  }

  // louvred windows
  const persiana = (a, b, nx) => {
    ventana('frente', a, b, 0.9, 2.72, F, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: nx, ny: 6});
    caja(a - 0.05, b + 0.05, 0.82, 0.9, F - 0.1, F, 'concreto', 0xc4c4bf);
  };
  persiana(2.45, 6.8, 4);
  persiana(7.35, 9.45, 2);
  persiana(9.95, 13.0, 3);
  persiana(15.35, 17.75, 3);
  // white door
  caja(13.5, 14.8, 0.1, 2.55, F - 0.06, F, 'liso', 0xc2c4c2);
  pano('frente', 13.6, 14.7, 0.12, 2.45, F - 0.07, 'liso', 0xeceded);
  caja(14.52, 14.6, 1.1, 1.2, F - 0.12, F - 0.06, 'metal', 0x77797a);

  // ---------- blue wrought ironwork ----------
  const linea = (xa, ya, xb, yb, z, g) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g, ny = dx / l * g;
    cuad([xa - nx, ya - ny, z], [xb - nx, yb - ny, z], [xb + nx, yb + ny, z], [xa + nx, ya + ny, z], 'metal', AZULF);
  };
  const reja = (a, b, y0, y1, z, paso, modulo) => {
    const g = 0.022;
    caja(a, b, y0, y0 + 0.05, z - g, z + g, 'metal', AZULF);
    caja(a, b, y1 - 0.05, y1, z - g, z + g, 'metal', AZULF);
    const n = Math.max(2, Math.round((b - a) / paso));
    for (let i = 0; i <= n; i++) {
      const x = a + 0.012 + (b - a - 0.024) * i / n;
      caja(x - 0.012, x + 0.012, y0 + 0.05, y1 - 0.05, z - 0.012, z + 0.012, 'metal', AZULF);
    }
    const m = Math.max(1, Math.round((b - a) / modulo)), w = (b - a) / m;
    const filas = Math.max(1, Math.round((y1 - y0) / 0.85)), h = (y1 - y0) / filas;
    for (let j = 0; j < filas; j++) {
      for (let i = 0; i < m; i++) {
        const cx = a + (i + 0.5) * w, cy = y0 + (j + 0.5) * h;
        const rx = w * 0.3, ry = h * 0.47;
        for (const k of [1, 0.55]) {
          linea(cx - rx * k, cy, cx, cy + ry * k, z - 0.02, 0.014);
          linea(cx, cy + ry * k, cx + rx * k, cy, z - 0.02, 0.014);
          linea(cx + rx * k, cy, cx, cy - ry * k, z - 0.02, 0.014);
          linea(cx, cy - ry * k, cx - rx * k, cy, z - 0.02, 0.014);
        }
      }
      if (j > 0) caja(a, b, y0 + j * h - 0.02, y0 + j * h + 0.02, z - g, z + g, 'metal', AZULF);
    }
  };

  // recessed porches at both ends, closed by blue grilles
  pano('frente', XL + 0.18, 2.0, 0.1, 2.88, F + 1.38, 'liso', OSCURO);
  ventana('frente', 0.55, 1.85, 0.12, 2.6, F + 1.37, {vidrio: 0x3a4652, marco: AZUL, nx: 2, ny: 3});
  reja(XL + 0.18, 2.0, 0.1, 2.88, F + 0.05, 0.2, 0.6);
  pano('frente', 18.4, XR - 0.25, 0.1, 2.88, F + 1.38, 'liso', OSCURO);
  ventana('frente', 18.65, 20.9, 0.12, 2.6, F + 1.37, {vidrio: 0x3a4652, marco: AZUL, nx: 4, ny: 3});
  reja(18.4, XR - 0.25, 0.1, 2.88, F + 0.05, 0.2, 0.68);

  // ---------- front garden wall ----------
  const Z0 = 0.05, Z1 = 0.27, ZR = 0.16, HM = 1.25, HR = 2.0, HP = 2.15;
  const postes = [[0.2, 0.45], [1.9, 2.3], [7.6, 8.0], [12.0, 12.35], [15.2, 15.6], [16.6, 16.95], [18.9, 19.25], [21.1, 21.4]];
  for (const p of postes) {
    caja(p[0], p[1], 0, HP, Z0 - 0.04, Z1 + 0.06, 'liso', 0xe4e5e4);
    caja(p[0], p[1], HP, HP + 0.05, Z0 - 0.02, Z1 + 0.04, 'liso', 0xd2d3d1);
  }
  const tramos = [[2.3, 7.6], [8.0, 12.0], [12.35, 15.2], [16.95, 18.9]];
  for (const t of tramos) {
    caja(t[0], t[1], 0, HM, Z0, Z1, 'liso', BLANCO);
    pano('frente', t[0], t[1], 0, 0.14, Z0 - 0.01, 'liso', 0xa9a9a4);
    reja(t[0], t[1], HM, HR, ZR, 0.19, 0.62);
  }
  // gates
  reja(0.45, 1.9, 0.08, HR, ZR, 0.16, 0.72);
  reja(15.6, 16.6, 0.08, HR, ZR, 0.16, 0.5);
  reja(19.25, 21.1, 0.08, HR + 0.1, ZR, 0.16, 0.62);
  // side boundary walls joining the fence to the house
  caja(XL, XL + 0.18, 0, 2.0, Z1, F, 'liso', 0x75695a);
  caja(XR - 0.18, XR, 0, 2.3, Z1, F, 'liso', BLANCO);

  // ---------- corrugated fibre-cement roof, main house ----------
  const RX0 = 0.13, RX1 = 21.47, RY = 4.95, RZ = 5.7;
  const faldon = (ya, za, yb, zb, filas) => {
    const n = 150, w = (RX1 - RX0) / n;
    for (let f = 0; f < filas; f++) {
      const t0 = f / filas, t1 = (f + 1) / filas;
      const y0 = ya + (yb - ya) * t0 + 0.035, y1 = ya + (yb - ya) * t1;
      const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
      for (let i = 0; i < n; i++) {
        const o0 = (i % 2) * 0.055, o1 = ((i + 1) % 2) * 0.055;
        const xa = RX0 + i * w, xb = xa + w;
        cuad([xa, y0 + o0, z0], [xb, y0 + o1, z0], [xb, y1 + o1, z1], [xa, y1 + o0, z1],
          'concreto', i % 2 ? TEJA : ((i + f * 6) % 14 === 0 ? 0x6d6963 : TEJA2));
      }
    }
  };
  faldon(3.37, 2.25, RY, RZ, 3);
  faldon(3.37, 8.7, RY, RZ, 2);
  caja(RX0, RX1, RY - 0.04, RY + 0.1, RZ - 0.12, RZ + 0.12, 'concreto', 0x85817a);
  for (const x of [XL, XR]) {
    cuad([x, 3.36, 2.4], [x, RY, RZ], [x, 3.36, 8.7], [x, 3.3, 5.6], 'liso', BLANCO2);
  }

  // ---------- low rear connecting wing ----------
  caja(9.45, 17.3, 0, 3.1, 8.7, 11.9, 'liso', BLANCO2);
  caja(9.0, 9.45, 0, 3.1, 11.2, 11.9, 'liso', BLANCO2);
  caja(9.45, 17.3, 3.1, 3.25, 9.0, 11.9, 'concreto', 0x8b8880);
  ventana('fondo', 10.4, 12.2, 1.0, 2.3, 11.9, {vidrio: 0x5d6b72, marco: MARCO, nx: 3});
  ventana('fondo', 14.2, 16.0, 1.0, 2.3, 11.9, {vidrio: 0x5d6b72, marco: MARCO, nx: 3});

  // ---------- two-storey white rear house ----------
  const AX0 = 0.4, AX1 = 9.05, AZ0 = 11.15, AZ1 = 19.35, AY = 6.4;
  caja(AX0, AX1, 0, AY, AZ0, AZ1, 'liso', BLANCO);
  caja(AX0, 5.3, 0, 3.0, AZ1, 20.6, 'liso', BLANCO2);
  caja(AX0, 5.3, 3.0, 3.12, AZ1, 20.6, 'concreto', 0x8b8880);
  const V2 = {vidrio: 0x46525a, marco: 0xc9cbc8, nx: 3, ny: 2};
  ventana('frente', 0.9, 2.7, 4.5, 5.7, AZ0, V2);
  ventana('frente', 3.8, 5.0, 4.5, 5.7, AZ0, V2);
  ventana('frente', 5.9, 6.95, 5.15, 5.65, AZ0, {vidrio: 0x46525a, marco: 0x4a4d4f, nx: 2});
  ventana('frente', 7.1, 8.15, 5.15, 5.65, AZ0, {vidrio: 0x46525a, marco: 0x4a4d4f, nx: 2});
  ventana('frente', 1.2, 3.0, 1.0, 2.3, AZ0, V2);
  ventana('frente', 5.6, 7.4, 1.0, 2.3, AZ0, V2);
  caja(AX0, AX1, 6.2, 6.4, AZ0 - 0.06, AZ0, 'liso', 0xc3c4c0);
  // window security bars
  for (const v of [[0.9, 2.7], [3.8, 5.0]]) {
    baranda('frente', v[0], v[1], 4.5, AZ0 - 0.08, {alto: 1.2, color: 0x3a3c40, cada: 0.2});
  }
  for (const z of [12.4, 16.2]) {
    ventana('der', z, z + 1.3, 4.5, 5.7, AX1, V2);
  }
  ventana('der', 14.4, 15.6, 1.0, 2.3, AX1, V2);
  for (const x of [1.3, 4.0, 6.6]) {
    ventana('fondo', x, x + 1.4, 4.5, 5.7, AZ1, V2);
  }
  ventana('fondo', 6.6, 8.0, 1.0, 2.3, AZ1, V2);
  ventana('fondo', 1.6, 3.4, 1.0, 2.2, 20.6, V2);

  // hipped corrugated roof of the rear house
  const HX0 = 0.17, HX1 = 9.3, HZ0 = 10.9, HZ1 = 19.55, HY = 6.42;
  const D = (HZ1 - HZ0) / 2, PEND = 1.25 / D;
  caja(HX0, HX1, HY - 0.12, HY, HZ0, HZ1, 'liso', 0xb9b9b4);
  const N = 64;
  const wx = (HX1 - HX0) / N, wz = (HZ1 - HZ0) / N;
  for (let i = 0; i < N; i++) {
    const o0 = (i % 2) * 0.05, o1 = ((i + 1) % 2) * 0.05;
    const c = i % 2 ? TEJA : TEJA2;
    // front and back slopes
    const xa = HX0 + i * wx, xb = xa + wx;
    const da = Math.min(xa - HX0, HX1 - xa, D), db = Math.min(xb - HX0, HX1 - xb, D);
    cuad([xa, HY + o0, HZ0], [xb, HY + o1, HZ0], [xb, HY + o1 + db * PEND, HZ0 + db], [xa, HY + o0 + da * PEND, HZ0 + da], 'concreto', c);
    cuad([xa, HY + o0, HZ1], [xb, HY + o1, HZ1], [xb, HY + o1 + db * PEND, HZ1 - db], [xa, HY + o0 + da * PEND, HZ1 - da], 'concreto', c);
    // left and right slopes
    const za = HZ0 + i * wz, zb = za + wz;
    const ea = Math.min(za - HZ0, HZ1 - za), eb = Math.min(zb - HZ0, HZ1 - zb);
    cuad([HX0, HY + o0, za], [HX0, HY + o1, zb], [HX0 + eb, HY + o1 + eb * PEND, zb], [HX0 + ea, HY + o0 + ea * PEND, za], 'concreto', c);
    cuad([HX1, HY + o0, za], [HX1, HY + o1, zb], [HX1 - eb, HY + o1 + eb * PEND, zb], [HX1 - ea, HY + o0 + ea * PEND, za], 'concreto', c);
  }

  // water tanks and downpipes on the rear house
  caja(2.9, 5.1, HY, 6.98, 11.5, 12.7, 'concreto', 0x4a4744);
  caja(3.0, 3.8, 6.98, 7.6, 11.6, 12.5, 'liso', 0x1d1e20);
  caja(4.0, 5.0, 6.98, 7.45, 11.6, 12.5, 'concreto', 0x77736b);
  caja(3.2, 3.36, 3.0, 6.9, AZ0 - 0.16, AZ0, 'liso', 0x2b2c2e);
  caja(5.35, 5.47, 3.0, 7.3, AZ0 - 0.12, AZ0, 'liso', 0x77736b);
}
