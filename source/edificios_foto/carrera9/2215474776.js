export const medidas = { ancho: 33.8, fondo: 15.1, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a5f45, CR = 0xcdb884, RED = 0x6e2529, WH = 0xd2d3d0;
  const GL = 0x56636b, FR = 0xd6d8d6, DK = 0x35302e, ROOF = 0x8f8d88;
  const H = 2.45, N = 6, T = H * N;
  const ZF = 0.7, ZB = 14.3;            // front and back brick planes
  const CF = 0.95, CB = 14.05;          // shallow cream bays
  const RF = 1.7, RB = 13.3;            // deep stair recesses
  const X0 = 0.3, X1 = 33.4, W = 16.55;

  // Central mass
  caja(X0, X1, 0, T, RF, RB, 'liso', CR);

  const piers = [[0, 0.5], [2.0, 7.6], [9.2, 14.6], [16.05, 16.55]];
  const bays = [[0.5, 2.0], [14.6, 16.05]];
  const small = [[3.0, 4.4], [12.5, 13.9]];
  const big = [[5.3, 7.0], [9.9, 11.6]];
  // Storey (0 = ground) of the dark red surround on each large-window column
  const redFloor = [[3, 1], [4, 1]];

  for (let m = 0; m < 2; m++) {
    const o = X0 + m * W;
    for (const [a, b] of piers) {
      caja(o + a, o + b, 0, T, ZF, RF, 'ladrillo', BR);
      caja(o + a, o + b, 0, T, RB, ZB, 'ladrillo', BR);
    }
    for (const [a, b] of bays) {
      caja(o + a, o + b, 0, T, CF, RF, 'liso', CR);
      caja(o + a, o + b, 0, T, RB, CB, 'liso', CR);
    }

    for (let f = 0; f < N; f++) {
      const y = f * H;
      // Cream bay windows
      for (const [a, b] of bays) {
        ventana('frente', o + a + 0.1, o + b - 0.1, y + 0.85, y + 2.2, CF, {vidrio: GL, marco: FR, nx: 2});
        ventana('fondo', o + a + 0.1, o + b - 0.1, y + 0.85, y + 2.2, CB, {vidrio: GL, marco: FR, nx: 2});
      }
      // Bedroom windows
      for (const [a, b] of small) {
        ventana('frente', o + a, o + b, y + 0.8, y + 2.2, ZF, {vidrio: GL, marco: FR, nx: 2});
        ventana('fondo', o + a, o + b, y + 0.8, y + 2.2, ZB, {vidrio: GL, marco: FR, nx: 2});
      }
      // Tall living-room windows with a low fixed pane
      for (let k = 0; k < 2; k++) {
        const a = o + big[k][0], b = o + big[k][1];
        let p = ZF;
        if (redFloor[m][k] === f) {
          p = 0.58;
          caja(a - 0.36, b + 0.36, y + 0.08, y + 2.43, p, ZF, 'liso', RED);
        }
        ventana('frente', a, b, y + 0.42, y + 0.92, p, {vidrio: GL, marco: FR});
        ventana('frente', a, b, y + 0.92, y + 2.2, p, {vidrio: GL, marco: FR, nx: 2});
        ventana('fondo', a, b, y + 0.42, y + 2.2, ZB, {vidrio: GL, marco: FR, nx: 2});
      }
      // Stair recess
      if (f > 0) {
        ventana('frente', o + 7.75, o + 9.05, y + 0.75, y + 2.2, RF, {vidrio: GL, marco: FR, nx: 2});
      }
      ventana('fondo', o + 7.75, o + 9.05, y + 0.85, y + 2.2, RB, {vidrio: GL, marco: FR, nx: 2});
    }

    // Entrance inside the recess
    ventana('frente', o + 7.75, o + 9.05, 0.05, 2.15, RF, {vidrio: 0x3b444a, marco: DK, nx: 2, grosor: 0.09});
    caja(o + 7.6, o + 9.2, 2.3, 2.45, 0.6, RF, 'concreto', WH);
    caja(o + 7.6, o + 9.2, 0, 0.05, ZF, RF, 'concreto', 0x9b9892);

    // Rainwater downpipes next to the cream bays
    caja(o + 2.12, o + 2.23, 0, T, 0.6, ZF, 'metal', WH);
    caja(o + 14.37, o + 14.48, 0, T, 0.6, ZF, 'metal', WH);
    caja(o + 2.12, o + 2.23, 0, T, ZB, 14.4, 'metal', WH);
  }

  // Brick plinth joint at the base of the front piers
  for (let m = 0; m < 2; m++) {
    const o = X0 + m * W;
    caja(o + 2.25, o + 7.6, 0, 0.25, 0.65, ZF, 'concreto', 0x8a7d72);
    caja(o + 9.2, o + 14.35, 0, 0.25, 0.65, ZF, 'concreto', 0x8a7d72);
  }

  // Pale eaves and low-pitched roof
  caja(X0, X1, T, T + 0.25, 0.58, 14.42, 'liso', WH);
  const yE = T + 0.26, yR = 15.6, zR = 7.5;
  cuad([X0, yE, 0.58], [X1, yE, 0.58], [X1, yR, zR], [X0, yR, zR], 'concreto', ROOF);
  cuad([X0, yR, zR], [X1, yR, zR], [X1, yE, 14.42], [X0, yE, 14.42], 'concreto', ROOF);
  caja(X0, X1, yR - 0.06, yR + 0.04, zR - 0.15, zR + 0.15, 'concreto', 0x7d7b77);

  // Gable walls: stepped brick panels divided by cream strips with slim windows
  const strips = [3.4, 6.0, 8.4, 11.0], sw = 0.6;
  const panels = [
    [ZF, 3.4, 15.7], [4.0, 6.0, 16.1], [6.6, 8.4, 16.1],
    [9.0, 11.0, 16.1], [11.6, ZB, 15.7]
  ];
  for (let s = 0; s < 2; s++) {
    const left = s === 0;
    const cara = left ? 'izq' : 'der';
    const wall = left ? X0 : X1;
    caja(left ? X0 : X1 - 0.2, left ? X0 + 0.2 : X1, T, 15.65, 1.0, 14.0, 'ladrillo', BR);
    for (const [a, b, top] of panels) {
      const xa = left ? 0 : X1, xb = left ? X0 : 33.7;
      caja(xa, xb, 0, top, a, b, 'ladrillo', BR);
      // thin coping, flush with the declared height
      techo(xa, xb, a, b, top, 'concreto', 0xa39a90);
    }
    for (const z of strips) {
      const p = left ? wall - 0.02 : wall + 0.02;
      caja(left ? p : wall, left ? wall : p, 0, 15.65, z, z + sw, 'liso', CR);
      for (let f = 0; f < N; f++) {
        ventana(cara, z + 0.06, z + sw - 0.06, f * H + 0.8, f * H + 2.2, p,
          {vidrio: GL, marco: FR, grosor: 0.05});
      }
    }
  }
}
