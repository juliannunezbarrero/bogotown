export const medidas = { ancho: 38.8, fondo: 37.2, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e3, NEGRO = 0x25262a, LONA = 0xe9eaea, LONA_IN = 0x8f908d;
  const ACERO = 0x2b2d30, VID = 0x2a3138, W = 38.8, F = 37.2;

  // Flat stroke on a front-facing plane
  const trazo = (xa, ya, xb, yb, g, z, col) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', col);
  };
  // Raised moulding forming a panel on the street wall
  const moldura = (x0, x1, y0, y1, col) => {
    const g = 0.09, z0 = -0.06, z1 = 0.02;
    caja(x0, x1, y1 - g, y1, z0, z1, 'liso', col);
    caja(x0, x1, y0, y0 + g, z0, z1, 'liso', col);
    caja(x0, x0 + g, y0 + g, y1 - g, z0, z1, 'liso', col);
    caja(x1 - g, x1, y0 + g, y1 - g, z0, z1, 'liso', col);
  };

  // ---------- Floor slab ----------
  caja(0, W, 0, 0.1, 0, F, 'concreto', 0x85837e);

  // ---------- Black corner volume with pyramid tent ----------
  caja(0, 9.3, 0, 3.95, 0, 10.5, 'liso', NEGRO);
  caja(0, 9.3, 0, 0.3, -0.05, 0.05, 'liso', 0x1d1e21);
  moldura(1.1, 3.0, 0.7, 2.85, 0x303136);
  moldura(3.6, 6.1, 0.7, 2.85, 0x303136);
  moldura(6.7, 8.9, 0.7, 2.85, 0x303136);
  caja(0, 9.3, 3.55, 3.65, -0.05, 0.05, 'liso', 0x303136);
  caja(0, 9.4, 3.95, 4.4, -0.12, 10.6, 'liso', LONA);
  {
    const a = [4.7, 6.7, 5.2];
    const e = [[0, 4.4, -0.12], [9.4, 4.4, -0.12], [9.4, 4.4, 10.6], [0, 4.4, 10.6]];
    const tonos = [0xeeeeed, 0xe2e3e3, 0xe6e6e6, 0xe2e3e3];
    for (let i = 0; i < 4; i++) {
      const p = e[i], q = e[(i + 1) % 4];
      const m = [(p[0] + q[0]) / 2, 4.4, (p[2] + q[2]) / 2];
      cuad(p, m, q, a, 'liso', tonos[i]);
    }
  }

  // ---------- Dark flat-roofed volume behind the tent ----------
  caja(0, 9.2, 0, 7.6, 11, 21, 'liso', 0x2c2d31);
  caja(0, 9.2, 7.6, 7.85, 11, 11.25, 'liso', 0x232428);
  caja(0, 9.2, 7.6, 7.85, 20.75, 21, 'liso', 0x232428);
  caja(0, 0.25, 7.6, 7.85, 11.25, 20.75, 'liso', 0x232428);
  caja(8.95, 9.2, 7.6, 7.85, 11.25, 20.75, 'liso', 0x232428);
  techo(0.25, 8.95, 11.25, 20.75, 7.62, 'concreto', 0x6b6b69);
  ventana('frente', 4.2, 6.2, 5.9, 7.1, 11, { vidrio: 0x59636c, marco: 0x1b1c1f, nx: 2 });
  ventana('frente', 6.8, 8.8, 5.9, 7.1, 11, { vidrio: 0x59636c, marco: 0x1b1c1f, nx: 2 });
  rejilla(0.6, 8.6, 1.2, 3.0, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 21, { vidrio: 0x3c464e, marco: 0x1b1c1f, nx: 2 });
  }, { margenX: 0.4, margenY: 0 });

  // ---------- White street wall ----------
  caja(9.3, 32, 0, 3.2, 0, 0.25, 'liso', BLANCO);
  caja(9.3, 32, 3.2, 3.28, -0.05, 0.3, 'liso', 0xd5d5d2);
  caja(9.3, 32, 0, 0.22, -0.04, 0.02, 'liso', 0xc9c8c4);
  const paneles = [[9.9, 12.7], [13.6, 15.4], [16.0, 18.8], [19.7, 21.9], [22.4, 25.2], [25.8, 27.6], [28.2, 31.2]];
  for (const p of paneles) moldura(p[0], p[1], 0.85, 2.75, 0xd9d9d6);
  // Faint beige heart-shaped graffiti
  for (const c of [17.35, 23.75]) {
    const pts = [[0, 1.35], [-0.55, 1.75], [-0.62, 2.1], [-0.3, 2.28], [0, 2.08], [0.3, 2.28], [0.62, 2.1], [0.55, 1.75], [0, 1.35]];
    for (let i = 0; i < pts.length - 1; i++)
      trazo(c + pts[i][0], pts[i][1], c + pts[i + 1][0], pts[i + 1][1], 0.05, -0.012, 0xc2b48e);
    trazo(c - 0.4, 1.9, c + 0.4, 1.95, 0.05, -0.014, 0xc2b48e);
    trazo(c - 0.2, 1.45, c - 0.25, 1.05, 0.04, -0.014, 0xc2b48e);
    trazo(c + 0.2, 1.45, c + 0.25, 1.05, 0.04, -0.014, 0xc2b48e);
  }

  // ---------- Black metal gate with graffiti ----------
  caja(32, 38.4, 0, 3.15, 0.08, 0.2, 'metal', 0x1f2023);
  for (let i = 0; i <= 8; i++) {
    const x = 32 + i * 0.79;
    caja(x, x + 0.07, 0, 3.15, 0.02, 0.1, 'metal', 0x2d2e32);
  }
  caja(32, 38.4, 3.08, 3.2, 0.02, 0.24, 'metal', 0x2d2e32);
  caja(38.4, W, 0, 3.3, 0, 0.4, 'concreto', 0x81756b);
  {
    const g = [
      [33.7, 2.35, 33.0, 2.1], [33.0, 2.1, 33.6, 1.7], [33.6, 1.7, 32.8, 1.35],
      [33.9, 2.4, 33.8, 1.4], [33.8, 1.4, 34.4, 1.5], [34.4, 1.5, 34.5, 2.3],
      [35.1, 2.4, 34.7, 1.95], [34.7, 1.95, 35.2, 1.75], [35.2, 1.75, 34.7, 1.2],
      [35.4, 2.6, 35.5, 1.3], [35.5, 1.9, 36.1, 2.4], [35.5, 1.9, 36.2, 1.4],
      [36.2, 1.7, 37.0, 1.75], [37.2, 2.3, 37.1, 1.4], [37.1, 1.4, 37.7, 1.6],
      [32.7, 1.75, 34.4, 1.95], [34.3, 1.15, 34.9, 0.8]
    ];
    for (const s of g) trazo(s[0], s[1], s[2], s[3], 0.12, 0.012, 0xbfc5cc);
    // Contact pieces that carry the paint onto the gate ribs
    caja(32.6, 37.8, 1.82, 1.88, 0.008, 0.1, 'metal', 0x2d2e32);
  }

  // ---------- Perimeter walls ----------
  caja(38.4, 38.7, 0, 3.2, 0.4, F, 'liso', BLANCO);
  for (let i = 0; i <= 7; i++) {
    const z = 0.5 + i * 5.2;
    caja(38.65, W, 0, 3.25, z, z + 0.25, 'liso', 0xd5d5d2);
  }
  caja(0, 0.25, 0, 3.2, 21, F, 'liso', BLANCO);
  caja(0, 0.25, 0, 3.2, 10.5, 11, 'liso', NEGRO);
  caja(0.25, 38.4, 0, 3.2, F - 0.25, F, 'liso', BLANCO);

  // ---------- Two barrel-vaulted tents ----------
  const Z0 = 2, Z1 = 35, N = 18, HW = 7.25, R = 8.816, CY = 0.384;
  const ANG = Math.asin(HW / R);
  const punto = (c, i, r) => {
    const t = -ANG + 2 * ANG * i / N;
    return [c + r * Math.sin(t), CY + r * Math.cos(t)];
  };
  const franja = (c, r0, r1, z0, z1, mat, col) => {
    for (let i = 0; i < N; i++) {
      const a = punto(c, i, r0), b = punto(c, i + 1, r0);
      const d = punto(c, i + 1, r1), e = punto(c, i, r1);
      cuad([a[0], a[1], z0], [b[0], b[1], z0], [d[0], d[1], z1], [e[0], e[1], z1], mat, col);
    }
  };
  const centros = [16.65, 31.15];
  const marcos = 7, paso = (Z1 - Z0 - 0.4) / (marcos - 1);

  for (let v = 0; v < 2; v++) {
    const c = centros[v];
    franja(c, R, R, Z0, Z1, 'liso', LONA);                       // outer membrane
    franja(c, R - 0.07, R - 0.07, Z0 + 0.03, Z1 - 0.03, 'liso', LONA_IN); // inner lining
    franja(c, R + 0.03, R - 0.3, Z0 - 0.02, Z0 - 0.02, 'liso', 0xf0f0ee);   // front rim
    franja(c, R + 0.03, R - 0.3, Z1 + 0.02, Z1 + 0.02, 'liso', 0xdededc);   // back rim

    for (let k = 0; k < marcos; k++) {
      const z = Z0 + 0.2 + k * paso;
      // Truss arch: two chords and lacing
      franja(c, R - 0.1, R - 0.18, z, z, 'metal', ACERO);
      franja(c, R - 0.45, R - 0.53, z, z, 'metal', ACERO);
      for (let i = 0; i < N; i++) {
        const a = punto(c, i, i % 2 ? R - 0.14 : R - 0.49);
        const b = punto(c, i + 1, i % 2 ? R - 0.49 : R - 0.14);
        trazo(a[0], a[1], b[0], b[1], 0.05, z, ACERO);
      }
      // Seam on the outside of the canvas
      if (k > 0 && k < marcos - 1) franja(c, R + 0.02, R + 0.02, z - 0.06, z + 0.06, 'liso', 0xd2d3d3);
    }
    // Longitudinal purlins below the canvas
    for (const i of [3, 6, 9, 12, 15]) {
      const p = punto(c, i, R - 0.14);
      caja(p[0] - 0.04, p[0] + 0.04, p[1] - 0.05, p[1] + 0.05, Z0 + 0.1, Z1 - 0.1, 'metal', 0x55575a);
    }
  }

  // Columns, eaves beams and central gutter
  for (const x of [9.5, 23.9, 38.25]) {
    for (let k = 0; k < marcos; k++) {
      const z = Z0 + 0.2 + k * paso;
      caja(x - 0.1, x + 0.1, 0, 5.4, z - 0.1, z + 0.1, 'metal', ACERO);
      if (x < 38) cuad([x, 4.5, z], [x + 0.9, 5.75, z], [x + 0.98, 5.7, z], [x, 4.36, z], 'metal', ACERO);
      if (x > 10) cuad([x, 4.5, z], [x - 0.9, 5.75, z], [x - 0.98, 5.7, z], [x, 4.36, z], 'metal', ACERO);
    }
    caja(x - 0.1, x + 0.1, 5.25, 5.42, Z0, Z1, 'metal', 0x4a4c4f);
  }
  caja(23.65, 24.15, 5.4, 5.55, Z0, Z1, 'metal', 0xc6c8c8);
  // Hanging canvas valance on the right side
  caja(38.36, 38.44, 5.0, 5.45, Z0, Z1, 'liso', LONA);

  // Black tympanum of the left vault, front and back closures
  const timpano = (c, z, base, col) => {
    for (let i = 0; i < N; i++) {
      const a = punto(c, i, R - 0.05), b = punto(c, i + 1, R - 0.05);
      if (a[1] <= base && b[1] <= base) continue;
      cuad([a[0], base, z], [b[0], base, z], [b[0], Math.max(b[1], base), z], [a[0], Math.max(a[1], base), z], 'liso', col);
    }
  };
  timpano(centros[0], Z0 + 0.08, 5.7, 0x1b1c1f);
  timpano(centros[0], Z1 - 0.08, 5.7, 0x2a2b2e);
  timpano(centros[1], Z1 - 0.08, 5.7, 0xb9bab8);
  caja(9.7, 23.8, 5.6, 5.75, Z0 + 0.05, Z0 + 0.2, 'metal', ACERO);

  // Dark glazed front below the tympanum
  const nv = 6, av = (23.8 - 9.6) / nv;
  for (let i = 0; i < nv; i++) {
    ventana('frente', 9.6 + i * av, 9.6 + (i + 1) * av, 0.1, 5.62, Z0 + 0.2,
      { vidrio: VID, marco: ACERO, grosor: 0.08, nx: 1, ny: 3 });
  }

  // ---------- G logo with orange bolt ----------
  {
    const gx = 17.35, gy = 7.65, z = Z0 - 0.0, n = 16;
    caja(gx - 0.7, gx + 0.7, gy - 0.8, gy + 0.8, z + 0.01, z + 0.1, 'liso', 0x1b1c1f);
    const ini = 0.72, fin = Math.PI * 2 - 0.25;
    const q = (t, a, b) => [gx + a * Math.cos(t), gy + b * Math.sin(t), z];
    for (let i = 0; i < n; i++) {
      const t0 = ini + (fin - ini) * i / n, t1 = ini + (fin - ini) * (i + 1) / n;
      cuad(q(t0, 0.82, 0.95), q(t1, 0.82, 0.95), q(t1, 0.42, 0.56), q(t0, 0.42, 0.56), 'liso', 0xf4f4f2);
    }
    cuad([gx + 0.05, gy + 0.08, z], [gx + 0.86, gy + 0.08, z], [gx + 0.86, gy - 0.24, z], [gx + 0.05, gy - 0.24, z], 'liso', 0xf4f4f2);
    cuad([gx + 0.44, gy - 0.2, z], [gx + 0.86, gy - 0.2, z], [gx + 0.86, gy - 0.86, z], [gx + 0.44, gy - 0.86, z], 'liso', 0xf4f4f2);
    const zb = z - 0.012;
    cuad([gx + 0.42, gy + 0.62, zb], [gx - 0.36, gy - 0.02, zb], [gx - 0.02, gy - 0.02, zb], [gx + 0.3, gy + 0.3, zb], 'liso', 0xe8632b);
    cuad([gx - 0.12, gy + 0.08, zb], [gx + 0.24, gy + 0.08, zb], [gx - 0.34, gy - 0.6, zb], [gx - 0.1, gy - 0.12, zb], 'liso', 0xe8632b);
  }

  // ---------- Low service pavilion at the back of the open vault ----------
  caja(24.6, 37.6, 0, 3.6, 30, 34, 'liso', 0x3a3b3e);
  caja(24.4, 37.8, 3.6, 3.8, 29.7, 34.2, 'liso', 0xd8d8d5);
  rejilla(24.8, 37.4, 0.3, 3.2, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 30, { vidrio: 0x46525b, marco: ACERO, nx: 2 });
  }, { margenX: 0.1, margenY: 0 });
}
