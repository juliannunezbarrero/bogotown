export const medidas = { ancho: 50.3, fondo: 88.7, alto: 14.5 };

export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9694b, LAD2 = 0x9c5f44, MARCO = 0x5b5038, REPISA = 0x5e5148;
  const OSC = 0x5f6d76, CLARO = 0xc2c8c6, CUB = 0x77716a, TEJA = 0x9a5540, NEGRO = 0x24262a;
  const PISO = 2.65, H = 11.3, YR = 10.9;

  // Lot outline, ordered left to right as seen from outside
  const V0 = [[8.8,12.6],[14,4],[39.7,0],[49.9,15.7],[20.5,15.1],[38,50.9],[41.8,76.7],
              [36.9,85],[10.9,88.7],[0.6,73.9],[30,74.2],[20.5,58.4],[19.3,38.2],[12.3,37.9]];
  const N = V0.length;
  const normal = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz);
    return [dz / l, -dx / l];
  };
  // Small inset so sills and trims stay inside the lot
  const V = V0.map((v, i) => {
    const n1 = normal(V0[(i + N - 1) % N], v), n2 = normal(v, V0[(i + 1) % N]);
    const k = 0.2 / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
    return [v[0] - k * (n1[0] + n2[0]), v[1] - k * (n1[1] + n2[1])];
  });

  // Oblique wall: u along it, d outwards, y up
  function muro(i){
    const a = V[i], b = V[(i + 1) % N], n = normal(a, b);
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
    return { L, p: (u, d, y) => [a[0] + t[0] * u + n[0] * d, y, a[1] + t[1] * u + n[1] * d] };
  }
  const plano = (w, u0, u1, y0, y1, d, m, c) =>
    cuad(w.p(u0, d, y0), w.p(u1, d, y0), w.p(u1, d, y1), w.p(u0, d, y1), m, c);
  const lado = (w, u, d0, d1, y0, y1, m, c) =>
    cuad(w.p(u, d0, y0), w.p(u, d1, y0), w.p(u, d1, y1), w.p(u, d0, y1), m, c);
  const horiz = (w, u0, u1, d0, d1, y, m, c) =>
    cuad(w.p(u0, d0, y), w.p(u1, d0, y), w.p(u1, d1, y), w.p(u0, d1, y), m, c);

  // Oblique box between depths d0 (inner) and d1 (outer)
  function bloque(w, u0, u1, y0, y1, d0, d1, m, c){
    plano(w, u0, u1, y0, y1, d1, m, c);
    plano(w, u0, u1, y0, y1, d0, m, c);
    lado(w, u0, d0, d1, y0, y1, m, c);
    lado(w, u1, d0, d1, y0, y1, m, c);
    horiz(w, u0, u1, d0, d1, y1, m, c);
    horiz(w, u0, u1, d0, d1, y0, m, c);
  }

  function hueco(w, u0, u1, y0, y1, s, nx, seed){
    const g = 0.07, d = -s;
    plano(w, u0, u1, y0, y1, d + 0.04, 'metal', MARCO);
    const pw = (u1 - u0 - g) / nx;
    for (let k = 0; k < nx; k++){
      const claro = ((seed * 7 + k * 3) % 5) < 2;
      plano(w, u0 + g + k * pw, u0 + (k + 1) * pw, y0 + g, y1 - g, d + 0.07, 'vidrio', claro ? CLARO : OSC);
    }
    // Projecting sill
    plano(w, u0 - 0.06, u1 + 0.06, y0 - 0.12, y0, d + 0.13, 'concreto', REPISA);
    horiz(w, u0 - 0.06, u1 + 0.06, d, d + 0.13, y0 > 2 ? y0 - 0.12 : y0, 'concreto', REPISA);
  }

  // Facade types: segments [u0, u1, setback], windows [u0, u1, setback, panes, strip?]
  const LARGA = { base: 26,
    segs: [[0,4.7,0],[4.7,9.7,0.6],[9.7,16.2,1.0],[16.2,21.2,0.6],[21.2,26,0]],
    vent: [[0.1,4.4,0,4,0],[5.4,8.7,0.6,4,1],[10.5,12.6,1.0,2,0],[13.3,15.4,1.0,2,0],
           [17.4,20.7,0.6,4,1],[21.5,25.9,0,4,0]], tubo: [9.85, 1.0] };
  const LATERAL = { base: 18.7,
    segs: [[0,5,0],[5,9.5,1.0],[9.5,18.7,0]],
    vent: [[0.1,1.1,0,1,0],[2.6,4.9,0,2,0],[5.5,7.4,1.0,2,0],[8.2,8.8,1.0,1,0],
           [10.8,13.6,0,2,0],[14.5,15.7,0,1,0]] };
  const CORTA = { base: 10,
    segs: [[0,10,0]],
    vent: [[0.5,1.0,0,1,0],[1.9,4.3,0,2,0],[7.2,9.9,0,3,0]] };

  function fachada(i, tipo, rep, omitir){
    const w = muro(i), f = w.L / (tipo.base * rep), pts = [];
    let prev = 0;
    for (let r = 0; r < rep; r++){
      const o = r * tipo.base;
      tipo.segs.forEach(([a, b, s]) => {
        const u0 = (o + a) * f, u1 = (o + b) * f;
        if (Math.abs(prev - s) > 0.01) lado(w, u0, -prev, -s, 0, H, 'ladrillo', LAD2);
        plano(w, u0, u1, 0, H, -s, 'ladrillo', LAD);
        plano(w, u0, u1, H - 0.14, H, -s + 0.04, 'concreto', REPISA);
        pts.push(w.p(u0, -s, YR), w.p(u1, -s, YR));
        prev = s;
      });
      for (let j = 0; j < 4; j++){
        tipo.vent.forEach(([a, b, s, nx, tira], k) => {
          if (omitir && omitir(j, k)) return;
          const y = j * PISO;
          hueco(w, (o + a) * f, (o + b) * f, y + (tira ? 1.6 : 0.95), y + 2.42, s, nx, i + j * 2 + k * 3 + r);
        });
      }
      if (tipo.tubo){
        const u = (o + tipo.tubo[0]) * f, d = -tipo.tubo[1];
        plano(w, u, u + 0.14, 0, H, d + 0.13, 'metal', 0x8a7350);
        lado(w, u + 0.14, d, d + 0.13, 0, H, 'metal', 0x8a7350);
      }
    }
    return pts;
  }

  // Roof: fan from an interior point following the stepped walls
  function cubierta(c, pts){
    const o = [c[0], YR, c[1]];
    for (let i = 0; i < pts.length; i++){
      const a = pts[i], b = pts[(i + 1) % pts.length];
      if (Math.hypot(a[0] - b[0], a[2] - b[2]) < 0.05) continue;
      cuad(o, a, [(a[0] + b[0]) / 2, YR, (a[2] + b[2]) / 2], b, 'concreto', CUB);
    }
  }

  // Volumes
  const f0 = fachada(0, CORTA, 1);
  const f1 = fachada(1, LARGA, 1);
  const f2 = fachada(2, LATERAL, 1, (j, k) => j === 0 && k >= 1 && k <= 3);
  const f3 = fachada(3, LARGA, 1);
  const f4 = fachada(4, LARGA, 2);
  const f5 = fachada(5, LARGA, 1);
  const f6 = fachada(6, CORTA, 1);
  const f7 = fachada(7, LARGA, 1);
  const f8 = fachada(8, LATERAL, 1);
  const f9 = fachada(9, LARGA, 1);
  const f10 = fachada(10, LATERAL, 1);
  const f11 = fachada(11, LARGA, 1);
  const f12 = fachada(12, CORTA, 1);
  const f13 = fachada(13, LARGA, 1, (j, k) => j === 0 && (k === 2 || k === 3));

  cubierta([28, 9], [].concat(f0, f1, f2, f3));
  cubierta([22, 36], [].concat(f4, f11, f12, f13));
  cubierta([35, 76], [].concat(f5, f6, f7, f8, f9, f10));

  // Set-back attics with clerestory windows and tiled roofs sloping to the rear
  function atico(i, u0, u1, d1, d0, alto){
    const w = muro(i), yb = alto - 0.9;
    plano(w, u0, u1, YR, alto, d1, 'ladrillo', LAD);
    plano(w, u0, u1, YR, yb, d0, 'ladrillo', LAD2);
    [u0, u1].forEach(u =>
      cuad(w.p(u, d0, YR), w.p(u, d1, YR), w.p(u, d1, alto), w.p(u, d0, yb), 'ladrillo', LAD2));
    cuad(w.p(u0, d1, alto), w.p(u1, d1, alto), w.p(u1, d0, yb), w.p(u0, d0, yb), 'ladrillo', TEJA);
    plano(w, u0, u1, alto - 0.14, alto, d1 + 0.05, 'concreto', REPISA);
    hueco(w, u0 + 0.7, u1 - 0.7, H + 0.4, alto - 0.3, -d1, 6, i);
  }
  atico(1, 15.8, 25.0, -1.6, -7, 13.1);
  atico(13, 1.0, 9.0, -1.6, -6, 13.0);
  atico(4, 3, 11, -1.6, -6, 13.0);
  atico(4, 24, 33, -1.6, -6, 13.0);
  atico(5, 14, 23, -1.6, -6, 13.0);
  atico(7, 14, 23, -1.6, -6, 13.0);

  // Sloping gable over the left chamfer
  {
    const w = muro(0), L = w.L, D = -6.5, yA = 13.1, yB = H + 0.1;
    [0, D].forEach(d =>
      cuad(w.p(0, d, YR), w.p(L, d, YR), w.p(L, d, yB), w.p(0, d, yA), 'ladrillo', LAD));
    cuad(w.p(0, 0, yA), w.p(L, 0, yB), w.p(L, D, yB), w.p(0, D, yA), 'ladrillo', TEJA);
    lado(w, 0, D, 0, YR, yA, 'ladrillo', LAD);
    lado(w, L, D, 0, YR, yB, 'ladrillo', LAD);
    lado(w, -0.04, D + 0.6, -0.8, H + 0.5, yA - 0.35, 'vidrio', OSC);
    cuad(w.p(0, 0.04, yA - 0.14), w.p(L, 0.04, yB - 0.14), w.p(L, 0.04, yB), w.p(0, 0.04, yA), 'concreto', REPISA);
  }

  // Brick chimneys
  [[0,0.3,14.4],[0,5.4,14.3],[1,3.4,13.4],[1,21.6,14.4],[13,3.2,14.0],
   [4,12,13.8],[4,34,13.8],[5,12,13.8],[7,12,13.8],[9,12,13.8]].forEach(([i, u, y]) => {
    const w = muro(i), d = i === 0 ? -0.1 : -1.2;
    bloque(w, u, u + 0.95, YR, y, d - 0.75, d, 'ladrillo', LAD2);
  });

  // Right side: one-storey brick entrance block with dark gate
  {
    const w = muro(2), f = w.L / 18.7;
    const a = 2.3 * f, m = 5 * f, b = 9.5 * f;
    bloque(w, m, b, 0, 3.1, -1.0, 0, 'ladrillo', LAD);
    plano(w, a, b, 2.45, 3.1, 0.08, 'ladrillo', LAD2);
    horiz(w, a, b, 0, 0.08, 2.45, 'concreto', REPISA);
    horiz(w, a, b, 0, 0.08, 3.1, 'concreto', REPISA);
    plano(w, a + 0.3, b - 0.5, 0, 2.4, 0.03, 'metal', NEGRO);
    for (let k = 0; k <= 12; k++){
      const u = a + 0.3 + k * (b - a - 0.86) / 12;
      plano(w, u, u + 0.06, 0, 2.4, 0.06, 'metal', 0x4a4c50);
    }
    // Railing over the entrance
    plano(w, m, b, 3.75, 3.81, -0.05, 'metal', NEGRO);
    for (let k = 0; k <= 14; k++){
      const u = m + k * (b - m - 0.04) / 14;
      plano(w, u, u + 0.04, 3.1, 3.8, -0.05, 'metal', NEGRO);
    }
  }

  // Left side: glazed doorway and canopy in the recessed centre
  {
    const w = muro(13), f = w.L / 26, a = 10.8 * f, b = 15.2 * f;
    plano(w, a, b, 0, 2.4, -0.96, 'metal', NEGRO);
    for (let k = 0; k < 4; k++){
      const p = (b - a - 0.08) / 4;
      plano(w, a + 0.08 + k * p, a + (k + 1) * p, 0.1, 2.3, -0.92, 'vidrio', OSC);
    }
    bloque(w, a - 0.3, b + 0.3, 2.5, 2.7, -1.0, 0.05, 'concreto', REPISA);
  }
}
