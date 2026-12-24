export const medidas = { ancho: 32.7, fondo: 19.2, alto: 11.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8644a, BR2 = 0x9c5a42, BRC = 0xb87a58;
  const CO = 0xa39c8f, COL = 0xb8b1a4, ROOF = 0x85817a;
  const GL = 0x2b343a, SKY = 0x9db4bd, MA = 0x35322f, DK = 0x3a2c26;
  const win = { vidrio: GL, marco: MA };

  // ---- main volumes, back wall stepped to follow the oblique lot line
  const steps = [[4.4, 13.4, 13.1], [13.4, 23.4, 12.1], [23.4, 32.4, 11.2]];
  steps.forEach(([a, b, f], i) => {
    const g = i === 0 ? 4.9 : a;
    const c = i === 0 ? 4.7 : a;
    const r = i === 0 ? 4.2 : a;
    const e = i === 2 ? 32.3 : b;
    caja(g, e, 0, 3.0, 1.3, f - 0.1, 'ladrillo', BR2);
    caja(g, e, 3.0, 5.7, 2.8, f - 0.1, 'ladrillo', BR);
    caja(a, b, 5.7, 7.8, 1.9, f, 'ladrillo', BR);
    caja(c, e, 7.8, 8.45, 1.3, f - 0.15, 'liso', 0x57504a);
    caja(r, b, 8.45, 8.9, 0.8, f + 0.05, 'concreto', CO);
    techo(r + 0.25, b, 1.05, f - 0.2, 8.92, 'concreto', ROOF);
    // rear windows
    const n = 3;
    rejilla(a + 0.6, b - 0.5, 0, 1, n, 1, (p, q) => {
      ventana('fondo', p + 0.5, q - 0.5, 1.0, 2.4, f - 0.1, { ...win, nx: 2 });
      ventana('fondo', p + 0.5, q - 0.5, 3.9, 5.3, f - 0.1, { ...win, nx: 2 });
      ventana('fondo', p + 0.1, q - 0.1, 7.88, 8.4, f - 0.15, { ...win, nx: 3 });
    });
  });

  // ---- lower side wing on the left
  caja(0.05, 4.95, 0, 4.0, 5.9, 13.0, 'ladrillo', BR2);
  caja(0.05, 3.9, 0, 4.0, 13.0, 18.9, 'ladrillo', BR2);
  caja(0, 4.95, 4.0, 4.2, 5.8, 13.0, 'concreto', CO);
  caja(0, 3.9, 4.0, 4.2, 13.0, 18.95, 'concreto', CO);
  ventana('frente', 0.9, 3.4, 1.0, 2.6, 5.9, { ...win, nx: 3 });
  rejilla(6.6, 18.4, 0, 1, 4, 1, (a, b) =>
    ventana('izq', a + 0.6, b - 0.6, 1.1, 2.8, 0.05, { ...win, nx: 2 }));
  ventana('fondo', 0.9, 3.1, 1.1, 2.7, 18.9, { ...win, nx: 2 });

  // ---- top storey brick bands: alternating projecting and recessed
  const bands = [[4.4, 9.5, 0.8], [9.5, 18.0, 0.0], [18.0, 24.3, 1.2], [24.3, 29.8, 0.2]];
  bands.forEach(([a, b, z]) => {
    caja(a, b, 5.7, 7.8, z, 2.0, 'ladrillo', BR);
    caja(a, b, 5.5, 5.7, Math.min(z, 0.9) + 0.04, 2.9, 'concreto', COL);
  });
  // concrete edge below the band along the left side
  caja(4.42, 4.95, 5.5, 5.7, 2.9, 13.0, 'concreto', COL);
  // subtle soldier course at the top of the bands
  bands.forEach(([a, b, z]) =>
    caja(a, b, 7.72, 7.84, z - 0.03, z + 0.15, 'ladrillo', BR2));

  // clerestory over the recessed bays
  ventana('frente', 4.8, 9.4, 7.88, 8.42, 1.3, { ...win, nx: 4 });
  ventana('frente', 18.1, 24.2, 7.88, 8.42, 1.3, { ...win, nx: 5 });

  // sloping glazing over the projecting bays
  [[9.5, 18.0, 0.05, 8], [24.3, 29.8, 0.25, 5]].forEach(([a, b, z, n]) => {
    inclinado(a, b, 7.84, z, 8.47, 0.95, 'vidrio', SKY);
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.06) * i / n;
      inclinado(x, x + 0.06, 7.87, z, 8.5, 0.95, 'metal', 0x77797a);
    }
    [a, b].forEach(x =>
      cuad([x, 7.8, z], [x, 7.8, 1.3], [x, 8.46, 1.3], [x, 8.46, 0.95], 'ladrillo', BR));
  });

  // ---- full-height brick pier at the right end
  caja(29.8, 32.4, 0, 8.45, 0.2, 2.9, 'ladrillo', BR);
  caja(29.8, 32.4, 8.45, 8.9, 0.12, 0.8, 'concreto', CO);
  ventana('frente', 30.1, 32.0, 7.55, 8.2, 0.2, { ...win, nx: 2 });
  ventana('frente', 30.1, 32.0, 4.3, 5.65, 0.2, { ...win, nx: 2 });
  ventana('frente', 30.1, 32.0, 1.0, 2.4, 0.2, { ...win, nx: 2 });

  // ---- first floor: continuous recessed balcony
  caja(4.5, 29.8, 2.75, 3.0, 0.38, 2.9, 'concreto', COL);
  caja(4.5, 29.8, 2.85, 4.15, 0.33, 0.55, 'ladrillo', BR);
  caja(4.5, 4.72, 2.85, 4.15, 0.55, 5.9, 'ladrillo', BR);
  caja(4.72, 4.95, 2.75, 3.0, 2.9, 5.9, 'concreto', COL);
  caja(4.47, 29.8, 4.15, 4.21, 0.3, 0.58, 'ladrillo', BR2);

  // concrete wall and columns
  caja(6.2, 8.1, 3.0, 5.5, 1.5, 2.8, 'concreto', COL);
  [13.4, 19.8, 24.6].forEach(x =>
    caja(x - 0.2, x + 0.2, 3.0, 5.5, 1.1, 1.5, 'concreto', COL));

  // brick room at the right end of the balcony, with its high strip window
  caja(26.0, 29.8, 3.0, 5.5, 1.0, 2.8, 'ladrillo', BRC);
  ventana('frente', 26.1, 29.7, 5.08, 5.46, 1.0, { ...win, nx: 4 });

  // openings in the recessed wall
  ventana('frente', 8.5, 10.0, 3.05, 5.3, 2.8, { ...win, nx: 2 });
  pano('frente', 10.5, 11.4, 3.02, 5.2, 2.77, 'liso', DK);
  ventana('frente', 11.8, 13.1, 3.05, 5.3, 2.8, { ...win, nx: 2 });
  ventana('frente', 13.8, 16.6, 3.05, 5.3, 2.8, { ...win, nx: 4 });
  ventana('frente', 17.4, 18.9, 4.85, 5.3, 2.8, { ...win, nx: 2 });
  ventana('frente', 20.2, 21.2, 4.85, 5.3, 2.8, win);
  pano('frente', 21.6, 22.5, 3.02, 5.2, 2.77, 'liso', DK);
  ventana('frente', 23.0, 25.8, 3.05, 5.3, 2.8, { ...win, nx: 4 });

  // ---- ground floor
  [6.0, 9.2, 12.4, 19.4, 22.6, 25.8].forEach(x =>
    ventana('frente', x, x + 2.4, 0.9, 2.45, 1.3, { ...win, nx: 3 }));
  caja(15.4, 18.6, 0, 0.12, 0.6, 1.3, 'concreto', CO);
  ventana('frente', 15.6, 18.4, 0.12, 2.5, 1.3, { ...win, nx: 4 });
  [8.7, 13.4, 19.0, 24.6].forEach(x =>
    caja(x - 0.2, x + 0.2, 0, 2.75, 0.6, 1.0, 'concreto', COL));

  // ---- left side: corner clerestory and openings
  rejilla(1.4, 12.8, 0, 1, 5, 1, (a, b) =>
    ventana('izq', a + 0.03, b - 0.03, 7.88, 8.42, 4.7, { ...win, nx: 2 }));
  ventana('izq', 3.6, 5.2, 4.3, 5.35, 4.9, { ...win, nx: 2 });
  ventana('izq', 7.2, 8.8, 4.4, 5.35, 4.9, { ...win, nx: 2 });
  ventana('izq', 10.2, 11.8, 4.4, 5.35, 4.9, { ...win, nx: 2 });

  // ---- right side: mostly blank brick with a few openings
  ventana('der', 1.6, 10.8, 7.9, 8.4, 32.3, { ...win, nx: 8 });
  [4.0, 7.6].forEach(z => {
    ventana('der', z, z + 1.5, 4.1, 5.3, 32.3, { ...win, nx: 2 });
    ventana('der', z, z + 1.5, 1.1, 2.4, 32.3, { ...win, nx: 2 });
  });

  // ---- roof: cylindrical brick towers with their side blocks
  const torre = (cx, cz, r, y0, y1) => {
    const n = 16, P = [];
    for (let i = 0; i <= n; i++) {
      const t = 2 * Math.PI * i / n;
      P.push([cx + r * Math.cos(t), cz + r * Math.sin(t)]);
    }
    for (let i = 0; i < n; i++) {
      const a = P[i], b = P[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'ladrillo', BRC);
    }
    for (let i = 0; i < n; i += 2) {
      const a = P[i], b = P[i + 1], c = P[i + 2];
      cuad([cx, y1, cz], [a[0], y1, a[1]], [b[0], y1, b[1]], [c[0], y1, c[1]], 'concreto', ROOF);
    }
  };
  torre(14.2, 7.8, 1.35, 8.85, 11.8);
  caja(12.1, 13.3, 8.85, 11.5, 7.2, 8.6, 'ladrillo', BR);
  torre(28.2, 7.8, 1.35, 8.85, 11.8);
  caja(26.1, 27.3, 8.85, 11.3, 7.2, 8.6, 'ladrillo', BR);

  // low rooftop service volume
  caja(18.6, 23.0, 8.85, 10.0, 8.0, 11.0, 'concreto', CO);
  ventana('frente', 19.0, 22.6, 9.25, 9.8, 8.0, { ...win, nx: 4 });
}
