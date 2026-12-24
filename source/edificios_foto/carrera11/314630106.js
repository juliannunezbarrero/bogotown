export const medidas = { ancho: 17.8, fondo: 20.7, alto: 8.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PLINTO = 0x75655f, MURO = 0x2b3234, JUNTA = 0x10201f, REMATE = 0x1b2b2b;
  const VID = [0x1f4947, 0x24524f, 0x1a403f, 0x2a5a56];
  const H0 = 3.2, H = 8.2, FIL = 4, DY = (H - H0) / FIL;

  // ---------- main volumes ----------
  caja(0.35, 14.8, 0, H0, 3.15, 14.9, 'liso', PLINTO);
  caja(0.35, 14.8, H0, H, 3.15, 14.9, 'liso', MURO);
  caja(14.8, 15.4, 0, H, 3.15, 11.8, 'liso', MURO);
  caja(0.35, 3.35, 0, H0, 2.75, 3.15, 'liso', PLINTO);
  caja(0.35, 3.35, H0, H, 2.75, 3.15, 'liso', MURO);
  caja(2.9, 12.3, 0, H0, 1.77, 3.15, 'liso', PLINTO);
  caja(2.9, 12.3, H0, H, 1.77, 3.15, 'liso', MURO);
  // lower dark side body and rear wing
  caja(15.4, 17.6, 0, 6.2, 3.2, 11.8, 'liso', 0x25292c);
  caja(13.4, 14.8, 0, 6.2, 14.85, 15.25, 'liso', PLINTO);
  caja(13.4, 17.5, 0, 6.2, 15.2, 20.6, 'liso', PLINTO);

  // ---------- flat curtain wall ----------
  const fx0 = 2.97, fx1 = 12.21, NC = 9, DX = (fx1 - fx0) / NC;
  for (let i = 0; i < NC; i++) {
    for (let j = 0; j < FIL; j++) {
      pano('frente', fx0 + i * DX, fx0 + (i + 1) * DX, H0 + j * DY, H0 + (j + 1) * DY, 1.73, 'vidrio', VID[(i * 3 + j * 2) % 4]);
    }
  }
  for (let i = 0; i <= NC; i++) {
    const x = fx0 + i * DX;
    caja(x - 0.02, x + 0.02, H0, H, 1.70, 1.79, 'metal', JUNTA);
  }
  for (let j = 0; j <= FIL; j++) {
    const y = Math.min(H0 + j * DY, H - 0.03);
    caja(fx0, fx1, y - 0.025, y + 0.025, 1.69, 1.79, 'metal', JUNTA);
  }
  // open awning windows, third row up
  [2, 6].forEach((i) => {
    const a = fx0 + i * DX + 0.03, b = a + DX - 0.06;
    const y0 = H0 + 2 * DY + 0.04, y1 = H0 + 3 * DY - 0.02;
    cuad([a, y0, 1.36], [b, y0, 1.36], [b, y1, 1.70], [a, y1, 1.70], 'vidrio', 0xa9c4c6);
    cuad([a, y0, 1.36], [a, y1, 1.70], [a, y0 + 0.05, 1.70], [a, y0, 1.42], 'metal', 0x5d6d6d);
    cuad([b, y0, 1.36], [b, y1, 1.70], [b, y0 + 0.05, 1.70], [b, y0, 1.42], 'metal', 0x5d6d6d);
    caja(a, b, y0 - 0.02, y0 + 0.03, 1.34, 1.39, 'metal', 0x8b9999);
  });

  // ---------- curved glass corners ----------
  function cilindro(cx, cz, r, t0, t1, n) {
    const P = (t, rr) => [cx - rr * Math.cos(t), cz - rr * Math.sin(t)];
    const tono = [0x1d4644, 0x2d625e, 0x3f7d77, 0x22504d, 0x183c3b, 0x2f6963];
    for (let k = 0; k < n; k++) {
      const ta = t0 + (t1 - t0) * k / n, tb = t0 + (t1 - t0) * (k + 1) / n;
      const a = P(ta, r), b = P(tb, r), a2 = P(ta, r + 0.025), b2 = P(tb, r + 0.025);
      cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], H0, b[1]], [a[0], H0, a[1]], 'liso', PLINTO);
      for (let j = 0; j < FIL; j++) {
        const y0 = H0 + j * DY, y1 = y0 + DY;
        cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'vidrio', tono[k % 6]);
      }
      for (let j = 0; j <= FIL; j++) {
        const h = j === FIL ? 0.12 : 0.045;
        const y = j === FIL ? H - h : H0 + j * DY;
        cuad([a2[0], y, a2[1]], [b2[0], y, b2[1]], [b2[0], y + h, b2[1]], [a2[0], y + h, a2[1]], 'metal', JUNTA);
      }
      if (k % 2 === 0) caja(a[0] - 0.018, a[0] + 0.018, H0, H, a[1] - 0.018, a[1] + 0.018, 'metal', JUNTA);
    }
    for (let k = 0; k < n; k += 2) {
      const q = [k, k + 1, k + 2].map((m) => P(t0 + (t1 - t0) * m / n, r));
      cuad([cx, H, cz], [q[0][0], H, q[0][1]], [q[1][0], H, q[1][1]], [q[2][0], H, q[2][1]], 'liso', 0x6d7270);
    }
  }
  cilindro(1.85, 2.75, 1.5, 0, Math.PI - Math.asin(1 / 1.5), 12);
  cilindro(13.5, 3.15, 1.9, Math.asin(1.4 / 1.9), Math.PI, 12);

  // ---------- left side ----------
  for (let i = 0; i < 3; i++) {
    ventana('izq', 2.85 + i * 1.3, 4.15 + i * 1.3, H0 + 0.03, H - 0.1, 0.35, {vidrio: VID[i], marco: JUNTA, grosor: 0.04, saliente: 0.03, nx: 1, ny: 4});
  }
  pano('izq', 6.8, 14.85, H0, H, 0.33, 'liso', 0x66483f);
  for (let i = 0; i < 4; i++) {
    const a = 7.3 + i * 1.9;
    ventana('izq', a, a + 1.3, 3.75, 5.15, 0.33, {vidrio: 0x24524f, marco: JUNTA, nx: 2, ny: 1});
    ventana('izq', a, a + 1.3, 6.2, 7.6, 0.33, {vidrio: 0x24524f, marco: JUNTA, nx: 2, ny: 1});
  }

  // ---------- right side ----------
  for (let i = 0; i < 4; i++) {
    ventana('der', 3.6 + i * 2.05, 5.2 + i * 2.05, 6.6, 7.8, 15.4, {vidrio: 0x24524f, marco: JUNTA, nx: 2, ny: 1});
  }
  ventana('frente', 15.6, 17.4, 3.5, 5.7, 3.2, {vidrio: 0x2a5a56, marco: JUNTA, nx: 2, ny: 2});
  ventana('frente', 15.7, 17.3, 0.02, 2.6, 3.2, {vidrio: 0x24423f, marco: JUNTA, nx: 2, ny: 1});

  // ---------- back ----------
  rejilla(0.9, 13, 3.4, 8.0, 6, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14.9, {vidrio: 0x24524f, marco: JUNTA, nx: 2, ny: 1});
  }, {margenX: 0.25, margenY: 0.4});
  rejilla(13.6, 17.3, 0.4, 6.0, 2, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 20.6, {vidrio: 0x24524f, marco: JUNTA, nx: 2, ny: 1});
  }, {margenX: 0.25, margenY: 0.6});
  caja(5.9, 7.1, 0, 2.3, 14.88, 14.94, 'metal', 0x3a4041);

  // ---------- roofs ----------
  techo(0.4, 14.75, 3.2, 14.85, H + 0.015, 'concreto', 0x777b78);
  techo(15.45, 17.55, 3.25, 11.75, 6.215, 'concreto', 0x6b6f6d);
  techo(13.45, 17.45, 15.3, 20.55, 6.215, 'concreto', 0x6b6f6d);
  caja(0.35, 0.53, H, H + 0.12, 2.75, 14.9, 'metal', REMATE);
  caja(0.53, 14.8, H, H + 0.12, 14.72, 14.9, 'metal', REMATE);
  caja(15.22, 15.4, H, H + 0.12, 3.15, 11.8, 'metal', REMATE);
  caja(fx0, fx1, H, H + 0.06, 1.70, 1.88, 'metal', REMATE);
  caja(5, 9, H, H + 0.35, 7, 9.6, 'metal', 0x555c5b);
  techo(5.12, 8.88, 7.12, 9.48, H + 0.37, 'vidrio', 0x3a6a68);
  caja(11, 12.6, H, 8.95, 11.2, 12.8, 'metal', 0x8a8f8d);
  caja(2.4, 3.6, H, 8.8, 11.6, 12.8, 'metal', 0x8a8f8d);

  // ---------- printed site hoarding ----------
  const VERDE = 0x28573d, HOJA = [0x4b8a59, 0x427e51, 0x559463];
  const HV = 3.0;
  caja(0.25, 13.3, 0, HV, 0, 0.12, 'liso', VERDE);
  caja(13.3, 17.65, 0, HV + 0.1, -0.5, -0.38, 'liso', VERDE);
  caja(13.3, 13.42, 0, HV + 0.1, -0.4, 0.12, 'liso', VERDE);
  caja(17.53, 17.65, 0, HV, -0.4, 3.25, 'liso', VERDE);
  // left return wall in mauve concrete panels
  caja(0.25, 0.37, 0, HV, 0.1, 2.8, 'concreto', 0x86746f);
  for (let i = 0; i < 3; i++) caja(0.23, 0.27, 0, HV, 0.7 + i * 0.7, 0.74 + i * 0.7, 'liso', 0x5b4d4a);

  function follaje(xa, xb, z) {
    const n = Math.round((xb - xa) / 0.72), w = (xb - xa) / n;
    for (let i = 0; i < n; i++) {
      const c = xa + (i + 0.5) * w, inc = (i % 2 ? 1 : -1) * 0.035;
      for (let j = 0; j < 10; j++) {
        const y = 0.06 + j * 0.27 + (i % 3) * 0.05;
        const x = c + inc * (j - 5) * 0.5;
        for (let s = -1; s <= 1; s += 2) {
          const L = w * 0.40;
          cuad([x + s * 0.02, y, z], [x + s * L * 0.62, y + 0.01, z], [x + s * L, y + 0.23, z], [x + s * L * 0.36, y + 0.17, z],
            'liso', HOJA[(i + j + (s > 0 ? 1 : 0)) % 3]);
        }
      }
    }
  }
  follaje(0.3, 13.25, -0.012);
  follaje(13.35, 17.6, -0.512);
  // hoarding joints and door
  [4.3, 8.7].forEach((x) => caja(x - 0.02, x + 0.02, 0, HV, -0.03, 0.02, 'metal', 0x4f8a60));
  caja(4.42, 4.47, 1.05, 1.25, -0.06, 0.02, 'metal', 0xb5bdb8);
  // folded-paper pei mark and lettering
  const TV = 0x3a7149, BL = 0xf1f5ef;
  aviso('frente', 5.05, 6.15, 1.95, 2.45, -0.03, 'pei', {fondo: TV, tinta: BL});
  for (let k = 0; k < 3; k++) {
    const x = 4.5 + k * 0.17;
    cuad([x, 2.02 + k * 0.03, -0.035], [x + 0.13, 1.96 + k * 0.03, -0.035], [x + 0.13, 2.3 + k * 0.03, -0.035], [x, 2.38 + k * 0.03, -0.035], 'liso', BL);
  }
  aviso('frente', 7.1, 8.6, 1.9, 2.5, -0.03, 'SEGUROS DEL ESTADO', {fondo: TV, tinta: BL});
  // oil-lamp emblem
  cuad([6.45, 2.17, -0.035], [6.65, 2.02, -0.035], [6.88, 2.02, -0.035], [7.04, 2.24, -0.035], 'liso', BL);
  cuad([6.62, 1.95, -0.035], [6.9, 1.95, -0.035], [6.8, 2.03, -0.035], [6.72, 2.03, -0.035], 'liso', BL);
  cuad([6.68, 2.25, -0.035], [6.84, 2.25, -0.035], [6.78, 2.38, -0.035], [6.74, 2.38, -0.035], 'liso', BL);
  aviso('frente', 9.3, 12.3, 1.95, 2.45, -0.03, 'Transformando', {fondo: TV, tinta: BL});

  // ---------- relocation banner ----------
  const BP = -0.53, AZ = 0x1d3f77, NA = 0xee8a2c, LO = 0xeeeeec;
  pano('frente', 13.8, 17.15, 0.2, 3.02, BP, 'liso', LO);
  aviso('frente', 15.4, 17.0, 2.78, 2.96, BP - 0.012, 'SEGUROS DEL ESTADO', {fondo: LO, tinta: AZ});
  aviso('frente', 14.1, 16.85, 2.56, 2.74, BP - 0.012, 'Desde el 1 de octubre de 2024', {fondo: LO, tinta: NA});
  aviso('frente', 14.1, 16.85, 2.34, 2.52, BP - 0.012, 'Continuaremos nuestra operación desde:', {fondo: LO, tinta: AZ});
  aviso('frente', 14.1, 16.85, 2.12, 2.31, BP - 0.012, 'Autopista Norte No. 103 - 60 / piso 5', {fondo: LO, tinta: NA});
  // orange location pin
  const pc = [14.85, 1.55];
  for (let k = 0; k < 12; k++) {
    const a = k * Math.PI / 6, b = (k + 1) * Math.PI / 6;
    const q = (t, r) => [pc[0] + r * Math.cos(t), pc[1] + r * Math.sin(t), BP - 0.01];
    cuad(q(a, 0.24), q(a, 0.5), q(b, 0.5), q(b, 0.24), 'liso', NA);
  }
  cuad([14.45, 1.25, BP - 0.01], [14.75, 0.72, BP - 0.01], [14.95, 0.72, BP - 0.01], [15.2, 1.2, BP - 0.01], 'liso', NA);
  // printed figures
  [[14.4, 0xb08a4a, 1.45], [15.35, 0xd9d3c4, 1.3], [15.85, 0x34507c, 1.6], [16.45, 0x4fa05a, 1.55]].forEach((f) => {
    pano('frente', f[0] - 0.11, f[0] + 0.11, 0.75, 1.15, BP - 0.018, 'liso', 0x2a3552);
    pano('frente', f[0] - 0.16, f[0] + 0.16, 1.1, f[2], BP - 0.02, 'liso', f[1]);
    pano('frente', f[0] - 0.07, f[0] + 0.07, f[2], f[2] + 0.18, BP - 0.02, 'liso', 0xa8775a);
  });
  pano('frente', 15.1, 15.6, 0.78, 1.12, BP - 0.025, 'liso', 0x7f9cc0);
  pano('frente', 16.15, 16.65, 1.1, 1.34, BP - 0.025, 'liso', 0xd8cdb8);
  aviso('frente', 14.2, 16.95, 0.48, 0.7, BP - 0.012, 'OFICINA PRINCIPAL', {fondo: LO, tinta: NA});
  aviso('frente', 14.2, 16.95, 0.27, 0.45, BP - 0.012, 'www.segurosdelestado.com', {fondo: LO, tinta: AZ});
}
