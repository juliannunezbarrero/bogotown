export const medidas = { ancho: 19, fondo: 28.5, alto: 13.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9e6049, OSC = 0x824b3b, COP = 0x8a5040, MARCO = 0x2b2927;
  const VID = 0x3d484d, CORT = 0xb4babb, NEGRO = 0x1d1e21, GRIS = 0x8b867e;
  const B = 2.9, T = 11.7, C = 12.05;
  const pisos = [[3.6, 5.65], [6.4, 8.4], [9.15, 11.05]];

  // ---------- main volumes ----------
  caja(3.55, 17, 0, B, 1.5, 12.6, 'ladrillo', LAD);          // recessed ground floor
  caja(3.55, 10.7, B, T, 0.3, 12.6, 'ladrillo', LAD);        // left block
  caja(10.7, 17, B, T, 0.65, 12.6, 'ladrillo', LAD);         // right block
  caja(2.4, 18, 0, T, 12.6, 27.5, 'ladrillo', LAD);          // wider rear block
  caja(0.12, 3.55, 0, 3.3, 10.95, 12.6, 'ladrillo', LAD);    // garage front
  caja(0.12, 2.4, 0, 3.3, 12.6, 28.3, 'ladrillo', LAD);      // garage / left terrace
  caja(17, 18.9, 0, 3.1, 1.5, 12.6, 'ladrillo', LAD);        // low right wing
  caja(18, 18.9, 0, 3.1, 12.6, 28.3, 'ladrillo', LAD);
  caja(2.4, 18, 0, 3.1, 27.5, 28.3, 'ladrillo', LAD);

  // soffits of the overhang
  const sof = (x0, x1, z0, z1) =>
    cuad([x0, B - 0.01, z0], [x1, B - 0.01, z0], [x1, B - 0.01, z1], [x0, B - 0.01, z1], 'liso', 0x6e5147);
  sof(3.9, 10.2, 0, 0.3);
  sof(3.55, 10.7, 0.3, 1.5);
  sof(11.2, 16.7, 0.35, 0.65);
  sof(10.7, 17, 0.65, 1.5);

  // ---------- facade frames: windows sit truly recessed ----------
  function bloque(xa, xb, wins, z0, z1, derecha){
    let x = xa;
    for (const w of wins){
      caja(x, w[0], B, T, z0, z1, 'ladrillo', LAD);
      x = w[1];
    }
    caja(x, xb, B, T, z0, z1, 'ladrillo', LAD);
    wins.forEach((w, k) => {
      let y = B;
      for (const p of pisos){
        caja(w[0], w[1], y, p[0], z0, z1, 'ladrillo', LAD);
        y = p[1];
      }
      caja(w[0], w[1], y, T, z0, z1, 'ladrillo', LAD);
      pisos.forEach((p, j) => {
        // soldier courses
        pano('frente', w[0] - 0.1, w[1] + 0.1, p[1], p[1] + 0.22, z0 - 0.015, 'ladrillo', OSC);
        pano('frente', w[0] - 0.1, w[1] + 0.1, p[0] - 0.14, p[0], z0 - 0.015, 'ladrillo', OSC);
        let v = VID;
        if (derecha && (j === 1 || (j === 0 && k === 1))) v = CORT;
        const corte = 0.42;
        const o = {vidrio: v, marco: MARCO, grosor: 0.06, saliente: 0.06};
        const g0 = derecha ? w[0] : w[0] + corte;
        const g1 = derecha ? w[1] - corte : w[1];
        const n0 = derecha ? w[1] - corte : w[0];
        if (!derecha && j === 1){
          // half-lowered white blinds on the middle floor
          const m = p[1] - (k === 0 ? 0.75 : 0.6);
          ventana('frente', g0, g1, p[0], m, z1, o);
          ventana('frente', g0, g1, m, p[1], z1, {vidrio: 0xc3c5c0, marco: MARCO, grosor: 0.04, saliente: 0.06});
        } else {
          ventana('frente', g0, g1, p[0], p[1], z1, o);
        }
        ventana('frente', n0, n0 + corte, p[0], p[1], z1, o);
      });
    });
    pano('frente', xa, xb, B, B + 0.2, z0 - 0.012, 'ladrillo', OSC);
  }
  bloque(3.9, 10.2, [[4.6, 6.7], [7.3, 9.4]], 0, 0.3, false);
  bloque(11.2, 16.7, [[12.0, 13.75], [14.4, 16.15]], 0.35, 0.65, true);

  // ---------- parapet / coping ----------
  const cop = (x0, x1, z0, z1) => caja(x0, x1, T, C, z0, z1, 'ladrillo', COP);
  cop(3.86, 10.3, -0.05, 0.3);
  cop(3.5, 3.86, 0.25, 12.6);
  cop(3.86, 10.7, 0.3, 0.6);
  cop(10.7, 16.75, 0.3, 0.7);
  cop(16.7, 17.05, 0.6, 12.6);
  cop(2.35, 3.86, 12.55, 12.9);
  cop(16.7, 18.05, 12.55, 12.9);
  cop(2.35, 2.7, 12.9, 27.2);
  cop(17.7, 18.05, 12.9, 27.2);
  cop(2.35, 18.05, 27.2, 27.55);
  techo(3.86, 16.7, 0.7, 12.6, T + 0.03, 'concreto', GRIS);
  techo(2.7, 17.7, 12.6, 27.2, T + 0.03, 'concreto', GRIS);
  caja(8.5, 11.5, T, 12.5, 15, 18.5, 'concreto', 0x99938a);
  caja(5, 6.4, T, 12.2, 19, 20.4, 'metal', 0x9a9d9e);
  caja(13.4, 14.8, T, 12.2, 19, 20.4, 'metal', 0x9a9d9e);

  // ---------- round brick chimney ----------
  const cx = 10.7, cz = 0.25;
  const pt = (r, y, i, n) => {
    const a = (i + 0.5) * Math.PI * 2 / n;
    return [cx + r * Math.cos(a), y, cz + r * Math.sin(a)];
  };
  function tronco(r0, r1, y0, y1, n, mat, col){
    for (let i = 0; i < n; i++)
      cuad(pt(r0, y0, i, n), pt(r0, y0, i + 1, n), pt(r1, y1, i + 1, n), pt(r1, y1, i, n), mat, col);
  }
  function disco(r, y, n, mat, col){
    for (let i = 0; i < n; i += 2)
      cuad([cx, y, cz], pt(r, y, i, n), pt(r, y, i + 1, n), pt(r, y, i + 2, n), mat, col);
  }
  disco(0.85, B - 0.02, 20, 'ladrillo', OSC);
  tronco(0.85, 0.85, B - 0.02, 12.3, 20, 'ladrillo', 0xa4664e);
  tronco(0.85, 0.95, 12.3, 12.38, 20, 'ladrillo', OSC);
  tronco(0.95, 0.95, 12.38, 12.52, 20, 'ladrillo', OSC);
  disco(0.95, 12.52, 20, 'ladrillo', OSC);
  tronco(0.74, 0.86, 12.52, 13.3, 8, 'ladrillo', LAD);
  // dark slots in the crown
  for (let i = 0; i < 8; i++){
    const mez = (r, y, t) => {
      const a = pt(r, y, i, 8), b = pt(r, y, i + 1, 8);
      return [a[0] + (b[0] - a[0]) * t, y, a[2] + (b[2] - a[2]) * t];
    };
    cuad(mez(0.785, 12.66, 0.25), mez(0.785, 12.66, 0.75), mez(0.865, 13.2, 0.75), mez(0.865, 13.2, 0.25), 'liso', 0x211b19);
  }
  tronco(0.86, 1.04, 13.3, 13.42, 8, 'ladrillo', OSC);
  tronco(1.04, 1.06, 13.42, 13.65, 8, 'ladrillo', COP);
  disco(1.06, 13.65, 8, 'concreto', 0x77655c);

  // ---------- ground floor, under the overhang ----------
  const og = {vidrio: 0x2c3336, marco: MARCO, grosor: 0.07, nx: 2};
  ventana('frente', 4.4, 6.7, 0.35, 2.6, 1.5, og);
  ventana('frente', 7.1, 9.4, 0.35, 2.6, 1.5, og);
  ventana('frente', 10.4, 12.5, 0.1, 2.65, 1.5, {vidrio: 0x465055, marco: MARCO, grosor: 0.08, nx: 2});
  caja(12.7, 13.2, 1.1, 2.1, 1.42, 1.5, 'metal', 0x2a2a2c);
  ventana('frente', 14.2, 15.5, 1.5, 2.6, 1.5, {vidrio: 0x7f8a8d, marco: MARCO, nx: 2});
  ventana('frente', 17.2, 18.7, 0.6, 2.7, 1.5, {vidrio: 0x9ba3a6, marco: MARCO, ny: 8, grosor: 0.05});

  // lettering on the right block
  aviso('frente', 11.75, 14.0, 3.17, 3.45, 0.32, 'CHICO RESERVADO', {fondo: LAD, tinta: 0x1e1715});
  aviso('frente', 11.75, 14.0, 2.95, 3.15, 0.32, 'CALLE 93 N° 9-48', {fondo: LAD, tinta: 0x1e1715});

  // ---------- left side ----------
  const oc = {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2};
  for (const p of pisos){
    ventana('izq', 4.3, 5.6, p[0] + 0.55, p[1] - 0.3, 3.55, oc);
    pano('izq', 4.2, 5.7, p[1] - 0.3, p[1] - 0.1, 3.535, 'ladrillo', OSC);
    for (const z of [13.6, 17.2, 20.8, 24.4])
      ventana('izq', z, z + 1.7, p[0] + 0.1, p[1], 2.4, oc);
  }
  ventana('izq', 7.4, 8.2, 1.5, 2.6, 3.55, {vidrio: VID, marco: MARCO});

  // garage with timber door
  pano('frente', 0.35, 3.3, 0, 2.3, 10.93, 'liso', 0x2c2320);
  for (let i = 0; i < 14; i++){
    const x = 0.45 + i * 0.196;
    caja(x, x + 0.18, 0.03, 2.2, 10.88, 10.95, 'liso', i % 2 ? 0x82492b : 0x8d5232);
  }
  pano('frente', 0.12, 3.5, 2.32, 2.52, 10.93, 'ladrillo', OSC);
  caja(1.72, 1.92, 2.62, 2.85, 10.83, 10.95, 'metal', 0x2a2a2c);
  caja(0.12, 3.5, 3.3, 3.45, 10.95, 11.2, 'ladrillo', COP);
  caja(0.12, 0.34, 3.3, 3.45, 11.2, 28.3, 'ladrillo', COP);
  techo(0.34, 2.4, 11.2, 28.3, 3.32, 'concreto', 0x9a8d80);
  baranda('izq', 11.2, 28.2, 3.45, 0.24, {alto: 0.8, color: 0x3a3a3a, vidrio: 0x9fb0b0});

  // ---------- right side ----------
  for (const p of pisos){
    ventana('der', 2.2, 3.4, p[0] + 0.1, p[1], 17, oc);
    ventana('der', 6.0, 7.0, p[0] + 0.6, p[1] - 0.2, 17, oc);
    ventana('der', 9.4, 10.4, p[0] + 0.6, p[1] - 0.2, 17, oc);
    for (const z of [13.6, 17.2, 20.8, 24.4])
      ventana('der', z, z + 1.7, p[0] + 0.1, p[1], 18, oc);
  }
  caja(17, 18.9, 3.1, 3.65, 1.5, 1.75, 'ladrillo', LAD);
  caja(18.68, 18.9, 3.1, 3.65, 1.75, 28.3, 'ladrillo', LAD);
  pano('frente', 17, 18.9, 2.72, 2.92, 1.485, 'ladrillo', OSC);
  techo(17, 18.68, 1.75, 12.6, 3.12, 'concreto', 0x9a8d80);
  baranda('frente', 17.02, 18.85, 3.65, 1.62, {alto: 0.95, color: 0x6c7270, vidrio: 0xa9b9b6});
  baranda('der', 1.65, 12.5, 3.65, 18.8, {alto: 0.95, color: 0x6c7270, vidrio: 0xa9b9b6});

  // ---------- back ----------
  for (const p of pisos)
    rejilla(3.2, 17.2, p[0] + 0.1, p[1], 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 27.5, oc);
    }, {margenX: 0.5, margenY: 0});
  ventana('fondo', 8, 11, 0.1, 2.5, 28.3, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- front garden: brick plinth and iron fence ----------
  caja(3.55, 18.9, 0, 0.1, -1.4, 1.5, 'concreto', 0xa39c90);
  function murete(x0, x1){
    caja(x0, x1, 0, 0.4, -1.45, -1.12, 'concreto', 0x948a7b);
    caja(x0, x1, 0.4, 0.8, -1.43, -1.14, 'ladrillo', LAD);
    caja(x0, x1, 0.8, 0.92, -1.48, -1.1, 'ladrillo', 0xa9705a);
    baranda('frente', x0 + 0.05, x1 - 0.05, 0.92, -1.29, {alto: 1.35, color: NEGRO, cada: 0.17});
  }
  murete(3.55, 11.3);
  murete(12.9, 18.4);
  caja(3.55, 3.85, 0, 0.92, -1.1, 1.5, 'ladrillo', LAD);
  baranda('izq', -1.2, 1.45, 0.92, 3.7, {alto: 1.35, color: NEGRO, cada: 0.17});
  baranda('frente', 11.3, 12.9, 0.1, -1.29, {alto: 2.1, color: NEGRO, cada: 0.15});
  for (const x of [3.6, 7.4, 11.25, 12.87, 15.6])
    caja(x, x + 0.09, 0, 2.45, -1.34, -1.25, 'metal', NEGRO);
  // brick pillar and wall at the right boundary
  caja(18.4, 18.9, 0, 3.0, -1.45, -0.9, 'ladrillo', LAD);
  caja(18.36, 18.94, 3.0, 3.14, -1.49, -0.86, 'ladrillo', COP);
  caja(18.6, 18.9, 0, 2.3, -0.9, 1.5, 'ladrillo', LAD);
  // white planters
  for (const x of [5.2, 9.6, 14.6, 17.4])
    caja(x, x + 0.4, 0.1, 0.8, 0.2, 0.6, 'liso', 0xcfc8ba);
}
