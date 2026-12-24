export const medidas = { ancho: 15, fondo: 22.1, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xc9c0a6, PANEL = 0xd0c7ae, OLIVA = 0x8b8a60, ZOCALO = 0x9a927e;
  const VIDRIO = 0x5f6e78, MARCO = 0xd9d9d2, NEGRO = 0x1d2023, GRIS = 0x8f8d86, TUBO = 0xa9adb0;
  const H = 2.65, N = 4, TOP = 10.65, ROOF = 11.05;
  const X0 = 0.7, X1 = 14.3, Z0 = 1.5, Z1 = 20.6;

  // Main massing and projecting stair cores
  caja(X0, X1, 0, TOP, Z0, Z1, 'concreto', MURO);
  caja(3.8, 8.1, 0, TOP, 0.35, Z0, 'concreto', PANEL);
  caja(3.8, 8.1, 0, TOP, Z1, 21.65, 'concreto', PANEL);

  // Projecting blind panels on the long sides
  const paneles = [[3.0, 5.3], [7.1, 9.4], [15.05, 17.4]];
  for (const [a, b] of paneles) {
    caja(X1, 14.6, 0, TOP, a, b, 'concreto', PANEL);
    caja(0.4, X0, 0, TOP, a, b, 'concreto', PANEL);
  }

  // Olive bands at each slab
  for (let k = 1; k < N; k++) {
    const y0 = k * H - 0.15, y1 = k * H + 0.13;
    caja(X0 - 0.05, X1 + 0.05, y0, y1, Z0 - 0.05, Z1 + 0.05, 'liso', OLIVA);
    caja(3.75, 8.15, y0, y1, 0.3, Z0, 'liso', OLIVA);
    caja(3.75, 8.15, y0, y1, Z1, 21.7, 'liso', OLIVA);
    for (const [a, b] of paneles) {
      caja(X1, 14.65, y0, y1, a - 0.05, b + 0.05, 'liso', OLIVA);
      caja(0.35, X0, y0, y1, a - 0.05, b + 0.05, 'liso', OLIVA);
    }
  }

  // Plinth
  caja(X0 - 0.04, X1 + 0.04, 0, 0.3, Z0 - 0.04, Z1 + 0.04, 'concreto', ZOCALO);
  for (const [a, b] of paneles) {
    caja(X1, 14.64, 0, 0.3, a - 0.04, b + 0.04, 'concreto', ZOCALO);
    caja(0.36, X0, 0, 0.3, a - 0.04, b + 0.04, 'concreto', ZOCALO);
  }

  // Windows on the long sides: [z0, z1, divisions, sill height]
  const lados = [
    [1.75, 2.85, 2, 0.95],
    [5.5, 6.85, 2, 0.95],
    [9.65, 11.4, 3, 0.95],
    [12.3, 14.85, 4, 0.95],
    [17.65, 18.3, 1, 0.95],
    [19.65, 20.3, 1, 0.95]
  ];
  for (let k = 0; k < N; k++) {
    const b = k * H, y1 = b + 2.45;
    for (const [a0, a1, nx, s] of lados) {
      const o = { vidrio: VIDRIO, marco: MARCO, nx: nx, ny: 1, grosor: 0.06 };
      ventana('der', a0, a1, b + s, y1, X1, o);
      ventana('izq', a0, a1, b + s, y1, X0, o);
      caja(X1, X1 + 0.12, b + s - 0.1, b + s, a0 - 0.05, a1 + 0.05, 'concreto', PANEL);
      caja(X0 - 0.12, X0, b + s - 0.1, b + s, a0 - 0.05, a1 + 0.05, 'concreto', PANEL);
    }
    // Front and back
    for (const [a0, a1, nx] of [[1.2, 3.1, 3], [8.9, 10.9, 3], [12.1, 13.7, 2]]) {
      const o = { vidrio: VIDRIO, marco: MARCO, nx: nx, ny: 1, grosor: 0.06 };
      ventana('frente', a0, a1, b + 0.95, y1, Z0, o);
      ventana('fondo', a0, a1, b + 0.95, y1, Z1, o);
      caja(a0 - 0.05, a1 + 0.05, b + 0.85, b + 0.95, Z0 - 0.12, Z0, 'concreto', PANEL);
      caja(a0 - 0.05, a1 + 0.05, b + 0.85, b + 0.95, Z1, Z1 + 0.12, 'concreto', PANEL);
    }
    // Stair cores
    if (k > 0) {
      const o = { vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 2, grosor: 0.06 };
      ventana('frente', 4.95, 6.95, b + 0.75, y1, 0.35, o);
      ventana('fondo', 4.95, 6.95, b + 0.95, y1, 21.65, o);
    }
  }

  // Entrances
  ventana('frente', 5.0, 6.9, 0.05, 2.2, 0.35, { vidrio: 0x3f4a50, marco: 0x6d7068, nx: 2, ny: 1 });
  caja(4.7, 7.2, 2.27, 2.4, 0.02, 0.35, 'concreto', OLIVA);
  ventana('fondo', 5.3, 6.6, 0.05, 2.2, 21.65, { vidrio: 0x3f4a50, marco: 0x6d7068, nx: 2, ny: 1 });

  // Overhanging flat roof with olive fascia
  caja(0.05, 14.95, TOP, ROOF, 1.12, 20.98, 'liso', OLIVA);
  caja(3.55, 8.38, TOP, ROOF, 0.03, 1.12, 'liso', OLIVA);
  caja(3.55, 8.38, TOP, ROOF, 20.98, 21.95, 'liso', OLIVA);
  techo(0.2, 14.8, 1.3, 20.8, ROOF + 0.02, 'concreto', GRIS);
  techo(3.7, 8.25, 0.18, 1.3, ROOF + 0.02, 'concreto', GRIS);
  techo(3.7, 8.25, 20.8, 21.8, ROOF + 0.02, 'concreto', GRIS);

  // Black water tanks
  function tanque(cx, cz, y0, y1, r) {
    const n = 10, r2 = r * 0.86;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + r2 * ca, y0, cz + r2 * sa], [cx + r2 * cb, y0, cz + r2 * sb],
           [cx + r * cb, y1, cz + r * sb], [cx + r * ca, y1, cz + r * sa], 'liso', NEGRO);
      cuad([cx + r * ca, y1, cz + r * sa], [cx + r * cb, y1, cz + r * sb],
           [cx + 0.2 * cb, y1 + 0.16, cz + 0.2 * sb], [cx + 0.2 * ca, y1 + 0.16, cz + 0.2 * sa], 'liso', 0x292d30);
    }
    caja(cx - 0.2, cx + 0.2, y1 - 0.02, y1 + 0.2, cz - 0.2, cz + 0.2, 'liso', NEGRO);
  }
  function grupo(z0, cant, base) {
    const z1 = z0 + cant * 1.15 + 0.1, yb = ROOF + base;
    caja(8.6, 11.2, ROOF, yb, z0, z1, 'concreto', 0x77756d);
    for (let i = 0; i < cant; i++) {
      tanque(9.25, z0 + 0.62 + i * 1.15, yb, yb + 1.15, 0.53);
      tanque(10.5, z0 + 0.62 + i * 1.15, yb, yb + 1.15, 0.53);
    }
    return z1;
  }
  const fin1 = grupo(4.6, 4, 0.8);
  grupo(13.2, 4, 0.35);

  // Tubular frame around the taller tank group
  for (let i = 0; i <= 4; i++) {
    const z = 4.6 + i * (fin1 - 4.65) / 4;
    caja(11.3, 11.35, ROOF, ROOF + 2.25, z, z + 0.05, 'metal', TUBO);
    caja(8.6, 11.35, ROOF + 2.2, ROOF + 2.25, z, z + 0.05, 'metal', TUBO);
    caja(8.55, 8.6, ROOF, ROOF + 2.25, z, z + 0.05, 'metal', TUBO);
  }
  caja(11.3, 11.35, ROOF + 2.2, ROOF + 2.25, 4.6, fin1, 'metal', TUBO);
  caja(11.3, 11.35, ROOF + 1.2, ROOF + 1.25, 4.6, fin1, 'metal', TUBO);

  // TV antenna
  const az = 9.6, ax = 10.4;
  caja(ax - 0.03, ax + 0.03, ROOF, 14.18, az - 0.03, az + 0.03, 'metal', TUBO);
  for (let i = 0; i < 4; i++) {
    const y = 12.9 + i * 0.36, w = 0.6 - i * 0.08;
    caja(ax - 0.02, ax + 0.02, y, y + 0.04, az - w, az + w, 'metal', TUBO);
  }

  // Satellite dish on its post
  const dx = 11.6, dy = ROOF + 0.95, dz = 10.3;
  caja(dx - 0.05, dx + 0.03, ROOF, dy + 0.05, dz - 0.04, dz + 0.04, 'metal', 0x55595c);
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5, r = 0.48;
    cuad([dx, dy, dz], [dx + 0.14, dy + r * Math.sin(a), dz + r * Math.cos(a)],
         [dx + 0.14, dy + r * Math.sin((a + b) / 2), dz + r * Math.cos((a + b) / 2)],
         [dx + 0.14, dy + r * Math.sin(b), dz + r * Math.cos(b)], 'liso', 0x3a3f43);
  }
}
