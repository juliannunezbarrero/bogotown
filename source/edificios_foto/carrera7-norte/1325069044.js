export const medidas = { ancho: 31.0, fondo: 59.7, alto: 14.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x77787a, GRIS_CLARO = 0x92938f, GRIS_MED = 0x858784;
  const BORDE = 0x55585a, BLANCO = 0xe4e4e0, CREMA = 0xcbbd9e;
  const LADR = 0xa35c3c, PIEDRA = 0x75543f, OSCURO = 0x20262b, COL = 0x7c7b76;

  // ---------- Lobby (recessed ground floor) ----------
  caja(0.8, 26.5, 0, 3.8, 5, 14.1, 'concreto', GRIS_CLARO);
  caja(0.8, 7.0, 0, 3.8, 14.1, 17.6, 'concreto', GRIS_CLARO);
  caja(0.75, 11.2, 0, 3.8, 4.9, 5.1, 'concreto', PIEDRA);
  pano('izq', 5, 17.6, 0, 3.8, 0.74, 'concreto', PIEDRA);

  // High small windows in the stone-clad left part
  for (let i = 0; i < 8; i++) {
    const a = 1.3 + i * 1.23;
    ventana('frente', a, a + 0.75, 2.45, 3.4, 4.9, {vidrio: OSCURO, marco: 0x4a4038, grosor: 0.06});
  }
  // Glazed entrance
  for (let i = 0; i < 4; i++) {
    const a = 11.5 + i * 2.5;
    ventana('frente', a, a + 2.3, 0.05, 2.65, 5, {vidrio: 0x2b343a, marco: 0x3c3d3e, nx: 2, ny: 1});
    ventana('frente', a, a + 2.3, 2.8, 3.55, 5, {vidrio: 0x2b2a29, marco: 0x5b4234, nx: 2, ny: 1});
  }
  // Left side windows
  for (let i = 0; i < 6; i++) {
    const a = 6 + i * 1.9;
    ventana('izq', a, a + 0.8, 2.45, 3.4, 0.74, {vidrio: OSCURO, marco: 0x4a4038, grosor: 0.06});
  }
  // Right side windows
  for (let i = 0; i < 3; i++) {
    const a = 6 + i * 2.6;
    ventana('der', a, a + 1.6, 1.0, 3.2, 26.5, {vidrio: OSCURO, marco: 0x4b4d4e, nx: 2});
  }

  // ---------- Large cantilevered canopy ----------
  caja(0.16, 30.84, 3.72, 3.95, 0.28, 14.05, 'liso', BLANCO);
  caja(0.16, 7.0, 3.72, 3.95, 14.05, 17.7, 'liso', BLANCO);
  caja(0.12, 30.88, 3.95, 5.55, 0.24, 14.1, 'liso', GRIS);
  caja(0.12, 7.05, 3.95, 5.55, 14.1, 17.75, 'liso', GRIS);
  // Metal cap on the fascia
  caja(0.08, 30.92, 5.55, 5.63, 0.2, 0.5, 'metal', BORDE);
  caja(0.08, 0.38, 5.55, 5.63, 0.5, 17.78, 'metal', BORDE);
  caja(30.62, 30.92, 5.55, 5.63, 0.5, 14.12, 'metal', BORDE);
  techo(0.38, 30.62, 0.5, 14.1, 5.56, 'concreto', 0x8a8984);
  // Fine joints of the fascia panels
  for (let i = 1; i < 26; i++) {
    const x = 0.12 + i * 30.76 / 26;
    pano('frente', x - 0.012, x + 0.012, 3.97, 5.54, 0.23, 'liso', 0x6b6c6e);
  }
  pano('frente', 0.14, 30.86, 4.74, 4.765, 0.228, 'liso', 0x6b6c6e);

  // ---------- Round columns ----------
  const columna = (cx, cz) => {
    const r = 0.25, n = 10;
    for (let k = 0; k < n; k++) {
      const a = k * 2 * Math.PI / n, b = (k + 1) * 2 * Math.PI / n;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, 0, za], [xb, 0, zb], [xb, 3.75, zb], [xa, 3.75, za], 'concreto', COL);
    }
  };
  for (let i = 0; i < 8; i++) columna(2 + i * 3.86, 2);
  columna(29.02, 6);
  columna(29.02, 10);
  columna(29.02, 13.5);

  // ---------- Upper front box ----------
  caja(6.8, 26.3, 5.5, 9.85, 6, 11.1, 'concreto', GRIS_CLARO);
  caja(6.74, 26.36, 9.85, 9.95, 5.94, 11.1, 'metal', BORDE);
  // Large side openings
  ventana('der', 6.9, 10.6, 6.2, 8.4, 26.3, {vidrio: 0x23282d, marco: 0x5a5c5d, nx: 3, ny: 1});
  ventana('izq', 6.9, 10.6, 6.2, 8.4, 6.8, {vidrio: 0x23282d, marco: 0x5a5c5d, nx: 3, ny: 1});

  // ---------- Second, taller step ----------
  const ZH = 15, ZF = 59.0;
  caja(7.1, 25.92, 0, 12.5, 11, ZH, 'concreto', GRIS_MED);
  caja(7.05, 25.97, 12.5, 12.6, 10.95, ZH, 'metal', BORDE);
  for (let j = 0; j < 3; j++) {
    const y = 8.5 + j * 1.15;
    ventana('der', 13.4, 13.95, y, y + 0.6, 25.92, {vidrio: OSCURO, marco: 0x6a6c6c, grosor: 0.05, saliente: 0.04});
    ventana('izq', 13.4, 13.95, y, y + 0.6, 7.1, {vidrio: OSCURO, marco: 0x6a6c6c, grosor: 0.05, saliente: 0.04});
  }

  // ---------- Auditorium: slightly oblique brick walls ----------
  const der = z => 25.85 + (z - 14.2) / 44.9;
  const izq = z => 7.24 + (z - 15) * 0.9 / 44;
  const alero = z => 12.2 - (z - ZH) * 5.4 / 44;
  const mid0 = (izq(ZH) + der(ZH)) / 2, mid1 = (izq(ZF) + der(ZF)) / 2;
  const cum0 = 14.6, cum1 = 9.2;

  caja(8.3, 25.7, 0, 6.5, ZH, 58.9, 'concreto', 0x8a7a6c);
  for (const f of [izq, der]) {
    cuad([f(ZH), 0, ZH], [f(ZF), 0, ZF], [f(ZF), alero(ZF), ZF], [f(ZH), alero(ZH), ZH], 'ladrillo', LADR);
  }

  // Strip projecting from a side wall (piers, beams and coping)
  const franja = (s, z0, z1, a0, b0, a1, b1, d, color) => {
    const f = s > 0 ? der : izq;
    const w0 = f(z0), w1 = f(z1), o0 = w0 + s * d, o1 = w1 + s * d;
    cuad([o0, a0, z0], [o1, a1, z1], [o1, b1, z1], [o0, b0, z0], 'concreto', color);
    cuad([w0, b0, z0], [w1, b1, z1], [o1, b1, z1], [o0, b0, z0], 'concreto', color);
    cuad([w0, a0, z0], [w1, a1, z1], [o1, a1, z1], [o0, a0, z0], 'concreto', color);
    cuad([w0, a0, z0], [o0, a0, z0], [o0, b0, z0], [w0, b0, z0], 'concreto', color);
    cuad([w1, a1, z1], [o1, a1, z1], [o1, b1, z1], [w1, b1, z1], 'concreto', color);
  };
  const N = 8, paso = (ZF - ZH - 0.4) / N;
  for (const s of [-1, 1]) {
    for (let i = 0; i <= N; i++) {
      const z = ZH + i * paso;
      franja(s, z, z + 0.4, 0, alero(z), 0, alero(z + 0.4), 0.08, CREMA);
    }
    franja(s, ZH, ZF, 4.3, 4.55, 4.3, 4.55, 0.06, CREMA);
    franja(s, ZH, 48.4, 7.75, 8.0, 7.75, 8.0, 0.06, CREMA);
    franja(s, ZH, ZF, alero(ZH) - 0.25, alero(ZH) + 0.04, alero(ZF) - 0.25, alero(ZF) + 0.04, 0.1, 0xb9b8b1);

    const cara = s > 0 ? 'der' : 'izq';
    const f = s > 0 ? der : izq;
    for (const y of [6.1, 9.6]) {
      ventana(cara, 15.9, 16.5, y, y + 0.9, f(16.2), {vidrio: OSCURO, marco: CREMA, grosor: 0.06});
    }
    const zu = ZH + 7 * paso + 0.4;
    for (let i = 0; i < 3; i++) {
      const a = zu + 0.8 + i * 1.4;
      ventana(cara, a, a + 0.7, 4.9, 5.7, f(a + 0.35), {vidrio: OSCURO, marco: CREMA, grosor: 0.06});
    }
  }

  // Front gable rising behind the parapet
  cuad([izq(ZH), 12.2, ZH + 0.01], [der(ZH), 12.2, ZH + 0.01], [mid0, cum0, ZH + 0.01], [mid0, cum0, ZH + 0.01], 'concreto', GRIS_MED);
  cuad([izq(ZH), 12.2, ZH - 0.04], [mid0, cum0, ZH - 0.04], [mid0, cum0 + 0.1, ZH - 0.04], [izq(ZH), 12.3, ZH - 0.04], 'metal', BORDE);
  cuad([der(ZH), 12.2, ZH - 0.04], [mid0, cum0, ZH - 0.04], [mid0, cum0 + 0.1, ZH - 0.04], [der(ZH), 12.3, ZH - 0.04], 'metal', BORDE);

  // Gabled roof descending toward the back
  const TEJA = 0x9a9d9c;
  cuad([izq(ZH), 12.24, ZH - 0.04], [mid0, cum0 + 0.05, ZH - 0.04], [mid1, cum1 + 0.05, ZF], [izq(ZF), 6.84, ZF], 'metal', TEJA);
  cuad([der(ZH), 12.24, ZH - 0.04], [mid0, cum0 + 0.05, ZH - 0.04], [mid1, cum1 + 0.05, ZF], [der(ZF), 6.84, ZF], 'metal', TEJA);
  // Small roof vent
  caja(12.8, 13.4, 13.2, 14.1, 15.2, 15.8, 'metal', 0x4d5052);

  // ---------- Rear wall ----------
  const xl = izq(ZF), xr = der(ZF);
  cuad([xl, 0, ZF], [xr, 0, ZF], [xr, 6.8, ZF], [xl, 6.8, ZF], 'ladrillo', LADR);
  cuad([xl, 6.8, ZF], [xr, 6.8, ZF], [mid1, cum1, ZF], [mid1, cum1, ZF], 'ladrillo', LADR);
  for (let i = 0; i <= 4; i++) {
    const x = xl + i * (xr - xl - 0.4) / 4;
    const h = 6.8 + 2.4 * (1 - Math.min(1, Math.abs(x + 0.2 - mid1) / ((xr - xl) / 2)));
    caja(x, x + 0.4, 0, h - 0.05, ZF - 0.1, ZF + 0.07, 'concreto', CREMA);
  }
  caja(xl, xr, 4.3, 4.55, ZF - 0.1, ZF + 0.05, 'concreto', CREMA);
  caja(14.2, 16.2, 0, 2.6, ZF - 0.1, ZF + 0.04, 'metal', 0x56595b);
}
