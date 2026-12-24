export const medidas = { ancho: 8.4, fondo: 24.7, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.4, D = 24.7;
  const blanco = 0xe9ebec, gris = 0xb9bec2, perfil = 0xc3ccd3, azul = 0x2450a8;
  const oscuro = 0x2a3138, madera = 0x94704c;
  const vid = [0x2f5673, 0x3b6685, 0x274a66, 0x47738f, 0x31597a];
  const XG = 0.25, ZG = 0.25;   // glass planes, slightly inside the white frame
  const XP = 6.3;               // start of the white logo wall
  const ZL = 17.2;              // end of the glazed part of the left side
  const H = 13.0;

  // ---------- massing ----------
  caja(XG, W, 0, 3.6, 1.3, D, 'liso', 0xdcdedd);
  caja(XG, W, 3.5, H, ZG, D, 'liso', blanco);
  caja(XP, W, 0, 13.9, 0, 1.6, 'liso', blanco);
  caja(0, 1.2, 0, 13.7, ZL, D, 'liso', blanco);
  caja(0, XG + 0.1, 0, 3.5, 1.3, 1.65, 'liso', blanco);
  caja(0.05, 0.4, 0, 3.6, 0.3, 0.65, 'liso', blanco);

  // white parapet
  caja(0, XP, 12.85, 13.7, 0, 0.35, 'liso', blanco);
  caja(0, 0.35, 12.85, 13.7, 0.35, ZL, 'liso', blanco);
  caja(W - 0.25, W, 12.9, 13.7, 1.6, D, 'liso', blanco);
  caja(1.2, W - 0.25, 12.9, 13.7, D - 0.25, D, 'liso', blanco);
  techo(0.35, W - 0.25, 1.6, D - 0.25, H + 0.02, 'concreto', 0x9b9c98);

  // ---------- curtain walls ----------
  function cortina(cara, a0, a1, y0, y1, nx, ny, s) {
    const p = (cara === 'frente' ? ZG : XG) - 0.02;
    rejilla(a0, a1, y0, y1, nx, ny, function (b0, b1, c0, c1, i, j) {
      pano(cara, b0, b1, c0, c1, p, 'vidrio', vid[(i * 3 + j * 2 + s + i * j) % 5]);
    }, { margenX: 0, margenY: 0 });
    for (let i = 0; i <= nx; i++) {
      const a = Math.min(a1 - 0.03, Math.max(a0 + 0.03, a0 + (a1 - a0) * i / nx));
      if (cara === 'frente') caja(a - 0.03, a + 0.03, y0, y1, ZG - 0.07, ZG, 'metal', perfil);
      else caja(XG - 0.07, XG, y0, y1, a - 0.03, a + 0.03, 'metal', perfil);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      if (cara === 'frente') caja(a0, a1, y - 0.03, y + 0.03, ZG - 0.1, ZG, 'metal', perfil);
      else caja(XG - 0.1, XG, y - 0.03, y + 0.03, a0, a1, 'metal', perfil);
    }
  }
  const pisos = [[3.75, 6.5], [6.95, 9.7], [10.15, 12.85]];
  for (let k = 0; k < 3; k++) {
    cortina('frente', XG, XP, pisos[k][0], pisos[k][1], 4, 3, k);
    cortina('izq', ZG, ZL, pisos[k][0], pisos[k][1], 11, 3, k + 2);
  }
  // blue spandrel bands at the slabs
  const bandas = [[6.5, 6.95], [9.7, 10.15]];
  for (let k = 0; k < 2; k++) {
    const b = bandas[k];
    caja(XG - 0.05, XP, b[0], b[1], ZG - 0.05, ZG, 'liso', azul);
    caja(XG - 0.05, XG, b[0], b[1], ZG, ZL, 'liso', 0x35609c);
  }
  // corner profile
  caja(XG - 0.1, XG + 0.04, 3.6, 12.9, ZG - 0.1, ZG + 0.04, 'metal', perfil);
  // opened awning panes
  const abiertas = [[1.76, 3.28, 8.78], [3.28, 4.79, 8.78], [3.28, 4.79, 5.58]];
  for (let k = 0; k < abiertas.length; k++) {
    const v = abiertas[k];
    inclinado(v[0] + 0.05, v[1] - 0.05, v[2] - 0.75, -0.15, v[2], ZG - 0.06, 'vidrio', 0x7fa3b8);
    caja(v[0] + 0.05, v[1] - 0.05, v[2] - 0.79, v[2] - 0.74, -0.18, ZG, 'metal', perfil);
  }

  // ---------- ground floor, front ----------
  caja(0, XP, 3.1, 3.75, -0.35, 1.35, 'liso', madera);
  for (let i = 1; i < 4; i++) caja(0, XP, 3.1 + i * 0.16, 3.13 + i * 0.16, -0.38, -0.35, 'liso', 0x6f5138);
  caja(0, XP, 3.7, 3.8, -0.4, 0.3, 'metal', gris);
  caja(XG, XP, 0, 0.12, 0.9, 1.35, 'concreto', 0xa3a19b);
  ventana('frente', 0.5, 2.3, 0.45, 3.0, 1.3, { vidrio: 0x263c4b, marco: perfil, nx: 2, ny: 3 });
  caja(2.4, 2.75, 0, 3.15, 0.95, 1.35, 'liso', blanco);
  ventana('frente', 2.9, 4.7, 0.12, 2.45, 1.3, { vidrio: 0x1f313d, marco: 0xdadfe2, nx: 2, ny: 1, grosor: 0.09 });
  ventana('frente', 2.9, 4.7, 2.5, 3.05, 1.3, { vidrio: 0x35566b, marco: 0xdadfe2, nx: 2, ny: 1 });
  caja(3.72, 3.76, 0.9, 1.5, 1.18, 1.3, 'metal', 0xd5d8da);
  caja(3.84, 3.88, 0.9, 1.5, 1.18, 1.3, 'metal', 0xd5d8da);
  ventana('frente', 4.85, 6.2, 0.45, 3.0, 1.3, { vidrio: 0x263c4b, marco: perfil, nx: 2, ny: 3 });
  // stone plinth on logo wall
  caja(XP, W, 0, 0.5, -0.04, 0, 'concreto', 0x8f9293);

  // ---------- ground floor, left ----------
  caja(XG - 0.06, XG, 0, 0.55, 1.65, ZL, 'concreto', 0x9a9b99);
  caja(XG - 0.12, XG, 3.3, 3.75, 1.3, ZL, 'liso', blanco);
  rejilla(1.8, ZL - 0.1, 0.6, 3.25, 6, 1, function (a0, a1, y0, y1, i) {
    ventana('izq', a0, a1, y0, y1, XG, { vidrio: vid[(i * 2) % 5], marco: perfil, nx: 2, ny: 3 });
  }, { margenX: 0.08, margenY: 0 });

  // ---------- logo on the white wall ----------
  function disco(cx, cy, r, z, color) {
    const n = 24;
    for (let i = 0; i < n; i += 2) {
      const a = i * 2 * Math.PI / n, d = 2 * Math.PI / n;
      cuad([cx, cy, z],
        [cx + r * Math.cos(a), cy + r * Math.sin(a), z],
        [cx + r * Math.cos(a + d), cy + r * Math.sin(a + d), z],
        [cx + r * Math.cos(a + 2 * d), cy + r * Math.sin(a + 2 * d), z], 'liso', color);
    }
  }
  const lx = 7.35, ly = 12.1;
  disco(lx, ly, 0.86, -0.02, 0x9fb0c4);
  disco(lx, ly, 0.79, -0.035, 0xf7f9fb);
  const zl = -0.05, az = 0x1d5fc0;
  function rombo(ax, ay, bx, by, cx, cy, dx, dy) {
    cuad([lx + ax, ly + ay, zl], [lx + bx, ly + by, zl], [lx + cx, ly + cy, zl], [lx + dx, ly + dy, zl], 'liso', az);
  }
  rombo(0, 0.58, 0.15, 0.22, 0, -0.12, -0.15, 0.22);
  rombo(0.07, -0.12, 0.2, 0.12, 0.42, 0.2, 0.36, -0.08);
  rombo(-0.07, -0.12, -0.2, 0.12, -0.42, 0.2, -0.36, -0.08);
  rombo(-0.22, -0.16, 0.22, -0.16, 0.22, -0.23, -0.22, -0.23);
  rombo(0, -0.23, 0.13, -0.34, 0, -0.5, -0.13, -0.34);
  rombo(-0.42, -0.53, 0.42, -0.53, 0.38, -0.58, -0.38, -0.58);

  // ---------- right side: party wall ----------
  for (let k = 0; k < 3; k++) {
    const y = pisos[k][0] + 0.9;
    for (let i = 0; i < 3; i++) {
      ventana('der', 9 + i * 5, 10.2 + i * 5, y, y + 1.2, W - 0.06, { vidrio: 0x35566b, marco: perfil, nx: 2, saliente: 0.05 });
    }
  }

  // ---------- back ----------
  for (let k = 0; k < 3; k++) {
    for (let i = 0; i < 3; i++) {
      ventana('fondo', 1.5 + i * 2.2, 3.1 + i * 2.2, pisos[k][0] + 0.7, pisos[k][0] + 2.2, D - 0.06, { vidrio: 0x35566b, marco: perfil, nx: 2, saliente: 0.05 });
    }
  }
  ventana('fondo', 3.6, 4.7, 0.05, 2.3, D - 0.06, { vidrio: 0x2a3f4c, marco: gris, saliente: 0.05 });

  // left end wall: narrow vertical windows
  for (let k = 0; k < 3; k++) {
    ventana('izq', 21, 21.7, pisos[k][0] + 0.6, pisos[k][0] + 2.1, 0.06, { vidrio: 0x35566b, marco: perfil, saliente: 0.05 });
  }

  // ---------- roof ----------
  caja(3.6, 7.2, H, 15.1, 15.5, 20.5, 'liso', 0xdfe1e1);
  caja(3.45, 7.35, 15.1, 15.25, 15.35, 20.65, 'concreto', 0xa9aaa7);
  ventana('frente', 4.7, 5.6, H + 0.05, 15, 15.5, { vidrio: 0x35454f, marco: gris });
  caja(0.7, 2.2, H, 14.8, 9.6, 11.2, 'liso', 0xf0f1f0);
  // light canopy near the rear left edge
  caja(0.1, 3.0, 14.6, 14.72, 18.0, 22.0, 'metal', 0x8d9294);
  const patas = [[0.2, 18.1], [2.8, 18.1], [0.2, 21.8], [2.8, 21.8]];
  for (let i = 0; i < 4; i++) {
    const q = patas[i];
    caja(q[0], q[0] + 0.1, H, 14.65, q[1], q[1] + 0.1, 'metal', 0x7c8183);
  }
  // vents and masts
  caja(1.0, 1.22, H, 15.6, 6.2, 6.42, 'metal', 0xc9cccd);
  caja(1.6, 1.78, H, 15.2, 5.6, 5.78, 'metal', 0xc9cccd);
  caja(2.0, 2.06, H, 16.1, 7.0, 7.06, 'metal', 0x8b9092);
  caja(0.9, 1.7, H, 13.95, 3.0, 3.8, 'metal', 0xb4b8ba);
  // horizontal antenna frame
  caja(2.6, 2.72, H, 15.5, 3.4, 3.52, 'metal', 0x6d7376);
  caja(4.6, 4.72, H, 15.5, 3.4, 3.52, 'metal', 0x6d7376);
  caja(1.7, 5.9, 15.45, 15.58, 3.39, 3.53, 'metal', 0xaab0b3);
  caja(2.6, 4.72, 14.3, 14.38, 3.42, 3.5, 'metal', 0x6d7376);
  for (let i = 0; i < 5; i++) {
    const x = 1.9 + i * 0.9;
    caja(x, x + 0.06, 15.5, 15.95, 3.43, 3.49, 'metal', 0x7d8386);
    caja(x, x + 0.06, 15.48, 15.54, 2.8, 4.1, 'metal', 0x7d8386);
  }
  // floodlight over the logo wall
  caja(7.0, 7.08, 13.9, 14.15, 0.3, 0.38, 'metal', oscuro);
  caja(6.85, 7.25, 14.1, 14.35, 0.15, 0.5, 'metal', oscuro);
  // coping lines
  caja(0, XP, 13.7, 13.76, 0, 0.38, 'metal', gris);
  caja(0, 0.38, 13.7, 13.76, 0.38, ZL, 'metal', gris);
  caja(XP, W, 13.9, 13.95, 0, 1.6, 'metal', gris);
}
