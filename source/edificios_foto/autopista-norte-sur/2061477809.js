export const medidas = { ancho: 13.1, fondo: 6.0, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.1;
  const BLANCO = 0xdcdcd6, BLANCO2 = 0xc9cac5, GRIS = 0x8b8d8d;
  const VERDE = 0x1f4a3b, VERDE2 = 0x2a5b49, AZUL = 0x2f4f94, AZUL2 = 0x263f78;
  const VID = 0x33434c, ALU = 0xc4c8ca, OSC = 0x2a2d30;

  // ---------- Volumes ----------
  caja(0, W, 0, 4.2, 0, 3.1, 'liso', BLANCO);               // shop strip
  caja(0.05, W - 0.05, 0, 7.0, 3.0, 5.94, 'metal', VERDE);  // tall green volume behind

  // Shop roof, parapet and coping
  techo(0.15, W - 0.15, 0.2, 3.0, 4.22, 'concreto', 0x85868a);
  caja(0, W, 4.2, 4.42, 0, 0.18, 'liso', BLANCO);
  caja(0, 0.18, 4.2, 4.42, 0.18, 3.0, 'liso', BLANCO2);
  caja(W - 0.18, W, 4.2, 4.42, 0.18, 3.0, 'liso', BLANCO2);
  caja(0, W, 4.42, 4.48, -0.04, 0.22, 'liso', BLANCO2);

  // ---------- Corrugated green cladding ----------
  const n = 38, paso = (W - 0.2) / n;
  for (let i = 0; i < n; i++) {
    const x = 0.1 + i * paso;
    caja(x, x + paso * 0.45, 4.2, 6.85, 2.95, 3.0, 'metal', VERDE2);
    caja(x, x + paso * 0.45, 0.1, 6.95, 5.94, 5.99, 'metal', VERDE2);
  }
  for (let k = 0; k < 8; k++) {
    const z = 3.15 + k * 0.35;
    caja(0.01, 0.05, 0.1, 6.95, z, z + 0.16, 'metal', VERDE2);
    caja(W - 0.05, W - 0.01, 0.1, 6.95, z, z + 0.16, 'metal', VERDE2);
  }
  // Pale, uneven flashing below the eaves
  for (let i = 0; i < 16; i++) {
    const a = 0.05 + i * 13 / 16;
    const h = 0.24 + 0.1 * ((i * 7) % 4) / 3;
    caja(a, a + 13 / 16, 7.06 - h, 7.06, 2.9, 3.0, 'liso', i % 3 === 1 ? 0xc3cecb : 0xdde3e0);
  }

  // ---------- Sloped grey roof ----------
  cuad([0.05, 6.98, 3.0], [0.05, 6.98, 5.94], [0.05, 8.36, 5.94], [0.05, 7.08, 3.0], 'metal', VERDE);
  cuad([W - 0.05, 6.98, 3.0], [W - 0.05, 6.98, 5.94], [W - 0.05, 8.36, 5.94], [W - 0.05, 7.08, 3.0], 'metal', VERDE);
  pano('fondo', 0.05, W - 0.05, 6.98, 8.38, 5.94, 'metal', VERDE);
  inclinado(0, W, 7.05, 2.8, 8.4, 5.98, 'metal', GRIS);
  caja(0, W, 6.96, 7.06, 2.78, 2.92, 'metal', 0x9b9d9d);
  caja(0, W, 8.32, 8.48, 5.8, 6.0, 'metal', 0x747678);
  for (let i = 0; i <= 26; i++) {
    const x = 0.03 + i * 0.5;
    inclinado(x, x + 0.05, 7.075, 2.8, 8.425, 5.98, 'metal', 0x757879);
  }

  // ---------- Piers and plinths ----------
  const pilar = (a, b) => {
    caja(a, b, 0, 4.2, -0.18, 0, 'liso', BLANCO);
    caja(a, b, 0, 0.3, -0.2, -0.18, 'liso', 0x9a9b98);
  };
  pilar(0, 0.3);
  pilar(7.15, 8.1);
  pilar(12.8, W);
  caja(7.1, 8.15, 4.2, 4.6, -0.22, 0.3, 'liso', BLANCO);

  // ---------- Shop 1: dark blue sign ----------
  ventana('frente', 0.5, 2.6, 0.45, 2.5, 0, { vidrio: VID, marco: ALU, nx: 3, ny: 1 });
  ventana('frente', 2.75, 3.75, 0.04, 2.5, 0, { vidrio: VID, marco: ALU, nx: 1, ny: 1 });
  caja(3.6, 3.66, 1.0, 1.4, -0.1, 0, 'metal', ALU);
  caja(0.3, 2.65, 0, 0.35, -0.05, 0, 'liso', 0xa9aaa6);
  caja(0.3, 4.05, 3.2, 4.1, -0.16, 0, 'metal', 0x2c3a52);
  aviso('frente', 0.35, 4.0, 3.25, 4.05, -0.18, 'CISES 127', { fondo: 0x34435f, tinta: 0xd8dde6 });

  // ---------- Shop 2: Servibanca ----------
  ventana('frente', 4.2, 5.25, 0.04, 2.5, 0, { vidrio: 0x20282d, marco: 0xe4e6e4, nx: 2, ny: 1 });
  caja(5.35, 7.1, 0, 2.6, -0.08, 0, 'liso', 0x79c51f);
  ventana('frente', 5.5, 6.25, 0.06, 2.3, -0.08, { vidrio: 0x3f6b2c, marco: 0x9adb3c, nx: 1, ny: 1 });
  caja(6.4, 6.95, 0.75, 1.9, -0.13, -0.08, 'liso', 0x4c9417);
  pano('frente', 6.47, 6.88, 1.35, 1.75, -0.14, 'vidrio', 0x1f2b30);
  pano('frente', 6.47, 6.88, 0.95, 1.2, -0.14, 'liso', 0xdfe8d2);
  caja(4.1, 7.12, 3.18, 4.14, -0.2, 0, 'metal', 0x6fae2a);
  aviso('frente', 4.14, 7.08, 3.22, 4.1, -0.22, 'servibanca', { fondo: 0x9ccb3b, tinta: 0x17351f });

  // ---------- Shop 3: Rosas ----------
  ventana('frente', 8.25, 9.9, 0.4, 2.5, 0, { vidrio: VID, marco: ALU, nx: 2, ny: 1 });
  ventana('frente', 10.0, 11.1, 0.04, 2.5, 0, { vidrio: 0x2b383f, marco: ALU, nx: 2, ny: 1 });
  ventana('frente', 11.2, 12.7, 0.4, 2.5, 0, { vidrio: VID, marco: ALU, nx: 2, ny: 1 });
  caja(8.1, 9.95, 0, 0.32, -0.05, 0, 'liso', 0xb5b6b2);
  caja(11.15, 12.8, 0, 0.32, -0.05, 0, 'liso', 0xb5b6b2);
  pano('frente', 8.4, 8.95, 0.9, 1.8, -0.08, 'liso', 0xc94a52);
  pano('frente', 11.95, 12.55, 0.8, 1.5, -0.08, 'liso', 0xd9cfc4);
  caja(8.12, 12.78, 3.18, 4.14, -0.2, 0, 'metal', 0xb3222e);
  pano('frente', 8.16, 8.95, 3.22, 4.1, -0.215, 'liso', 0xe9c9cc);
  pano('frente', 8.36, 8.74, 3.45, 3.87, -0.225, 'liso', 0xc62f45);
  aviso('frente', 8.95, 11.4, 3.22, 4.1, -0.22, 'Rosas', { fondo: 0xc92a35, tinta: 0xffffff });
  pano('frente', 11.4, 12.74, 3.22, 4.1, -0.215, 'liso', 0xd8464c);
  pano('frente', 11.55, 12.6, 3.72, 3.86, -0.225, 'liso', 0xf1dcdc);
  pano('frente', 11.55, 12.35, 3.45, 3.57, -0.225, 'liso', 0xf1dcdc);

  // ---------- Blue canvas awnings ----------
  const toldo = (a, b) => {
    const zf = -1.2, yf = 2.55, yt = 3.12;
    inclinado(a, b, yf, zf, yt, 0, 'liso', AZUL);
    cuad([a, yf - 0.02, zf], [b, yf - 0.02, zf], [b, yt - 0.03, 0], [a, yt - 0.03, 0], 'liso', AZUL2);
    caja(a, b, yf - 0.24, yf, zf - 0.03, zf, 'liso', AZUL);
    caja(a, b, yf - 0.27, yf - 0.24, zf - 0.03, zf, 'liso', 0xd5dae4);
    caja(a, b, yt - 0.06, yt + 0.05, -0.12, 0, 'metal', BLANCO2);
    const m = Math.max(2, Math.round((b - a) / 2));
    for (let i = 0; i <= m; i++) {
      const x = a + 0.03 + (b - a - 0.1) * i / m;
      caja(x, x + 0.04, yf - 0.05, yf - 0.01, zf, 0, 'metal', ALU);
    }
  };
  toldo(0.1, 7.15);
  toldo(8.0, 13.0);

  // ---------- Satellite dish above the central pier ----------
  const cx = 7.62, cy = 5.3, cz = 0.05;
  caja(cx - 0.04, cx + 0.04, 4.55, 5.35, 0.05, 0.13, 'metal', 0x8d9092);
  caja(cx - 0.2, cx + 0.2, 4.6, 4.66, -0.05, 0.25, 'metal', 0x8d9092);
  caja(cx - 0.14, cx + 0.14, cy - 0.14, cy + 0.14, 0.0, 0.1, 'metal', 0xb9bab4);
  const P = (r, t, d) => {
    const u = Math.cos(t) * r, v = Math.sin(t) * r;
    return [cx + u, cy + v * 0.92, cz - d + v * 0.3];
  };
  const seg = 14;
  for (let i = 0; i < seg; i++) {
    const t0 = i * 2 * Math.PI / seg, t1 = (i + 1) * 2 * Math.PI / seg;
    cuad(P(0.1, t0, 0), P(0.1, t1, 0), P(0.4, t1, 0.07), P(0.4, t0, 0.07), 'liso', 0xc9c8bf);
    cuad(P(0.4, t0, 0.07), P(0.4, t1, 0.07), P(0.66, t1, 0.18), P(0.66, t0, 0.18), 'liso', 0xd3d2c9);
  }
  caja(cx - 0.02, cx + 0.02, cy - 0.02, cy + 0.02, -0.5, 0.02, 'metal', 0x77797a);
  caja(cx - 0.06, cx + 0.06, cy - 0.06, cy + 0.06, -0.58, -0.48, 'metal', 0x55585a);

  // ---------- Rear service door and small fittings ----------
  caja(5.9, 7.1, 0, 2.3, 5.93, 6.0, 'metal', 0x6c7472);
  caja(1.6, 2.5, 4.2, 4.85, 1.3, 2.0, 'metal', 0xb4b7b6);
  caja(10.4, 11.3, 4.2, 4.85, 1.4, 2.1, 'metal', 0xb4b7b6);
  caja(12.85, 12.95, 0.3, 4.2, -0.24, -0.18, 'metal', 0xb0b2b0);
  pano('frente', 7.4, 7.85, 1.5, 2.0, -0.19, 'liso', OSC);
}
