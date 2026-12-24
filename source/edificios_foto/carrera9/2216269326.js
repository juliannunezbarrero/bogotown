export const medidas = { ancho: 14.4, fondo: 14.5, alto: 31.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa86c54, LAD2 = 0x9c614b, CREMA = 0xc4bea4, CONC = 0x9b9782, VERDE = 0x858a78;
  const NEGRO = 0x24231f, MARCO = 0x5a5850, LOSA = 0x8e8976;
  const N = 12, P = 2.45, H = N * P, TOP = H + 0.8, PIL = 31.7;
  const vidrios = [0x9aa4a8, 0x6d787e, 0xb2b8b8, 0x87939a, 0x59636a];

  // ---------- main volumes ----------
  caja(2.4, 11.9, 0, H + 0.2, 1.3, 5.6, 'ladrillo', LAD);
  caja(2.4, 11.9, 0, H + 0.2, 8.9, 13.18, 'ladrillo', LAD);
  caja(4.2, 10.3, 0, H + 0.2, 5.55, 8.95, 'concreto', VERDE);
  techo(2.4, 11.9, 1.3, 5.6, H + 0.22, 'concreto', 0x858279);
  techo(2.4, 11.9, 8.9, 13.18, H + 0.22, 'concreto', 0x858279);
  techo(4.2, 10.3, 5.6, 8.9, H + 0.22, 'concreto', 0x858279);
  // lift / tank housing on the core
  caja(5.2, 9.3, H + 0.2, 31.4, 5.9, 8.6, 'concreto', CONC);
  caja(5.1, 9.4, 31.4, 31.55, 5.8, 8.7, 'concreto', LOSA);

  // oblique-sided wings: a,b = brick end, c = inner rear, d = outer rear
  function ala(a, b, c, d) {
    const w = (p, q, m, col) => cuad([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], TOP, q[1]], [p[0], TOP, p[1]], m, col);
    w(a, b, 'ladrillo', LAD);
    w(b, c, 'ladrillo', LAD2);
    w(c, d, 'concreto', VERDE);
    w(d, a, 'concreto', CONC);
    cuad([a[0], TOP, a[1]], [b[0], TOP, b[1]], [c[0], TOP, c[1]], [d[0], TOP, d[1]], 'concreto', LOSA);
  }
  ala([1.35, 0.6], [2.4, 0.6], [2.4, 5.6], [0.04, 5.6]);
  ala([12.95, 0.6], [11.9, 0.6], [11.9, 5.6], [14.28, 5.6]);
  ala([1.35, 13.88], [2.4, 13.88], [2.4, 8.9], [0.12, 8.9]);
  ala([12.95, 13.88], [11.9, 13.88], [11.9, 8.9], [14.34, 8.9]);

  // parapets facing the light wells
  for (const [x0, x1] of [[2.4, 4.2], [10.3, 11.9]]) {
    caja(x0, x1, H + 0.1, TOP, 5.4, 5.6, 'concreto', CONC);
    caja(x0, x1, H + 0.1, TOP, 8.9, 9.1, 'concreto', CONC);
  }
  caja(4.2, 4.4, H + 0.1, TOP, 5.4, 9.1, 'concreto', CONC);
  caja(10.1, 10.3, H + 0.1, TOP, 5.4, 9.1, 'concreto', CONC);

  // ---------- main and rear elevations ----------
  function fachada(back) {
    const cara = back ? 'fondo' : 'frente';
    const Z = z => back ? 14.5 - z : z;
    const box = (x0, x1, y0, y1, z0, z1, m, c) =>
      caja(x0, x1, y0, y1, Math.min(Z(z0), Z(z1)), Math.max(Z(z0), Z(z1)), m, c);

    // railing with closely spaced flat bars, parallel to the facade
    function reja(x0, x1, y, z, alto) {
      box(x0, x1, y, y + 0.05, z - 0.02, z + 0.02, 'metal', NEGRO);
      box(x0, x1, y + alto - 0.2, y + alto - 0.16, z - 0.02, z + 0.02, 'metal', NEGRO);
      box(x0, x1, y + alto - 0.06, y + alto, z - 0.03, z + 0.03, 'metal', NEGRO);
      const n = Math.round((x1 - x0) / (back ? 0.24 : 0.145));
      for (let i = 0; i <= n; i++) {
        const x = x0 + 0.015 + (x1 - x0 - 0.03) * i / n;
        cuad([x - 0.014, y, Z(z)], [x + 0.014, y, Z(z)],
             [x + 0.014, y + alto - 0.02, Z(z)], [x - 0.014, y + alto - 0.02, Z(z)], 'metal', NEGRO);
      }
    }
    // railing return, perpendicular to the facade
    function rejaLado(x, z0, z1, y, alto) {
      box(x - 0.02, x + 0.02, y, y + 0.05, z0, z1, 'metal', NEGRO);
      box(x - 0.02, x + 0.02, y + alto - 0.2, y + alto - 0.16, z0, z1, 'metal', NEGRO);
      box(x - 0.03, x + 0.03, y + alto - 0.06, y + alto, z0, z1, 'metal', NEGRO);
      const n = Math.max(1, Math.round((z1 - z0) / (back ? 0.24 : 0.15)));
      for (let i = 0; i <= n; i++) {
        const z = z0 + (z1 - z0) * i / n;
        cuad([x, y, Z(z - 0.014)], [x, y, Z(z + 0.014)],
             [x, y + alto - 0.02, Z(z + 0.014)], [x, y + alto - 0.02, Z(z - 0.014)], 'metal', NEGRO);
      }
    }

    // brick piers rising above the roof, with dark vents
    for (const [x0, x1] of [[3.95, 5.1], [9.2, 10.35]]) {
      box(x0, x1, 0, PIL - 0.08, 0, 1.35, 'ladrillo', LAD);
      box(x0, x1, PIL - 0.08, PIL, 0, 1.35, 'concreto', LOSA);
      pano(cara, x0 + 0.25, x1 - 0.25, PIL - 0.5, PIL - 0.26, Z(-0.01 + (back ? 0.005 : 0)), 'liso', 0x35302b);
    }

    // central glazed strip
    box(5.1, 9.2, 0, H, 0.2, 1.35, 'liso', CREMA);
    box(5.1, 9.2, H - 0.08, TOP + 0.05, 0.08, 1.35, 'concreto', CONC);
    box(7.07, 7.23, 0, H, 0.06, 0.25, 'liso', CREMA);
    const zr = back ? 0.05 : -0.16;
    for (let f = 0; f < N; f++) {
      const y = f * P;
      for (let k = 0; k < 2; k++) {
        const a0 = k ? 7.24 : 5.13, a1 = k ? 9.17 : 7.06;
        ventana(cara, a0, a1, y + (f ? 0.5 : 0.25), y + 2.3, Z(0.2), {
          vidrio: vidrios[(f * 3 + k * 2 + (f % 4 === 1 ? 1 : 0)) % 5],
          marco: MARCO, grosor: 0.05, nx: back ? 2 : 3, ny: 1
        });
      }
      if (f > 0) {
        box(5.1, 9.2, y - 0.12, y + 0.06, zr, 0.25, 'liso', CREMA);
        const r0 = back ? 5.1 : 4.88, r1 = back ? 9.2 : 9.42;
        reja(r0, r1, y + 0.05, zr, 0.8);
        if (!back) {
          for (const x of [r0, r1 - 0.05]) {
            box(x, x + 0.05, y + 0.05, y + 0.12, zr, 0.03, 'metal', NEGRO);
            box(x, x + 0.05, y + 0.78, y + 0.84, zr, 0.03, 'metal', NEGRO);
          }
        }
      }
    }

    // recessed side bays, balconies on alternate storeys
    for (let s = 0; s < 2; s++) {
      const b0 = s ? 10.35 : 2.4, b1 = s ? 11.9 : 3.95;
      const c0 = s ? 10.35 : 1.95, c1 = s ? 12.35 : 3.95;
      box(b0, b1, 0, H, 1.22, 1.35, 'liso', CREMA);
      // heavy concrete cap over the bay
      box(s ? 10.35 : 2.2, s ? 12.1 : 3.95, H - 0.05, TOP + 0.25, 0.12, 1.6, 'concreto', CONC);
      const zb = back ? 0.04 : -0.6;
      for (let f = 0; f < N; f++) {
        const y = f * P;
        const vid = vidrios[(f * 2 + s * 3 + 1) % 5];
        if (f >= 2 && f % 2 === 0) {
          ventana(cara, b0 + 0.06, b1 - 0.06, y + 0.04, y + 2.2, Z(1.22),
            { vidrio: vid, marco: 0x45423c, grosor: 0.06, nx: 2, ny: 1 });
          box(c0, c1, y - 0.28, y + 0.03, zb, 1.3, 'concreto', LOSA);
          reja(c0 + 0.04, c1 - 0.04, y + 0.03, zb + 0.05, 1.0);
          rejaLado(s ? c1 - 0.05 : c0 + 0.05, zb + 0.05, 0.6, y + 0.03, 1.0);
          if (!back) rejaLado(s ? c0 + 0.05 : c1 - 0.05, zb + 0.05, 0, y + 0.03, 1.0);
        } else {
          ventana(cara, b0 + 0.06, b1 - 0.06, y + 0.85, y + 2.25, Z(1.22),
            { vidrio: vid, marco: 0x45423c, grosor: 0.05, nx: 2, ny: 1 });
        }
      }
    }
  }
  fachada(false);
  fachada(true);

  // ---------- light wells: small windows and downpipes ----------
  for (let f = 0; f < N; f++) {
    const y = f * P;
    const o = { vidrio: vidrios[(f * 2 + 1) % 5], marco: 0x4a4a44, grosor: 0.05 };
    ventana('izq', 6.6, 7.9, y + 0.95, y + 2.1, 4.2, o);
    ventana('der', 6.6, 7.9, y + 0.95, y + 2.1, 10.3, o);
    ventana('frente', 1.3, 2.3, y + 0.95, y + 2.1, 8.9, o);
    ventana('frente', 12.1, 13.1, y + 0.95, y + 2.1, 8.9, o);
  }
  for (const z of [6.0, 8.35]) {
    caja(4.1, 4.22, 0, H, z, z + 0.12, 'liso', 0x767b69);
    caja(10.28, 10.4, 0, H, z, z + 0.12, 'liso', 0x767b69);
  }
}
