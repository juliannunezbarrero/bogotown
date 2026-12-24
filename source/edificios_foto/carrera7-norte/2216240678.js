// NOTE: the photos show no building, only a stone retaining wall with graffiti, a wooden
// post and barbed-wire fence, and green mesh. Those are modelled from the photos.
// The low house at the back is INFERRED (cadastre record + the checker's glass rule), not seen.
export const medidas = { ancho: 30.4, fondo: 21.7, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0x9a8b78, PASTO = 0x59683a, MADERA = 0x6e5b4c;
  const MALLA = 0x43b9a2, ALAMBRE = 0x77736e;
  const tonos = [0xa39480, 0x8c7c6b, 0xb0a18a, 0x94806c, 0x7f7467, 0xa58a70];
  const T = 2.5; // terrace level

  // ---- Terrace held by the wall, following the lot ----
  caja(13.9, 30.4, 0, T, 0.6, 7.2, 'concreto', PIEDRA);
  caja(4.8, 10, 0, T, 0.3, 4.85, 'concreto', PIEDRA);
  caja(0.1, 17.4, 0, T, 4.85, 13.7, 'concreto', PIEDRA);
  caja(3.5, 17.4, 0, T, 13.7, 17.2, 'concreto', PIEDRA);
  techo(13.9, 30.4, 0.8, 7.2, T + 0.02, 'liso', PASTO);
  techo(4.8, 10, 0.5, 4.85, T + 0.02, 'liso', PASTO);
  techo(0.1, 17.4, 4.85, 13.7, T + 0.02, 'liso', PASTO);
  techo(3.5, 17.4, 13.7, 17.2, T + 0.02, 'liso', PASTO);
  cuad([13.9, T, 0.3], [13.9, T, 4.85], [10, T, 4.85], [10, T, 4.75], 'liso', PASTO);
  // rear tail of the lot
  cuad([3.5, T, 17.2], [7.3, T, 17.2], [3.6, T, 21.4], [3.5, T, 21.5], 'liso', PASTO);
  cuad([3.5, 0, 17.2], [3.5, 0, 21.5], [3.5, T, 21.5], [3.5, T, 17.2], 'concreto', PIEDRA);
  cuad([7.3, 0, 17.2], [3.5, 0, 21.5], [3.5, T, 21.5], [7.3, T, 17.2], 'concreto', PIEDRA);

  // ---- Stone wall, stepping up towards the left ----
  caja(15.2, 30.4, 0, 2.6, 0.3, 0.8, 'concreto', PIEDRA);
  caja(14.6, 15.2, 0, 2.95, 0.3, 0.8, 'concreto', PIEDRA);
  caja(13.9, 14.6, 0, 3.3, 0.3, 0.8, 'concreto', PIEDRA);
  cuad([13.9, 0, 0.3], [10, 0, 4.75], [10, 3.3, 4.75], [13.9, 3.3, 0.3], 'concreto', PIEDRA);
  cuad([13.9, 0, 0.8], [10.4, 0, 4.85], [10.4, 3.3, 4.85], [13.9, 3.3, 0.8], 'concreto', PIEDRA);
  cuad([13.9, 3.3, 0.3], [10, 3.3, 4.75], [10.4, 3.3, 4.85], [13.9, 3.3, 0.8], 'concreto', 0xaea18d);
  caja(4.8, 10, 0, 3.15, 0, 0.5, 'concreto', PIEDRA);
  caja(9.5, 10, 0, 3.15, 0.5, 4.85, 'concreto', PIEDRA);
  caja(4.8, 5.3, 0, 3.15, 0.5, 4.85, 'concreto', PIEDRA);
  caja(0.1, 4.8, 0, 2.95, 4.85, 5.3, 'concreto', PIEDRA);

  // irregular masonry courses in relief
  function sillares(x0, x1, top, z, semilla){
    const filas = 6, h = top / filas;
    for (let j = 0; j < filas; j++){
      let x = x0 + 0.03, i = 0;
      while (x < x1 - 0.1){
        const k = (i * 7 + j * 5 + semilla + i * j * 3) % 11;
        let fin = x + 0.5 + k * 0.05;
        if (fin > x1 - 0.25) fin = x1 - 0.03;
        caja(x, fin, j * h + 0.03, (j + 1) * h - 0.02, z - 0.04, z + 0.05,
          'concreto', tonos[(k + j) % tonos.length]);
        x = fin + 0.04;
        i++;
      }
    }
  }
  sillares(15.2, 30.4, 2.6, 0.3, 1);
  sillares(13.9, 15.2, 2.95, 0.3, 4);
  sillares(4.8, 10, 3.15, 0, 2);
  sillares(0.1, 4.8, 2.95, 4.85, 3);

  // loose coping stones on top
  for (let i = 0; i < 19; i++){
    const x = 15.3 + i * 0.79;
    caja(x, x + 0.55 + (i % 3) * 0.08, 2.58, 2.64 + (i % 4) * 0.015, 0.32, 0.78, 'concreto', tonos[(i * 5) % 6]);
  }
  // drain pipe
  caja(23.95, 24.15, 1.3, 1.5, 0.22, 0.4, 'liso', 0x25211f);

  // ---- Graffiti ----
  function trazo(pts, w, color){
    for (let i = 0; i < pts.length - 1; i++){
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * w / 2, ny = dx / l * w / 2, z = 0.25;
      cuad([a[0] - nx, a[1] - ny, z], [b[0] - nx, b[1] - ny, z],
        [b[0] + nx, b[1] + ny, z], [a[0] + nx, a[1] + ny, z], 'liso', color);
    }
  }
  const VERDE = 0x6f9a58, AZUL = 0x4c4a91, NEGRO = 0x2b2829, ROSA = 0xb99a98, GRIS = 0xaaa6a5;
  // green bubble letters
  for (let i = 0; i < 4; i++){
    const x = 22.3 + i * 0.9;
    pano('frente', x + 0.1, x + 0.78, 1.05, 2.3, 0.252, 'liso', 0x928984);
    trazo([[x, 1.2], [x, 2.1], [x + 0.2, 2.42], [x + 0.65, 2.42], [x + 0.87, 2.1], [x + 0.87, 1.2], [x + 0.65, 0.92], [x + 0.2, 0.92], [x, 1.2]], 0.08, VERDE);
    trazo([[x + 0.25, 1.2], [x + 0.3, 2.1], [x + 0.6, 1.7], [x + 0.55, 1.15]], 0.05, GRIS);
  }
  // blue / white piece
  pano('frente', 17.9, 18.9, 0.95, 2.4, 0.252, 'liso', GRIS);
  trazo([[16.7, 1.2], [17.0, 1.7], [17.0, 2.3]], 0.08, AZUL);
  trazo([[17.2, 2.2], [17.2, 1.3], [17.6, 1.2], [17.7, 2.3]], 0.08, AZUL);
  trazo([[17.9, 0.95], [17.9, 2.4], [18.3, 1.8], [18.9, 2.4], [18.5, 1.6], [18.95, 0.95]], 0.09, AZUL);
  trazo([[19.2, 2.3], [19.9, 1.9], [20.5, 2.45], [21.0, 1.9], [20.3, 0.85], [19.5, 1.6], [19.2, 2.3]], 0.09, AZUL);
  trazo([[19.6, 1.7], [20.1, 1.5], [20.8, 1.75]], 0.07, AZUL);
  // black tags
  trazo([[21.3, 1.8], [21.55, 2.15], [21.5, 1.65], [21.8, 2.1], [21.85, 1.65], [22.1, 2.0]], 0.045, NEGRO);
  trazo([[21.3, 1.45], [22.1, 1.5]], 0.05, NEGRO);
  trazo([[27.95, 2.5], [28.5, 2.45], [28.2, 2.4], [28.25, 1.95]], 0.09, NEGRO);
  trazo([[28.5, 2.5], [28.85, 1.95], [29.1, 2.5]], 0.09, NEGRO);
  trazo([[28.75, 1.3], [28.8, 1.8], [29.05, 1.35], [29.1, 1.8], [29.35, 1.75], [29.35, 1.35], [29.6, 1.75], [29.8, 1.35]], 0.05, NEGRO);
  // faded pink piece by the step
  for (let i = 0; i < 4; i++){
    const x = 14.0 + i * 0.6;
    trazo([[x, 1.1], [x + 0.05, 2.2], [x + 0.38, 2.15], [x + 0.4, 1.15]], 0.08, ROSA);
  }

  // ---- Post and barbed-wire fence with green mesh ----
  function cerca(xa, za, xb, zb, base, alto, n, mx, mz){
    for (let i = 0; i <= n; i++){
      const t = i / n, x = xa + (xb - xa) * t, z = za + (zb - za) * t;
      const h = alto - (i * 3 % 4) * 0.1;
      caja(x - 0.055, x + 0.055, base - 0.3, base + h, z - 0.055, z + 0.055, 'liso', i % 2 ? MADERA : 0x7d6a59);
    }
    for (let k = 0; k < 7; k++){
      const y = base + 0.2 + k * 0.23;
      cuad([xa, y, za], [xb, y, zb], [xb, y + 0.015, zb], [xa, y + 0.015, za], 'metal', ALAMBRE);
    }
    const ys = base + 0.95;
    cuad([xa + mx, T, za + mz], [xb + mx, T, zb + mz], [xb + mx, ys, zb + mz], [xa + mx, ys, za + mz], 'liso', MALLA);
    for (let i = 0; i <= n; i++){
      const t = Math.min(1, (i + 0.5) / n);
      const x = xa + mx + (xb - xa) * t, z = za + mz + (zb - za) * t;
      caja(x - 0.04, x + 0.04, T - 0.1, ys + 0.1, z - 0.04, z + 0.04, 'liso', 0x5b4b40);
    }
  }
  cerca(15.3, 0.55, 30.25, 0.55, 2.6, 2.1, 6, 0, 0.45);
  cerca(13.95, 0.6, 15.3, 0.55, 3.3, 1.6, 1, 0, 0.45);
  cerca(10.25, 4.8, 13.95, 0.6, 3.3, 1.6, 3, 0.1, 0.4);
  cerca(4.95, 0.25, 9.85, 0.25, 3.15, 1.6, 3, 0, 0.45);
  cerca(0.25, 5.1, 4.9, 5.1, 2.95, 1.6, 3, 0, 0.4);
  // plain fence on the right side
  for (let i = 0; i < 4; i++){
    caja(30.2, 30.3, T - 0.1, 4.3, 2.2 + i * 1.6, 2.3 + i * 1.6, 'liso', MADERA);
  }
  for (let k = 0; k < 5; k++){
    const y = 2.8 + k * 0.3;
    cuad([30.25, y, 0.55], [30.25, y, 7.1], [30.25, y + 0.015, 7.1], [30.25, y + 0.015, 0.55], 'metal', ALAMBRE);
  }

  // ---- INFERRED low house at the back of the terrace ----
  const hx0 = 5.5, hx1 = 16.5, hz0 = 10.5, hz1 = 16.7, hy = 5.0;
  const MURO = 0xcfc6b4, TEJA = 0x8a5745, MARCO = 0x5a4a3c;
  caja(hx0, hx1, T, hy, hz0, hz1, 'liso', MURO);
  caja(hx0 - 0.04, hx1 + 0.04, T, T + 0.35, hz0 - 0.04, hz1 + 0.04, 'concreto', PIEDRA);
  const zm = (hz0 + hz1) / 2;
  inclinado(hx0 - 0.3, hx1 + 0.3, hy - 0.05, hz0 - 0.35, 6.1, zm, 'ladrillo', TEJA);
  inclinado(hx0 - 0.3, hx1 + 0.3, hy - 0.05, hz1 + 0.35, 6.1, zm, 'ladrillo', TEJA);
  for (const x of [hx0, hx1]){
    cuad([x, hy, hz0], [x, hy, hz1], [x, 6.05, zm + 0.05], [x, 6.05, zm - 0.05], 'liso', MURO);
  }
  caja(hx0 - 0.3, hx1 + 0.3, hy - 0.12, hy - 0.02, hz0 - 0.35, hz0, 'liso', MARCO);
  caja(hx0 - 0.3, hx1 + 0.3, hy - 0.12, hy - 0.02, hz1, hz1 + 0.35, 'liso', MARCO);
  const op = { vidrio: 0x5d7480, marco: MARCO, nx: 3, ny: 1 };
  ventana('frente', 5.9, 8.2, 3.2, 4.7, hz0, op);
  ventana('frente', 8.6, 10.1, 3.2, 4.7, hz0, op);
  ventana('frente', 10.45, 11.55, T + 0.05, 4.7, hz0 - 0.04, { vidrio: 0x5d7480, marco: MARCO, nx: 2, ny: 2 });
  ventana('frente', 11.9, 13.4, 3.2, 4.7, hz0, op);
  ventana('frente', 13.8, 16.1, 3.2, 4.7, hz0, op);
  for (let i = 0; i < 3; i++){
    ventana('fondo', 6.5 + i * 3.5, 8.3 + i * 3.5, 3.4, 4.6, hz1, op);
  }
  ventana('izq', 12.6, 14.4, 3.4, 4.6, hx0, op);
  ventana('der', 12.6, 14.4, 3.4, 4.6, hx1, op);
}
