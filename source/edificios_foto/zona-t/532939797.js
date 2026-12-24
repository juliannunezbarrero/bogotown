export const medidas = { ancho: 32.3, fondo: 27.3, alto: 11 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const P = 0xd9c49a, OSC = 0x2f3233, VID = 0x98a59f, COP = 0x8d9186, CAP = 0x55524a;
  const TONOS = [0xe0d0ae, 0xcfb384, 0xc49d69, 0xd9cdb6, 0xd4ba8c, 0xe3d3ac, 0xcdae7c];
  const hash = (a, b, c) => {
    const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;

  // Stone cladding: staggered vertical slabs in varied tones
  function piedra(cara, a0, a1, y0, y1, p, s, ancho, alto, salto) {
    const n = Math.max(1, Math.round((a1 - a0) / ancho));
    const w = (a1 - a0) / n;
    const q = fuera(cara, p, 0.012);
    for (let i = 0; i < n; i++) {
      let y = y0 - hash(i, 3, s) * alto * 0.9;
      let j = 0;
      while (y < y1 - 0.02) {
        const b = Math.max(y0, y), t = Math.min(y1, y + alto);
        if (t - b > 0.05 && hash(i, j, s) > salto) {
          const k = Math.floor(hash(j, i, s + 9) * TONOS.length) % TONOS.length;
          pano(cara, a0 + i * w, a0 + (i + 1) * w, b, t, q, 'liso', TONOS[k]);
        }
        y += alto;
        j++;
      }
    }
  }

  // Geometric metal pattern in front of the glass
  const VERT = [[0.2, 0.0, 0.62], [0.42, 0.38, 1.0], [0.62, 0.0, 0.5], [0.8, 0.5, 1.0], [0.52, 0.0, 0.38]];
  const HORI = [[0.38, 0.2, 0.62], [0.62, 0.0, 0.42], [0.5, 0.42, 1.0], [0.8, 0.42, 0.8], [0.22, 0.62, 1.0], [0.72, 0.8, 1.0], [0.84, 0.0, 0.42]];
  function vitral(a0, a1, y0, y1, p, n) {
    const w = (a1 - a0) / n, h = y1 - y0, g = 0.014;
    for (let i = 0; i < n; i++) {
      const x = a0 + i * w;
      const f = u => x + w * (i % 2 ? 1 - u : u);
      for (const v of VERT) pano('frente', f(v[0]) - g, f(v[0]) + g, y0 + v[1] * h, y0 + v[2] * h, p - 0.045, 'liso', 0x454b4a);
      for (const r of HORI) {
        const m = f(r[1]), o = f(r[2]);
        pano('frente', Math.min(m, o), Math.max(m, o), y0 + r[0] * h - g, y0 + r[0] * h + g, p - 0.045, 'liso', 0x454b4a);
      }
    }
  }

  // ---------- Base: tall blind stone wall ----------
  caja(6.6, 32.0, 0, 6.4, 0.3, 26.5, 'liso', P);
  caja(6.6, 32.25, 0, 6.5, 0.03, 0.4, 'liso', P);
  piedra('frente', 6.6, 32.25, 0.12, 6.44, 0.03, 1, 0.55, 1.25, 0.25);
  caja(6.6, 32.25, 6.5, 6.55, 0.0, 0.42, 'liso', 0x5b574c);
  pano('frente', 6.6, 32.25, 0, 0.12, 0.015, 'liso', 0x8f8570);
  // Water stains below the coping
  for (let i = 0; i < 58; i++) {
    const x = 6.7 + i * 0.435;
    const l = 0.15 + hash(i, 5, 2) * hash(i, 8, 4) * 1.7;
    const w = 0.07 + hash(i, 2, 7) * 0.14;
    pano('frente', x, x + w, 6.48 - l, 6.5, 0.008, 'liso', hash(i, 1, 1) > 0.6 ? 0x8c8169 : 0xb09f7c);
  }
  // Small metal service door
  caja(11.6, 12.6, 0.1, 1.6, 0.0, 0.1, 'metal', 0x37332e);
  pano('frente', 11.7, 12.5, 0.2, 1.5, -0.01, 'metal', 0x57504a);
  // Floodlights on the wall
  for (const x of [8.0, 14.2, 16.6, 27.5]) {
    caja(x - 0.03, x + 0.03, 6.2, 6.5, -0.05, 0.04, 'metal', 0x444444);
    caja(x - 0.17, x + 0.17, 6.12, 6.32, -0.25, -0.04, 'metal', 0x4b4b48);
  }
  piedra('izq', 0.4, 11.1, 0.1, 6.35, 6.6, 2, 0.6, 1.25, 0.35);
  piedra('der', 0.4, 26.5, 0.1, 6.35, 32.0, 3, 0.65, 1.25, 0.4);
  caja(6.6, 6.85, 6.4, 6.5, 0.4, 11.2, 'liso', CAP);

  // ---------- Set-back left wing ----------
  caja(0.25, 6.7, 0, 5.8, 11.2, 26.4, 'liso', P);
  piedra('frente', 0.25, 6.3, 0.1, 5.75, 11.2, 4, 0.55, 1.25, 0.3);
  caja(0.25, 6.6, 5.8, 6.05, 11.2, 11.45, 'liso', CAP);
  caja(0.25, 0.5, 5.8, 6.05, 11.45, 26.4, 'liso', CAP);
  caja(0.5, 6.6, 5.8, 6.05, 26.15, 26.4, 'liso', CAP);
  techo(0.5, 6.6, 11.45, 26.15, 5.82, 'concreto', 0x9a978e);
  caja(1.0, 5.4, 0, 3.0, 11.12, 11.25, 'metal', 0x54443d);
  for (let i = 1; i < 6; i++) pano('frente', 1.0 + i * 0.733 - 0.015, 1.0 + i * 0.733 + 0.015, 0.05, 2.95, 11.11, 'liso', 0x382d29);
  ventana('frente', 1.4, 5.0, 3.9, 5.1, 11.18, {vidrio: VID, marco: OSC, nx: 4, ny: 1});

  // ---------- Upper hall ----------
  caja(7.0, 31.75, 6.4, 10.25, 2.0, 26.0, 'liso', P);

  // Front bands around the recessed windows
  caja(7.0, 31.75, 9.3, 10.6, 1.6, 2.02, 'liso', P);
  caja(15.8, 22.6, 6.4, 8.05, 1.6, 2.02, 'liso', P);
  piedra('frente', 7.8, 15.2, 9.3, 10.58, 1.6, 5, 0.55, 0.95, 0.2);
  piedra('frente', 15.9, 22.5, 9.3, 10.58, 1.6, 6, 0.55, 0.95, 0.2);
  piedra('frente', 23.1, 31.1, 9.3, 10.58, 1.6, 7, 0.55, 0.95, 0.2);
  piedra('frente', 15.9, 22.5, 6.5, 8.03, 1.6, 8, 0.7, 0.8, 0.25);

  // Front windows: 6 + 5 + 6 panes
  const bahias = [[7.8, 15.2, 6], [23.1, 31.1, 6]];
  for (const b of bahias) {
    ventana('frente', b[0], b[1], 6.98, 9.14, 1.98, {vidrio: VID, marco: OSC, nx: b[2], ny: 1, grosor: 0.08});
    vitral(b[0], b[1], 7.05, 9.08, 1.98, b[2]);
    ventana('frente', b[0], b[1], 6.5, 6.98, 1.98, {vidrio: 0xa9b3ae, marco: OSC, nx: b[2], ny: 1, grosor: 0.07});
    caja(b[0], b[1], 9.12, 9.3, 1.75, 2.02, 'metal', OSC);
    caja(b[0], b[1], 6.4, 6.5, 1.7, 2.02, 'metal', 0x777a76);
  }
  ventana('frente', 15.9, 22.5, 8.05, 9.14, 1.98, {vidrio: VID, marco: OSC, nx: 5, ny: 1, grosor: 0.08});
  vitral(15.9, 22.5, 8.12, 9.08, 1.98, 5);
  caja(15.9, 22.5, 9.12, 9.3, 1.75, 2.02, 'metal', OSC);

  // Projecting front pilasters
  let s = 20;
  for (const c of [[6.95, 7.8], [15.2, 15.9], [22.5, 23.1], [31.1, 31.9]]) {
    caja(c[0], c[1], 6.4, 10.9, 1.15, 2.05, 'liso', P);
    piedra('frente', c[0], c[1], 6.5, 10.88, 1.15, s++, 0.4, 1.1, 0.2);
    caja(c[0] - 0.05, c[1] + 0.05, 10.9, 10.98, 1.1, 2.1, 'liso', CAP);
  }

  // Front coping and spouts
  for (const c of [[7.8, 15.2], [15.9, 22.5], [23.1, 31.1]])
    caja(c[0], c[1], 10.6, 10.68, 1.52, 2.05, 'metal', COP);
  for (const x of [9.2, 14.8, 17.3, 21.7, 24.2, 30.0])
    caja(x - 0.08, x + 0.08, 10.25, 10.52, 1.36, 1.62, 'metal', 0x4a4339);
  caja(30.72, 31.1, 10.62, 10.8, 1.15, 1.6, 'metal', 0x9a9a90);

  // ---------- Hall side facades ----------
  function lateral(cara, bays, pil, yWin) {
    const iz = cara === 'izq';
    const g = iz ? 7.0 : 31.75;
    const m = iz ? 6.8 : 31.92;
    const bx0 = iz ? m : g - 0.02, bx1 = iz ? g + 0.02 : m;
    caja(bx0, bx1, 9.2, 10.6, 2.0, 26.0, 'liso', P);
    caja(bx0, bx1, 6.4, yWin, 2.0, 26.0, 'liso', P);
    caja(iz ? 6.75 : 31.6, iz ? 7.15 : 31.97, 10.6, 10.68, 2.05, 26.0, 'metal', COP);
    bays.forEach((b, i) => {
      piedra(cara, b[0], b[1], 9.2, 10.58, m, 30 + i + (iz ? 0 : 10), 0.65, 0.95, 0.3);
      piedra(cara, b[0], b[1], 6.45, yWin, m, 50 + i + (iz ? 0 : 10), 0.65, 0.8, 0.35);
      ventana(cara, b[0], b[1], yWin, 9.2, fuera(cara, g, 0.02), {vidrio: 0x7f8c88, marco: OSC, nx: b[2], ny: 1, grosor: 0.08});
    });
    for (const z of pil) {
      const x0 = iz ? 6.65 : 31.5, x1 = iz ? 7.3 : 31.98;
      caja(x0, x1, 6.4, 10.85, z, z + 0.8, 'liso', P);
      piedra(cara, z, z + 0.8, 6.45, 10.83, iz ? x0 : x1, 70 + z, 0.4, 1.1, 0.25);
      caja(x0, x1 , 10.85, 10.93, z, z + 0.8, 'liso', CAP);
    }
  }
  lateral('izq', [[2.9, 10.2, 5], [11.0, 17.6, 5], [18.4, 25.2, 5]], [2.1, 10.2, 17.6, 25.2], 7.45);
  lateral('der', [[2.9, 10.2, 6], [11.0, 17.6, 5], [18.4, 25.2, 5]], [2.1, 10.2, 17.6, 25.2], 7.45);

  // ---------- Back ----------
  caja(7.0, 31.75, 10.2, 10.6, 25.7, 26.0, 'liso', P);
  caja(7.0, 31.75, 10.6, 10.68, 25.65, 26.05, 'metal', COP);
  for (const c of [[8.0, 14.8], [15.9, 22.5], [23.6, 30.8]])
    ventana('fondo', c[0], c[1], 7.9, 9.2, 26.0, {vidrio: 0x7f8c88, marco: OSC, nx: 5, ny: 1});
  for (const x of [7.0, 15.0, 22.7, 31.05])
    caja(x, x + 0.7, 6.4, 10.85, 25.8, 26.25, 'liso', P);
  piedra('fondo', 6.6, 32.0, 0.1, 6.35, 26.5, 90, 0.9, 1.6, 0.5);

  // ---------- Low metal roof behind the parapets ----------
  inclinado(7.1, 31.65, 10.26, 2.0, 10.56, 13.85, 'metal', 0xa3a69e);
  inclinado(7.1, 31.65, 10.56, 13.85, 10.26, 25.7, 'metal', 0xa3a69e);
  caja(7.2, 31.6, 10.2, 10.6, 13.75, 13.95, 'metal', 0x858981);
  for (let i = 0; i < 4; i++) {
    const x = 9.6 + i * 5.6;
    caja(x, x + 1.8, 10.2, 10.78, 17.0, 18.8, 'metal', 0x6d716c);
    techo(x + 0.12, x + 1.68, 17.12, 18.68, 10.8, 'vidrio', 0x8fa3a8);
  }
}
