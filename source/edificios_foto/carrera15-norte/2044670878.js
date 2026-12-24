export const medidas = { ancho: 30.9, fondo: 30.3, alto: 19.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe8e8e4, NEGRO = 0x1a1b1f, NEGRO2 = 0x212227, PERFIL = 0x3b3d42;
  const CREMA = 0xd6d3c8, GRIS = 0x8b8b88, VID = 0x30363b, OSCURO = 0x141518;
  const BASE = 5.3, TOP = 17.4, ROOF = 16.95, ALTO_V = 1.45;
  const FILAS = [6.7, 9.5, 12.3, 15.1];

  // ---------- helpers for oblique faces ----------
  function cara(ax, az, bx, bz){
    const dx = bx - ax, dz = bz - az, L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const P = (t, y, o) => [ax + ux * t + nx * o, y, az + uz * t + nz * o];
    const panel = (t0, t1, y0, y1, o, m, c) =>
      cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), m, c);
    const barra = (t0, t1, y0, y1, o0, o1, m, c) => {
      panel(t0, t1, y0, y1, o1, m, c);
      cuad(P(t0, y1, o1), P(t1, y1, o1), P(t1, y1, o0), P(t0, y1, o0), m, c);
      cuad(P(t0, y0, o1), P(t1, y0, o1), P(t1, y0, o0), P(t0, y0, o0), m, c);
      cuad(P(t0, y0, o0), P(t0, y0, o1), P(t0, y1, o1), P(t0, y1, o0), m, c);
      cuad(P(t1, y0, o0), P(t1, y0, o1), P(t1, y1, o1), P(t1, y1, o0), m, c);
    };
    return { L, P, panel, barra };
  }
  const izqF = cara(4.7, 4.75, 12.2, 0);
  const derF = cara(20, 0, 28.9, 5.75);

  // ---------- core, side walls and fins ----------
  caja(5.2, 28.4, 0, 16.9, 6.2, 23.5, 'liso', 0x55565a);
  caja(4.2, 4.7, 0, 17.7, 6, 26.35, 'liso', BLANCO);
  caja(4.2, 4.7, 0, 18.3, 4.5, 6, 'liso', BLANCO);
  caja(28.9, 29.4, 0, 17.7, 7.1, 24.5, 'liso', BLANCO);
  caja(28.9, 29.4, 0, 18.3, 5.65, 7.1, 'liso', BLANCO);
  caja(29.4, 29.75, 0, 17, 14, 22, 'liso', 0xdededa);
  // white returns showing behind the parapets
  caja(4.7, 6.4, 16.9, 18.1, 7, 12, 'liso', BLANCO);
  caja(27.2, 28.9, 16.9, 18.1, 8, 13, 'liso', BLANCO);

  // ---------- roof and soffit ----------
  const planta = (y, zc, m, c) => {
    const q = (a, b, d, e) => cuad([a[0], y, a[1]], [b[0], y, b[1]], [d[0], y, d[1]], [e[0], y, e[1]], m, c);
    q([4.7, 4.75], [10.35, 1.17], [10.35, 30.15], [4.7, 26.6]);
    q([10.35, 1.17], [12.2, 0], [12.2, 30.15], [10.35, 30.15]);
    q([12.2, zc], [20, zc], [20, 30.15], [12.2, 30.15]);
    q([20, 0], [21, 0.65], [21, 30.15], [20, 30.15]);
    q([21, 0.65], [28.9, 5.75], [28.9, 24.8], [21, 30.15]);
  };
  planta(ROOF, 3.2, 'concreto', GRIS);
  planta(BASE, 0, 'liso', 0xbdbdb8);

  // ---------- oblique curtain walls ----------
  const TONOS = [0x30363b, 0x282d33, 0x3a3b3a, 0x2d3237, 0x353a3e, 0x272a30];
  function cortina(F, n, sep, lado){
    const w = F.L / n;
    let y = BASE;
    for (let r = 0; r <= 4; r++) {
      const y1 = r < 4 ? FILAS[r] : TOP;
      for (let i = 0; i < n; i++)
        F.panel(i * w, (i + 1) * w, y, y1, 0, 'vidrio', (i + r) % 3 === 0 ? NEGRO2 : NEGRO);
      if (r < 4) {
        const v1 = y1 + ALTO_V;
        for (let i = 0; i < n; i++) {
          let c = TONOS[(i * 5 + r * 7 + lado * 2) % 6];
          if (lado === 0 && r === 3 && i > 1 && i < n - 1) c = 0x5a5245;
          if (lado === 0 && r === 1 && i === n - 1) c = 0xb9c2c5;
          if (lado === 0 && r === 2 && i === n - 2) c = 0x0b0c0e;
          F.panel(i * w, (i + 1) * w, y1, v1, 0, 'vidrio', c);
        }
        F.barra(0, F.L, y1 - 0.04, y1 + 0.04, 0, 0.05, 'metal', PERFIL);
        F.barra(0, F.L, v1 - 0.04, v1 + 0.04, 0, 0.05, 'metal', PERFIL);
        F.barra(sep * w - 0.1, sep * w + 0.1, y1, v1, 0, 0.07, 'metal', 0x6d7075);
        y = v1;
      }
    }
    for (let i = 0; i <= n; i++) {
      const t = Math.min(F.L - 0.025, Math.max(0.025, i * w));
      F.barra(t - 0.025, t + 0.025, BASE, TOP, 0, 0.035, 'metal', PERFIL);
    }
    F.barra(0, F.L, TOP - 0.45, TOP, -0.25, 0.02, 'liso', NEGRO2);
    F.barra(0, F.L, BASE - 0.02, BASE + 0.1, -0.1, 0.05, 'metal', PERFIL);
  }
  cortina(izqF, 9, 4, 0);
  cortina(derF, 11, 6, 1);

  // ---------- central curtain wall ----------
  const n = 8, w = 7.8 / n;
  let yb = BASE;
  for (let r = 0; r <= 3; r++) {
    const y1 = FILAS[r];
    for (let i = 0; i < n; i++)
      pano('frente', 12.2 + i * w, 12.2 + (i + 1) * w, yb, y1, 0, 'vidrio', (i + r) % 3 === 0 ? NEGRO2 : NEGRO);
    for (let i = 0; i <= n; i++) {
      const x = Math.min(19.97, Math.max(12.23, 12.2 + i * w));
      caja(x - 0.025, x + 0.025, yb, y1, -0.035, 0.02, 'metal', PERFIL);
    }
    if (r < 3) {
      for (let i = 0; i < n; i++) {
        let c = TONOS[(i * 5 + r * 7 + 1) % 6];
        if (r === 2) c = i < 4 ? 0x55544f : 0x484a49;
        ventana('frente', 12.2 + i * w, 12.2 + (i + 1) * w, y1, y1 + ALTO_V, 0,
          { vidrio: c, marco: PERFIL, grosor: 0.04, saliente: 0.05 });
      }
      caja(15.98, 16.12, y1, y1 + ALTO_V, -0.08, 0.02, 'metal', 0xb9bcbe);
      caja(16.24, 16.32, y1, y1 + ALTO_V, -0.08, 0.02, 'metal', 0x8d9093);
      yb = y1 + ALTO_V;
    }
  }

  // ---------- recessed top-floor terrace with white pergola ----------
  caja(12.2, 20, 14.2, 15.12, 0.03, 0.25, 'liso', NEGRO2);
  techo(12.2, 20, 0.2, 3.2, 14.2, 'concreto', 0x85827c);
  pano('der', 0, 3.2, 14.2, TOP, 12.21, 'liso', NEGRO2);
  pano('izq', 0, 3.2, 14.2, TOP, 19.99, 'liso', NEGRO2);
  pano('frente', 12.2, 20, 14.2, TOP, 3.2, 'liso', 0x3a3b3e);
  rejilla(12.4, 19.8, 14.35, 16.45, 6, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 3.2, { vidrio: VID, marco: 0x4a4c50 }), { margenX: 0.05, margenY: 0 });
  caja(12.2, 20, 16.55, 17.0, 0.12, 0.36, 'liso', BLANCO);
  for (let i = 0; i < 13; i++) {
    const x = 12.5 + i * 0.58;
    caja(x, x + 0.14, 16.55, 16.85, 0.36, 3.2, 'liso', BLANCO);
  }
  caja(16.0, 16.1, 15.1, 16.55, 0.15, 0.25, 'metal', PERFIL);

  // ---------- ground floor, left: shop ----------
  const Li = izqF.L, Ld = derF.L;
  izqF.barra(-0.25, Li, 0, 1.5, -0.8, -0.42, 'liso', BLANCO);
  izqF.panel(-0.3, Li, 4.5, BASE, -0.5, 'liso', OSCURO);
  izqF.panel(-0.3, 1.3, 1.5, 4.5, -0.5, 'liso', BLANCO);
  izqF.panel(0.15, 1.0, 2.1, 3.9, -0.47, 'vidrio', 0x9fb0ae);
  for (let i = 0; i < 5; i++) {
    const a = 1.3 + i * (Li - 1.3) / 5, b = 1.3 + (i + 1) * (Li - 1.3) / 5;
    izqF.panel(a, b, 1.5, 4.5, -0.5, 'vidrio', i % 2 ? 0x47504e : 0x3c4648);
    izqF.barra(a, a + 0.08, 1.5, 4.5, -0.5, -0.42, 'metal', 0x25272a);
  }
  izqF.barra(1.3, Li, 3.85, 4.2, -0.5, -0.44, 'liso', 0x24483a);
  izqF.barra(1.3, Li, 2.75, 2.82, -0.5, -0.43, 'metal', 0x25272a);
  // semi-basement windows in the white plinth
  for (let i = 0; i < 3; i++)
    izqF.panel(0.8 + i * 1.6, 2.2 + i * 1.6, 0.3, 0.95, -0.4, 'vidrio', 0x59666b);
  caja(10.5, 11.45, 0.7, 1.25, 0.965, 1.65, 'liso', 0x15233a);
  aviso('frente', 10.5, 11.45, 0.7, 1.25, 0.96, 'NATUDENT', { fondo: 0x15233a, tinta: 0xffffff });

  // ---------- ground floor, right: Credicentro ----------
  derF.barra(0, Ld + 0.25, 0, 1.5, -0.8, -0.42, 'liso', BLANCO);
  derF.panel(0, Ld + 0.3, 4.4, BASE, -0.5, 'liso', NEGRO2);
  derF.panel(0, 2.9, 1.5, 4.4, -0.5, 'liso', 0x17223f);
  {
    const t = 1.45, y = 3.85, s = 0.38, o = -0.47;
    cuad(derF.P(t - s, y, o), derF.P(t, y - s, o), derF.P(t + s, y, o), derF.P(t, y + s, o), 'liso', 0xb9c8e0);
    const k = 0.17, o2 = -0.45;
    cuad(derF.P(t - k, y, o2), derF.P(t, y - k, o2), derF.P(t + k, y, o2), derF.P(t, y + k, o2), 'liso', 0x17223f);
  }
  caja(20.85, 21.85, 2.85, 3.3, 1.13, 1.9, 'liso', 0x17223f);
  aviso('frente', 20.85, 21.85, 2.85, 3.3, 1.12, 'Credicentro', { fondo: 0x17223f, tinta: 0xffffff });
  for (let i = 0; i < 6; i++) {
    const a = 2.9 + i * (Ld - 2.6) / 6, b = 2.9 + (i + 1) * (Ld - 2.6) / 6;
    derF.panel(a, b, 1.5, 4.4, -0.5, 'vidrio', i % 3 === 1 ? 0x71858a : 0x879a9d);
    derF.barra(a, a + 0.09, 1.5, 4.4, -0.5, -0.42, 'metal', 0x2a2c30);
  }
  derF.barra(0, Ld, 4.36, 4.46, -0.5, -0.4, 'metal', PERFIL);
  derF.panel(5.9, Ld, 0.1, 1.45, -0.4, 'liso', 0x111113);
  caja(26.3, 27.4, 0.5, 1.15, 4.46, 5.4, 'liso', 0x111113);
  aviso('frente', 26.3, 27.4, 0.5, 1.15, 4.45, 'BARRA 15', { fondo: 0x111113, tinta: 0xffffff });

  // ---------- recessed entrance, stairs and canopy ----------
  caja(12.47, 19.73, 0, 1.3, 1.2, 6.2, 'concreto', 0xa9a59c);
  pano('der', 0.42, 3.2, 0, BASE, 12.48, 'liso', BLANCO);
  pano('izq', 0.42, 3.2, 0, BASE, 19.72, 'liso', 0x17223f);
  pano('frente', 12.47, 19.73, 1.3, BASE, 3.2, 'liso', 0x2a2c2f);
  rejilla(12.7, 19.5, 1.3, 4.3, 5, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 3.2, { vidrio: 0x2c3a3a, marco: 0x55585b, nx: 2, ny: 1 }), { margenX: 0.04, margenY: 0 });
  for (let i = 0; i < 7; i++)
    caja(16.4, 19.2, 0, 1.3 * (i + 1) / 8, -1.2 + i * 0.343, 1.2, 'concreto', i % 2 ? 0xb7b3aa : 0xaca89f);
  for (const x of [16.35, 17.8, 19.2]) {
    caja(x, x + 0.06, 0, 1.0, -1.2, -1.14, 'metal', OSCURO);
    caja(x, x + 0.06, 0, 2.25, 1.2, 1.26, 'metal', OSCURO);
    for (const h of [0.95, 0.5])
      cuad([x + 0.03, h, -1.17], [x + 0.03, h + 1.28, 1.23], [x + 0.03, h + 1.18, 1.23], [x + 0.03, h - 0.1, -1.17], 'metal', OSCURO);
    inclinado(x, x + 0.06, 0.95, -1.17, 2.23, 1.23, 'metal', OSCURO);
  }
  // semi-basement front left of the stairs
  ventana('frente', 12.95, 16.1, 0.05, 0.65, 1.2, { vidrio: 0x2b3334, marco: OSCURO, nx: 3 });
  aviso('frente', 12.95, 14.6, 0.72, 1.22, 1.17, 'LABS-LASS', { fondo: 0x1f3d2c, tinta: 0xe9efe2 });
  aviso('frente', 14.75, 16.1, 0.72, 1.22, 1.17, '1105', { fondo: 0x1d2025, tinta: 0xffffff });
  baranda('frente', 12.8, 16.3, 1.3, 1.25, { alto: 0.95, color: OSCURO, cada: 0.3 });
  // white columns and projecting sign canopy
  caja(12.3, 12.8, 0, BASE, 0.02, 0.55, 'liso', BLANCO);
  caja(19.4, 19.9, 0, BASE, 0.02, 0.55, 'liso', BLANCO);
  caja(12.3, 19.9, 4.5, 5.5, -1.4, 0.02, 'liso', BLANCO);
  caja(12.3, 19.9, 4.5, BASE, 0.02, 0.4, 'liso', BLANCO);
  aviso('frente', 13.9, 18.3, 4.95, 5.4, -1.42, 'LOS EXÁGONOS', { fondo: BLANCO, tinta: 0x2a2a2a });
  aviso('frente', 15.3, 16.9, 4.6, 4.92, -1.42, '119-43', { fondo: BLANCO, tinta: 0x2a2a2a });

  // ---------- low side connectors ----------
  caja(0.02, 4.2, 0, 4.4, 4.6, 26.35, 'liso', 0x303136);
  techo(0.05, 4.2, 4.65, 26.3, 4.42, 'concreto', GRIS);
  rejilla(0.2, 4.0, 0.3, 3.3, 3, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 4.6, { vidrio: 0x3b4649, marco: 0x1c1d20 }), { margenX: 0.05, margenY: 0 });
  caja(29.4, 30.85, 0, 4.6, 6.62, 23.5, 'liso', 0x25262b);
  techo(29.4, 30.8, 6.7, 23.4, 4.62, 'concreto', GRIS);
  ventana('frente', 29.5, 30.75, 2.0, 4.0, 6.62, { vidrio: 0x46545a, marco: 0x1c1d20, nx: 2 });
  aviso('frente', 29.5, 30.75, 0.9, 1.4, 6.59, 'vistaoptica', { fondo: 0x141416, tinta: 0xffffff });

  // ---------- back (inferred): rendered walls with strip windows ----------
  pano('fondo', 10.35, 21, 0, TOP, 30.15, 'liso', CREMA);
  const NIV = [1.9, 6.7, 9.5, 12.3, 15.1];
  for (const y of NIV)
    rejilla(10.9, 20.5, y, y + ALTO_V, 5, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, 30.15, { vidrio: VID, marco: 0x55585b, nx: 2, saliente: 0.04 }), { margenX: 0.12, margenY: 0 });
  for (const F of [cara(29.4, 24.5, 21, 30.15), cara(10.35, 30.15, 4.2, 26.35)]) {
    F.panel(0, F.L, 0, TOP, 0, 'liso', CREMA);
    const m = Math.round((F.L - 1) / 2), a = (F.L - 1) / m;
    for (const y of NIV)
      for (let i = 0; i < m; i++) {
        const t0 = 0.5 + i * a + 0.12, t1 = 0.5 + (i + 1) * a - 0.12;
        F.panel(t0, t1, y, y + ALTO_V, 0.02, 'metal', 0x55585b);
        F.panel(t0 + 0.07, (t0 + t1) / 2 - 0.03, y + 0.07, y + ALTO_V - 0.07, 0.03, 'vidrio', VID);
        F.panel((t0 + t1) / 2 + 0.03, t1 - 0.07, y + 0.07, y + ALTO_V - 0.07, 0.03, 'vidrio', VID);
      }
  }

  // ---------- rooftop core and equipment ----------
  caja(11.5, 20.5, 16.9, 19.2, 10, 18, 'liso', BLANCO);
  caja(11.35, 20.65, 19.2, 19.35, 9.85, 18.15, 'concreto', 0xb5b3ad);
  caja(14, 17.5, 19.3, 19.6, 12, 15.5, 'concreto', 0xa3a19b);
  rejilla(12, 20, 17.7, 18.7, 4, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 10, { vidrio: VID, marco: 0x6a6d70 }), { margenX: 0.3, margenY: 0 });
  caja(22.5, 24.5, 16.9, 17.9, 14, 16, 'metal', 0x9a9c9d);
  caja(7.5, 9.2, 16.9, 17.8, 16, 18, 'metal', 0x9a9c9d);
}
