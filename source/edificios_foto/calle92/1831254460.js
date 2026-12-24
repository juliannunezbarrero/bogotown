export const medidas = { ancho: 21.0, fondo: 21.7, alto: 20.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5614a, BR2 = 0x965540, CO = 0x8b887f, CO2 = 0x9b978c;
  const DK = 0x37373a, GL = 0x8798a2, FR = 0xc9c8c0, NEG = 0x1d1e20;
  const H = 2.6, Y0 = 4.9, YT = 17.9, N = 5;
  const win = { vidrio: GL, marco: FR, grosor: 0.06 };
  const op = (nx, ny) => ({ vidrio: win.vidrio, marco: win.marco, grosor: win.grosor, nx: nx, ny: ny || 1 });

  // ---------- main masses ----------
  caja(2.25, 16.4, 2.3, YT, 1.5, 21.2, 'ladrillo', BR);
  // base, leaving the garage mouth recessed
  caja(2.25, 11.0, 0, 2.3, 1.5, 21.2, 'ladrillo', BR2);
  caja(15.2, 16.4, 0, 2.3, 1.5, 21.2, 'ladrillo', BR2);
  caja(11.0, 15.2, 0, 2.3, 3.0, 21.2, 'ladrillo', BR2);
  cuad([11.0, 2.3, 1.5], [15.2, 2.3, 1.5], [15.2, 2.3, 3.0], [11.0, 2.3, 3.0], 'concreto', CO);
  // rear left wing
  caja(0.1, 2.25, 0, YT, 10.4, 21.2, 'ladrillo', BR);
  // rear right concrete body
  caja(16.4, 16.9, 0, YT, 10.0, 20.6, 'concreto', CO);
  // low brick annex with terrace
  caja(16.4, 20.8, 0, 5.1, 1.2, 21.2, 'ladrillo', BR2);
  techo(16.9, 20.6, 1.4, 21.0, 5.12, 'concreto', CO2);
  caja(16.4, 20.8, 5.1, 5.25, 1.2, 1.45, 'concreto', CO2);
  caja(20.55, 20.8, 5.1, 5.25, 1.45, 21.2, 'concreto', CO2);
  baranda('frente', 16.45, 20.75, 5.25, 1.32, { alto: 1.0, color: 0x2a2a2c, cada: 0.2 });
  baranda('der', 1.35, 21.1, 5.25, 20.68, { alto: 1.0, color: 0x2a2a2c, cada: 0.3 });

  // ---------- garage, entrance and recessed lower storey ----------
  pano('frente', 11.05, 15.15, 0, 2.28, 2.97, 'metal', NEG);
  for (let k = 1; k < 8; k++) {
    caja(11.0 + k * 0.525 - 0.02, 11.0 + k * 0.525 + 0.02, 0, 2.28, 2.93, 3.0, 'metal', 0x3a3b3e);
  }
  ventana('frente', 8.1, 9.6, 0.05, 2.15, 1.5, { vidrio: 0x46525a, marco: NEG, nx: 2 });
  caja(7.9, 9.8, 2.2, 2.35, 0.9, 1.5, 'concreto', CO);
  ventana('frente', 3.0, 4.9, 2.7, 4.25, 1.5, op(3));
  ventana('frente', 6.6, 9.1, 2.7, 4.25, 1.5, op(4));
  ventana('frente', 9.75, 11.1, 2.7, 4.25, 1.5, op(2));
  ventana('frente', 13.1, 15.3, 2.7, 4.25, 1.5, op(4));
  // window grilles
  for (let k = 0; k <= 12; k++) {
    const x = 13.15 + k * 0.175;
    caja(x - 0.012, x + 0.012, 2.65, 4.3, 1.4, 1.5, 'metal', 0x4a4a4a);
  }
  // planters at the foot of the facade
  caja(2.4, 7.6, 0, 0.55, 0.7, 1.5, 'concreto', CO2);
  caja(9.9, 10.9, 0, 0.55, 0.7, 1.5, 'concreto', CO2);

  // ---------- central bay ----------
  caja(6.3, 11.5, Y0, YT, 0.7, 1.5, 'ladrillo', BR);
  cuad([6.3, Y0, 0.7], [11.5, Y0, 0.7], [11.5, Y0, 1.5], [6.3, Y0, 1.5], 'concreto', CO);
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    if (i < N - 1) {
      ventana('frente', 6.55, 9.0, y + 0.85, y + 2.3, 0.7, op(3));
      ventana('frente', 9.4, 11.25, y + 0.85, y + 2.3, 0.7, op(2));
      caja(6.5, 9.05, y + 0.75, y + 0.85, 0.6, 0.7, 'concreto', CO2);
      caja(9.35, 11.3, y + 0.75, y + 0.85, 0.6, 0.7, 'concreto', CO2);
    } else {
      ventana('frente', 6.4, 11.4, y + 1.05, y + 2.5, 0.7, op(5));
      caja(6.3, 11.5, y + 0.93, y + 1.05, 0.6, 0.7, 'concreto', CO2);
    }
  }
  // small metal lettering (illegible in the photos)
  for (let k = 0; k < 10; k++) {
    if (k === 5) continue;
    caja(7.8 + k * 0.22, 7.94 + k * 0.22, 5.2, 5.38, 0.66, 0.7, 'metal', 0x3b2e2a);
  }

  // ---------- chamfered concrete side bays ----------
  // xi: edge at pier, xc: start of chamfer, xo: outer edge
  const bahia = (xi, xc, xo) => {
    const a = Math.min(xi, xc), b = Math.max(xi, xc);
    const zf = 0.5, zb = 1.5;
    caja(a, b, Y0, YT, zf, zb, 'concreto', CO);
    cuad([xi, Y0, zf], [xc, Y0, zf], [xo, Y0, zb], [xi, Y0, zb], 'concreto', CO);
    const s = xo < xc ? -1 : 1;
    const dx = xo - xc, dz = zb - zf, L = Math.sqrt(dx * dx + dz * dz);
    const nx = s * dz / L, nz = -Math.abs(dx) / L;
    const q = (t0, t1, y0, y1, o, mat, col) => {
      const P = (t, y) => [xc + dx * t + nx * o, y, zf + dz * t + nz * o];
      cuad(P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1), mat, col);
    };
    q(0, 1, Y0, YT, 0, 'concreto', CO);
    for (let i = 0; i < N; i++) {
      const y = Y0 + i * H;
      const top = i === N - 1 ? y + 2.62 : y + 2.55;
      ventana('frente', a + 0.05, b - 0.03, y + 1.15, top, zf, op(3));
      q(0.03, 0.97, y + 1.15, top, 0.025, 'metal', FR);
      q(0.09, 0.91, y + 1.22, top - 0.07, 0.045, 'vidrio', GL);
      // shadow joint between storeys
      if (i > 0) {
        caja(a, b, y - 0.03, y + 0.03, zf - 0.03, zf, 'concreto', 0x6f6c65);
        q(0, 1, y - 0.03, y + 0.03, 0.03, 'concreto', 0x6f6c65);
      }
    }
  };
  bahia(5.1, 3.5, 2.7);
  bahia(12.7, 14.8, 15.6);

  // ---------- dark eaves ----------
  const alero = (x0, x1, z0) => {
    caja(x0, x1, 17.55, 17.95, z0, 1.6, 'metal', DK);
    cuad([x0, 17.55, z0], [x1, 17.55, z0], [x1, 17.55, 1.5], [x0, 17.55, 1.5], 'metal', DK);
    inclinado(x0, x1, 17.95, z0, 18.3, 2.2, 'metal', 0x47474a);
  };
  alero(2.5, 5.1, 0.12);
  alero(6.3, 11.5, 0.2);
  alero(12.7, 15.8, 0.12);

  // ---------- brick piers, tapering back at the base ----------
  const pilar = (x0, x1) => {
    caja(x0, x1, 5.6, 18.35, 0, 2.3, 'ladrillo', BR);
    caja(x0 - 0.04, x1 + 0.04, 18.35, 18.45, 0, 2.34, 'concreto', CO2);
    cuad([x0, 5.6, 0], [x1, 5.6, 0], [x1, 2.4, 1.5], [x0, 2.4, 1.5], 'ladrillo', BR);
    for (const x of [x0, x1]) {
      cuad([x, 5.6, 0], [x, 5.6, 1.5], [x, 4.0, 1.5], [x, 2.4, 1.5], 'ladrillo', BR);
    }
  };
  pilar(5.1, 6.3);
  pilar(11.5, 12.7);

  // ---------- left side ----------
  for (let i = -1; i < N; i++) {
    const y = Y0 + i * H;
    if (i < N - 1) {
      ventana('izq', 4.8, 6.5, y + 1.05, y + 2.15, 2.25, op(2));
      ventana('izq', 7.4, 8.3, y + 1.05, y + 2.15, 2.25, op(1));
    } else {
      ventana('izq', 7.6, 8.5, y + 0.6, y + 2.3, 2.25, op(1));
    }
    // rear wing: concrete bands and windows
    if (i >= 0) {
      caja(0.04, 0.1, y, y + 1.0, 11.0, 20.6, 'concreto', CO);
      for (let k = 0; k < 3; k++) {
        ventana('izq', 11.2 + k * 3.2, 13.9 + k * 3.2, y + 1.05, y + 2.4, 0.1, op(3));
      }
    }
  }
  // downpipe
  caja(2.17, 2.25, 0, YT, 3.4, 3.5, 'metal', 0x7d5a4c);

  // ---------- right side ----------
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    if (i < N - 1) {
      ventana('der', 4.0, 5.7, y + 1.05, y + 2.15, 16.4, op(2));
      ventana('der', 6.7, 7.6, y + 1.05, y + 2.15, 16.4, op(1));
    } else {
      ventana('der', 7.2, 8.1, y + 0.6, y + 2.3, 16.4, op(1));
    }
    for (let k = 0; k < 3; k++) {
      ventana('der', 10.3 + k * 3.4, 13.2 + k * 3.4, y + 1.1, y + 2.45, 16.9, op(3));
    }
  }
  // terrace door
  ventana('der', 2.2, 3.2, 5.15, 7.2, 16.4, op(1));

  // ---------- back ----------
  for (let i = -1; i < N; i++) {
    const y = Y0 + i * H;
    rejilla(0.8, 15.9, y + 0.95, y + 2.3, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 21.2, op(3));
    }, { margenX: 0.45, margenY: 0 });
    if (i >= 0) caja(0.1, 16.4, y - 0.1, y + 0.1, 21.2, 21.26, 'concreto', CO);
  }

  // ---------- roof ----------
  // front attic in concrete, between brick side parapets
  caja(2.5, 16.15, YT, 18.75, 2.2, 9.5, 'concreto', CO2);
  caja(2.25, 2.5, YT, 18.95, 1.9, 9.5, 'ladrillo', BR);
  caja(16.15, 16.4, YT, 18.95, 1.9, 9.5, 'ladrillo', BR);
  caja(2.2, 2.55, 18.95, 19.03, 1.85, 9.55, 'concreto', CO);
  caja(16.1, 16.45, 18.95, 19.03, 1.85, 9.55, 'concreto', CO);
  // long sloping rear roof
  inclinado(2.25, 16.4, 18.75, 9.5, 17.95, 21.2, 'metal', 0x4b4c4e);
  for (const x of [2.25, 16.4]) {
    cuad([x, YT, 9.5], [x, 18.75, 9.5], [x, 17.95, 21.2], [x, YT, 21.2], 'concreto', CO);
  }
  for (let k = 1; k < 9; k++) {
    const x = 2.25 + k * 1.572;
    cuad([x, 18.74, 9.5], [x, 18.83, 9.5], [x, 18.03, 21.2], [x, 17.94, 21.2], 'metal', 0x5c5d5f);
  }
  // dark roof edges at the rear bodies
  caja(0.04, 2.25, YT, 18.08, 10.35, 21.25, 'metal', DK);
  caja(16.4, 17.0, YT, 18.08, 9.95, 20.7, 'metal', DK);
  caja(0.04, 16.4, 17.75, 17.98, 21.2, 21.28, 'metal', DK);

  // chimneys
  const chimenea = (x, z, h) => {
    caja(x, x + 0.7, YT, h, z, z + 0.7, 'ladrillo', BR2);
    caja(x - 0.07, x + 0.77, h, h + 0.12, z - 0.07, z + 0.77, 'concreto', CO);
    caja(x + 0.15, x + 0.55, h + 0.12, h + 0.24, z + 0.15, z + 0.55, 'metal', DK);
  };
  chimenea(2.6, 6.6, 20.1);
  chimenea(15.35, 7.6, 19.7);
  // TV antenna
  caja(12.0, 12.05, 18.75, 20.3, 5.0, 5.05, 'metal', 0x77787a);
  caja(11.3, 12.75, 20.0, 20.04, 5.0, 5.05, 'metal', 0x77787a);
}
