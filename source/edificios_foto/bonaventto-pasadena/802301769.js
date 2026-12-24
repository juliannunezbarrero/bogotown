export const medidas = { ancho: 12.3, fondo: 18.9, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdfdeda, CREMA = 0xcdc6b6, LAD = 0x8a4a36, MADERA = 0x4a372c;
  const REJA = 0xe6e4de, OSC = 0x2b2523, VID = 0x39444c;
  const TEJ = [0xa5705a, 0x94604c, 0xb58069, 0x865645, 0xa87a66];
  const PIZ = [0x74777a, 0x66696c, 0x82858a, 0x6d7073];

  // Sloped roof from the eave (ya, za) to the top (yb, zb), with raised tile rows
  function tejado(x0, x1, ya, za, yb, zb, paso, filas, cols, alto) {
    const g = 0.1;
    cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], 'liso', cols[1]);
    cuad([x0, ya - g, za], [x1, ya - g, za], [x1, yb - g, zb], [x0, yb - g, zb], 'liso', MADERA);
    cuad([x0, ya - g, za], [x1, ya - g, za], [x1, ya, za], [x0, ya, za], 'liso', cols[3]);
    for (const x of [x0, x1]) {
      cuad([x, ya - g, za], [x, yb - g, zb], [x, yb, zb], [x, ya, za], 'liso', cols[0]);
    }
    const n = Math.max(1, Math.round((x1 - x0) / paso)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, b = a + w * 0.8, m = (a + b) / 2;
      for (let j = 0; j < filas; j++) {
        const t0 = j / filas, t1 = (j + 1) / filas;
        const y0 = ya + (yb - ya) * t0, y1 = ya + (yb - ya) * t1;
        const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
        const c = cols[(i * 3 + j * 2 + ((i * j) % 3)) % cols.length];
        cuad([a, y0, z0], [m, y0 + alto, z0], [m, y1 + alto * 0.7, z1], [a, y1, z1], 'liso', c);
        cuad([m, y0 + alto, z0], [b, y0, z0], [b, y1, z1], [m, y1 + alto * 0.7, z1], 'liso', c);
      }
    }
  }
  // Side wall closing the space beneath a slope
  function hastial(x, yb, za, ya, zb, yt) {
    cuad([x, yb, za], [x, yb, zb], [x, yt, zb], [x, ya, za], 'concreto', CREMA);
  }
  // Rafter ends under the eaves
  function canes(x0, x1, y, z0, z1, n) {
    for (let i = 0; i < n; i++) {
      const x = x0 + (x1 - x0 - 0.1) * i / (n - 1);
      caja(x, x + 0.1, y - 0.14, y + 0.02, z0, z1, 'liso', MADERA);
    }
  }

  // ---------- Ground: patio and brick driveway ----------
  caja(0.12, 6.8, 0, 0.06, 0.3, 4.4, 'concreto', 0x99938a);
  caja(6.8, 12.2, 0, 0.06, 1.95, 7.05, 'ladrillo', 0x8d6a5c);

  // ---------- Front boundary wall ----------
  caja(0.1, 6.5, 0, 2.88, 0.1, 0.35, 'concreto', BLANCO);
  caja(0.1, 6.5, 0, 0.12, 0.08, 0.12, 'concreto', 0x8f8d88);
  tejado(0.05, 6.6, 2.86, -0.12, 3.06, 0.22, 0.24, 1, TEJ, 0.07);
  tejado(0.05, 6.6, 2.86, 0.56, 3.06, 0.22, 0.24, 1, TEJ, 0.07);
  caja(0.05, 6.6, 3.03, 3.12, 0.15, 0.29, 'liso', TEJ[0]);
  // Side boundary wall
  caja(0.1, 0.3, 0, 2.85, 0.35, 4.4, 'concreto', BLANCO);
  caja(0.06, 0.42, 2.85, 2.95, 0.4, 4.0, 'liso', TEJ[0]);

  // ---------- Brick return, piers and gateway ----------
  caja(6.5, 6.82, 0, 2.62, 0.12, 2.4, 'ladrillo', LAD);
  caja(6.5, 6.82, 2.62, 2.92, 0.12, 2.5, 'concreto', BLANCO);
  caja(6.82, 7.5, 0, 2.6, 1.95, 2.45, 'ladrillo', LAD);
  caja(12.0, 12.25, 0, 2.6, 1.95, 2.45, 'ladrillo', LAD);
  caja(6.82, 12.25, 2.55, 2.92, 1.95, 2.5, 'concreto', BLANCO);
  caja(6.82, 7.0, 2.4, 2.92, 2.45, 3.4, 'concreto', BLANCO);
  caja(12.05, 12.25, 0, 2.92, 2.45, 3.4, 'concreto', BLANCO);
  tejado(6.45, 12.27, 2.94, 1.91, 3.32, 2.65, 0.3, 4, PIZ, 0.035);
  tejado(6.45, 12.27, 2.94, 3.45, 3.32, 2.65, 0.3, 2, PIZ, 0.035);
  caja(6.45, 12.27, 3.28, 3.37, 2.58, 2.72, 'liso', PIZ[1]);
  aviso('frente', 9.6, 10.05, 2.64, 2.82, 1.93, '48-41', { fondo: 0x15201b, tinta: 0xf2f2ea });

  // White wrought-iron gate, two leaves
  const gx0 = 7.5, gx1 = 12.0, gm = (gx0 + gx1) / 2;
  for (const y of [0.1, 0.98, 1.72, 2.46]) caja(gx0, gx1, y, y + 0.045, 2.17, 2.22, 'metal', REJA);
  const nb = 30;
  for (let i = 0; i <= nb; i++) {
    const x = gx0 + (gx1 - gx0 - 0.025) * i / nb;
    caja(x, x + 0.025, 0.06, 2.5, 2.18, 2.21, 'metal', REJA);
  }
  for (const x of [gx0, gm - 0.06, gm + 0.01, gx1 - 0.05]) caja(x, x + 0.05, 0.03, 2.55, 2.16, 2.23, 'metal', REJA);
  caja(gm - 0.13, gm + 0.12, 1.2, 1.4, 2.15, 2.24, 'metal', 0xcfcdc6);
  function aro(cx, cy, r) {
    const n = 10, e = 0.024;
    for (let k = 0; k < n; k++) {
      const a = k * 2 * Math.PI / n, b = (k + 1) * 2 * Math.PI / n;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), 2.178],
           [cx + r * Math.cos(b), cy + r * Math.sin(b), 2.178],
           [cx + (r - e) * Math.cos(b), cy + (r - e) * Math.sin(b), 2.178],
           [cx + (r - e) * Math.cos(a), cy + (r - e) * Math.sin(a), 2.178], 'metal', REJA);
    }
  }
  for (const c of [(gx0 + gm) / 2, (gm + gx1) / 2]) {
    for (const s of [-1, 1]) {
      aro(c + s * 0.12, 1.37, 0.12);
      aro(c + s * 0.34, 1.46, 0.1);
      aro(c + s * 0.34, 1.28, 0.1);
      aro(c + s * 0.54, 1.37, 0.1);
      aro(c + s * 0.09, 1.65, 0.09);
      aro(c + s * 0.09, 1.09, 0.09);
    }
  }

  // Brick wall along the driveway, with planter niches
  caja(6.5, 6.82, 0, 2.5, 2.4, 7.0, 'ladrillo', LAD);
  for (let i = 0; i < 4; i++) {
    const z = 3.0 + i * 0.95;
    pano('der', z, z + 0.6, 1.25, 2.15, 6.835, 'liso', 0x4b3229);
    caja(6.8, 6.98, 1.15, 1.25, z - 0.04, z + 0.64, 'ladrillo', 0x9c5a43);
    caja(6.83, 6.96, 1.25, 1.42, z + 0.2, z + 0.4, 'liso', 0xa2583c);
  }

  // ---------- Main body: ground floor and lower roof ----------
  caja(0.15, 6.3, 0, 3.4, 4.3, 10, 'concreto', CREMA);
  tejado(0.1, 6.5, 3.42, 3.75, 4.25, 6.95, 0.25, 6, TEJ, 0.075);
  canes(0.2, 6.35, 3.4, 3.85, 4.35, 12);
  hastial(0.16, 3.3, 4.3, 3.5, 6.95, 4.17);
  hastial(6.29, 3.3, 4.3, 3.5, 6.95, 4.17);
  ventana('frente', 0.8, 2.7, 0.9, 2.4, 4.3, { vidrio: VID, marco: OSC, nx: 3 });
  ventana('frente', 4.4, 5.9, 0.9, 2.4, 4.3, { vidrio: VID, marco: OSC, nx: 2 });
  caja(3.1, 4.05, 0.05, 2.3, 4.24, 4.34, 'liso', MADERA);

  // ---------- Second floor ----------
  caja(0.15, 6.0, 3.3, 5.36, 6.9, 10, 'concreto', CREMA);
  tejado(0.1, 6.3, 5.42, 6.3, 6.3, 10.02, 0.25, 6, TEJ, 0.075);
  canes(0.2, 6.15, 5.4, 6.4, 6.95, 12);
  hastial(0.16, 5.3, 6.9, 5.46, 10, 6.22);
  hastial(5.99, 5.3, 6.9, 5.46, 10, 6.22);
  ventana('frente', 1.6, 4.1, 4.36, 5.18, 6.9, { vidrio: VID, marco: OSC, grosor: 0.09, nx: 4 });
  aviso('frente', 2.15, 2.84, 4.6, 4.92, 6.83, 'ARRIENDA', { fondo: 0xe9e8ee, tinta: 0x4a3f86 });
  aviso('frente', 2.87, 3.55, 4.6, 4.92, 6.83, 'VENDE', { fondo: 0xe9e8ee, tinta: 0x4a3f86 });
  ventana('frente', 0.45, 0.75, 4.36, 5.18, 6.9, { vidrio: VID, marco: OSC, grosor: 0.05 });
  // Spotlight above the lower roof
  caja(3.9, 4.3, 3.75, 3.98, 4.85, 5.15, 'liso', 0xd8d6cf);

  // ---------- Right wing with garage ----------
  caja(6.0, 12.15, 0, 4.42, 7.0, 11.9, 'concreto', BLANCO);
  tejado(6.02, 12.25, 4.48, 6.45, 5.7, 11.95, 0.25, 7, TEJ, 0.075);
  canes(6.6, 12.1, 4.46, 6.55, 7.05, 11);
  hastial(12.14, 4.3, 7.0, 4.52, 11.9, 5.62);
  pano('fondo', 6.0, 12.15, 4.3, 5.64, 11.9, 'concreto', CREMA);
  caja(7.5, 11.7, 0.05, 2.6, 6.94, 7.02, 'liso', 0xd9dce0);
  for (let i = 0; i <= 16; i++) {
    const x = 7.5 + i * 4.15 / 16;
    caja(x, x + 0.05, 0.05, 2.6, 6.9, 6.95, 'liso', 0xbfc4ca);
  }
  for (let i = 0; i < 3; i++) {
    const x = 8.5 + i * 0.95;
    ventana('frente', x, x + 0.28, 1.6, 2.4, 6.9, { vidrio: VID, marco: OSC, grosor: 0.04 });
  }
  ventana('frente', 7.7, 9.3, 3.05, 4.1, 7.0, { vidrio: VID, marco: OSC, nx: 3 });
  ventana('frente', 10.0, 11.4, 3.05, 4.1, 7.0, { vidrio: VID, marco: OSC, nx: 2 });
  // White chimney with a tiled cap
  caja(7.0, 7.5, 4.4, 6.15, 7.9, 8.4, 'concreto', BLANCO);
  for (const x of [7.0, 7.4]) for (const z of [7.9, 8.3]) caja(x, x + 0.1, 6.15, 6.4, z, z + 0.1, 'concreto', BLANCO);
  caja(6.9, 7.6, 6.4, 6.5, 7.8, 8.5, 'liso', TEJ[2]);

  // ---------- Rear body ----------
  caja(0.15, 5.4, 0, 6.0, 9.95, 18.8, 'concreto', CREMA);
  techo(0.15, 5.4, 9.95, 18.8, 6.02, 'concreto', 0x8d8981);
  caja(0.15, 0.3, 6.0, 6.3, 9.95, 18.8, 'concreto', BLANCO);
  caja(0.15, 5.4, 6.0, 6.3, 18.65, 18.8, 'concreto', BLANCO);
  caja(5.25, 5.4, 6.0, 6.3, 15.9, 18.65, 'concreto', BLANCO);
  for (const y of [0.95, 3.75]) {
    ventana('fondo', 0.8, 2.3, y, y + 1.3, 18.8, { vidrio: VID, marco: OSC, nx: 2 });
    ventana('fondo', 3.2, 4.7, y, y + 1.3, 18.8, { vidrio: VID, marco: OSC, nx: 2 });
    ventana('der', 16.6, 18.0, y, y + 1.3, 5.4, { vidrio: VID, marco: OSC, nx: 2 });
  }

  // ---------- Third level, set back ----------
  caja(1.5, 8.5, 0, 7.12, 10, 15.6, 'concreto', CREMA);
  tejado(1.25, 8.8, 7.16, 9.5, 8.1, 13.0, 0.25, 6, TEJ, 0.075);
  tejado(1.25, 8.8, 7.16, 15.95, 8.1, 13.0, 0.25, 4, TEJ, 0.075);
  caja(1.25, 8.8, 8.06, 8.2, 12.9, 13.1, 'liso', TEJ[0]);
  canes(1.4, 8.7, 7.14, 9.6, 10.05, 14);
  for (const x of [1.51, 8.49]) {
    hastial(x, 7.0, 10, 7.2, 13, 8.02);
    hastial(x, 7.0, 15.6, 7.16, 13, 8.02);
  }
  ventana('frente', 2.1, 2.65, 6.45, 6.96, 10, { vidrio: VID, marco: OSC, grosor: 0.05, nx: 2 });
  ventana('frente', 4.0, 4.6, 6.45, 6.96, 10, { vidrio: VID, marco: OSC, grosor: 0.05, nx: 2 });
  ventana('frente', 6.7, 7.3, 6.2, 6.96, 10, { vidrio: VID, marco: OSC, grosor: 0.05, nx: 2 });
  ventana('der', 12.5, 13.9, 5.9, 6.9, 8.5, { vidrio: VID, marco: OSC, nx: 2 });
  for (const y of [0.95, 3.75]) {
    ventana('fondo', 6.2, 7.8, y, y + 1.3, 15.6, { vidrio: VID, marco: OSC, nx: 2 });
  }
  ventana('fondo', 6.2, 7.8, 6.1, 6.9, 15.6, { vidrio: VID, marco: OSC, nx: 2 });
  // Pale rooftop box behind the ridge
  caja(5.9, 7.0, 7.7, 8.45, 13.1, 13.9, 'concreto', 0xc9c7c0);

  // ---------- Security-wire posts ----------
  caja(4.7, 4.78, 0, 3.75, 0.35, 0.43, 'metal', OSC);
  caja(6.4, 6.48, 0, 4.3, 0.4, 0.48, 'metal', OSC);
  cuad([5.6, 3.1, 0.42], [5.68, 3.1, 0.42], [6.46, 4.0, 0.44], [6.4, 4.05, 0.44], 'metal', OSC);
  caja(0.3, 0.35, 4.0, 6.7, 6.84, 6.9, 'metal', OSC);
  caja(0.2, 0.75, 6.45, 6.49, 6.85, 6.89, 'metal', OSC);
}
