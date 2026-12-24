export const medidas = { ancho: 20.0, fondo: 22.5, alto: 5.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb9b1a6, BLANCO = 0xe6e5e1, CREMA = 0xd3cdb8, REMATE = 0x77716a;
  const PUERTA = 0xe4e2dd, REJA = 0xdedcd5, TECHO = 0xe9ebec, ZOCALO = 0x6d6860;
  const VID = 0x66717a, MARCO = 0xd6d3ca, CESPED = 0x87994a;

  // ---------- Front-left garage volume ----------
  caja(0, 9.1, 0, 2.5, 0.2, 5.2, 'concreto', MURO);
  caja(0, 0.6, 0, 2.5, 0, 0.2, 'concreto', MURO);
  caja(6.8, 9.1, 0, 2.5, 0, 0.2, 'concreto', MURO);
  caja(0.6, 6.8, 2.2, 2.5, 0, 0.2, 'concreto', MURO);
  caja(0, 9.1, 2.5, 2.68, -0.06, 5.2, 'concreto', REMATE);
  techo(0.15, 8.95, 0.15, 5.0, 2.7, 'concreto', 0xa9a69f);

  // Double garage gate: vertical slats above solid lower panels
  for (let h = 0; h < 2; h++) {
    const a = 0.64 + h * 3.08, b = a + 3.04;
    caja(a, b, 0.04, 2.18, 0.12, 0.2, 'metal', 0xcfcdc8);
    caja(a, a + 0.09, 0.04, 2.18, 0.07, 0.12, 'metal', PUERTA);
    caja(b - 0.09, b, 0.04, 2.18, 0.07, 0.12, 'metal', PUERTA);
    caja(a, b, 2.09, 2.18, 0.07, 0.12, 'metal', PUERTA);
    caja(a, b, 0.55, 0.63, 0.07, 0.12, 'metal', PUERTA);
    caja(a, b, 0.04, 0.12, 0.07, 0.12, 'metal', PUERTA);
    for (let i = 0; i < 17; i++) {
      const x = a + 0.13 + i * 0.166;
      caja(x, x + 0.115, 0.63, 2.09, 0.09, 0.12, 'metal', PUERTA);
    }
    for (let i = 0; i < 4; i++) {
      const x = a + 0.13 + i * 0.705;
      caja(x, x + 0.65, 0.16, 0.51, 0.09, 0.12, 'metal', PUERTA);
    }
  }
  caja(3.58, 3.62, 0.95, 1.15, 0.03, 0.09, 'metal', 0x55534f);

  // ---------- Street wall, set back on the right ----------
  const zf = 3.36, zb = 3.6;
  caja(9.1, 9.6, 0, 2.5, zf, zb, 'concreto', BLANCO);
  caja(9.6, 10.75, 2.2, 2.5, zf, zb, 'concreto', MURO);
  caja(10.75, 13.1, 0, 2.5, zf, zb, 'concreto', MURO);
  caja(15.75, 17.1, 0, 2.5, zf, zb, 'concreto', MURO);
  caja(19.75, 20, 0, 2.5, zf, zb, 'concreto', MURO);
  caja(9.1, 20, 2.5, 2.72, zf - 0.04, zb + 0.06, 'concreto', REMATE);
  // Weathered base
  pano('frente', 10.75, 20, 0, 0.32, zf - 0.012, 'concreto', ZOCALO);

  // White pedestrian door
  caja(9.6, 10.75, 0, 2.2, zf + 0.1, zb, 'metal', 0xcfcdc8);
  for (let i = 0; i < 6; i++) {
    const x = 9.65 + i * 0.178;
    caja(x, x + 0.145, 0.05, 2.15, zf + 0.06, zf + 0.1, 'metal', PUERTA);
  }
  caja(10.58, 10.63, 0.95, 1.15, zf + 0.01, zf + 0.06, 'metal', 0x4c4a47);
  caja(10.57, 10.64, 1.5, 1.57, zf + 0.03, zf + 0.06, 'metal', 0x4c4a47);

  // Name plate
  caja(11.15, 11.75, 1.62, 1.8, zf - 0.03, zf, 'concreto', 0xa89f94);
  aviso('frente', 11.17, 11.73, 1.64, 1.78, zf - 0.035, 'CARTAZ', {fondo: 0xb3aa9f, tinta: 0x4a3f39});

  // Two openings with white wrought-iron grilles
  const vanos = [[13.1, 15.75], [17.1, 19.75]];
  for (const [a, b] of vanos) {
    caja(a, b, 0, 0.78, zf, zb, 'concreto', MURO);
    caja(a - 0.04, b + 0.04, 0.78, 0.9, zf - 0.07, zb + 0.03, 'concreto', 0x918b81);
    const z0 = zf + 0.1, z1 = z0 + 0.025;
    for (const y of [0.98, 1.72]) caja(a, b, y, y + 0.03, z0, z1, 'metal', REJA);
    const n = 14, d = (b - a) / n;
    for (let i = 1; i < n; i++) {
      const x = a + i * d;
      caja(x - 0.011, x + 0.011, 0.9, 2.5, z0, z1, 'metal', REJA);
    }
    // Hoops near the top
    for (let i = 0; i < n; i += 2) {
      const cx = a + (i + 1) * d, r = d;
      for (let s = 0; s < 6; s++) {
        const t0 = Math.PI * s / 6, t1 = Math.PI * (s + 1) / 6, q = r - 0.025;
        cuad([cx + r * Math.cos(t0), 2.1 + r * Math.sin(t0), z0],
             [cx + r * Math.cos(t1), 2.1 + r * Math.sin(t1), z0],
             [cx + q * Math.cos(t1), 2.1 + q * Math.sin(t1), z0],
             [cx + q * Math.cos(t0), 2.1 + q * Math.sin(t0), z0], 'metal', REJA);
      }
    }
  }

  // ---------- Front garden and boundary wall ----------
  caja(9.1, 19.8, 0, 0.1, zb, 8.9, 'liso', CESPED);
  caja(9.7, 12.6, 0.1, 0.14, zb, 8.9, 'ladrillo', 0x96563f);
  caja(19.8, 20, 0, 2.6, zb, 8.9, 'concreto', 0xc9c6bf);

  // ---------- Single-storey house ----------
  const zc = 8.9;
  caja(0, 9.1, 0, 3.15, 5.2, 20.65, 'liso', BLANCO);
  caja(9.1, 20, 0, 3.15, zc, 19.75, 'liso', BLANCO);
  caja(7.65, 12.35, 0, 3.15, 19.75, 22.3, 'liso', BLANCO);
  // Deep cream fascia / flat eaves
  caja(0, 9.4, 3.15, 3.62, 4.9, 20.68, 'concreto', CREMA);
  caja(9.4, 20, 3.15, 3.62, zc - 0.55, 19.78, 'concreto', CREMA);
  caja(7.65, 12.35, 3.15, 3.62, 19.78, 22.35, 'concreto', CREMA);
  caja(0, 9.45, 3.62, 3.7, 4.85, 20.69, 'liso', TECHO);
  caja(9.45, 20, 3.62, 3.7, zc - 0.6, 19.79, 'liso', TECHO);
  caja(7.62, 12.38, 3.62, 3.7, 19.79, 22.38, 'liso', TECHO);
  // Dark plinth facing the garden
  caja(12.6, 19.8, 0.1, 0.42, zc - 0.05, zc, 'concreto', 0x57534c);

  // Garden windows
  ventana('frente', 13.6, 15.0, 1.6, 3.05, zc, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 15.9, 17.1, 1.6, 3.05, zc, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 17.8, 19.5, 1.6, 3.05, zc, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  // Entrance: timber door, glazed sidelight and white post
  caja(10.0, 11.0, 0.14, 2.6, zc - 0.06, zc, 'liso', 0x6b432b);
  caja(10.85, 10.9, 1.05, 1.4, zc - 0.11, zc - 0.06, 'metal', 0xb9b3a4);
  ventana('frente', 11.1, 12.5, 0.2, 3.0, zc, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(12.75, 12.93, 0.1, 3.15, zc - 0.45, zc - 0.27, 'liso', BLANCO);
  // Wing window looking onto the garden
  ventana('der', 5.7, 8.1, 0.7, 2.95, 9.1, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // Rear openings
  ventana('fondo', 1.0, 3.2, 1.0, 2.8, 20.65, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.04});
  ventana('fondo', 4.4, 6.6, 1.0, 2.8, 20.65, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.04});
  ventana('fondo', 8.5, 11.5, 0.2, 2.8, 22.3, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('fondo', 13.3, 15.5, 1.0, 2.8, 19.75, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.04});
  ventana('fondo', 16.8, 19.0, 1.0, 2.8, 19.75, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.04});

  // ---------- Low-pitched white roof ----------
  const y0 = 3.7, y1 = 4.4, za = 9.2, zr = 13.2, zs = 13.7, zt = 19.4, xa = 0.2, xb = 19.8;
  cuad([xa, y0, za], [xb, y0, za], [xb, y1, zr], [xa, y1, zr], 'liso', TECHO);
  techo(xa, xb, zr, zs, y1, 'liso', TECHO);
  cuad([xa, y1, zs], [xb, y1, zs], [xb, y0, zt], [xa, y0, zt], 'liso', 0xdfe1e2);
  for (const x of [xa, xb])
    cuad([x, y0, za], [x, y1, zr], [x, y1, zs], [x, y0, zt], 'liso', BLANCO);
  // Sheet seams
  const yt = z => y0 + (y1 - y0) * (z - za) / (zr - za);
  for (let x = 1.4; x < 19.5; x += 1.4)
    cuad([x, yt(za) + 0.012, za], [x + 0.04, yt(za) + 0.012, za],
         [x + 0.04, y1 + 0.012, zr], [x, y1 + 0.012, zr], 'liso', 0xc3c7c9);
  // Skylights following the slope
  for (const [a, b] of [[2.0, 3.9], [5.0, 6.9], [11.0, 12.6], [17.7, 19.2]]) {
    const s0 = 10.0, s1 = 12.2;
    cuad([a - 0.1, yt(s0 - 0.1) + 0.025, s0 - 0.1], [b + 0.1, yt(s0 - 0.1) + 0.025, s0 - 0.1],
         [b + 0.1, yt(s1 + 0.1) + 0.025, s1 + 0.1], [a - 0.1, yt(s1 + 0.1) + 0.025, s1 + 0.1], 'metal', 0x8d9294);
    const m = (a + b) / 2;
    for (const [p, q] of [[a, m - 0.03], [m + 0.03, b]])
      cuad([p, yt(s0) + 0.05, s0], [q, yt(s0) + 0.05, s0],
           [q, yt(s1) + 0.05, s1], [p, yt(s1) + 0.05, s1], 'vidrio', 0x8797a0);
  }
  // Glazed skylight strip over the front of the left wing
  caja(1.0, 7.4, 3.7, 3.82, 5.7, 8.2, 'metal', 0x9a9fa1);
  rejilla(1.05, 7.35, 5.75, 8.15, 6, 1, (a, b, c, d) => {
    techo(a + 0.04, b - 0.04, c + 0.04, d - 0.04, 3.835, 'vidrio', 0x8797a0);
  });

  // White chimney with its sloping shoulder
  caja(15.9, 16.7, 3.7, 5.0, 12.0, 12.7, 'liso', BLANCO);
  caja(15.86, 16.74, 5.0, 5.1, 11.96, 12.74, 'concreto', 0xcfcdc7);
  for (const z of [12.0, 12.7])
    cuad([14.6, 3.7, z], [15.9, 3.7, z], [15.9, 4.95, z], [14.6, 4.3, z], 'liso', BLANCO);
  cuad([14.6, 4.3, 12.0], [15.9, 4.95, 12.0], [15.9, 4.95, 12.7], [14.6, 4.3, 12.7], 'liso', TECHO);
  cuad([14.6, 3.7, 12.0], [14.6, 4.3, 12.0], [14.6, 4.3, 12.7], [14.6, 3.7, 12.7], 'liso', BLANCO);
}
