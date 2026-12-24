export const medidas = { ancho: 43.7, fondo: 21, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLOQUE = 0x99968c, CREMA = 0xcdc3a0, CREMA_OSC = 0xb0a686, OSCURO = 0x3b3d3a;
  const VIDRIO = 0x28302f, REJA = 0x47524c, LADR = 0xa5674c;
  const yMuro = 3.8, yBajo = 5.2, yAlto = 7.0, yFondo = 7.9;

  // Lot outline (right to left) and the recessed facade line behind it
  const F = [[43.7,0],[28.4,1.1],[20.4,2.6],[10.1,6.5],[4,10.7],[0,15.4]];
  const G = [[43.6,1],[28.5,2.1],[20.7,3.55],[10.6,7.4],[4.7,11.5],[1.3,15.4]];
  const B = [[43.5,21],[28.4,21],[20.4,21],[10.1,21],[6,21]];
  const vanos = [2,1,2,1,1];
  const mix = (a,b,t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t];
  const W = (i,t,s) => mix(mix(F[i],G[i],t), mix(F[i+1],G[i+1],t), s);
  const v = (p,y) => [p[0], y, p[1]];
  const franja = (i,t,s0,s1,y0,y1,m,c) => {
    const a = W(i,t,s0), b = W(i,t,s1);
    cuad(v(a,y0), v(b,y0), v(b,y1), v(a,y1), m, c);
  };
  const plano = (i,t0,t1,s0,s1,y,m,c) =>
    cuad(v(W(i,t0,s0),y), v(W(i,t0,s1),y), v(W(i,t1,s1),y), v(W(i,t1,s0),y), m, c);

  // Solid massing under the roof
  caja(28.6, 43.4, 0, 6.9, 2.3, 20.8, 'liso', CREMA_OSC);
  caja(20.9, 28.6, 0, 6.9, 3.8, 20.8, 'liso', CREMA_OSC);
  caja(10.8, 20.9, 0, 6.9, 7.7, 20.8, 'liso', CREMA_OSC);
  caja(6.2, 10.8, 0, 6.9, 11.3, 20.8, 'liso', CREMA_OSC);

  for (let i = 0; i < 5; i++) {
    const L = Math.hypot(F[i+1][0]-F[i][0], F[i+1][1]-F[i][1]);

    // Grey block wall with its coping
    franja(i, 0.15, 0, 1, 0, yMuro, 'ladrillo', BLOQUE);
    franja(i, 0.36, 0, 1, 0, yMuro, 'ladrillo', BLOQUE);
    plano(i, 0.15, 0.36, 0, 1, yMuro, 'concreto', 0xaaa595);
    franja(i, 0.12, 0, 1, 0, 0.3, 'concreto', 0x7d7a70);
    franja(i, 0.12, 0, 1, yMuro-0.14, yMuro, 'concreto', 0xaaa595);

    // Recessed facade and continuous glazing
    franja(i, 1, 0, 1, 0, yBajo, 'liso', OSCURO);
    franja(i, 0.96, 0, 1, 3.3, yBajo, 'vidrio', VIDRIO);
    franja(i, 0.93, 0, 1, 3.25, 3.35, 'metal', REJA);
    franja(i, 0.93, 0, 1, yBajo-0.1, yBajo, 'metal', REJA);
    franja(i, 0.93, 0, 1, 4.52, 4.58, 'metal', REJA);
    const nm = Math.round(L/1.5);
    for (let k = 0; k <= nm; k++) {
      const s = k/nm, d = 0.04/L;
      franja(i, 0.93, Math.max(0,s-d), Math.min(1,s+d), 3.3, yBajo, 'metal', REJA);
    }

    // Pickets on top of the block wall
    const nb = Math.round(L/0.32);
    for (let k = 0; k < nb; k++) {
      const s = (k+0.5)/nb, d = 0.018/L;
      franja(i, 0.25, s-d, s+d, yMuro, yMuro+0.72, 'metal', REJA);
    }
    franja(i, 0.24, 0, 1, yMuro+0.5, yMuro+0.55, 'metal', REJA);

    // Deep cream fascia, soffit and metal edge
    franja(i, 0.1, 0, 1, yBajo, yAlto-0.02, 'liso', CREMA);
    franja(i, 0.06, 0, 1, yBajo, yBajo+0.1, 'liso', CREMA_OSC);
    plano(i, 0.06, 1, 0, 1, yBajo, 'liso', 0x8e866e);
    franja(i, 0, 0, 1, yAlto-0.13, yAlto, 'metal', 0x8b8886);
    plano(i, 0, 0.1, 0, 1, yAlto-0.13, 'metal', 0x77736f);

    // Cream pilasters from the ground to the fascia
    for (let k = 0; k <= vanos[i]; k++) {
      if (k === vanos[i] && i < 4) continue;
      const s = k/vanos[i], d = 0.2/L;
      const s0 = Math.max(0,s-d), s1 = Math.min(1,s+d);
      franja(i, 0.05, s0, s1, 0, yBajo, 'concreto', 0xbbb294);
      franja(i, 0.4, s0, s1, 0, yBajo, 'concreto', 0xbbb294);
      for (const q of [s0,s1]) {
        const a = W(i,0.05,q), b = W(i,0.4,q);
        cuad(v(a,0), v(b,0), v(b,yBajo), v(a,yBajo), 'concreto', 0xaaa185);
      }
    }
  }

  // Metal gate and pedestrian door in the tree-covered stretch
  franja(2, 0.11, 0.10, 0.42, 0, 3.2, 'metal', 0x59645f);
  for (let k = 0; k <= 8; k++) {
    const s = 0.10 + 0.32*k/8;
    franja(2, 0.08, s-0.003, s+0.003, 0, 3.2, 'metal', 0x3c4541);
  }
  franja(2, 0.08, 0.095, 0.425, 3.2, 3.36, 'concreto', 0xbbb294);
  franja(2, 0.11, 0.60, 0.69, 0, 2.3, 'metal', 0x59645f);
  franja(2, 0.08, 0.595, 0.695, 2.3, 2.42, 'concreto', 0xbbb294);

  // Corrugated roof: narrow sheets rising towards the back
  const grises = [0xaaa7a3, 0x96938f, 0xb7b4af, 0x9f9b97];
  const vinos = [0x8d6f6d, 0xa19895, 0x7f6462, 0xaaa39f];
  for (let i = 0; i < 4; i++) {
    const n = Math.round(Math.abs(F[i+1][0]-F[i][0])/0.75);
    for (let k = 0; k < n; k++) {
      const s0 = k/n, s1 = (k+1)/n;
      const a = mix(F[i],F[i+1],s0), b = mix(F[i],F[i+1],s1);
      const c = mix(B[i],B[i+1],s1), d = mix(B[i],B[i+1],s0);
      const color = (i === 0 && k < 13) ? vinos[k%4] : grises[(k+i)%4];
      cuad(v(a,yAlto), v(b,yAlto), v(c,yFondo), v(d,yFondo), 'metal', color);
    }
  }
  cuad([4,yAlto,10.7], [2,yAlto,13.05], [0,yAlto,15.4], [6,7.4,15.4], 'metal', grises[0]);
  cuad([4,yAlto,10.7], [6,7.4,15.4], [6,7.65,18.2], [6,yFondo,21], 'metal', grises[1]);

  // Right party wall
  cuad([43.68,0,0.12], [43.48,0,20.9], [43.48,7.88,20.9], [43.68,yAlto,0.12], 'ladrillo', BLOQUE);

  // Rear wall
  pano('fondo', 6, 43.48, 0, 7.88, 20.9, 'ladrillo', LADR);
  pano('fondo', 6, 43.48, 0, 0.35, 20.93, 'concreto', 0x7d7a70);
  pano('fondo', 6, 43.48, 5.2, 5.45, 20.93, 'concreto', 0xa7a294);
  for (let k = 0; k < 7; k++) {
    const x = 8 + k*5.1;
    ventana('fondo', x, x+2.4, 3.4, 4.8, 20.91, {vidrio: VIDRIO, marco: REJA, nx: 3, ny: 1, saliente: 0.05});
  }

  // Left side, following the notch in the lot
  cuad([6,0,15.4], [6,0,20.9], [6,7.88,20.9], [6,7.4,15.4], 'ladrillo', LADR);
  cuad([0.2,0,15.4], [6,0,15.4], [6,7.38,15.4], [0.2,yAlto,15.4], 'ladrillo', BLOQUE);
  ventana('izq', 17, 19.2, 3.4, 4.8, 5.99, {vidrio: VIDRIO, marco: REJA, nx: 3, ny: 1, saliente: 0.05});
}
