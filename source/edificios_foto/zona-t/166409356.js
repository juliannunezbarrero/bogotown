export const medidas = { ancho: 19.4, fondo: 33.4, alto: 22.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb5aa8d, JUNTA = 0x978c71, LADR = 0x9a4d35, TERRA = 0xa05a43;
  const MARCO = 0x2b2422, VID = 0x5f7079, REMATE = 0x6f675a, GRAVA = 0x8b8880;
  const N = 7, BASE = 1.15, FH = 2.65, H = 20.3, RT = 19.8, BANDA = 19.42, REC = 0.12;
  const vy0 = i => BASE + i * FH + 0.9;
  const vy1 = i => BASE + i * FH + 2.3;
  const fuera = c => (c === 'frente' || c === 'izq') ? -1 : 1;

  // slab whose outer face is plane p, with thickness d inwards
  function losa(c, a0, a1, y0, y1, p, d, mat, col){
    const q = p - fuera(c) * d, m = Math.min(p, q), M = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, m, M, mat, col);
    else caja(m, M, y0, y1, a0, a1, mat, col);
  }
  function piedra(c, a0, a1, p){
    losa(c, a0, a1, 0, BANDA, p, 0.2, 'concreto', PIEDRA);
    const q = p + fuera(c) * 0.012;
    for (let k = 1; k * FH / 3 < BANDA; k++){
      const y = k * FH / 3;
      pano(c, a0, a1, y - 0.012, y + 0.012, q, 'liso', JUNTA);
    }
    const n = Math.max(1, Math.round((a1 - a0) / 1.0));
    for (let k = 1; k < n; k++){
      const a = a0 + (a1 - a0) * k / n;
      pano(c, a - 0.011, a + 0.011, 0, BANDA, q, 'liso', JUNTA);
    }
  }
  function corona(c, a0, a1, p){
    losa(c, a0, a1, BANDA, H, p, 0.25, 'concreto', PIEDRA);
    losa(c, a0, a1, H, H + 0.06, p + fuera(c) * 0.03, 0.31, 'metal', REMATE);
  }
  // stone wall with recessed vertical strips of brick and windows
  function muro(c, a0, a1, p, franjas, nx){
    let a = a0;
    for (const f of franjas){
      if (f[0] - a > 0.05) piedra(c, a, f[0], p);
      const q = p - fuera(c) * REC;
      for (let i = 0; i < N; i++)
        ventana(c, f[0] + 0.02, f[1] - 0.02, vy0(i), vy1(i), q, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: nx || 1});
      a = f[1];
    }
    if (a1 - a > 0.05) piedra(c, a, a1, p);
    corona(c, a0, a1, p);
  }

  // ---------- Brick volumes ----------
  caja(1.22, 5.56, 0, RT, 0.37, 18.38, 'ladrillo', LADR);      // left wing
  caja(0.22, 1.3, 0, RT, 0.95, 18.38, 'ladrillo', LADR);       // its set-back corner
  caja(13.24, 17.7, 0, RT, 0.17, 17.93, 'ladrillo', LADR);     // right wing
  caja(17.6, 19.1, 0, RT, 0.8, 17.93, 'ladrillo', LADR);       // its set-back corner
  caja(5.5, 13.3, 0, RT, 7.72, 18.0, 'ladrillo', LADR);        // centre
  caja(4.07, 11.7, 0, RT, 17.9, 32.98, 'ladrillo', LADR);      // rear block
  caja(11.6, 19.0, 0, RT, 22.52, 32.98, 'ladrillo', LADR);

  // ---------- Street facade ----------
  muro('frente', 1.1, 5.68, 0.25, [[4.1, 4.7]]);
  muro('frente', 13.12, 17.8, 0.05, [[14.2, 14.8]]);
  // stone returns beside the set-back corners
  caja(1.1, 1.3, 0, H, 0.45, 1.05, 'concreto', PIEDRA);
  caja(17.6, 17.8, 0, H, 0.25, 0.9, 'concreto', PIEDRA);

  // Corner windows
  for (let i = 0; i < N; i++){
    const o = {vidrio: VID, marco: MARCO, grosor: 0.07};
    if (i >= 3){
      ventana('frente', 0.2, 1.08, vy0(i), vy1(i), 0.95, o);
      ventana('izq', 0.93, 1.9, vy0(i), vy1(i), 0.22, o);
    } else {
      ventana('frente', 0.34, 1.08, vy0(i), vy1(i), 0.95, o);
    }
    ventana('frente', 17.82, 19.12, vy0(i), vy1(i), 0.8, {vidrio: VID, marco: MARCO, grosor: 0.07, nx: 2});
    ventana('der', 0.78, 1.9, vy0(i), vy1(i), 19.1, {vidrio: VID, marco: MARCO, grosor: 0.07, nx: 2});
    // thin dark sills
    caja(0.17, 1.1, vy0(i) - 0.06, vy0(i), 0.88, 1.0, 'metal', MARCO);
    caja(17.8, 19.17, vy0(i) - 0.06, vy0(i), 0.73, 0.85, 'metal', MARCO);
  }
  corona('frente', 0.1, 1.1, 0.9);
  corona('izq', 0.9, 2.0, 0.1);
  corona('frente', 17.8, 19.22, 0.75);
  corona('der', 0.75, 2.0, 19.22);

  // Street number
  aviso('frente', 1.3, 2.2, 3.12, 3.42, 0.215, '78-51', {fondo: PIEDRA, tinta: 0x1c1a18});

  // ---------- Recessed centre ----------
  piedra('frente', 8.75, 9.8, 7.6);
  corona('frente', 5.6, 13.2, 7.6);
  for (let i = 0; i < N; i++){
    const o = {vidrio: VID, marco: MARCO, grosor: 0.06};
    for (const v of [[5.75, 8.7], [9.85, 13.05]]){
      ventana('frente', v[0], v[0] + 0.55, vy0(i), vy1(i), 7.72, o);
      ventana('frente', v[0] + 0.55, v[1] - 0.6, vy0(i), vy1(i), 7.72, o);
      ventana('frente', v[1] - 0.6, v[1], vy0(i), vy1(i), 7.72, o);
      caja(v[0], v[1], vy0(i) - 0.06, vy0(i), 7.63, 7.75, 'metal', MARCO);
    }
  }
  // brick and terracotta planter at the foot of the courtyard
  caja(5.68, 13.12, 0, 0.75, 7.36, 7.75, 'ladrillo', LADR);
  caja(5.68, 13.12, 0.75, 1.65, 7.32, 7.75, 'liso', TERRA);
  pano('frente', 5.7, 13.1, 1.19, 1.22, 7.308, 'liso', 0x6e3a2b);
  for (let k = 1; k < 7; k++)
    pano('frente', 5.7 + k * 1.057 - 0.012, 5.7 + k * 1.057 + 0.012, 0.75, 1.65, 7.308, 'liso', 0x6e3a2b);
  baranda('frente', 5.72, 13.08, 1.65, 7.4, {alto: 0.9, color: 0x1f1d1c, cada: 0.2});

  // ---------- Courtyard side walls ----------
  muro('der', 0.45, 7.7, 5.68, [[2.8, 3.4], [6.0, 6.9]]);
  muro('izq', 0.25, 7.7, 13.12, [[2.6, 3.2], [5.6, 6.6]]);

  // ---------- Outer sides ----------
  muro('izq', 2.0, 18.5, 0.1, [[7.4, 8.6], [13.4, 14.7]]);
  muro('der', 2.0, 18.05, 19.22, [[7.4, 8.6], [9.2, 10.4], [13.6, 14.9]]);
  caja(19.2, 19.3, 0, H, 8.85, 8.95, 'metal', 0x8d8674); // downpipe

  // Entrance door on the left side passage
  ventana('izq', 10.1, 11.9, 0.05, 2.45, 0.1, {vidrio: 0x3f4b50, marco: MARCO, grosor: 0.09, nx: 2});

  // Planter filling the right corner setback
  caja(17.8, 19.2, 0, 1.3, 0.1, 0.85, 'ladrillo', LADR);
  caja(17.8, 19.25, 1.3, 1.48, 0.06, 0.85, 'liso', TERRA);
  // Low planter at the left corner
  caja(0.1, 1.1, 0, 0.6, 0.3, 1.0, 'liso', TERRA);

  // ---------- Rear faces of the wings ----------
  muro('fondo', 0.1, 4.1, 18.5, []);
  muro('fondo', 15.1, 19.22, 18.05, [[16.6, 17.6]]);

  // Oblique wall of the side court
  cuad([11.78, 0, 22.4], [15.12, 0, 18.03], [15.12, H, 18.03], [11.78, H, 22.4], 'concreto', PIEDRA);
  cuad([11.7, RT + 0.03, 17.9], [15.1, RT + 0.03, 17.9], [13.4, RT + 0.03, 20.25], [11.7, RT + 0.03, 22.45], 'concreto', GRAVA);

  // ---------- Rear block ----------
  muro('frente', 11.75, 19.12, 22.4, []);
  muro('izq', 18.4, 33.1, 3.95, [[22.0, 23.2], [27.2, 28.4]]);
  muro('der', 22.6, 33.1, 19.12, [[24.8, 26.0], [28.9, 30.1]]);
  muro('fondo', 3.95, 19.12, 33.1, [[5.5, 7.5], [9.0, 11.0], [12.4, 14.4], [15.9, 17.9]], 2);

  // ---------- Roofs ----------
  const yt = RT + 0.03;
  techo(1.2, 5.5, 0.4, 18.3, yt, 'concreto', GRAVA);
  techo(0.25, 1.2, 1.0, 18.3, yt, 'concreto', GRAVA);
  techo(5.5, 13.3, 7.75, 17.9, yt, 'concreto', GRAVA);
  techo(13.3, 17.7, 0.2, 17.9, yt, 'concreto', GRAVA);
  techo(17.7, 19.05, 0.85, 17.9, yt, 'concreto', GRAVA);
  techo(5.5, 11.7, 17.9, 32.95, yt, 'concreto', GRAVA);
  techo(4.1, 5.5, 18.3, 32.95, yt, 'concreto', GRAVA);
  techo(11.7, 18.98, 22.55, 32.95, yt, 'concreto', GRAVA);

  // Lift and stair housing, set well back from the street
  caja(7.4, 11.2, RT, 21.85, 13.6, 17.6, 'ladrillo', LADR);
  caja(7.3, 11.3, 21.85, 22.0, 13.5, 17.7, 'concreto', PIEDRA);
  ventana('frente', 8.4, 10.2, 20.7, 21.5, 13.6, {vidrio: VID, marco: MARCO, nx: 2});
}
