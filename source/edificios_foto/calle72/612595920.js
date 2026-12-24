export const medidas = { ancho: 14.6, fondo: 40.3, alto: 30.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8654c, BR2 = 0x955540, BROWN = 0x7d5a45, STONE = 0xb9a88a, STONE2 = 0x9f8e72;
  const WHITE = 0xd9d6cc, DARK = 0x23282a, GL = 0x3d5a5c, ROOF = 0x85827b, BLUE = 0x2b4c94;
  const H = 2.95, W0 = 8.2; // storey height and first upper sill

  // ---------- MASSING ----------
  // front block, set behind a brick skin so that the ground floor glazing is recessed
  caja(5.3, 14.4, 0, 7, 0.35, 5.4, 'ladrillo', BR);
  caja(5.3, 6.1, 0, 3.5, 0, 0.35, 'ladrillo', BR);
  caja(7.35, 8.7, 0, 3.5, 0, 0.35, 'ladrillo', BR);
  caja(13.5, 14.4, 0, 3.5, 0, 0.35, 'ladrillo', BR);
  caja(5.3, 14.4, 3.5, 7, 0, 0.35, 'ladrillo', BR);
  caja(6.1, 7.35, 0, 0.35, 0.03, 0.35, 'ladrillo', BR2);
  caja(8.7, 13.5, 0, 0.15, 0.03, 0.35, 'concreto', STONE2);
  // lower left volume with the column of small windows
  caja(5.3, 7.5, 7, 22.3, 0, 5.4, 'ladrillo', BR);
  // tower
  caja(7.5, 14.4, 7, 27.6, 0, 5.4, 'ladrillo', BR);
  // projecting bay
  caja(7.9, 14.4, 6.95, 27.6, -1.05, 0, 'ladrillo', BR);
  caja(8.0, 14.3, 6.87, 6.95, -0.95, 0, 'liso', 0x3a2c26);
  caja(7.87, 14.43, 6.95, 7.2, -1.09, 0, 'ladrillo', BR2);
  // long rear body, rear wing and set-back left wing
  caja(5.3, 14.1, 0, 25.6, 5.4, 35, 'ladrillo', BR);
  caja(8.65, 14.1, 0, 25.6, 35, 40.2, 'ladrillo', BR);
  caja(0.62, 5.3, 0, 20.6, 5.45, 35, 'ladrillo', BROWN);

  // ---------- LEFT VOLUME ----------
  for (let k = 0; k < 5; k++) {
    const y = W0 + k * H;
    ventana('frente', 5.95, 7.0, y, y + 1.4, 0, {
      vidrio: k === 4 ? 0x7d9cad : 0x44565a, marco: STONE, grosor: 0.13, saliente: 0.08
    });
  }
  pano('frente', 6.3, 6.65, W0 + 2 * H + 0.2, W0 + 2 * H + 0.65, -0.04, 'liso', 0xd5dad6);
  caja(5.95, 7.15, 7.66, 7.76, -0.1, 0, 'liso', WHITE);
  caja(5.3, 7.5, 22.3, 22.42, -0.05, 0.3, 'ladrillo', BR2);
  caja(5.3, 5.55, 22.3, 22.42, 0.3, 5.4, 'ladrillo', BR2);
  techo(5.55, 7.5, 0.3, 5.4, 22.33, 'concreto', ROOF);

  // ---------- CURTAIN WALL ON THE BAY ----------
  const gx0 = 8.25, gx1 = 12.25, gy0 = 8.6, rows = 16, rh = 0.98;
  const gy1 = gy0 + rows * rh, gz = -1.27;
  caja(gx0, gx1, gy0, gy1, gz, -1.05, 'metal', DARK);
  // stone surround
  caja(7.93, gx0, gy0 - 0.22, gy1 + 0.3, -1.17, -1.05, 'concreto', STONE);
  caja(gx1, 12.6, gy0 - 0.22, gy1 + 0.3, -1.17, -1.05, 'concreto', STONE);
  caja(gx0, gx1, gy1, gy1 + 0.3, -1.17, -1.05, 'concreto', STONE);
  caja(7.93, 12.6, gy0 - 0.34, gy0 - 0.04, -1.32, -1.05, 'liso', WHITE);
  const tones = [0x4a6b6b, 0x365453, 0x2f4b4c];
  const cw = (gx1 - gx0) / 4;
  for (let j = 0; j < rows; j++) {
    const y0 = gy0 + j * rh;
    for (let i = 0; i < 4; i++) {
      let c = tones[j % 3];
      if ((i * 7 + j * 5) % 11 === 0) c = 0x5b7c7a;
      if ((i * 5 + j * 3) % 13 === 4) c = 0x29423f;
      if (j === 0 && i === 2) c = 0xa9bab8;
      pano('frente', gx0 + i * cw + 0.03, gx0 + (i + 1) * cw - 0.03, y0 + 0.03, y0 + rh - 0.03, gz - 0.012, 'vidrio', c);
    }
    pano('izq', gz + 0.02, -1.18, y0 + 0.03, y0 + rh - 0.03, gx0 - 0.012, 'vidrio', tones[j % 3]);
  }
  for (let j = 0; j <= rows; j++) {
    const y = gy0 + j * rh, t = j % 3 === 0 ? 0.045 : 0.025;
    caja(gx0 - 0.02, gx1 + 0.02, y - t, y + t, gz - (j % 3 === 0 ? 0.08 : 0.04), gz, 'metal', DARK);
  }
  for (let i = 0; i <= 4; i++) {
    const x = gx0 + i * cw;
    caja(x - 0.025, x + 0.025, gy0, gy1, gz - 0.035, gz, 'metal', DARK);
  }
  // lit ceiling lamps seen as bright patches
  pano('frente', 8.4, 8.95, gy0 + 6.35 * rh, gy0 + 6.65 * rh, gz - 0.02, 'liso', 0xc9e6da);
  pano('frente', 11.45, 11.95, gy0 + 11.4 * rh, gy0 + 11.6 * rh, gz - 0.02, 'liso', 0xc9e6da);

  // blind framed panel above the curtain wall
  caja(9.75, 11.65, 25.1, 25.3, -1.17, -1.05, 'ladrillo', BR2);
  caja(9.75, 11.65, 26.75, 26.95, -1.17, -1.05, 'ladrillo', BR2);
  caja(9.75, 9.95, 25.3, 26.75, -1.17, -1.05, 'ladrillo', BR2);
  caja(11.45, 11.65, 25.3, 26.75, -1.17, -1.05, 'ladrillo', BR2);
  pano('frente', 9.95, 11.45, 25.3, 26.75, -1.07, 'concreto', 0xc4b389);

  // ---------- TOWER CROWN ----------
  caja(7.35, 14.5, 27.6, 27.8, -1.2, 5.55, 'ladrillo', BR2);
  caja(7.2, 14.55, 27.8, 28.7, -1.35, 5.7, 'ladrillo', BR);
  caja(7.05, 14.6, 28.7, 28.92, -1.5, 5.85, 'liso', WHITE);
  caja(7.45, 14.3, 28.92, 29.95, -1.0, 5.45, 'concreto', 0xc9c1ae);
  caja(7.3, 14.45, 29.95, 30.2, -1.15, 5.6, 'ladrillo', 0x80503f);
  techo(7.5, 14.25, -0.95, 5.4, 30.22, 'concreto', ROOF);

  // ---------- GROUND FLOOR ----------
  ventana('frente', 6.1, 7.35, 0.35, 3.5, 0.33, { vidrio: GL, marco: 0x4b4a40, grosor: 0.07, ny: 2 });
  ventana('frente', 8.7, 9.95, 0.15, 3.5, 0.33, { vidrio: GL, marco: 0x4b4a40, grosor: 0.06, ny: 2 });
  ventana('frente', 10.05, 12.2, 0.15, 3.5, 0.33, { vidrio: 0x466466, marco: 0x4b4a40, grosor: 0.06, nx: 2, ny: 2 });
  ventana('frente', 12.35, 13.5, 0.15, 3.5, 0.33, { vidrio: GL, marco: 0x4b4a40, grosor: 0.06, ny: 2 });
  caja(9.92, 10.08, 0.15, 3.5, 0.15, 0.35, 'metal', 0x7d7660);
  caja(12.17, 12.38, 0.15, 3.5, 0.15, 0.35, 'metal', 0x7d7660);
  caja(8.7, 13.5, 1.62, 1.72, 0.2, 0.35, 'metal', 0x7d7660);
  // door handles
  caja(11.0, 11.04, 0.95, 1.5, 0.2, 0.35, 'metal', 0xc0c0b8);
  caja(11.2, 11.24, 0.95, 1.5, 0.2, 0.35, 'metal', 0xc0c0b8);

  // stepped stone frames for the signs
  const marco = (x0, x1, y0, y1) => {
    const a = 0.12, b = 0.26;
    caja(x0, x1, y0, y0 + a, -0.22, 0, 'concreto', STONE);
    caja(x0, x1, y1 - a, y1, -0.22, 0, 'concreto', STONE);
    caja(x0, x0 + a, y0 + a, y1 - a, -0.22, 0, 'concreto', STONE);
    caja(x1 - a, x1, y0 + a, y1 - a, -0.22, 0, 'concreto', STONE);
    caja(x0 + a, x1 - a, y0 + a, y0 + b, -0.13, 0, 'concreto', STONE2);
    caja(x0 + a, x1 - a, y1 - b, y1 - a, -0.13, 0, 'concreto', STONE2);
    caja(x0 + a, x0 + b, y0 + b, y1 - b, -0.13, 0, 'concreto', STONE2);
    caja(x1 - b, x1 - a, y0 + b, y1 - b, -0.13, 0, 'concreto', STONE2);
  };
  marco(5.9, 7.45, 3.9, 5.6);
  pano('frente', 6.16, 7.19, 4.16, 5.34, -0.03, 'concreto', 0xc8bfae);
  marco(8.25, 14.15, 3.9, 5.6);
  pano('frente', 8.51, 13.89, 4.16, 5.34, -0.03, 'liso', 0xdfe5e6);
  aviso('frente', 9.95, 13.35, 4.92, 5.26, -0.045, 'UNIVERSIDAD PEDAGOGICA', { fondo: 0xdfe5e6, tinta: 0x2b4c94 });
  aviso('frente', 9.95, 11.35, 4.54, 4.88, -0.045, 'NACIONAL', { fondo: 0xdfe5e6, tinta: 0x2b4c94 });
  aviso('frente', 9.98, 13.3, 4.23, 4.45, -0.045, 'Educadora de educadores', { fondo: 0x2b5aa0, tinta: 0xffffff });
  // round logo
  const cx = 9.4, cy = 4.76;
  const disco = (r, z, col) => {
    const n = 20;
    for (let i = 0; i < n; i += 2) {
      const p = q => [cx + r * Math.cos(q * 2 * Math.PI / n), cy + r * Math.sin(q * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', col);
    }
  };
  disco(0.44, -0.045, BLUE);
  disco(0.37, -0.055, 0xdfe5e6);
  disco(0.34, -0.065, BLUE);
  const trazo = (x0, y0, x1, y1) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy), w = 0.028;
    const nx = -dy / l * w, ny = dx / l * w, z = -0.075;
    cuad([cx + x0 + nx, cy + y0 + ny, z], [cx + x1 + nx, cy + y1 + ny, z],
         [cx + x1 - nx, cy + y1 - ny, z], [cx + x0 - nx, cy + y0 - ny, z], 'liso', 0xe8eef0);
  };
  trazo(-0.22, 0.12, -0.16, -0.1);
  trazo(-0.16, -0.1, -0.03, -0.14);
  trazo(-0.03, -0.24, -0.03, 0.18);
  trazo(-0.03, 0.18, 0.14, 0.18);
  trazo(0.14, 0.18, 0.16, 0.02);
  trazo(0.16, 0.02, -0.03, 0.0);
  trazo(0.06, 0.0, 0.2, -0.2);

  // ---------- RIGHT SIDE: projecting piers and window bands ----------
  caja(14.1, 14.5, 0, 27.6, 4.75, 5.4, 'concreto', 0xb58f74);
  const bays = 6, bw = (40.2 - 5.4) / bays;
  for (let b = 1; b <= bays; b++) {
    const z = 5.4 + b * bw;
    caja(14.1, 14.6, 0, 26.2, z - 0.6, z, 'ladrillo', BR2);
  }
  for (let b = 0; b < bays; b++) {
    const z0 = 5.4 + b * bw + 0.35, z1 = 5.4 + (b + 1) * bw - 0.95;
    for (let k = 0; k < 6; k++) {
      const y = W0 + k * H;
      ventana('der', z0, z1, y, y + 1.55, 14.1, { vidrio: 0x6d8288, marco: 0x3b3d3c, nx: 4 });
      caja(14.1, 14.2, y - 0.14, y - 0.02, z0 - 0.1, z1 + 0.1, 'concreto', STONE);
    }
    ventana('der', z0, z1, 4.5, 6.0, 14.1, { vidrio: 0x5d7276, marco: 0x3b3d3c, nx: 4 });
    if (b === 0) {
      ventana('der', z0 + 0.6, z1 - 0.6, 0.05, 2.9, 14.1, { vidrio: 0x33423f, marco: STONE, grosor: 0.18, saliente: 0.12, nx: 2 });
    } else {
      ventana('der', z0, z1, 1.2, 2.8, 14.1, { vidrio: 0x5d7276, marco: 0x3b3d3c, nx: 4 });
    }
  }

  // ---------- BACK ----------
  for (let k = -2; k < 6; k++) {
    const y = k === -2 ? 1.2 : k === -1 ? 4.5 : W0 + k * H;
    ventana('fondo', 9.2, 11.1, y, y + 1.5, 40.2, { vidrio: 0x5d7276, marco: 0x3b3d3c, nx: 2 });
    ventana('fondo', 11.65, 13.5, y, y + 1.5, 40.2, { vidrio: 0x5d7276, marco: 0x3b3d3c, nx: 2 });
    ventana('fondo', 5.9, 8.0, y, y + 1.5, 35, { vidrio: 0x5d7276, marco: 0x3b3d3c, nx: 2 });
    if (k < 4) ventana('fondo', 1.5, 4.4, y, y + 1.5, 35, { vidrio: 0x5d7276, marco: 0x3b3d3c, nx: 3 });
  }

  // ---------- LEFT SIDE: party wall, top storey above the wing ----------
  for (let b = 0; b < 5; b++) {
    const z = 7.2 + b * 5.7;
    ventana('izq', z, z + 3.2, W0 + 5 * H, W0 + 5 * H + 1.5, 5.3, { vidrio: 0x5d7276, marco: 0x3b3d3c, nx: 3 });
  }

  // ---------- ROOFS ----------
  techo(5.3, 14.1, 5.4, 35, 25.63, 'concreto', ROOF);
  techo(8.65, 14.1, 35, 40.2, 25.63, 'concreto', ROOF);
  caja(5.3, 5.55, 25.6, 26.2, 5.4, 35, 'ladrillo', BR2);
  caja(13.85, 14.1, 25.6, 26.2, 5.4, 40.2, 'ladrillo', BR2);
  caja(5.55, 8.65, 25.6, 26.2, 34.75, 35, 'ladrillo', BR2);
  caja(8.65, 8.9, 25.6, 26.2, 35, 40.2, 'ladrillo', BR2);
  caja(8.9, 13.85, 25.6, 26.2, 39.95, 40.2, 'ladrillo', BR2);
  caja(5.55, 7.5, 25.6, 26.2, 5.4, 5.65, 'ladrillo', BR2);
  techo(0.62, 5.3, 5.45, 35, 20.63, 'concreto', ROOF);
  caja(0.62, 0.85, 20.6, 21.1, 5.45, 35, 'ladrillo', BROWN);
  caja(0.85, 5.3, 20.6, 21.1, 5.45, 5.7, 'ladrillo', BROWN);
  caja(0.85, 5.3, 20.6, 21.1, 34.75, 35, 'ladrillo', BROWN);
  // lift and stair housing, plant and skylight
  caja(7.6, 11.8, 25.6, 28.2, 12, 17.5, 'ladrillo', BR);
  caja(7.45, 11.95, 28.2, 28.4, 11.85, 17.65, 'concreto', STONE);
  ventana('der', 13.6, 14.6, 25.7, 27.7, 11.8, { vidrio: 0x3b4648, marco: 0x55524a });
  caja(7.4, 9.2, 25.6, 26.8, 22, 24.2, 'metal', 0xa3a6a4);
  caja(10.2, 12, 25.6, 26.8, 22, 24.2, 'metal', 0xa3a6a4);
  caja(8.2, 11.6, 25.6, 26.0, 28, 32, 'concreto', STONE2);
  techo(8.35, 11.45, 28.15, 31.85, 26.03, 'vidrio', 0x7f979b);
}
