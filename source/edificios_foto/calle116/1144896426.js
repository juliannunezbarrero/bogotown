export const medidas = { ancho: 20.0, fondo: 31.7, alto: 22.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9674e, OSC = 0x8b4d3b, CLARO = 0xb47158, PIEDRA = 0x7d7b69;
  const MARCO = 0x2a2624, NEGRO = 0x1d1b1a, V = 0x333c42, VC = 0x9b9c97, VM = 0x666b6b;
  const B = 3.3, T = 20.4, R = 19.9, ZF = 0.25, ZB = 22;
  const paso = 2.68, c0 = 5.35;

  // ---------- main tower core ----------
  caja(3, 19.97, B, R, ZF, ZB, 'ladrillo', LAD);
  techo(3.2, 19.8, 0.5, ZB - 0.2, R + 0.02, 'concreto', 0x85807a);
  cuad([3, B - 0.01, 0], [20, B - 0.01, 0], [20, B - 0.01, 5], [3, B - 0.01, 5], 'liso', 0x77675c);
  cuad([9.7, B - 0.01, -0.35], [13.7, B - 0.01, -0.35], [13.7, B - 0.01, 0], [9.7, B - 0.01, 0], 'liso', 0x77675c);

  // parapets
  caja(3, 3.25, R, T, ZF, ZB, 'ladrillo', LAD);
  caja(19.72, 19.97, R, T, ZF, ZB, 'ladrillo', LAD);
  caja(3.25, 19.72, R, T, ZB - 0.25, ZB, 'ladrillo', LAD);

  // ---------- front wings with recessed windows ----------
  const vidrios = [
    [VC, VC, V, VC],
    [V, V, V, VM],
    [VM, VM, VC, VM],
    [VC, VC, V, V],
    [V, V, V, V],
    [VC, VC, V, VC]
  ];
  function ala(x0, x1, cols, k) {
    caja(x0, cols[0][0], B, T, 0, ZF, 'ladrillo', LAD);
    caja(cols[0][1], cols[1][0], B, T, 0, ZF, 'ladrillo', LAD);
    caja(cols[1][1], x1, B, T, 0, ZF, 'ladrillo', LAD);
    cols.forEach((c, n) => {
      let y = B;
      for (let i = 0; i < 6; i++) {
        const yc = c0 + paso * i, a = yc - 0.7, b = yc + 0.7;
        caja(c[0], c[1], y, a, 0, ZF, 'ladrillo', LAD);
        ventana('frente', c[0], c[1], a, b, 0.24, { vidrio: vidrios[i][k + n], marco: MARCO, grosor: 0.06, saliente: 0.05 });
        const m = n === 0 ? c[1] - 0.42 : c[0] + 0.42;
        caja(m - 0.035, m + 0.035, a, b, 0.17, 0.24, 'metal', MARCO);
        // brick sill and soldier-course lintel
        caja(c[0] - 0.05, c[1] + 0.05, a - 0.1, a, -0.04, 0.1, 'ladrillo', OSC);
        pano('frente', c[0] - 0.1, c[1] + 0.1, b, b + 0.22, -0.012, 'ladrillo', OSC);
        y = b;
      }
      caja(c[0], c[1], y, T, 0, ZF, 'ladrillo', LAD);
    });
    // base band and cornice courses
    caja(x0, x1, B, B + 0.28, -0.05, 0, 'ladrillo', OSC);
    caja(x0, x1, T - 0.42, T - 0.24, -0.05, 0, 'ladrillo', OSC);
    caja(x0, x1, T - 0.24, T, -0.1, 0, 'ladrillo', OSC);
  }
  ala(3, 9.7, [[4.1, 5.75], [7.5, 9.15]], 0);
  ala(13.7, 20, [[14.45, 16.1], [17.3, 18.95]], 2);

  // ---------- central projecting bay with arch ----------
  const cx = 11.7, ys = 18.35, R1 = 1.65, R2 = 1.35, yt = 20.2;
  caja(9.7, 10.05, B, yt, -0.35, ZF, 'ladrillo', CLARO);
  caja(13.35, 13.7, B, yt, -0.35, ZF, 'ladrillo', CLARO);
  caja(10.05, 10.35, B, ys, -0.15, ZF, 'ladrillo', LAD);
  caja(13.05, 13.35, B, ys, -0.15, ZF, 'ladrillo', LAD);
  caja(9.7, 13.7, R, yt, ZF, 0.9, 'ladrillo', LAD);
  caja(9.7, 13.7, yt, 21.0, -0.35, 0.9, 'ladrillo', CLARO);
  caja(9.7, 13.7, 21.0, 21.2, -0.41, 0.9, 'ladrillo', OSC);

  const N = 18;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
    const p = (r, t, z) => [cx + r * Math.cos(t), ys + r * Math.sin(t), z];
    const a = p(R1, t0, -0.35), b = p(R1, t1, -0.35);
    cuad(a, b, [b[0], yt, -0.35], [a[0], yt, -0.35], 'ladrillo', CLARO);
    // darker voussoir ring on the outer face
    if (i > 1 && i < N - 2) {
      cuad(p(R1, t0, -0.36), p(R1, t1, -0.36), p(R1 + 0.16, t1, -0.36), p(R1 + 0.16, t0, -0.36), 'ladrillo', OSC);
    }
    cuad(a, b, p(R1, t1, -0.15), p(R1, t0, -0.15), 'ladrillo', OSC);
    cuad(p(R2, t0, -0.15), p(R2, t1, -0.15), p(R1, t1, -0.15), p(R1, t0, -0.15), 'ladrillo', LAD);
    cuad(p(R2, t0, -0.15), p(R2, t1, -0.15), p(R2, t1, ZF), p(R2, t0, ZF), 'ladrillo', OSC);
    cuad(p(R2 - 0.08, t0, 0.16), p(R2 - 0.08, t1, 0.16), p(R2, t1, 0.16), p(R2, t0, 0.16), 'metal', MARCO);
  }

  // bay glazing and stone spandrels
  let yb = B;
  for (let i = 0; i < 6; i++) {
    const yc = c0 + paso * i;
    const a = yc - 0.95, b = i === 5 ? ys + R2 : yc + 0.8;
    caja(10.35, 13.05, yb, a, 0, ZF, 'concreto', PIEDRA);
    caja(10.35, 13.05, a - 0.08, a, -0.05, 0, 'concreto', 0x8d8b79);
    ventana('frente', 10.35, 13.05, a, b, 0.24, { vidrio: i === 3 ? VM : V, marco: MARCO, grosor: 0.07, saliente: 0.05 });
    for (const m of [10.85, 12.55]) caja(m - 0.035, m + 0.035, a, i === 5 ? ys + 1.0 : b, 0.16, 0.24, 'metal', MARCO);
    if (i === 5) caja(10.35, 13.05, ys - 0.04, ys + 0.04, 0.16, 0.24, 'metal', MARCO);
    else caja(10.35, 13.05, a + 0.5, a + 0.55, 0.16, 0.24, 'metal', MARCO);
    yb = b;
  }

  // ---------- ground floor, set back under the overhang ----------
  caja(3, 10.9, 0, B, 0.6, ZB, 'ladrillo', LAD);
  caja(10.9, 14.3, 0, B, 3, ZB, 'ladrillo', OSC);
  caja(14.3, 15, 0, B, 0.6, ZB, 'ladrillo', LAD);
  caja(15, 19.65, 0, B, 4.5, ZB, 'liso', 0x3a3431);
  caja(19.65, 19.97, 0, B, 0.6, ZB, 'ladrillo', LAD);
  caja(3, 10.9, 0, 0.35, 0.54, 0.6, 'concreto', 0x7a6a60);

  // grilled window
  function reja(a0, a1, y0, y1, z) {
    ventana('frente', a0, a1, y0, y1, z, { vidrio: 0x2b2a2b, marco: MARCO, grosor: 0.07, saliente: 0.05 });
    const n = 5, dx = (a1 - a0) / n, m = 6, dy = (y1 - y0) / m, w = 0.025, zz = z - 0.07;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const xa = a0 + i * dx, xb = xa + dx, ya = y0 + j * dy, yc = ya + dy;
      cuad([xa, ya, zz], [xa + w, ya, zz], [xb, yc, zz], [xb - w, yc, zz], 'metal', 0x54433d);
      cuad([xb - w, ya, zz], [xb, ya, zz], [xa + w, yc, zz], [xa, yc, zz], 'metal', 0x54433d);
    }
  }
  reja(4.2, 6.0, 1.35, 3.15, 0.6);
  // wide lobby window
  ventana('frente', 7.1, 10.4, 1.1, 3.15, 0.6, { vidrio: 0x24292c, marco: MARCO, grosor: 0.08, saliente: 0.06, nx: 3 });
  caja(7.0, 10.5, 0.98, 1.1, 0.5, 0.6, 'ladrillo', OSC);
  // brick planter below it
  caja(6.8, 10.6, 0, 0.6, 0.0, 0.6, 'ladrillo', OSC);
  techo(6.92, 10.48, 0.1, 0.5, 0.615, 'liso', 0x4c5c30);

  // entrance: steps, glazed doors, railings
  for (let s = 0; s < 5; s++) caja(10.9, 14.3, s * 0.16, (s + 1) * 0.16, 0.7 + s * 0.28, 3, 'concreto', 0x94796a);
  ventana('frente', 11.2, 14.0, 0.8, 3.15, 3, { vidrio: 0x242a2d, marco: NEGRO, grosor: 0.09, saliente: 0.06, nx: 4 });
  baranda('frente', 10.95, 12.0, 0.8, 1.9, { alto: 0.9, color: NEGRO, cada: 0.14 });
  baranda('frente', 13.4, 14.25, 0.8, 1.9, { alto: 0.9, color: NEGRO, cada: 0.14 });

  // garage: deep dark opening with ribbed gate
  pano('frente', 15, 19.65, 0, B, 4.48, 'metal', 0x242321);
  for (let i = 1; i < 11; i++) caja(15, 19.65, i * 0.3 - 0.025, i * 0.3 + 0.025, 4.42, 4.48, 'metal', 0x3b3836);
  caja(17.28, 17.38, 0, B, 4.38, 4.48, 'metal', 0x3b3836);
  techo(15, 19.65, 0.6, 4.4, 0.02, 'concreto', 0x68625c);

  // ---------- low left annex with caged terrace ----------
  caja(0.1, 3, 0, 4.2, 0.8, 31.4, 'ladrillo', LAD);
  caja(0.1, 3, 4.2, 4.4, 0.8, 1.05, 'ladrillo', OSC);
  caja(0.1, 3, 3.3, 3.45, 0.76, 0.8, 'ladrillo', OSC);
  reja(1.05, 2.45, 1.4, 3.15, 0.8);
  techo(0.15, 3, 1.05, 3.5, 4.215, 'concreto', 0x85807a);
  caja(0.1, 3, 4.2, 6.7, 3.5, 12, 'ladrillo', LAD);
  caja(0.1, 3, 6.7, 6.85, 3.42, 12, 'ladrillo', OSC);
  ventana('frente', 0.7, 2.6, 4.9, 6.1, 3.5, { vidrio: VM, marco: MARCO, nx: 3 });
  baranda('frente', 0.12, 3, 4.4, 0.95, { alto: 2.0, color: 0x35302d, cada: 0.13 });
  baranda('izq', 0.95, 3.5, 4.2, 0.16, { alto: 2.2, color: 0x35302d, cada: 0.16 });
  baranda('frente', 0.12, 3, 6.85, 3.55, { alto: 0.55, color: 0x5d5956, cada: 0.2 });

  // ---------- sides ----------
  // red-painted party wall above the right neighbour
  pano('der', ZF, ZB, 14.8, T, 19.99, 'liso', 0x8c3a34);
  // discreet service windows on the left wall
  for (let i = 0; i < 6; i++) {
    const yc = c0 + paso * i;
    for (const z of [7, 13, 18]) {
      if (yc < 7 && z < 13.5) continue;
      ventana('izq', z, z + 1.1, yc - 0.45, yc + 0.6, 3, { vidrio: V, marco: MARCO });
    }
  }

  // ---------- back ----------
  for (let i = 0; i < 6; i++) {
    const yc = c0 + paso * i;
    for (const x of [4.1, 7.5, 14.45, 17.3]) {
      ventana('fondo', x, x + 1.65, yc - 0.7, yc + 0.7, ZB, { vidrio: i % 2 ? V : VM, marco: MARCO, nx: 2 });
    }
    ventana('fondo', 11.1, 12.3, yc - 0.3, yc + 0.6, ZB, { vidrio: VM, marco: MARCO });
  }
  caja(3, 19.9, 0, 3.1, ZB, 31.4, 'ladrillo', LAD);
  techo(3.1, 19.8, ZB + 0.1, 31.2, 3.12, 'concreto', 0x85807a);
  caja(3, 19.9, 3.1, 3.5, 31.2, 31.4, 'ladrillo', OSC);
  caja(19.7, 19.9, 3.1, 3.5, ZB, 31.2, 'ladrillo', OSC);
  for (const x of [4.5, 9, 13.5]) ventana('fondo', x, x + 2.2, 1.0, 2.5, 31.4, { vidrio: V, marco: MARCO, nx: 2 });

  // ---------- roof: stair and lift bulkhead, tank ----------
  caja(9.2, 14.2, R, 22.05, 9, 14, 'ladrillo', LAD);
  caja(9.1, 14.3, 22.05, 22.2, 8.9, 14.1, 'concreto', 0x8f8a83);
  pano('frente', 11.2, 12.1, R + 0.05, 21.9, 8.98, 'metal', 0x4a4643);
  caja(5.2, 7.6, R, 21.2, 14, 16.4, 'concreto', 0x9a958d);
}
