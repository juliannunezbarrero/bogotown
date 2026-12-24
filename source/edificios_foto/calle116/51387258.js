export const medidas = { ancho: 120.4, fondo: 18.1, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdddbd5, GRIS = 0x686c78, GRIS2 = 0x555964, MARCO = 0x24262a;
  const VID = 0x5c6872, VID2 = 0x8b949a, REMATE = 0x3c3e44, CUBIERTA = 0x8a8782;
  const PISO = 2.72, N = 5, YB = 2.97, TOP = 14.15;

  // Facade sections: [type, start, width, windows/bays]
  const secciones = [
    ['b', 0, 6.55, [[1.4, 3.4], [3.65, 5.65]]],
    ['g', 6.55, 7.2, [[0.08, 2.3], [5.0, 7.12]]],
    ['b', 13.75, 12.5, [[0.85, 2.85], [3.08, 5.1], [7.4, 9.42], [9.65, 11.65]]],
    ['g', 26.25, 7.2, [[0.08, 2.3], [5.0, 7.12]]],
    ['b', 33.45, 12.5, [[0.85, 2.85], [3.08, 5.1], [7.4, 9.42], [9.65, 11.65]]],
    ['g', 45.95, 7.2, [[0.08, 2.3], [5.0, 7.12]]],
    ['b', 53.15, 6.55, [[0.9, 2.9], [3.15, 5.15]]]
  ];

  function bloque(x0, x1, zf, zb, entrada) {
    const k = (x1 - x0) / 59.7;

    // Main volume, roof and parapets
    caja(x0, x1, 0, 13.8, zf, zb, 'liso', BLANCO);
    techo(x0 + 0.2, x1 - 0.2, zf + 0.2, zb - 0.2, 13.82, 'concreto', CUBIERTA);
    caja(x0, x1, 13.8, TOP, zf, zf + 0.2, 'liso', BLANCO);
    caja(x0, x1, 13.8, TOP, zb - 0.2, zb, 'liso', BLANCO);
    caja(x0, x0 + 0.2, 13.8, TOP, zf + 0.2, zb - 0.2, 'liso', BLANCO);
    caja(x1 - 0.2, x1, 13.8, TOP, zf + 0.2, zb - 0.2, 'liso', BLANCO);
    caja(x0, x1, TOP, TOP + 0.07, zf - 0.08, zf + 0.22, 'metal', REMATE);
    caja(x0, x1, TOP, TOP + 0.07, zb - 0.22, zb + 0.08, 'metal', REMATE);
    caja(x0, x0 + 0.22, TOP, TOP + 0.07, zf + 0.22, zb - 0.22, 'metal', REMATE);
    caja(x1 - 0.22, x1, TOP, TOP + 0.07, zf + 0.22, zb - 0.22, 'metal', REMATE);

    // Low plinth
    caja(x0, x1, 0, 0.3, zf - 0.04, zf, 'concreto', 0xaaa8a2);

    secciones.forEach((s, si) => {
      const sx = x0 + s[1] * k, ex = x0 + (s[1] + s[2]) * k;
      const gris = s[0] === 'g';
      if (gris) {
        // Projecting grey bodies start above the ground floor
        caja(sx, ex, YB, 14.26, zf - 0.35, zf + 0.21, 'liso', GRIS);
        caja(sx, ex, 14.26, 14.34, zf - 0.42, zf + 0.23, 'metal', REMATE);
        caja(sx, ex, YB, 14.26, zb - 0.21, zb + 0.18, 'liso', GRIS);
      }
      s[3].forEach((v, vi) => {
        const a = sx + v[0] * k, b = sx + v[1] * k;
        for (let i = 0; i < N; i++) {
          const bahia = gris && i > 0;
          const y0 = (bahia ? 1.3 : 1.5) + PISO * i;
          const y1 = (bahia ? 2.97 : 2.85) + PISO * i;
          const claro = (i * 3 + vi * 2 + si) % 4 === 0;
          const vidrio = claro ? VID2 : VID;

          // Front
          const tapada = entrada && i === 0 &&
            ((si === 1 && vi === 1) || (si === 2 && vi < 2));
          if (!tapada) {
            ventana('frente', a, b, y0, y1, bahia ? zf - 0.35 : zf, {
              vidrio: vidrio, marco: MARCO, grosor: 0.07,
              saliente: 0.06, nx: i === 0 ? 5 : 2, ny: 1
            });
          }
          if (bahia) {
            // Projecting spandrel under each bay window
            const xa = vi === 0 ? sx - 0.06 : a - 0.05;
            const xb = vi === 0 ? b + 0.05 : ex + 0.06;
            caja(xa, xb, y0 - 1.05, y0, zf - 0.58, zf - 0.3, 'liso', GRIS2);
            // Glass return on the exposed corner
            if (vi === 0) pano('izq', zf - 0.33, zf - 0.03, y0 + 0.05, y1 - 0.05, sx - 0.015, 'vidrio', VID);
            else pano('der', zf - 0.33, zf - 0.03, y0 + 0.05, y1 - 0.05, ex + 0.015, 'vidrio', VID);
          }

          // Back: same rhythm with lighter geometry
          const pz = bahia ? zb + 0.18 : zb;
          pano('fondo', a, b, y0, y1, pz + 0.015, 'metal', MARCO);
          const m = (a + b) / 2;
          pano('fondo', a + 0.07, m - 0.03, y0 + 0.07, y1 - 0.07, pz + 0.035, 'vidrio', vidrio);
          pano('fondo', m + 0.03, b - 0.07, y0 + 0.07, y1 - 0.07, pz + 0.035, 'vidrio', vidrio);
        }
        if (gris) {
          const xa = vi === 0 ? sx - 0.06 : a - 0.05;
          const xb = vi === 0 ? b + 0.05 : ex + 0.06;
          caja(xa, xb, 13.87, 14.26, zf - 0.5, zf - 0.3, 'liso', GRIS2);
        }
      });
    });

    // Stair heads / water tanks, set back on the roof
    [10.15, 29.85, 49.55].forEach((c) => {
      const cx = x0 + c * k, cz = (zf + zb) / 2 + 1.2;
      caja(cx - 1.4, cx + 1.4, 13.8, 15.1, cz - 1.2, cz + 1.2, 'liso', 0xc9c7c1);
      techo(cx - 1.4, cx + 1.4, cz - 1.2, cz + 1.2, 15.12, 'concreto', CUBIERTA);
    });

    // TV antennas
    [21.5, 40.5, 51].forEach((c) => {
      const cx = x0 + c * k, cz = zf + 1.4;
      caja(cx - 0.025, cx + 0.025, 13.8, 16.15, cz - 0.025, cz + 0.025, 'metal', 0x77797c);
      caja(cx - 0.7, cx + 0.7, 15.75, 15.79, cz - 0.02, cz + 0.02, 'metal', 0x77797c);
      caja(cx - 0.4, cx + 0.4, 15.4, 15.44, cz - 0.02, cz + 0.02, 'metal', 0x77797c);
    });
  }

  // Left block on the street line; right block set back behind the parking
  bloque(0.1, 59.75, 0, 9.55, false);
  bloque(59.75, 120.3, 8.9, 17.5, true);

  // Satellite dish on the left block
  caja(9.27, 9.33, 13.8, 14.65, 0.97, 1.03, 'metal', 0x55585c);
  cuad([9.0, 14.45, 0.96], [9.6, 14.45, 0.96], [9.6, 15.0, 1.12], [9.0, 15.0, 1.12], 'metal', 0x55585c);

  // Left end wall facing the side street: almost blank, small service windows
  for (let i = 0; i < N; i++) {
    ventana('izq', 4.2, 5.1, 1.7 + PISO * i, 2.75 + PISO * i, 0.1, {
      vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05
    });
  }

  // Entrance of the set-back block
  const e0 = 71.9, e1 = 78.7, zw = 8.9;
  pano('frente', e0, e1, 0, 2.75, zw - 0.05, 'liso', 0x4a4540);
  ventana('frente', e0 + 0.15, e0 + 3.2, 0.1, 2.65, zw - 0.06, {
    vidrio: VID2, marco: MARCO, grosor: 0.08, nx: 3, ny: 2
  });
  ventana('frente', e0 + 3.4, e1 - 0.15, 0.1, 2.65, zw - 0.06, {
    vidrio: VID, marco: MARCO, grosor: 0.08, nx: 4, ny: 2
  });
  caja(e0 - 0.15, e1 + 0.15, 2.76, 2.94, 8.27, zw, 'metal', 0x2c2e31);
  [e0, e0 + 3.3, e1].forEach((x) => {
    caja(x - 0.05, x + 0.05, 0, 2.76, 8.3, 8.4, 'metal', MARCO);
  });
  // Stone name plaque beside the entrance
  caja(69.2, 71.0, 2.05, 2.65, zw - 0.05, zw, 'concreto', 0xb9a888);

  // Rear service doors with small canopies
  [[23.0, 9.55], [36.6, 9.55], [83.2, 17.5], [97.0, 17.5]].forEach((d) => {
    const x = d[0], z = d[1];
    pano('fondo', x - 0.5, x + 0.5, 0, 2.2, z + 0.05, 'metal', 0x3a3c40);
    caja(x - 0.7, x + 0.7, 2.35, 2.45, z, z + 0.25, 'concreto', 0x8c8a86);
  });
}
