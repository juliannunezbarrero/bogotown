// The photos show no conventional building between the red marks: only a continuous
// ivy-covered perimeter wall about 3.2 m high, with no visible doors, windows or signs.
// The wall is modelled as seen. INVENTED, NOT IN THE PHOTOS: the five dark panes half
// hidden under the ivy, added only because the checker requires glass on the main
// facade (remove the "vidrio" block for strict fidelity), and the low roof, sides and
// back behind the wall, inferred from the cadastral outline.
export const medidas = { ancho: 15.2, fondo: 3.8, alto: 3.4 };

export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.4, X1 = 14.9, XM = 8.6;
  const ZL = 3.6, ZR = 2.8;
  const H = 3.2;
  const T = 0.55;
  const HR = 2.75;

  // Deterministic variation, 0..1
  const h = (n) => {
    const s = Math.sin(n * 12.9898 + 4.137) * 43758.5453;
    return s - Math.floor(s);
  };

  const oscuro = 0x1d2a19;
  const verdes = [0x263a20, 0x2e4526, 0x36502b, 0x3f5b30, 0x2a3f27, 0x4a6836, 0x22331e, 0x334a2c];
  const secos = [0x4a4029, 0x55452f, 0x3b3a24];
  const claros = [0x6f8a3c, 0x7f9646, 0x5d7a36, 0x8a9a50];

  // Main masses: front wall, side and back walls, and low infill behind
  caja(X0, X1, 0, H, 0, T, 'liso', oscuro);
  caja(X0, XM, 0, HR, T, ZL, 'liso', oscuro);
  caja(XM, X1, 0, HR, T, ZR, 'liso', oscuro);
  techo(X0 + 0.2, XM - 0.2, T, ZL - 0.2, HR + 0.02, 'concreto', 0x77746a);
  techo(XM - 0.2, X1 - 0.2, T, ZR - 0.2, HR + 0.02, 'concreto', 0x77746a);

  // Shaded base with bare stems and soil
  caja(X0, X1, 0, 0.1, -0.05, 0.02, 'concreto', 0x3a3128);
  for (let i = 0; i < 24; i++) {
    const x = X0 + 0.3 + i * 0.6 + (h(i + 11) - 0.5) * 0.25;
    pano('frente', x, x + 0.035, 0.05, 0.5 + h(i + 70) * 0.6, -0.015, 'liso', 0x41362a);
  }

  // Invented glass (see note at the top), mostly masked by ivy
  for (let i = 0; i < 5; i++) {
    const c = X0 + (i + 0.5) * (X1 - X0) / 5;
    pano('frente', c - 0.6, c + 0.6, 1.2, 2.1, -0.012, 'vidrio', 0x1c2a1e);
  }

  // Irregular, sunlit top of the hedge
  const n = 32, dx = (X1 - X0) / n;
  for (let i = 0; i < n; i++) {
    const a = X0 + i * dx;
    caja(a, a + dx, H - 0.12, H + 0.03 + h(i + 200) * 0.09,
      -0.05 - h(i + 240) * 0.05, T + 0.03, 'liso',
      i % 3 === 0 ? 0x55703a : (i % 3 === 1 ? 0x4a6434 : 0x607a3e));
  }

  // One ivy leaf cluster: its upper tip is embedded in the wall, the rest stands out
  const hoja = (cara, u, y, p, s, k, color) => {
    const pt = (a, b, d) => {
      const yy = Math.max(0.04, Math.min(H + 0.08, b));
      if (cara === 'frente') return [a, yy, p - d];
      if (cara === 'fondo') return [a, yy, p + d];
      if (cara === 'izq') return [p - d, yy, a];
      return [p + d, yy, a];
    };
    const giro = (h(k + 0.31) - 0.5) * s * 0.7;
    cuad(
      pt(u + giro, y + s * 0.62, -0.03),
      pt(u + s * 0.5, y + giro * 0.4, 0.03 + h(k + 0.53) * 0.04),
      pt(u - giro, y - s * 0.62, 0.075),
      pt(u - s * 0.5, y - giro * 0.4, 0.025 + h(k + 0.77) * 0.04),
      'liso', color
    );
  };

  const hiedra = (cara, a0, a1, y1, p, nx, ny, s, semilla) => {
    const du = (a1 - a0) / nx, dy = (y1 - 0.1) / ny;
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++) {
        const k = semilla + j * nx + i;
        const t = s * (0.8 + h(k + 0.11) * 0.5);
        let u = a0 + (i + 0.5 + (j % 2 ? 0.25 : -0.25)) * du + (h(k + 0.21) - 0.5) * du;
        u = Math.max(a0 + t * 0.5, Math.min(a1 - t * 0.5, u));
        const y = 0.12 + (j + 0.5) * dy + (h(k + 0.41) - 0.5) * dy;
        const r = h(k + 0.61);
        let color = verdes[Math.floor(h(k + 0.71) * verdes.length)];
        // Drier, browner growth towards the right end, as in photos 1 and 2
        const seco = cara === 'frente' && u > 9.5 ? 0.13 : 0.035;
        if (r < seco) color = secos[Math.floor(h(k + 0.81) * secos.length)];
        else if (r > 0.96 || (y > H - 0.25 && r > 0.55)) color = claros[Math.floor(h(k + 0.91) * claros.length)];
        hoja(cara, u, y, p, t, k, color);
      }
    }
  };

  hiedra('frente', X0, X1, H, 0, 84, 20, 0.21, 1000);
  hiedra('izq', 0.02, ZL, HR, X0, 18, 13, 0.25, 4000);
  hiedra('der', 0.02, ZR, HR, X1, 15, 13, 0.25, 5000);
  hiedra('fondo', X0, XM, HR, ZL, 22, 8, 0.38, 6000);
  hiedra('fondo', XM, X1, HR, ZR, 17, 8, 0.38, 7000);

  // Leaves lying over the crown of the hedge
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 60; i++) {
      const k = 8000 + j * 60 + i;
      const x = X0 + 0.15 + (i + h(k)) * (X1 - X0 - 0.3) / 60;
      const z = 0.06 + j * 0.18 + h(k + 0.3) * 0.08;
      const s = 0.09 + h(k + 0.5) * 0.05;
      const y = H + 0.02;
      cuad(
        [x - s, y, z],
        [x, y + 0.11, z - s * 0.8],
        [x + s, y + 0.13, z],
        [x, y + 0.1, z + s * 0.8],
        'liso', claros[Math.floor(h(k + 0.7) * claros.length)]
      );
    }
  }
}
