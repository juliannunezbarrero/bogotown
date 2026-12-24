export const medidas = { ancho: 20.1, fondo: 33.8, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xdcc9a0, CREMA2 = 0xd2be94, GRIS = 0xb3b7c3, TAPA = 0x7f7f88;
  const MARCO = 0x4a4038, BLANCO = 0xd9d8d2, LOSA = 0x9a9690;
  const CORTINA = 0xb9bec2, OSCURO = 0x66727c, AZUL = 0x2465a0;
  const W = 20.1, R = 0.5, ROOF = 14.4, ZM = 18, ZB = 33.6;
  const paso = 2.6, alfeizar = 1.9, dintel = 3.4;

  // main volumes: full-width front body and narrower rear body
  caja(0, W, 0, ROOF, R, ZM, 'concreto', CREMA2);
  caja(3, 17.1, 0, ROOF, ZM, ZB, 'concreto', CREMA2);
  techo(0.2, W - 0.2, 1, ZM - 0.2, ROOF + 0.02, 'concreto', LOSA);
  techo(3.2, 16.9, ZM, ZB - 0.2, ROOF + 0.02, 'concreto', LOSA);

  // blank side walls, painted white behind the cream front return
  pano('der', 2.2, ZM, 0, ROOF, W - 0.005 + 0.004, 'liso', BLANCO);
  cuad([W, 0, 2.2], [W, 0, 2.2 + 0.01], [W, ROOF, 2.2 + 0.01], [W, ROOF, 2.2], 'liso', CREMA);

  // front skin: solid piers, [x0, x1, top height]
  const pilas = [
    [0, 1.1, 15.4], [3.5, 4.0, 15.4],
    [4.6, 5.0, 15.35], [6.6, 6.9, 15.35], [9.6, 10.5, 14.95],
    [13.2, 13.5, 15.35], [15.1, 15.5, 15.35],
    [16.1, 16.6, 15.4], [19.0, W, 15.4]
  ];
  for (const [a, b, h] of pilas) caja(a, b, 0, h, 0, R, 'concreto', CREMA);

  // recessed vertical strips, with a slim downpipe-like rib
  caja(4.0, 4.6, 0, 15.1, 0.3, R, 'concreto', CREMA2);
  caja(15.5, 16.1, 0, 15.1, 0.3, R, 'concreto', CREMA2);
  caja(4.22, 4.34, 0, 15.1, 0.2, 0.3, 'liso', CREMA);
  caja(15.76, 15.88, 0, 15.1, 0.2, 0.3, 'liso', CREMA);

  // window columns: [x0, x1, top height, side of the narrow sash, ground type]
  const cols = [
    [1.1, 3.5, 15.4, 1, 'azul'],
    [5.0, 6.6, 15.35, 0, 'azul'],
    [6.9, 9.6, 14.95, 1, 'azul'],
    [10.5, 13.2, 14.95, -1, 'puerta'],
    [13.5, 15.1, 15.35, 0, 'vidrio'],
    [16.6, 19.0, 15.4, -1, 'persiana']
  ];
  cols.forEach(([a, b, h, lado, tipo], c) => {
    // ground floor
    const y0 = tipo === 'puerta' ? 0.15 : (tipo === 'azul' ? 1.0 : alfeizar);
    caja(a, b, 0, y0, 0, R, 'concreto', CREMA);
    if (tipo === 'puerta') {
      ventana('frente', a, a + 0.8, y0, dintel, R, {vidrio: OSCURO, marco: MARCO});
      ventana('frente', a + 0.8, b, y0, dintel - 0.6, R, {vidrio: 0x4b565e, marco: MARCO, nx: 2, grosor: 0.09});
      ventana('frente', a + 0.8, b, dintel - 0.6, dintel, R, {vidrio: OSCURO, marco: MARCO});
    } else {
      ventana('frente', a, b, y0, dintel, R, {vidrio: tipo === 'azul' ? AZUL : OSCURO, marco: MARCO, nx: 2});
    }
    // upper floors
    for (let i = 1; i <= 4; i++) {
      const s = alfeizar + paso * i, t = dintel + paso * i;
      caja(a, b, t - paso, s, 0, R, 'concreto', CREMA);
      const v = (i * 2 + c) % 5 === 0 ? OSCURO : ((i + c) % 3 === 0 ? 0x929da5 : CORTINA);
      if (lado === 0) {
        ventana('frente', a, b, s, t, R, {vidrio: v, marco: MARCO});
      } else {
        const m = lado > 0 ? b - 0.45 : a + 0.45;
        ventana('frente', a, m, s, t, R, {vidrio: lado > 0 ? v : OSCURO, marco: MARCO});
        ventana('frente', m, b, s, t, R, {vidrio: lado > 0 ? OSCURO : v, marco: MARCO});
      }
    }
    // wall over the top window, up to the parapet
    caja(a, b, dintel + paso * 4, h, 0, R, 'concreto', CREMA);
  });

  // roller blinds on the lower right bay
  for (let k = 0; k < 6; k++) {
    caja(17.1, 18.93, 5.93 - k * 0.12 - 0.09, 5.93 - k * 0.12, 0.42, R, 'liso', 0xcfc4ac);
    caja(17.1, 18.93, 3.33 - k * 0.12 - 0.09, 3.33 - k * 0.12, 0.42, R, 'liso', 0xcfc4ac);
  }

  // projecting grey planter bands with dark coping
  for (let i = 1; i <= 4; i++) {
    const s = alfeizar + paso * i;
    for (const [a, b] of [[0.95, 3.9], [4.9, 15.2], [16.2, 19.15]]) {
      caja(a, b, s - 0.9, s - 0.06, -0.35, 0, 'concreto', GRIS);
      caja(a - 0.05, b + 0.05, s - 0.06, s, -0.41, 0, 'liso', TAPA);
    }
  }

  // raised returns of the front parapet
  caja(0, 0.2, ROOF, 15.4, R, 3.2, 'concreto', CREMA);
  caja(W - 0.2, W, ROOF, 15.4, R, 3.2, 'concreto', CREMA);
  caja(4.6, 4.8, ROOF, 15.35, R, 2.2, 'concreto', CREMA);
  caja(15.3, 15.5, ROOF, 15.35, R, 2.2, 'concreto', CREMA);
  // perimeter parapets
  caja(0, 0.2, ROOF, 14.9, 3.2, ZM, 'concreto', BLANCO);
  caja(W - 0.2, W, ROOF, 14.9, 3.2, ZM, 'concreto', BLANCO);
  caja(0.2, 3.2, ROOF, 14.9, ZM - 0.2, ZM, 'concreto', CREMA2);
  caja(16.9, W - 0.2, ROOF, 14.9, ZM - 0.2, ZM, 'concreto', CREMA2);
  caja(3, 3.2, ROOF, 14.9, ZM, ZB, 'concreto', CREMA2);
  caja(16.9, 17.1, ROOF, 14.9, ZM, ZB, 'concreto', CREMA2);
  caja(3.2, 16.9, ROOF, 14.9, ZB - 0.2, ZB, 'concreto', CREMA2);

  // roof terrace: metal frame, railing and dark sloping panels
  const HIERRO = 0x56636f;
  for (const x of [10.2, 12.5, 14.8]) for (const z of [1.6, 4.6])
    caja(x, x + 0.06, ROOF, 16.3, z, z + 0.06, 'metal', HIERRO);
  for (const z of [1.6, 4.6]) caja(10.2, 14.86, 16.24, 16.3, z, z + 0.06, 'metal', HIERRO);
  for (const x of [10.2, 14.8]) caja(x, x + 0.06, 16.24, 16.3, 1.6, 4.66, 'metal', HIERRO);
  baranda('frente', 5.2, 14.8, ROOF, 1.3, {alto: 1.0, color: HIERRO, cada: 0.8});
  for (let k = 0; k < 4; k++) {
    const x = 5.4 + k * 1.2;
    inclinado(x, x + 1.12, ROOF, 1.8, 15.7, 3.8, 'liso', 0x252d38);
    caja(x + 0.5, x + 0.56, ROOF, 15.69, 3.74, 3.8, 'metal', HIERRO);
  }

  // stair and lift housing, set back out of street view
  caja(8, 12, ROOF, 16.5, 13, 17.5, 'concreto', CREMA2);
  caja(7.9, 12.1, 16.5, 16.6, 12.9, 17.6, 'concreto', LOSA);
  ventana('fondo', 9.2, 10.4, 14.95, 16.1, 17.5, {vidrio: OSCURO, marco: MARCO});

  // rear facade, light-well sides and rear of the front body (inferred)
  for (let i = 0; i <= 4; i++) {
    const s = alfeizar + paso * i, t = dintel + paso * i;
    for (const [a, b] of [[3.8, 5.6], [6.4, 9.3], [10.8, 13.7], [14.5, 16.3]])
      ventana('fondo', a, b, s, t, ZB, {vidrio: (i + a) % 2 < 1 ? CORTINA : OSCURO, marco: MARCO, nx: 2});
    for (const z of [20, 24, 28.5]) {
      ventana('izq', z, z + 1.9, s, t, 3, {vidrio: OSCURO, marco: MARCO, nx: 2});
      ventana('der', z, z + 1.9, s, t, 17.1, {vidrio: OSCURO, marco: MARCO, nx: 2});
    }
    ventana('fondo', 0.7, 2.3, s, t, ZM, {vidrio: OSCURO, marco: MARCO, nx: 2});
    ventana('fondo', 17.8, 19.4, s, t, ZM, {vidrio: OSCURO, marco: MARCO, nx: 2});
    if (i > 0) caja(3, 17.1, s - 0.75, s - 0.6, ZB, ZB + 0.1, 'concreto', GRIS);
  }
}
