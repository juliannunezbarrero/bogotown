export const medidas = { ancho: 12.1, fondo: 16.2, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROSA = 0xd99a85, ROSA2 = 0xc9836d, GRIS = 0xa5a193, GRIS2 = 0x85827a,
        MARCO = 0x86837a, LAD = 0xa8604c, BLANCO = 0xe6e4de, OSC = 0x3a3836;
  const W = 12.1, XL = 0.04, XR = 12.06, ZB = 16.08;
  const PB = 3.6, Y0 = 4.7, FILA = 1.3, NF = 11, Y1 = Y0 + FILA * NF;
  const CX = [0.85, 4.2, 7.6, 10.95];

  // ---------- main volumes ----------
  caja(XL, XR, 0, PB, 1.0, ZB, 'liso', ROSA2);
  caja(XL, XR, PB, 19.6, 0.2, ZB, 'liso', ROSA);
  techo(XL, XR, 0.2, ZB, 19.61, 'concreto', 0x8d8a84);
  cuad([0, PB - 0.01, 0], [W, PB - 0.01, 0], [W, PB - 0.01, 1.05], [0, PB - 0.01, 1.05], 'liso', 0xb98a7a);

  // front skin: the glass bays stay recessed behind it
  caja(0, W, PB, Y0, 0, 0.22, 'liso', ROSA);
  caja(0, W, Y1, 19.9, 0, 0.22, 'liso', ROSA);
  const bordes = [[0, CX[0] + 0.56], [CX[1] - 0.56, CX[1] + 0.56], [CX[2] - 0.56, CX[2] + 0.56], [CX[3] - 0.56, W]];
  for (const b of bordes) caja(b[0], b[1], Y0, Y1, 0, 0.22, 'liso', ROSA);

  // ---------- curtain wall bays: 2 x 11 panes ----------
  const tonos = [0x56636c, 0x5d6b76, 0x65757f, 0x6f8190, 0x788c9d];
  for (let b = 0; b < 3; b++) {
    const a = bordes[b][1], c = bordes[b + 1][0], m = (a + c) / 2;
    for (let j = 0; j < NF; j++) {
      const y = Y0 + j * FILA;
      for (let i = 0; i < 2; i++) {
        let v = tonos[Math.min(4, Math.floor(j / 3) + ((i + j * 2 + b) % 3 === 0 ? 1 : 0))];
        if (b === 2 && j > 0 && j < 5) v = (i + j) % 2 ? 0x9aa8b2 : 0x8595a1;
        if (b === 2 && j === 0) v = i ? 0x7a3f50 : 0x54424c;
        ventana('frente', i ? m : a, i ? c : m, y, y + FILA, 0.2,
          { vidrio: v, marco: MARCO, grosor: 0.04, saliente: 0.05 });
      }
      // ventilation louvres in the central bay
      if (b === 1 && j % 2 === 1) {
        caja(a + 0.05, c - 0.05, y - 0.02, y + 0.17, 0.1, 0.2, 'metal', 0x8f8b80);
        for (let k = 0; k < 2; k++)
          pano('frente', a + 0.12, c - 0.12, y + 0.02 + k * 0.07, y + 0.055 + k * 0.07, 0.09, 'liso', OSC);
      }
    }
  }

  // ---------- fluted half columns ----------
  const arco = (cx, cz, r, t) => [cx - Math.cos(t) * r, cz - Math.sin(t) * r];
  const medio = (cx, cz, y0, y1, r0, r1, n, mat, col) => {
    for (let k = 0; k < n; k++) {
      const t0 = Math.PI * k / n, t1 = Math.PI * (k + 1) / n;
      const p = arco(cx, cz, r0, t0), q = arco(cx, cz, r0, t1);
      const s = arco(cx, cz, r1, t1), u = arco(cx, cz, r1, t0);
      cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [s[0], y1, s[1]], [u[0], y1, u[1]], mat, col);
    }
  };
  const tapa = (cx, cz, y, r, n, mat, col) => {
    for (let k = 0; k < n; k += 2) {
      const p = arco(cx, cz, r, Math.PI * k / n), q = arco(cx, cz, r, Math.PI * (k + 1) / n),
            s = arco(cx, cz, r, Math.PI * (k + 2) / n);
      cuad([cx, y, cz], [p[0], y, p[1]], [q[0], y, q[1]], [s[0], y, s[1]], mat, col);
    }
  };
  const CB = 4.35, CT = 19.75;
  for (const cx of CX) {
    const pts = [], N = 7, paso = Math.PI / N;
    for (let k = 0; k < N; k++) {
      const t = k * paso;
      pts.push(arco(cx, 0, 0.44, t));
      pts.push(arco(cx, 0, 0.55, t + paso * 0.2));
      pts.push(arco(cx, 0, 0.55, t + paso * 0.72));
      pts.push(arco(cx, 0, 0.44, t + paso * 0.9));
    }
    pts.push(arco(cx, 0, 0.44, Math.PI));
    for (let k = 0; k < pts.length - 1; k++) {
      const p = pts[k], q = pts[k + 1];
      const ranura = k % 4 === 3;
      cuad([p[0], CB, p[1]], [q[0], CB, q[1]], [q[0], CT, q[1]], [p[0], CT, p[1]],
        'concreto', ranura ? GRIS2 : GRIS);
    }
    tapa(cx, 0, CT, 0.55, 14, 'concreto', GRIS);
    // stepped conical base
    const rs = [0.56, 0.46, 0.35, 0.23, 0.12];
    for (let k = 0; k < rs.length; k++) {
      const yt = CB - k * 0.13;
      medio(cx, 0, yt - 0.13, yt, rs[k] - 0.03, rs[k], 12, 'concreto', k % 2 ? GRIS2 : GRIS);
      tapa(cx, 0, yt - 0.13, rs[k] - 0.03, 12, 'concreto', 0x6f6c65);
    }
    // cap and ball
    medio(cx, 0, CT, CT + 0.12, 0.4, 0.4, 12, 'concreto', GRIS2);
    tapa(cx, 0, CT + 0.12, 0.4, 12, 'concreto', GRIS);
    const R = 0.25, by = CT + 0.12 + R - 0.03, bz = -0.2, lat = 6, lon = 10;
    for (let i = 0; i < lat; i++) {
      const f0 = -1.5 + 3 * i / lat, f1 = -1.5 + 3 * (i + 1) / lat;
      for (let k = 0; k < lon; k++) {
        const g0 = 2 * Math.PI * k / lon, g1 = 2 * Math.PI * (k + 1) / lon;
        const P = (f, g) => [cx + R * Math.cos(f) * Math.cos(g), by + R * Math.sin(f), bz + R * Math.cos(f) * Math.sin(g)];
        cuad(P(f0, g0), P(f0, g1), P(f1, g1), P(f1, g0), 'concreto', 0x8f8c84);
      }
    }
  }

  // ---------- pediment ----------
  const AX = 6.05, AY = 21.9, EY = 20.0, ZG = 0.35;
  for (const x of [0, W]) {
    for (const z of [0, ZG])
      cuad([x, 19.6, z], [AX, 19.6, z], [AX, AY, z], [x, EY, z], 'liso', ROSA);
    cuad([x, 19.6, 0], [x, 19.6, ZG], [x, EY, ZG], [x, EY, 0], 'liso', ROSA);
    // coping
    const h = 0.14, zf = -0.08;
    cuad([x, EY - h, zf], [AX, AY - h, zf], [AX, AY + 0.03, zf], [x, EY + 0.03, zf], 'liso', ROSA2);
    cuad([x, EY + 0.03, zf], [AX, AY + 0.03, zf], [AX, AY + 0.03, ZG], [x, EY + 0.03, ZG], 'liso', ROSA2);
    cuad([x, EY - h, zf], [AX, AY - h, zf], [AX, AY - h, 0], [x, EY - h, 0], 'liso', ROSA2);
  }
  // round opening with ring and vertical slot
  const OY = 20.6, RO = 0.66, RI = 0.46, NS = 20;
  for (let k = 0; k < NS; k++) {
    const t0 = 2 * Math.PI * k / NS, t1 = 2 * Math.PI * (k + 1) / NS;
    const P = (r, t, z) => [AX + r * Math.cos(t), OY + r * Math.sin(t), z];
    cuad(P(RI, t0, -0.12), P(RO, t0, -0.12), P(RO, t1, -0.12), P(RI, t1, -0.12), 'liso', ROSA2);
    cuad(P(RO, t0, -0.12), P(RO, t0, 0), P(RO, t1, 0), P(RO, t1, -0.12), 'liso', ROSA2);
    cuad(P(RI, t0, -0.12), P(RI, t0, 0), P(RI, t1, 0), P(RI, t1, -0.12), 'liso', 0x9c6252);
    if (k % 2 === 0) {
      const t2 = 2 * Math.PI * (k + 2) / NS;
      cuad([AX, OY, -0.02], P(RI, t0, -0.02), P(RI, t1, -0.02), P(RI, t2, -0.02), 'vidrio', 0x5f82ad);
    }
  }
  caja(AX - 0.2, AX - 0.07, OY + 0.42, AY + 0.06, -0.14, 0.05, 'concreto', 0xb5a79c);
  caja(AX + 0.07, AX + 0.2, OY + 0.42, AY + 0.06, -0.14, 0.05, 'concreto', 0xb5a79c);
  pano('frente', AX - 0.07, AX + 0.07, OY + 0.42, AY, -0.1, 'liso', 0x4a4d55);

  // ---------- roof: parapets and penthouse ----------
  caja(XL, XL + 0.2, 19.55, 20.0, 0.3, ZB, 'liso', ROSA);
  caja(XR - 0.2, XR, 19.55, 20.0, 0.3, ZB, 'liso', ROSA);
  caja(XL, XR, 19.55, 20.0, ZB - 0.2, ZB, 'liso', ROSA);
  caja(6.8, 10.2, 19.55, 22.45, 1.8, 6.4, 'liso', ROSA2);
  caja(6.7, 10.3, 22.45, 22.6, 1.7, 6.5, 'concreto', 0xa39a90);
  ventana('fondo', 7.6, 8.6, 19.65, 21.7, 6.4, { vidrio: 0x4a4f52, marco: 0x77736b });
  caja(2.2, 4.4, 19.55, 20.7, 9.5, 11.5, 'metal', 0x9a9c9a);

  // ---------- recessed ground floor ----------
  const ZP = 1.0, PISO = 1.26;
  ventana('frente', 0.95, 4.85, PISO, 3.4, ZP, { vidrio: 0x4b443c, marco: 0x5b554c, nx: 3, ny: 1 });
  for (let i = 0; i < 3; i++)
    for (let k = 0; k < 5; k++)
      pano('frente', 1.06 + i * 1.3, 2.14 + i * 1.3, 1.42 + k * 0.17, 1.52 + k * 0.17, ZP - 0.035, 'liso', i === 2 ? 0x5c5043 : 0x8a6a42);
  ventana('frente', 5.2, 7.25, PISO, 3.4, ZP, { vidrio: 0x353433, marco: 0x4a4641, nx: 2, ny: 1 });
  ventana('frente', 7.55, 11.5, PISO, 3.4, ZP, { vidrio: 0x3f4442, marco: 0x55524b, nx: 3, ny: 1 });
  for (const p of [[0.6, 0.95], [4.85, 5.2], [7.25, 7.55]])
    caja(p[0], p[1], 0, PB, 0.55, 1.02, 'concreto', 0xb0a89b);
  caja(0, W, 3.4, PB, 0.85, 1.02, 'liso', 0xb98a7a);
  pano('frente', 4.92, 5.13, 3.0, 3.2, 0.54, 'liso', BLANCO);

  // white end pier with slanted inner edge
  caja(11.62, W, 0, PB, 0.05, 1.02, 'liso', BLANCO);
  cuad([11.62, 0, 0.05], [11.62, 0, 1.0], [11.4, PB, 1.0], [11.4, PB, 0.05], 'liso', BLANCO);
  cuad([11.62, 0, 0.05], [11.62, PB, 0.05], [11.4, PB, 0.05], [11.62, 0.02, 0.05], 'liso', BLANCO);

  // brick base with white louvre
  caja(8.7, 11.63, 0, 1.18, 0.6, 1.02, 'ladrillo', LAD);
  caja(8.7, 11.63, 1.18, 1.28, 0.52, 1.02, 'concreto', 0xb5a394);
  caja(9.3, 11.4, 0.3, 0.95, 0.55, 0.62, 'metal', BLANCO);
  for (let k = 0; k < 6; k++)
    for (let i = 0; i < 2; i++)
      pano('frente', 9.36 + i * 1.02, 10.32 + i * 1.02, 0.36 + k * 0.095, 0.4 + k * 0.095, 0.54, 'liso', 0x85837e);

  // concrete walls flanking the stairs
  caja(7.65, 8.7, 0, 1.3, -0.35, 1.02, 'concreto', 0xb0a696);
  caja(0.1, 0.95, 0, 1.3, -0.5, 1.02, 'concreto', 0xb0a696);

  // ---------- brick stairs ----------
  const H = 0.178, HU = 0xb08c7a, CO = 0x9c5e4e;
  caja(0.95, 7.65, 0, 1.246, 0.5, 1.02, 'ladrillo', CO);
  techo(0.95, 7.65, 0.5, 1.0, 1.252, 'concreto', HU);
  for (let i = 0; i < 7; i++) {
    const y0 = i * H, y1 = y0 + H;
    // straight flight on the left
    const zf = -1.2 + i * 0.25;
    caja(0.95, 4.0, y0, y1 - 0.006, zf, 0.6, 'ladrillo', CO);
    techo(0.95, 4.0, zf, zf + 0.27, y1 - 0.004, 'concreto', HU);
    // curved flight in front of the entrance
    const a = 3.3 - i * 0.27, b = 2.45 - i * 0.28, n = 20, cx = 5.05, cz = 1.0;
    const P = (k, y) => {
      const t = Math.PI * k / n;
      return [cx - a * Math.cos(t), y, cz - b * Math.sin(t)];
    };
    for (let k = 0; k < n; k++) {
      cuad(P(k, y0), P(k + 1, y0), P(k + 1, y1 - 0.05), P(k, y1 - 0.05), 'ladrillo', CO);
      cuad(P(k, y1 - 0.05), P(k + 1, y1 - 0.05), P(k + 1, y1), P(k, y1), 'concreto', 0xc0a08e);
      if (k % 2 === 0) cuad([cx, y1, cz], P(k, y1), P(k + 1, y1), P(k + 2, y1), 'concreto', HU);
    }
  }

  // ---------- sign and crest ----------
  aviso('frente', 4.95, 6.6, 4.02, 4.24, -0.012, 'UNIVERSIDAD', { fondo: ROSA, tinta: 0xf4efe8 });
  aviso('frente', 4.8, 6.95, 3.76, 4.0, -0.012, 'SERGIO ARBOLEDA', { fondo: ROSA, tinta: 0xf4efe8 });
  caja(5.6, 5.65, 4.34, 4.62, -0.03, 0.01, 'liso', BLANCO);
  caja(5.9, 5.95, 4.34, 4.62, -0.03, 0.01, 'liso', BLANCO);
  caja(5.75, 5.8, 4.27, 4.66, -0.03, 0.01, 'liso', BLANCO);
  caja(5.6, 5.95, 4.46, 4.5, -0.03, 0.01, 'liso', BLANCO);
  caja(5.65, 5.9, 4.29, 4.34, -0.03, 0.01, 'liso', BLANCO);

  // ---------- side party walls: floor joints ----------
  for (let f = 0; f < 6; f++) {
    const y = PB + 0.05 + f * 2.65;
    pano('der', 0.25, ZB, y, y + 0.07, XR + 0.015, 'liso', 0xa86a58);
    pano('izq', 0.25, ZB, y, y + 0.07, XL - 0.015, 'liso', 0xa86a58);
  }

  // ---------- back ----------
  for (let f = 0; f < 6; f++) {
    const y = 4.6 + f * 2.6;
    for (let i = 0; i < 3; i++) {
      const a = 1.1 + i * 3.5;
      ventana('fondo', a, a + 2.9, y, y + 1.45, ZB, { vidrio: 0x5d6b76, marco: MARCO, nx: 3 });
    }
    caja(XL, XR, y - 0.95, y - 0.8, ZB - 0.02, ZB + 0.06, 'concreto', GRIS);
  }
  ventana('fondo', 1.1, 4.0, 1.1, 2.7, ZB, { vidrio: 0x4d5558, marco: MARCO, nx: 3 });
  ventana('fondo', 8.1, 11.0, 1.1, 2.7, ZB, { vidrio: 0x4d5558, marco: MARCO, nx: 3 });
  ventana('fondo', 5.2, 6.9, 0.05, 2.5, ZB, { vidrio: 0x3c4042, marco: 0x5b554c, nx: 2 });
}
