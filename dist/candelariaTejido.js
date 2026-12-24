// Tejido corriente de La Candelaria: casas coloniales de uno y dos pisos,
// casas republicanas y algunos edificios sobrios en lugar del generador
// genérico, entre la Calle 7 y la Av. Jiménez y entre la Carrera 6 y la
// Circunvalar. Cada predio largo se parte en casas por su frente; todo sale
// de una semilla estable por predio. Se dibuja con el lote de la celda y los
// materiales compartidos, más un único material nuevo de teja de barro.
import {conjuntoDe} from './sedes.js'
import {altura} from './relieve.js'
const {abs,min,max,floor,ceil,round,hypot,sqrt,PI,sin}=Math

// Piezas singulares de otros frentes (sobre todo `hitos`, centroHitos.js).
// Un predio que contenga uno de estos puntos no es de este módulo. Para
// ampliar: agregar [nombre,x,z] y correr `node source/tejido_candelaria.mjs`,
// o agregar el id a `excluidosIds`, que se respeta sin regenerar nada.
export const excluidos=[
 ['Santuario del Carmen',2013,9255],['Santuario del Carmen, nave',2004,9215],
 ['Camarín del Carmen',1996,9169],
 ['Iglesia de La Candelaria',2121,8908],
 ['Santa Clara',1624,9157],
 ['San Ignacio',1811,9072],
 ['Palacio de San Carlos',1926,9066],
 ['Museo Colonial',1850,9072],
 ['Colegio de San Bartolomé',1802,9107],
 ['Edificio Avianca',1835,8339],
 ['Teatro Colón',1934,9012],
 ['Casa de la Moneda',2011,8946],
 ['Museo Botero',2051,8957],
 ['Biblioteca Luis Ángel Arango',2061,8885],
 ['Centro Cultural García Márquez',1925,8901],
 ['Capilla del Chorro de Quevedo',2364,8710]
]
// Ids que reclama centroHitos.js (reemplazosHitos): Carmen, Avianca, San
// Bartolomé, San Ignacio, Museo Colonial, San Carlos, iglesia y convento de
// La Candelaria y Santa Clara.
export const excluidosIds=new Set([2220623414,2220856880,2220619312,2220631563,2220631564,2220631565,
 2220631566,2220631578,2220852809,2220852808,1783339862,2220394089,
 // Universidades (universidadesCandelaria.js).
 1206915163,1778507772,1443185531,211509797,1010847897,2113481379,1725094913,695383515,1323566001,1474177152,1423203290,1429183064,413919824,2221061735,2221061736,2221061737,
 2220623388,2220623389,2220848668,2220848670,2220848671,
 // Teatros y sus vecinos (teatrosHistorico.js).
 2220631574,2220856832,2220856835,962823925,56652602])
export const region={x0:1860,x1:2720,z0:8525,z1:9425}
// La Calle 12F, de la Carrera 4 a la 1, queda por fuera de la región: sólo las casas que dan a ella.
const eje12F=[[2216,8379],[2273,8381],[2377,8384],[2399,8383],[2432,8392],[2483,8402]]
const a12F=(x,z)=>min(...eje12F.slice(1).map(([c,e],i)=>{
 const [a,b]=eje12F[i],u=c-a,v=e-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)))
 return hypot(a+u*t-x,b+v*t-z)
}))
const en12F=(x,z)=>x>2212&&x<2486&&z<8425&&a12F(x,z)<26
// Casas vistas en foto junto al Externado: color, tipo y balcón.
const retoques={
 // Bienestar Universitario y su vecina, frente a la portería.
 1405469370:{tipo:'colonial',balcon:'ventanas',muro:'#EBD7A2',zocalo:'#1F3F36',carp:'#8A5A2C'},477599213:{tipo:'colonial',balcon:'ventanas',muro:'#EBD7A2',zocalo:'#1F3F36',carp:'#8A5A2C'},
 1500892173:{tipo:'colonial',balcon:'ventanas',muro:'#F4F1EA',zocalo:'#A53A2C',carp:'#96302A'},
 // Esquina norte de la Calle 12 y La Carreta.
 298500900:{tipo:'colonial',balcon:'ventanas',muro:'#EFE7DC',zocalo:'#C98A6A',carp:'#8C3A2C'},973113921:{tipo:'colonial',balcon:'ventanas',muro:'#EAD9A0',zocalo:'#DCC78C',carp:'#5A3526'},159021023:{tipo:'colonial',balcon:'ventanas',muro:'#EAD9A0',zocalo:'#DCC78C',carp:'#5A3526'},
 // Consultorio Jurídico.
 1736049403:{tipo:'colonial',balcon:'ventanas',muro:'#ECD79B',zocalo:'#A08A5E',carp:'#6B3A22'},
 // Curva de la Calle 12B con Carrera 1, junto a la Casa de las Mandolinas.
 404935940:{tipo:'republicana',balcon:'ninguno',muro:'#DFA446',zocalo:'#C98A1E',carp:'#2F6A4A',moldura:'#F2EEE4'},188816124:{tipo:'republicana',balcon:'ninguno',muro:'#DFA446',zocalo:'#C98A1E',carp:'#2F6A4A',moldura:'#F2EEE4'},985103715:{tipo:'colonial',balcon:'ventanas',muro:'#E3BB78',zocalo:'#22363C',carp:'#24343C'},
 // Calle 11, bajando del Edificio D.
 1298522313:{tipo:'colonial',balcon:'ventanas',muro:'#EEF0EE',zocalo:'#B8324A',carp:'#2C2523'},740373009:{muro:'#E2C98C',zocalo:'#2F5A4A',carp:'#8A5A2C'},1937596545:{muro:'#E2C98C',zocalo:'#2F5A4A',carp:'#8A5A2C'}
}
export const celdasTejido=['9_33','10_33','7_34','7_35','7_36','7_37','8_34','8_35','8_36','8_37','9_34','9_35','9_36','9_37','10_34','10_35','10_36','10_37']

// Inicio de predios generados por source/tejido_candelaria.mjs
const tabla={
 '9_33':'3p4djg 3rloa7 3z5j44 6q1p3u 7ufvr5 8wqbol 994srl a1kgle aj9qsl cdgq5b ctxjfw m955qm mvrzg0 ona5lh rdxjkc tg7oz2 uuopdw v6w1e8 v7nh37 y7liau yd2fsx',
 '10_33':'24m281 8b0mtb jjvorn xftgf7 zami3q',
 '7_34':'10q3nz2 10q3nzi 10q3nzl 10q3nzn 10q3nzq',
 '7_35':'10q3r49 10q3r4a 10q3r4v 10q3r4w 10q3r4x 10q3r4y 10q3r4z 10q3r5j 10q3r5k 10q3r5s 10q3r5v 10q3r5w 10q3r5x 10q3r5y 10q3r5z',
 '7_36':'10q3ua0 10q3ua2 10q3uae 10q3uag 10q3uah 10q3uaj 10q3uak 10q3ual 10q3uam',
 '7_37':'10q3xg6 10q3xg7 10q3xg8 10q3xg9 10q3xga 10q3xgb 10q3xgc 10q3xgd 10q3xge 10q3xgf 10q3xgg 10q3xgh 10q3xgi',
 '8_34':'10q8hs5 10q8hs6 10q8hsg 10q8hsh 10q8hsi 10q8hsj 10q8hsl 10q8hsm 10q8hsn 10q8hso 10q8hsp 10q8hsq 10q8hsr 10q8hst 10q8hsw 10q8hsx 10q8hsy 10q8hsz 10q8ht0 10q8ht1 10q8ht2 10q8ht3 10q8ht4 10q8ht5 10q8ht6 10q8ht7 10q8ht8 10q8hta 10q8htb 10q8htc 10q8htd 10q8hte 10q8htf 10q8htg 10q8hto 10q8htp 10q8htx 10q8hty 10q8htz 10q8hu2 10q8hu3 10q8hu4 10q8hu5 10q8hu6 10q8hu7 10q8hu8 10q8hu9 10q8hua 10q8hub 10q8huc 10q8hud 10q8hue 10q8huf 10q8hug 10q8huh 10q8hui 10q8huj 10q8huk 10q8hul 10q8hus 10q8hut 10q8huu 10q8huv 10q8hv2 10q8hv3 10q8hv4 10q8hv5 10q8hv6 10q8hv7',
 '8_35':'10q8kxs 10q8kxt 10q8kxu 10q8kxv 10q8kxw 10q8kxy 10q8kxz 10q8ky0 10q8ky1 10q8ky2 10q8ky3 10q8ky4 10q8ky5 10q8ky9 10q8kya 10q8kyb 10q8kyc 10q8kyd 10q8kye 10q8kyf 10q8kyg 10q8kyh 10q8kyj 10q8kyk 10q8kyl 10q8kyn 10q8kyo 10q8kyp 10q8kyq 10q8kyr 10q8kys 10q8kyt 10q8kyu 10q8kyv 10q8kyw 10q8kyx 10q8kyy 10q8kyz 10q8kz0 10q8kz5 10q8kz6 10q8kzc 10q8kzd 10q8kze 10q8kzf 10q8kzg 10q8kzh 10q8kzi 10q8kzj 10q8kzk 10q8kzl 10q8kzm 10q8kzn 10q8kzo 10q8kzp 10q8kzq 10q8kzr 10q8kzu 10q8kzv 10q8kzw 10q8kzx 10q8kzy 10q8kzz',
 '8_36':'10q8o3l 10q8o3m 10q8o3o 10q8o3p 10q8o3q 10q8o3r 10q8o3s 10q8o3t 10q8o3u 10q8o3v 10q8o3w 10q8o3x 10q8o3y 10q8o3z 10q8o40 10q8o41 10q8o43 10q8o46 10q8o47 10q8o48 10q8o49 10q8o4a 10q8o4b 10q8o4c 10q8o4d 10q8o4e 10q8o4f 10q8o4g 10q8o4h 10q8o4i 10q8o4j 10q8o4k 10q8o4l 10q8o4m 10q8o4n 10q8o4o 10q8o4p 10q8o4q 10q8o4r 10q8o4s 10q8o4t 10q8o4u 10q8o4v 10q8o4x 10q8o4y 10q8o4z 10q8o50 10q8o51 10q8o52 10q8o53 10q8o54 10q8o55 10q8o56 10q8o57 10q8o58 10q8o59 10q8o5a 10q8o5b 10q8o5c 10q8o5d 10q8o5e 10q8o5f 10q8o5g 10q8o5h 10q8o5i 10q8o5j 10q8o5k 10q8o5l 10q8o5m 10q8o5n 10q8o5o 10q8o5p 10q8o5q 10q8o5r 10q8o5s 10q8o5t 10q8o5u 10q8o5v 10q8o5w 10q8o5x 10q8o5y 10q8o5z 10q8o60 10q8o61 10q8o62 10q8o63 10q8o64 10q8o65 10q8o66 10q8o67 10q8o68',
 '8_37':'10q8r9c 10q8r9d 10q8r9e 10q8r9f 10q8r9g 10q8r9h 10q8r9i 10q8r9j 10q8r9k 10q8r9l 10q8r9m 10q8r9n 10q8r9o 10q8r9p 10q8r9q 10q8r9r 10q8r9s 10q8r9t 10q8r9u 10q8r9v 10q8r9w 10q8r9x 10q8r9y 10q8r9z 10q8ra0 10q8ra1 10q8ra5 10q8ra6 10q8ra7 10q8ra8 10q8ra9 10q8raa 10q8rab 10q8rai 10q8raj 10q8rak 10q8ral 10q8ram 10q8ran 10q8rao 10q8rap 10q8raq 10q8rar 10q8ras 10q8rat 10q8rau 10q8rav 10q8raw 10q8rax 10q8ray 10q8raz 10q8rb0 10q8rb1 10q8rb2 10q8rb3 10q8rb4 10q8rbg 10q8rbj',
 '9_34':'lxmb 2q8gm 9p7hv b0q8p m071g 1ooc5p 1z59sr 2xr9bb 3cx2mc 3dhgqh 3hwi15 3ofw6w 3p0i7a 3zua5s 46m0dw 4l7eg5 4oh35k 4wr7sb 5fp6ul 6018lp 6bahpp 6il7gz 6y5ybj 705tmk 72h6tx 758p86 7bnkvf 7mgbks 7msyxz 80hni8 83qaht 87deuk 8ixyqw 8n7inc 9925r3 9dt7ag 9j6n99 9mjypg 9ux6f3 akiocj avmq47 awhk38 axtqgr bgcr01 bhnoka boz6zo br0v0d bwh56u bwwytf c48nn5 ck7gyd coriim ctpyff dk4d50 ebvs1x ed5p2b enonr4 eo3ehe er4s8b fg08od flxqnw h0zxzt i0091t i547vw id1lg4 ilzvao j670j4 jm6183 kqij8a l1d3gg lcw7dc lf9p7c likmlu lmbsc5 ls36qf ly74cu m6ow3u m9krxr mmxa67 mtdqp5 ne7s5c ng9k6s o3wamj obdrzs ofl8ut om5du1 oxvokv p42qpc p4mb0u pjnnb4 psn1vi q1xqz8 qb46e0 qiagsy qshduq qyvvzc rkg21r rtdezp rte165 rv5pxu rwokks s553ki sbe68n sbwxnd sjm8vb sjqas4 so579h t9u2ze thrut9 tr7mw7 ujr3cf uomxuu upjezi v0u7ps vswtu3 w6sypi w7m3ep wdnqos wf5i54 wl6ksx wmt7lu wpn34x x1bauo x83b12 xthe8s xz480a ydicej yiaywl ymevqe yqv63o z0h42c z953pa',
 '9_35':'nka7 b7n4h l5m2b xq9fe 19jkuv 1e6wcq 1jlmjx 1zhija 20lekw 2cdnmt 2frsjb 2vj724 2wqvfy 37xfkn 3nflo4 41pton 45161r 4ecr3d 4g27mp 4gic2p 4lacq8 4rxim5 4s8r03 4snyv2 58asmb 5daq7k 5o7qi1 6ewe0k 6njkeu 6uqwr7 6zjsld 737aw4 7c977s 7evun4 7i5zi2 7j7ya2 7vieqv 8hko0i 8nvkv4 8vty1g 8yhe7t 92648x 93afuo 9al4hm 9ls2y6 9se0k7 9zrmno a04g4t a5iehu ap8ugz aqbej0 ay5t9g b3q7gd bfabfv bgs0vy bjqprd bvk6p1 bwawfu c1glnx c40w1d c4o48c cbfara cc4xfl coftxe czs6kv dbvmkv dcqohf dt37w8 dwrff2 dxcehq e2044h eblq18 ee38qm egq0yk evi68q ewmnmq f3exb7 f4p4eb f5hwyh fajicj fhszbv fvkf8u fx8np1 g4odas g7x9x0 g8ksbd ggycxi grh0zu h8yn1r hhhmnw hmo8n5 hyk3tn i3dzt2 ifjwmd j1fiay j8b3kh j8hhui jd0i9y jd8y82 jfvcms jpjjov jvrxxu k62v5w koie2k kopc2g kw8mhh kx7scv l3zqrh l8zr31 ldlddq ldtl82 lib7c2 liitkx ln284l loved9 lvcugx m368pl m4ccoj maotj8 mfkolp mjepq2 mkfk5b moxioh n478k3 nnrwnv nzvwcd o0jkel p6dovk p7uddo p987fn pjvfqc pl6ons po2aux px6mt4 q6w2gk qboy8n qgv5mv rbwic0 rdhrv6 rwfpx9 scmgo2 sizlbu sofnzn svqq81 t0de9v t0hvmb tjixt2 tsn8w3 ttnyt9 u7tmwt ub54nm v4yz3z vfui4y vs8pzq vwjsdt vyctso vysx12 wc3u87 wjp2p4 wm4eeq wuowks wvcjmq xco9k4 xcwlq9 xhli2q xjwnj8 y307sw y37bg9 y4ma72 yamczy yh4rz1 yszdxs yu9yhg z50fha',
 '9_36':'10qd24g 10qd24h 10qd24i 10qd24j 10qd24k 10qd24l 10qd24m 10qd24n 10qd24o 10qd24p 10qd24q 10qd24r 10qd24s 10qd24t 10qd24u 10qd24v 10qd24w 10qd24x 10qd24y 10qd24z 10qd250 10qd251 10qd252 10qd253 10qd254 10qd255 10qd256 10qd257 10qd258 10qd259 10qd25a 10qd25b 10qd25c 10qd25d 10qd25e 10qd25f 10qd25g 10qd25h 10qd25i 10qd25j 10qd25k 10qd25l 10qd25m 10qd25n 10qd25o 10qd25p 10qd25q 10qd25r 10qd25s 10qd25t 10qd25u 10qd25v 10qd25w 10qd25x 10qd25y 10qd25z 10qd260 10qd261 10qd262 10qd263 10qd264 10qd265 10qd266 10qd267 10qd268 10qd269 10qd26a 10qd26b 10qd26c 10qd26d 10qd26e 10qd26f 10qd26g 10qd26h 10qd26i 10qd26j 10qd26k 10qd26l 10qd26m 10qd26n 10qd26o 10qd26p 10qd26q 10qd26r 10qd26s 10qd26t 10qd26u 10qd26v 10qd26w 10qd26x 10qd26y 10qd26z 10qd270 10qd271 10qd272 10qd273 10qd274 10qd275 10qd276 10qd277 10qd278 10qd279 10qd27a 10qd27e 10qd27f 10qd27g 10qd27h 10qd27i 10qd27j 10qd27k 10qd27l 10qd27m 10qd27n 10qd27o 10qd27p 10qd27q 10qd27r 10qd27s 10qd27t 10qd27u 10qd27v 10qd27w 10qd27x 10qd27y 10qd27z 10qd280 10qd281 10qd282 10qd283 10qd284 10qd285 10qd286 10qd287 10qd288 10qd289 10qd28a 10qd28b 10qd28c 10qd28d 10qd28e 10qd28f 10qd28g 10qd28h 10qd28i 10qd28j 10qd28k 10qd28l 10qd28m 10qd28n 10qd28o 10qd28p 10qd28q 10qd28r 10qd28s 10qd28t 10qd28u 10qd28v 10qd28w 10qd28x 10qd28y 10qd28z 10qd290 10qd291 10qd292 10qd293 10qd294 10qd295 10qd296 10qd297',
 '9_37':'10qd5a8 10qd5a9 10qd5aa 10qd5ab 10qd5ac 10qd5ad 10qd5ae 10qd5af 10qd5ag 10qd5ah 10qd5ai 10qd5aj 10qd5ak 10qd5al 10qd5am 10qd5an 10qd5ao 10qd5ap 10qd5aq 10qd5ar 10qd5as 10qd5at 10qd5au 10qd5av 10qd5aw 10qd5ax 10qd5ay 10qd5az 10qd5b0 10qd5b1 10qd5b2 10qd5b3 10qd5b4 10qd5b5 10qd5b6 10qd5b7 10qd5b8 10qd5b9 10qd5ba 10qd5bb 10qd5bc 10qd5bd 10qd5be 10qd5bf 10qd5bg 10qd5bh 10qd5bi 10qd5bj 10qd5bk 10qd5bl 10qd5bm 10qd5bn 10qd5bo 10qd5bp 10qd5bq 10qd5br 10qd5bs 10qd5bt 10qd5bu 10qd5bv 10qd5c0 10qd5c1 10qd5c2 10qd5c3 10qd5c4 10qd5c5 10qd5c6 10qd5c7 10qd5c8 10qd5c9 10qd5ca 10qd5cb 10qd5cc 10qd5cd 10qd5ce 10qd5cf 10qd5cg 10qd5cm 10qd5cn 10qd5co 10qd5cp 10qd5cz 10qd5d0 10qd5d1 10qd5d2 10qd5d3 10qd5d4 10qd5d5 10qd5d6 10qd5d7 10qd5d8 10qd5d9 10qd5da 10qd5db 10qd5dc 10qd5dd 10qd5de 10qd5df 10qd5dg 10qd5dh 10qd5di 10qd5dj 10qd5dm 10qd5er 10qd5es 10qd5et 10qd5eu 10qd5ev 10qd5ew 10qd5ex 10qd5ey 10qd5ez 10qd5f0 10qd5f1 10qd5f2 10qd5f3 10qd5f4 10qd5f5 10qd5f6 10qd5f7 10qd5f8 10qd5f9 10qd5fa 10qd5fb 10qd5fc 10qd5fd 10qd5fe 10qd5ff 10qd5fg 10qd5fh 10qd5fi 10qd5g3 10qd5g4 10qd5g5 10qd5g6 10qd5g7 10qd5g8 10qd5g9 10qd5ga 10qd5gb 10qd5gc 10qd5gd 10qd5ge 10qd5gf 10qd5gg 10qd5gh 10qd5gi 10qd5gj 10qd5gk 10qd5gl 10qd5gm 10qd5gx 10qd5gy 10qd5gz 10qd5h0 10qd5h1 10qd5h2 10qd5h3 10qd5h4 10qd5h5 10qd5h6 10qd5h7 10qd5h8 10qd5h9 10qd5ha 10qd5hb 10qd5hc 10qd5hd 10qd5he 10qd5hf 10qd5hg 10qd5hh 10qd5hi 10qd5hj 10qd5hk 10qd5hl 10qd5hm 10qd5hn 10qd5ho',
 '10_34':'o5kdq 26sazf 2rc652 6rg34y bwilqe d9ho6g f6c0k7 f9ove0 foc5p3 hj9nq0 iwaso3 jbk33v m1e671 n3uk98 nau49t p2ocr8 woldgp xd856q zhn0k4',
 '10_35':'jxvtm p52ht 1a4zjz 1ip21t 2moden 2t7av2 2uzb8e 2xako6 34ezgc 3bszqb 3ql3fm 3vmo9v 3ynhif 4g3ume 4k2f9s 4wrxo0 4xpwro 5a2rz8 5e216q 5iykin 5oiqeo 6a0n8u 6axiln 6g1bou 6orhx6 6p36kk 70pvuy 74ljk8 7cmt2r 7wclwt 8cuv3c 8o909m 8txac3 8w52p8 9qmu3a ai2vi1 bc0ln5 bickfa c3nugh c8srgx cnjf5u cyi2tl des3ag dflmzo dhyhhf dq4bni ev0drc g021ow g3d7i9 g3lr9u gai6w3 gt83fv hz4n3l i7vgwf idii0b jo0952 jt5ory kr0pnl lf5j9p lh3u89 lsvv6s n2sx84 n8s33u o6or62 otlbt9 owop9g p0i0kg p59z2s q1jyvs red6p1 rj9lsa rzwywy s4ahzk soasv4 splkaj sqefis t318lz uf1pno vicmca w1lf29 wdk0ql x28wir x93r5k xu3cxb y5xsue yb6n3l yvf7oj z951j4 zaw9ow',
 '10_36':'5oqdw 7rjzz gzw26 psigw zneom 14kr2e 1em0mi 1jwb3y 1plkwp 1s7ozz 1ws8k4 21vutc 25t6ok 26qib7 2mtzfs 2n7a7i 2tvp58 34ie1g 3758ol 38wyc9 3esyj0 3ng8u3 3o1n5o 3yitk7 45w931 4lxs1a 4the1g 4zkfad 5kj8la 605cts 62z74r 66faaz 66rzde 66wohr 6bstdu 6ciesk 6e3dkh 6rdp5h 71l6l2 725lql 78u29x 79dn97 79vzaj 7j01nj 7skrrz 7t0icy 7w2n1n 7zbwfa 85vcig 8gb5ps 8icluf 8jv4d7 8m53td 8ytyik 9emxtj 9hdrgb 9j4wwd 9v9vw4 a2g8f6 a4ydt7 a64epy a6k4g4 a8qz9b ahqrxt aidgi0 ak9siz annfc3 arucl7 b23ypq bbpo3i be1ph4 bgqxim cdv0u1 cgqxli cikq1i clewy8 cpxk5d crul41 cu4lds d7kxmo dhe3le dk07lg duluxo dwf5zg e1ea0z e3kz95 e565c7 ebfaxy elagbp ewzeza f587id fbdcqm fe75xj fg73mo fmyrl5 fu8mvw gb7ypg gns9ae gwb8it i4tab2 id34l6 iqv5g6 is58wl iwfrou jb0zqf jbr2wv jdxr4h jqp5iz jva1dq jz5iys k9mr9c kil3pk ko52rd kxqe84 l458ig laggl6 ld2lg1 ln3fc9 lnp32m lx2egz me1jng mq6wpg n0vqjt nzxor6 o0ml9y obrg2e okpbez olcxwg ork0e7 otnfz8 p4mzsh p63u4h p9uubj phgk1a pmw1p4 ptnfym pzhbul q2rp5y q2vwj0 q7z0qm qftouc qnxz48 qsfzqb r0xdd1 riymnm rjisd1 rxzg7i s3jomn sflcga sknoul t501sf t9hoor tuthio uq7qdy uxtyem v5tt4b vmnl0l vmouxc vxam2n w23xxr w4gmqf w67zbm wegtno wfiboj wkhe5w wmesq9 wpb05f wqqmuv xdpikz xi7rnk xv196s y1v4s1 ybakyf yfazhk ys4ymh ys7apx z0dr4b z0q98v zen8oh zgh4wv',
 '10_37':'10qhmgw 10qhmgx 10qhmgy 10qhmgz 10qhmh0 10qhmh1 10qhmh2 10qhmh3 10qhmh6 10qhmh7 10qhmh8 10qhmh9 10qhmha 10qhmhb 10qhmhc 10qhmhd 10qhmhe 10qhmhf 10qhmhg 10qhmhh 10qhmhi 10qhmhj 10qhmhk 10qhmhl 10qhmhm 10qhmhn 10qhmho 10qhmhp 10qhmhq 10qhmhr 10qhmhs 10qhmht 10qhmhu 10qhmhv 10qhmhw 10qhmhx 10qhmhy 10qhmhz 10qhmi0 10qhmi1 10qhmi2 10qhmi3 10qhmi4 10qhmi5 10qhmi6 10qhmi7 10qhmi8 10qhmi9 10qhmia 10qhmib 10qhmic 10qhmid 10qhmie 10qhmif 10qhmig 10qhmih 10qhmii 10qhmij 10qhmik 10qhmil 10qhmim 10qhmin 10qhmio 10qhmip 10qhmiq 10qhmir 10qhmis 10qhmit 10qhmiu 10qhmiv 10qhmiw 10qhmiy 10qhmiz 10qhmj0 10qhmj1 10qhmj2 10qhmj3 10qhmj4 10qhmj5 10qhmj6 10qhmj7 10qhmj8 10qhmj9 10qhmja 10qhmjb 10qhmjf 10qhmjg 10qhmjh 10qhmji 10qhmjj 10qhmjk 10qhmjl 10qhmjm 10qhmjn 10qhmjo 10qhmjp 10qhmjq 10qhmjr 10qhmju 10qhmk2 10qhmk3 10qhmk4 10qhmk5 10qhmk6 10qhmk7 10qhmk8 10qhmk9 10qhmka 10qhmkb 10qhmkc 10qhmkd 10qhmke 10qhmkf 10qhmkg 10qhmkh 10qhmki 10qhmkj 10qhmkk 10qhmkl 10qhmlh 10qhmli 10qhmlj 10qhmlk 10qhmll 10qhmlm 10qhmln 10qhmlo 10qhmlp 10qhmlq 10qhmlr 10qhmls 10qhmlt 10qhmlu 10qhmlv 10qhmlw 10qhmlx 10qhmly 10qhmlz 10qhmm0 10qhmm1 10qhmm2 10qhmm3 10qhmml 10qhmmm 10qhmmn 10qhmmo 10qhmmp 10qhmmq 10qhmmr 10qhmms 10qhmmt 10qhmmu 10qhmmv 10qhmmw 10qhmmx 10qhmmy 10qhmmz 10qhmn0 10qhmn1 10qhmn2 10qhmn3 10qhmn4 10qhmno 10qhmnp 10qhmnq 10qhmnr 10qhmns 10qhmnt 10qhmnu 10qhmnv 10qhmnw 10qhmnx 10qhmny 10qhmnz 10qhmo0 10qhmo1 10qhmo2 10qhmo3 10qhmo4 10qhmo5 10qhmo6 10qhmo7 10qhmo8 10qhmo9 10qhmoa 10qhmob 10qhmoc 10qhmod 10qhmoe 10qhmof 10qhmog 10qhmoh 10qhmoi 10qhmoj 10qhmok 10qhmol 10qhmom 10qhmon 10qhmoo 10qhmop 10qhmoq 10qhmor 10qhmos 10qhmot'
}
// Fin de predios generados

const propios=Object.fromEntries(Object.entries(tabla).map(([s,t])=>[s,new Set(t?t.split(' ').map(x=>parseInt(x,36)):[])]))
export const prediosTejido=propios
// La Calle 12F está sola en sus celdas; de lejos queda la silueta común, que pesa menos.
const solo12F=sector=>sector==='9_33'||sector==='10_33'
export function sustituye(id,sector,n){return !(n===0&&solo12F(sector))&&!excluidosIds.has(id)&&(propios[sector]?.has(id)??false)}

// Regla de elegibilidad. Solo la usa el generador de la tabla.
export function elegible([id,pisos,uso,ring]){
 if(!ring||ring.length<3||excluidosIds.has(id))return false
 const p=round(pisos)
 if(p<1||p>5)return false
 const a=abs(areaFirmada(ring))
 if(a<9)return false
 let cx=0,cz=0
 for(const q of ring){cx+=q[0];cz+=q[1]}
 cx/=ring.length;cz/=ring.length
 if((cx<region.x0||cx>region.x1||cz<region.z0||cz>region.z1)&&!(p<4&&en12F(cx,cz)&&ring.some((q,i)=>a12F((q[0]+ring[(i+1)%ring.length][0])/2,(q[1]+ring[(i+1)%ring.length][1])/2)<7)))return false
 if(p>=4&&a>12000)return false
 for(const [,x,z] of excluidos)if(dentro(ring,x,z))return false
 return true
}

// --- Paleta ------------------------------------------------------------
// Paleta de la guía real (guia-real.md §1.5): muros por peso, y un oscuro
// por casa que toman a la vez el zócalo y toda la carpintería.
const MURO=[
 ['#F4F1EA',30],['#F0E6CC',12],['#F3DDA8',8],['#EFE0D2',6],
 ['#D9A441',7],['#E8C34A',5],['#D9603F',5],['#E5766B',3],
 ['#9FC6D8',4],['#2F4FA0',2],['#E9B4A6',4],['#A8C9B0',3],
 ['#CFC3D6',2],['#A9AEAC',2],['#E8833A',3]]
const OSCURO_CASA=[
 ['#6A2F35',25],['#2F5A3B',25],['#1F4473',12],['#4A2E1F',15],
 ['#1B1F1D',8],['#7A3322',8],['#5E9C7E',4],['#8A6A2A',3]]
// Muros oscuros o saturados: el zócalo pasa a blanco u ocre oscuro.
const SATURADOS=new Set(['#2F4FA0','#D9603F','#E5766B','#E8833A'])
const PIEDRA_ARENISCA=['#D5C1A3','#C8B28A','#BDB4A2']
const TRANSICION=[['#E6DFD0',5],['#D9CFBC',4],['#E3D3B4',3],['#CFC7BA',3],['#C9A88A',2],['#B9BDB4',2]]
const porPeso=(lista,r)=>{
 let t=r*lista.reduce((s,[,w])=>s+w,0)
 for(const [c,w] of lista){t-=w;if(t<0)return c}
 return lista[lista.length-1][0]
}
// Medianeras y hastiales: cal sucia, pañete y tapia, nunca el color de fachada.
const MEDIANERAS=['#d8cfbe','#cfc4ae','#d3c6ad','#c9bfae','#ddd5c5','#c4b49a']
const TEJAS=['#B0603E','#A86A4E','#BB8670','#8E5A44']
// Pañete de cal liso: material sin textura de bloques, color por vértice.
const CAL='solid'
const VIDRIO='#2a3236', HIERRO='#29292a', OSCURO='#1d1a18', PIEDRA='#b9b09d', MADERA_ALERO='#5a4434'
export const TEJA='tejaCandelaria'

const mezcla=(a,b,t)=>{
 const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16)
 const c=s=>round(((x>>s)&255)*(1-t)+((y>>s)&255)*t)
 return '#'+((1<<24)|(c(16)<<16)|(c(8)<<8)|c(0)).toString(16).slice(1)
}
const tono=(hex,f)=>{
 const v=parseInt(hex.slice(1),16),c=s=>max(0,min(255,round(((v>>s)&255)*f)))
 return '#'+((1<<24)|(c(16)<<16)|(c(8)<<8)|c(0)).toString(16).slice(1)
}
function generador(semilla){
 let a=semilla>>>0
 return ()=>{
  a=a+0x6D2B79F5|0
  let t=Math.imul(a^a>>>15,1|a)
  t=t+Math.imul(t^t>>>7,61|t)^t
  return ((t^t>>>14)>>>0)/4294967296
 }
}
const semilla=(id,k=0)=>(Math.imul((id%2147483647)|0,0x9e3779b1)^Math.imul(k+17,0x85ebca6b))>>>0
const elegir=(lista,r)=>lista[min(lista.length-1,floor(r*lista.length))]

// --- Geometría plana -----------------------------------------------------
function areaFirmada(p){
 let s=0
 for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];s+=a[0]*b[1]-a[1]*b[0]}
 return s/2
}
function dentro(p,x,z){
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  const a=p[i],b=p[j]
  if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c
 }
 return c
}
// Conserva en q[2] la marca de la arista que sale de cada vértice:
// 0 medianera, 1 frente a la calle, 2 esquina ochavada.
function limpiar(p){
 const out=[]
 for(const q of p){
  const u=out[out.length-1]
  if(u&&abs(u[0]-q[0])<1e-4&&abs(u[1]-q[1])<1e-4){out[out.length-1]=q;continue}
  out.push(q)
 }
 while(out.length>1&&abs(out[0][0]-out[out.length-1][0])<1e-4&&abs(out[0][1]-out[out.length-1][1])<1e-4)out.pop()
 return out.length>=3&&abs(areaFirmada(out))>.002?out:[]
}
// Recorta al semiplano L(q)=a·x+b·z+c<=0. Devuelve una lista de polígonos:
// un lote cóncavo puede quedar partido en varios. Las cadenas interiores se
// unen por la recta de corte emparejando los cruces en orden sobre ella.
export function recortar(p,L){
 // Un vértice justo sobre la recta confunde el emparejamiento: se corre la
 // recta unas decenas de micras, sin efecto visible.
 let vs=p.map(q=>L[0]*q[0]+L[1]*q[1]+L[2])
 for(let intento=1;intento<6&&vs.some(v=>abs(v)<1e-6);intento++){
  L=[L[0],L[1],L[2]+intento*2.3e-5]
  vs=p.map(q=>L[0]*q[0]+L[1]*q[1]+L[2])
 }
 const n=p.length
 if(vs.every(v=>v<=0)){const q=limpiar(p);return q.length?[q]:[]}
 if(vs.every(v=>v>0))return []
 const k0=vs.findIndex(v=>v>0),cadenas=[]
 let actual=null
 for(let s=0;s<n;s++){
  const i=(k0+s)%n,j=(i+1)%n,P=p[i],Q=p[j],a=vs[i],b=vs[j]
  if(a<=0)actual.push(P)
  if((a<=0)!==(b<=0)){
   const t=a/(a-b),x=P[0]+(Q[0]-P[0])*t,z=P[1]+(Q[1]-P[1])*t
   if(a>0){actual=[[x,z,P[2]]];cadenas.push(actual)}
   else{actual.push([x,z,0]);actual=null}
  }
 }
 const dx=-L[1],dz=L[0],pos=q=>q[0]*dx+q[1]*dz
 const cruces=[]
 cadenas.forEach((c,i)=>{cruces.push({s:pos(c[0]),entra:true,i},{s:pos(c[c.length-1]),entra:false,i})})
 cruces.sort((a,b)=>a.s-b.s)
 const pareja=new Map()
 for(let i=0;i+1<cruces.length;i+=2){pareja.set(cruces[i],cruces[i+1]);pareja.set(cruces[i+1],cruces[i])}
 const salidaDe=new Map(cruces.filter(c=>!c.entra).map(c=>[c.i,c]))
 const usadas=new Set(),polis=[]
 for(let i0=0;i0<cadenas.length;i0++){
  if(usadas.has(i0))continue
  const poli=[]
  let i=i0,guarda=0
  while(!usadas.has(i)&&guarda++<=cadenas.length){
   usadas.add(i)
   poli.push(...cadenas[i])
   const otro=pareja.get(salidaDe.get(i))
   if(!otro||!otro.entra){poli.length=0;break}
   i=otro.i
  }
  const q=limpiar(poli)
  if(q.length)polis.push(q)
 }
 // Red de seguridad: el área de Sutherland-Hodgman (cadenas seguidas) es
 // exacta aunque el polígono salga degenerado. Si el emparejamiento perdió
 // área, se usa ese polígono tal cual.
 const sh=limpiar(cadenas.flat())
 const esperada=sh.length?abs(areaFirmada(sh)):0
 const obtenida=polis.reduce((s,q)=>s+abs(areaFirmada(q)),0)
 if(abs(esperada-obtenida)>.01*esperada+.01)return sh.length?[sh]:[]
 return polis
}
const valor=(L,q)=>L[0]*q[0]+L[1]*q[1]+L[2]
// Marco de una arista: u a lo largo, v hacia afuera (polígonos de área positiva).
function marco(a,b){
 const dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz),ux=dx/l,uz=dz/l
 return {a,l,ux,uz,nx:uz,nz:-ux,p:(u,y,v=0)=>[a[0]+ux*u+uz*v,y,a[1]+uz*u-ux*v]}
}
// Profundidad hacia el interior medida desde la línea de una arista.
const profundidad=F=>[-F.nx,-F.nz,F.a[0]*F.nx+F.a[1]*F.nz]
const avance=F=>[F.ux,F.uz,-(F.a[0]*F.ux+F.a[1]*F.uz)]

// --- Casas de un predio -------------------------------------------------
function anilloOrientado(ring,frentes){
 let p=ring.map((q,i)=>[q[0],q[1],frentes?.includes(i)?1:0])
 if(areaFirmada(p)<0){
  const n=p.length
  p=p.map((_,j)=>{const k=n-1-j;return [p[k][0],p[k][1],p[(k-1+n)%n][2]]})
 }
 return limpiar(p)
}
function aristaPrincipal(p){
 let mejor=-1,largo=0,cualquiera=0,largoCualquiera=0
 for(let i=0;i<p.length;i++){
  const a=p[i],b=p[(i+1)%p.length],l=hypot(b[0]-a[0],b[1]-a[1])
  // Un frente del catastro manda sobre un costado expuesto (marca 3).
  const peso=p[i][2]===3?l*.5:l
  if(p[i][2]&&peso>largo){largo=peso;mejor=i}
  if(l>largoCualquiera){largoCualquiera=l;cualquiera=i}
 }
 return mejor>=0?{i:mejor,frente:true}:{i:cualquiera,frente:false}
}
// Ochava la esquina entre dos frentes para la tienda con puerta esquinera.
function ochavar(p,r){
 for(let i=0;i<p.length;i++){
  const A=p[(i-1+p.length)%p.length],V=p[i],B=p[(i+1)%p.length]
  if(!A[2]||!V[2])continue
  const la=hypot(V[0]-A[0],V[1]-A[1]),lb=hypot(B[0]-V[0],B[1]-V[1])
  if(la<3.2||lb<3.2)continue
  const ax=(V[0]-A[0])/la,az=(V[1]-A[1])/la,bx=(B[0]-V[0])/lb,bz=(B[1]-V[1])/lb
  const giro=ax*bz-az*bx,coseno=ax*bx+az*bz
  if(giro<=.5||coseno>.5||coseno<-.55)continue
  if(r>.42)return null
  const c=.8
  const q=p.slice()
  q.splice(i,1,[V[0]-ax*c,V[1]-az*c,2],[V[0]+bx*c,V[1]+bz*c,1])
  return q
 }
 return null
}
// Altura del alero sobre la cota base y forma de cada tipología.
function tipologia(pisos,rng,x){
 const r=rng()
 if(pisos>=4)return 'sobrio'
 if(pisos===3)return r<.5?'republicana':'sobrio'
 if(pisos===2)return r<(x<2120?.45:.33)?'republicana':'colonial'
 return r<.12?'republicana':'colonial'
}
export function casasDe(predio){
 const [id,pisos,,ring,frentes]=predio
 const p0=anilloOrientado(ring,frentes)
 if(!p0.length)return []
 const plantas=max(1,min(5,round(pisos)))
 const rng=generador(semilla(id))
 const {i:k0}=aristaPrincipal(p0)
 const F=marco(p0[k0],p0[(k0+1)%p0.length])
 const U=avance(F),us=p0.map(q=>valor(U,q)),u0=min(...us),u1=max(...us)
 const largo=u1-u0
 const partes=[]
 if(plantas<=3&&largo>13.5){
  // Lotes englobados en el catastro: casas de 6,5 a 11 m de frente.
  let c=u0
  while(u1-c>13){const w=6.5+rng()*4.5;partes.push([c,c+w]);c+=w}
  partes.push([c,u1+.01])
 }else partes.push([u0-.01,u1+.01])
 const casas=[]
 partes.forEach(([a,b],k)=>{
  let trozos=[p0]
  if(partes.length>1)trozos=recortar(p0,[U[0],U[1],U[2]-b]).flatMap(q=>recortar(q,[-U[0],-U[1],-U[2]+a]))
  trozos.forEach((p,m)=>{
  if(abs(areaFirmada(p))<6)return
  const r=generador(semilla(id,k*8+m+1))
  let cx=0,cz=0
  for(const q of p){cx+=q[0];cz+=q[1]}
  cx/=p.length;cz/=p.length
  const tipo=retoques[id]?.tipo??tipologia(plantas,r,cx)
  const pisosCasa=tipo==='colonial'?min(2,plantas):plantas
  if(tipo==='colonial'){
   const o=ochavar(p,r())
   if(o)p=o
  }
  casas.push({id,k:k*8+m,p,tipo,pisos:pisosCasa,rng:r,cx,cz,areaPredio:abs(areaFirmada(p0))})
  })
 })
 return casas
}

// --- Acabados por casa --------------------------------------------------
function vestir(casa,altura,evitar){
 const r=casa.rng
 const {tipo,pisos,p}=casa
 const {i:k0,frente}=aristaPrincipal(p)
 casa.principal=k0
 casa.conFrente=frente
 // Cota base: el terreno en el medio de los frentes, o el promedio.
 let s=0,w=0
 const reales=p.some(q=>q[2]===1||q[2]===2)
 for(let i=0;i<p.length;i++){
  if(!p[i][2]||reales&&p[i][2]===3)continue
  const a=p[i],b=p[(i+1)%p.length],l=hypot(b[0]-a[0],b[1]-a[1])
  s+=altura((a[0]+b[0])/2,(a[1]+b[1])/2)*l;w+=l
 }
 if(!w)for(const q of p){s+=altura(q[0],q[1]);w++}
 casa.base=s/w
 const pal={}
 // Una sola tirada de muro (otra si la vecina ya lo tiene) y una de oscuro.
 const familia=tipo==='sobrio'?TRANSICION:MURO
 pal.muro=porPeso(familia,r())
 for(let n=0;n<8&&evitar?.has(pal.muro);n++)pal.muro=porPeso(familia,r())
 const oscuro=porPeso(OSCURO_CASA,r())
 pal.carp=oscuro
 pal.zocalo=SATURADOS.has(pal.muro)?(r()<.6?'#EFEADF':'#8A6A2A'):oscuro
 pal.moldura=r()<.55?tono(pal.muro,1.07):'#F2EEE4'
 if(tipo==='colonial'){
  casa.hz=.8+r()*.5
  casa.h1=pisos===2?3.2+r()*.3:0
  casa.alero=pisos===2?7+(r()-.5)*.6:4.4+(r()-.5)*.6
  casa.pendiente=.5+r()*.12
  casa.vuelo=.62+r()*.13
  // Balcón en una de cada cuatro o cinco casas (16 % de las fichas IDPC).
  const t=r()
  casa.balcon=pisos===2?(t<.24?'corrido':t<.42?'cajon':'ventanas'):'ventanas'
  if(casa.balcon==='corrido')casa.vuelo=.75
  casa.portada=r()<.24
  if(casa.portada)pal.portada=elegir(PIEDRA_ARENISCA,r())
 }else if(tipo==='republicana'){
  casa.hz=.6+r()*.4
  casa.h1=3.6+r()*.2
  casa.hp=3.3+r()*.2
  casa.alero=pisos===1?4.9+(r()-.5)*.5:pisos===2?7.5+(r()-.5)*.6:casa.h1+casa.hp*2+.35
  casa.pendiente=.36
  casa.vuelo=0
  casa.parapeto=.8+r()*.35
  casa.atico=r()<.5
  const t=r()
  casa.balcon=t<.12?'todos':t<.4?'centro':'ninguno'
 }else{
  pal.zocalo=r()<.5?'#77726a':oscuro
  // Lo moderno incrustado grande es de ladrillo a la vista (guía §1.4).
  casa.ladrillo=casa.areaPredio>700||r()<.35
  if(casa.ladrillo){pal.muro=tono('#efe6dc',.94+r()*.08);pal.lateral=pal.muro;pal.moldura='#cfc8bb'}
  casa.hz=.9
  casa.h1=3.6
  casa.hp=2.9+r()*.2
  casa.alero=casa.h1+casa.hp*(pisos-1)+.5
  casa.parapeto=.6
  casa.balcon=r()<.2?'todos':'ninguno'
 }
 pal.teja=tono(elegir(TEJAS,r()),.92+r()*.14)
 const medianera=tono(elegir(MEDIANERAS,r()),.9+r()*.1)
 pal.lateral??=medianera
 casa.modulo=tipo==='colonial'?2.7+r()*.6:tipo==='republicana'?2.8+r()*.4:2.6
 casa.crujia=7+r()*2
 casa.puerta=r()
 const foto=retoques[casa.id]
 if(foto){
  for(const c of ['muro','zocalo','carp','moldura'])pal[c]=foto[c]??pal[c]
  if(foto.balcon)casa.balcon=foto.balcon
 }else if(en12F(casa.cx,casa.cz)&&tipo==='colonial'&&casa.puerta<.8){
  // Calle 12F: cal blanca con zócalo, puertas y alero verdes.
  pal.muro='#F4F1EA';pal.zocalo=pal.carp=casa.puerta<.62?'#2F5A3B':'#8A3A34'
 }
 casa.pal=pal
 casa.eave=casa.base+casa.alero
 return casa
}

// --- Primitivas sobre el lote ------------------------------------------
function kit(b,altura){
 const UV4=[0,0,1,0,1,1,0,1],UV3=[0,0,1,0,1,1]
 function cara(p,m,c,N,uv){
  const A=p[0],B=p[1],C=p[2]
  const ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=C[0]-A[0],vy=C[1]-A[1],vz=C[2]-A[2]
  const cx=uy*vz-uz*vy,cy=uz*vx-ux*vz,cz=ux*vy-uy*vx
  if(N&&cx*N[0]+cy*N[1]+cz*N[2]<0){
   p=p.slice().reverse()
   if(uv){const r=[];for(let i=uv.length-2;i>=0;i-=2)r.push(uv[i],uv[i+1]);uv=r}
  }
  b.face(m,p.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv??(p.length===4?UV4:UV3))
 }
 return {b,altura,cara}
}
function uvPlano(p,e=2.5){
 const A=p[0],B=p[1],D=p[p.length-1]
 let ex=B[0]-A[0],ey=B[1]-A[1],ez=B[2]-A[2]
 const l=hypot(ex,ey,ez)||1;ex/=l;ey/=l;ez/=l
 let fx=D[0]-A[0],fy=D[1]-A[1],fz=D[2]-A[2]
 const d=fx*ex+fy*ey+fz*ez;fx-=d*ex;fy-=d*ey;fz-=d*ez
 const m=hypot(fx,fy,fz)||1;fx/=m;fy/=m;fz/=m
 const uv=[]
 for(const v of p){const x=v[0]-A[0],y=v[1]-A[1],z=v[2]-A[2];uv.push((x*ex+y*ey+z*ez)/e,(x*fx+y*fy+z*fz)/e)}
 return uv
}
function panel(k,F,u0,u1,y0,y1,v,m,c){
 if(u1-u0<.004||y1-y0<.004)return
 const p=[F.p(u0,y0,v),F.p(u1,y0,v),F.p(u1,y1,v),F.p(u0,y1,v)]
 k.cara(p,m,c,[F.nx,0,F.nz],m==='cement'?uvPlano(p):undefined)
}
function caja(k,F,u0,u1,y0,y1,v0,v1,m,c,base=false,fondo=false){
 if(u1-u0<.004||y1-y0<.004||v1-v0<.004)return
 const p=F.p,N=[F.nx,0,F.nz],D=[F.ux,0,F.uz]
 const q=(pts,n)=>k.cara(pts,m,c,n,m==='cement'?uvPlano(pts):undefined)
 q([p(u0,y0,v1),p(u1,y0,v1),p(u1,y1,v1),p(u0,y1,v1)],N)
 q([p(u0,y0,v0),p(u0,y0,v1),p(u0,y1,v1),p(u0,y1,v0)],[-D[0],0,-D[2]])
 q([p(u1,y0,v0),p(u1,y0,v1),p(u1,y1,v1),p(u1,y1,v0)],D)
 q([p(u0,y1,v0),p(u1,y1,v0),p(u1,y1,v1),p(u0,y1,v1)],[0,1,0])
 if(base)q([p(u0,y0,v0),p(u1,y0,v0),p(u1,y0,v1),p(u0,y0,v1)],[0,-1,0])
 if(fondo)q([p(u0,y0,v0),p(u1,y0,v0),p(u1,y1,v0),p(u0,y1,v0)],[-N[0],0,-N[2]])
}
// Repisa o moldura vista: frente y cara de arriba (y la de abajo si se pide).
function losa(k,F,u0,u1,y0,y1,v,c,abajo=false){
 if(u1-u0<.004)return
 const p=F.p
 const q=(pts,n)=>k.cara(pts,CAL,c,n,uvPlano(pts))
 q([p(u0,y0,v),p(u1,y0,v),p(u1,y1,v),p(u0,y1,v)],[F.nx,0,F.nz])
 q([p(u0,y1,0),p(u1,y1,0),p(u1,y1,v),p(u0,y1,v)],[0,1,0])
 if(abajo)q([p(u0,y0,0),p(u1,y0,0),p(u1,y0,v),p(u0,y0,v)],[0,-1,0])
}
// Lámina perpendicular al muro (costados de balcones y rejas voladas).
function costado(k,F,u,y0,y1,v0,v1,c){
 k.cara([F.p(u,y0,v0),F.p(u,y0,v1),F.p(u,y1,v1),F.p(u,y1,v0)],'solid',c,[F.ux,0,F.uz])
}

// --- Vanos ---------------------------------------------------------------
function ventana(k,F,uc,y0,w,h,n,casa,ocupa,opc={}){
 const pal=casa.pal,u0=uc-w/2,u1=uc+w/2
 ocupa?.push([u0-.15,u1+.15,y0-.15,y0+h+.25,opc.reja?.13:opc.balaustre?.32:.06])
 if(!n)return
 const marcoColor=opc.moldura?pal.moldura:tono(pal.carp,.85)
 panel(k,F,u0-(opc.moldura?.16:.09),u1+(opc.moldura?.16:.09),y0-.06,y0+h+(opc.moldura?.16:.08),.012,'solid',marcoColor)
 panel(k,F,u0,u1,y0,y0+h,.026,'solid',opc.postigo&&n===2?pal.carp:VIDRIO)
 if(n===2){
  losa(k,F,u0-.13,u1+.13,y0-.12,y0-.02,.13,opc.moldura?pal.moldura:tono(pal.muro,.86))
  if(opc.guardapolvo)losa(k,F,u0-.25,u1+.25,y0+h+.18,y0+h+.32,.12,pal.moldura,true)
 }
 if(n<2){
  if(opc.balaustre){
   caja(k,F,u0-.06,u1+.06,y0-.14,y0-.02,0,.3,'solid',pal.carp)
   caja(k,F,u0-.08,u1+.08,y0+h,y0+h+.1,0,.32,'solid',pal.carp)
  }
  return
 }
 const c=pal.carp
 if(opc.postigo){
  panel(k,F,uc-.013,uc+.013,y0,y0+h,.034,'solid',OSCURO)
  for(const [a,e] of [[u0+.07,uc-.07],[uc+.07,u1-.07]]){
   panel(k,F,a,e,y0+.08,y0+h*.45,.034,'solid',tono(c,.82))
   panel(k,F,a,e,y0+h*.53,y0+h-.08,.034,'solid',tono(c,.82))
  }
 }else{
  if(!opc.reja&&!opc.balaustre){
   panel(k,F,uc-.025,uc+.025,y0,y0+h,.034,'solid',c)
   panel(k,F,u0,u1,y0+h*.6-.02,y0+h*.6+.02,.034,'solid',c)
  }
 }
 if(opc.reja){
  const barras=max(3,round(w/.17))
  for(let i=0;i<=barras;i++){
   const u=u0-.04+(w+.08)*i/barras
   panel(k,F,u-.014,u+.014,y0-.04,y0+h+.04,.12,'solid',HIERRO)
  }
  for(const y of [y0+.02,y0+h-.02])panel(k,F,u0-.06,u1+.06,y-.018,y+.018,.125,'solid',HIERRO)
 }else if(opc.balaustre){
  // Ventana voladiza de balaustres de madera torneada.
  caja(k,F,u0-.06,u1+.06,y0-.16,y0-.02,0,.3,'solid',c)
  caja(k,F,u0-.08,u1+.08,y0+h,y0+h+.1,0,.32,'solid',c,true)
  const nb=max(3,round(w/.15))
  for(let i=0;i<nb;i++){
   const u=u0-.03+(w+.06)*(i+.5)/nb
   panel(k,F,u-.02,u+.02,y0-.02,y0+h,.27,'solid',c)
  }
  for(const u of [u0-.05,u1+.05]){
   costado(k,F,u,y0-.02,y0+h,.24,.3,c)
   for(const v of [.08,.16])costado(k,F,u,y0-.02,y0+h,v-.015,v+.015,c)
  }
 }
}
function puerta(k,F,uc,y0,w,h,n,casa,ocupa,opc={}){
 const pal=casa.pal,u0=uc-w/2,u1=uc+w/2,c=pal.carp
 ocupa?.push([u0-.4,u1+.4,y0-.1,y0+h+.4,opc.portada?.1:.05])
 if(!n)return
 if(opc.portada){
  // Portada de piedra o cal: pilastras y dintel moldurado.
  const pc=opc.piedra?pal.portada??PIEDRA:pal.moldura
  caja(k,F,u0-.34,u0-.02,y0,y0+h+.12,0,.08,'cement',pc)
  caja(k,F,u1+.02,u1+.34,y0,y0+h+.12,0,.08,'cement',pc)
  caja(k,F,u0-.44,u1+.44,y0+h+.12,y0+h+.42,0,.11,'cement',pc)
  if(n===2)caja(k,F,u0-.5,u1+.5,y0+h+.42,y0+h+.5,0,.15,'cement',tono(pc,.92))
 }else panel(k,F,u0-.11,u1+.11,y0,y0+h+.11,.012,'solid',tono(c,.72))
 panel(k,F,u0,u1,y0,y0+h,.03,'solid',c)
 if(n<2)return
 panel(k,F,uc-.014,uc+.014,y0,y0+h,.042,'solid',OSCURO)
 const filas=h>2.6?3:2
 for(const [a,e] of [[u0+.08,uc-.08],[uc+.08,u1-.08]]){
  for(let j=0;j<filas;j++){
   const ya=y0+.15+(h-.3)*j/filas+.05,yb=y0+.15+(h-.3)*(j+1)/filas-.05
   panel(k,F,a,e,ya,yb,.04,'solid',tono(c,.8))
  }
  if(w>1.6)for(let j=0;j<2;j++)for(const u of [a+.08,e-.08]){
   const y=y0+.55+j*(h-1.1)
   panel(k,F,u-.03,u+.03,y-.03,y+.03,.047,'solid','#1e1d1b')
  }
 }
 caja(k,F,u0-.12,u1+.12,y0-.18,y0+.05,0,.3,'cement','#a29a8b')
 if(!opc.portada&&opc.dintel)caja(k,F,u0-.22,u1+.22,y0+h+.11,y0+h+.27,0,.06,'solid',tono(c,.66))
}
function balconCorrido(k,F,ua,ub,y,tope,n,casa,ocupa){
 const c=casa.pal.carp,cs=tono(c,.72),d=.78
 ocupa?.push([ua,ub,y-.45,tope,d])
 caja(k,F,ua,ub,y-.16,y,0,d,'solid',cs,true)
 if(!n)return
 caja(k,F,ua,ub,y+.92,y+1,d-.08,d,'solid',c)
 caja(k,F,ua,ub,y,y+.1,d-.07,d-.01,'solid',c)
 for(const u of [ua+.05,ub-.05])caja(k,F,u-.03,u+.03,y+.92,y+1,0,d,'solid',c)
 const postes=max(2,round((ub-ua)/2.3)+1)
 for(let i=0;i<postes;i++){
  const u=ua+.05+(ub-ua-.1)*i/(postes-1)
  caja(k,F,u-.05,u+.05,y,tope,d-.1,d,'solid',c)
  if(n===2)caja(k,F,u-.12,u+.12,tope-.12,tope,d-.16,d+.04,'solid',c)
 }
 if(n===2){
  const nb=floor((ub-ua)/.16)
  for(let i=0;i<nb;i++){const u=ua+(i+.5)*(ub-ua)/nb;panel(k,F,u-.022,u+.022,y+.1,y+.92,d-.04,'solid',c)}
  for(const u of [ua+.05,ub-.05])for(let j=1;j<6;j++){
   const v=d*j/6
   k.cara([F.p(u,y+.1,v-.02),F.p(u,y+.1,v+.02),F.p(u,y+.92,v+.02),F.p(u,y+.92,v-.02)],'solid',c,[F.ux,0,F.uz])
  }
  const canes=max(2,round((ub-ua)/1.1))
  for(let i=0;i<canes;i++){const u=ua+(ub-ua)*(i+.5)/canes;caja(k,F,u-.05,u+.05,y-.44,y-.16,0,d-.12,'solid',cs,true)}
 }else panel(k,F,ua,ub,y+.1,y+.92,d-.04,'solid',tono(c,.84))
}
function balconCajon(k,F,uc,w,y,n,casa,ocupa){
 const c=casa.pal.carp,u0=uc-w/2,u1=uc+w/2,d=.55
 ocupa?.push([u0,u1,y-.32,y+1.12,d])
 caja(k,F,u0,u1,y-.32,y+.45,0,d,'solid',c,true)
 if(!n)return
 caja(k,F,u0-.03,u1+.03,y+1.02,y+1.1,0,d+.03,'solid',c)
 for(const u of [u0+.03,u1-.03])caja(k,F,u-.03,u+.03,y+.45,y+1.02,d-.06,d,'solid',c)
 if(n===2){
  const nb=max(4,round(w/.12))
  for(let i=0;i<nb;i++){const u=u0+w*(i+.5)/nb;panel(k,F,u-.02,u+.02,y+.45,y+1.02,d-.03,'solid',c)}
  for(const u of [u0,u1])for(let j=1;j<4;j++){
   const v=d*j/4
   k.cara([F.p(u,y+.45,v-.02),F.p(u,y+.45,v+.02),F.p(u,y+1.02,v+.02),F.p(u,y+1.02,v-.02)],'solid',c,[F.ux,0,F.uz])
  }
  for(const [a,e] of [[u0+.08,uc-.04],[uc+.04,u1-.08]])panel(k,F,a,e,y-.2,y+.33,d+.008,'solid',tono(c,.8))
  caja(k,F,uc-.06,uc+.06,y-.62,y-.32,0,d-.1,'solid',tono(c,.75),true)
 }else panel(k,F,u0,u1,y+.45,y+1.02,d-.03,'solid',tono(c,.82))
}
function balconHierro(k,F,uc,w,y,n,casa,ocupa){
 const u0=uc-w/2,u1=uc+w/2,d=.5
 ocupa?.push([u0,u1,y-.3,y+1.05,d])
 if(!n)return
 caja(k,F,u0,u1,y-.1,y,0,d,CAL,casa.pal.moldura,true)
 caja(k,F,u0,u1,y+.95,y+1.01,d-.04,d,'solid',HIERRO)
 if(n===2){
  const nb=max(4,round(w/.11))
  for(let i=0;i<=nb;i++){const u=u0+.03+(w-.06)*i/nb;panel(k,F,u-.011,u+.011,y,y+.95,d-.02,'solid',HIERRO)}
  panel(k,F,u0,u1,y+.12,y+.15,d-.02,'solid',HIERRO)
  for(const u of [u0+.02,u1-.02])for(let j=1;j<4;j++){
   const v=d*j/4
   k.cara([F.p(u,y,v-.01),F.p(u,y,v+.01),F.p(u,y+.95,v+.01),F.p(u,y+.95,v-.01)],'solid',HIERRO,[F.ux,0,F.uz])
  }
  for(const u of [u0+.25,u1-.25])caja(k,F,u-.04,u+.04,y-.32,y-.1,0,d-.12,CAL,casa.pal.moldura,true)
 }else for(const u of [u0+.03,uc,u1-.03])panel(k,F,u-.015,u+.015,y,y+.95,d-.02,'solid',HIERRO)
}

// --- Fachadas -------------------------------------------------------------
function terrenoArista(k,F){return u=>{const q=F.p(u,0);return k.altura(q[0],q[2])}}
function muroSobreTerreno(k,F,top,color,tramo,hund=.35,m=CAL){
 const terr=terrenoArista(k,F),t=max(1,ceil(F.l/tramo)),e=m==='brick'?1.2:2.5
 for(let i=0;i<t;i++){
  const ua=F.l*i/t,ub=F.l*(i+1)/t,ya=terr(ua)-hund,yb=terr(ub)-hund
  const p=[F.p(ua,ya),F.p(ub,yb),F.p(ub,top),F.p(ua,top)]
  k.cara(p,m,color,[F.nx,0,F.nz],[ua/e,ya/e,ub/e,yb/e,ub/e,top/e,ua/e,top/e])
 }
}
function zocalo(k,F,hz,color,v,n){
 const terr=terrenoArista(k,F),t=max(1,ceil(F.l/(n?3:8)))
 for(let i=0;i<t;i++){
  const ua=F.l*i/t,ub=F.l*(i+1)/t,a=terr(ua),b=terr(ub)
  const p=[F.p(ua,a-.3,v),F.p(ub,b-.3,v),F.p(ub,b+hz,v),F.p(ua,a+hz,v)]
  // Salpicadura de barro abajo: el color del pie se aclara y se ensucia.
  const pie=n?mezcla(color,'#8c7c68',.35):color
  k.cara(p,CAL,n?[pie,pie,color,color]:color,[F.nx,0,F.nz],[ua/2.5,0,ub/2.5,0,ub/2.5,.4,ua/2.5,.4])
 }
 if(n){
  // Remate del zócalo: un filete que también sigue la pendiente.
  for(let i=0;i<t;i++){
   const ua=F.l*i/t,ub=F.l*(i+1)/t,a=terr(ua)+hz,b=terr(ub)+hz
   k.cara([F.p(ua,a-.05,v+.03),F.p(ub,b-.05,v+.03),F.p(ub,b,v+.03),F.p(ua,a,v+.03)],'solid',tono(color,.85),[F.nx,0,F.nz])
  }
 }
}
// Veladura gris bajo el alero, con degradado por vértice (sin material nuevo).
function veladura(k,F,top,color,n){
 if(!n||F.l<1)return
 const sucio=tono(mezcla(color,'#6f6a62',.25),.9)
 const p=[F.p(0,top-.9,.007),F.p(F.l,top-.9,.007),F.p(F.l,top,.007),F.p(0,top,.007)]
 k.cara(p,CAL,[color,color,sucio,sucio],[F.nx,0,F.nz],uvPlano(p))
}
function repartir(L,modulo){
 if(L<1.7)return []
 const nb=max(1,round((L-.4)/modulo))
 return Array.from({length:nb},(_,i)=>(i+.5)*L/nb)
}
function fachadaColonial(k,casa,F,clase,n,ocupa){
 const {pal,base,eave}=casa,r=generador(semilla(casa.id,casa.k*97+round(F.l*10)))
 const terr=terrenoArista(k,F)
 muroSobreTerreno(k,F,eave,pal.muro,n?3:10)
 veladura(k,F,eave,pal.muro,n)
 zocalo(k,F,casa.hz,pal.zocalo,.022,n)
 if(clase==='esquina'){
  const w=min(1.15,F.l-.2),y0=min(terr(F.l/2-w/2),terr(F.l/2+w/2))
  puerta(k,F,F.l/2,y0,w,min(2.55,eave-y0-(casa.pisos===2?eave-base-casa.h1+.45:.7)),n,casa,ocupa)
  return
 }
 const centros=repartir(F.l,casa.modulo)
 if(!centros.length)return
 let iPuerta=-1
 if(clase==='principal'){
  const nb=centros.length
  iPuerta=nb===1?0:nb===2?(casa.puerta<.5?0:1):1+floor(casa.puerta*(nb-2))
 }else if(F.l>6&&r()<.35)iPuerta=centros.length-1
 const techo1=casa.pisos===2?base+casa.h1-.45:eave-.55
 const tipoVentana=r()
 for(let i=0;i<centros.length;i++){
  const uc=centros[i]
  if(i===iPuerta){
   // Portón de casa principal o puerta corriente (guía §1.3).
   const porton=casa.puerta>.6
   const w=min(F.l-.5,porton?1.6+r()*.6:.95+r()*.25),y0=min(terr(uc-w/2),terr(uc+w/2))+.02
   puerta(k,F,uc,y0,w,min(porton?2.8+r()*.4:2.4+r()*.2,techo1-y0),n,casa,ocupa,{portada:casa.portada,piedra:true,dintel:true})
  }else{
   const w=min(F.l-.4,1.1+r()*.2),y0=max(terr(uc-w/2),terr(uc+w/2))+max(casa.hz+.15,1.05)
   const h=min(1.8+r()*.2,techo1-y0)
   if(h>.5)ventana(k,F,uc,y0,w,h,n,casa,ocupa,{reja:tipoVentana<.55,balaustre:tipoVentana>=.55&&tipoVentana<.85,postigo:tipoVentana>=.85})
  }
 }
 if(casa.pisos<2)return
 const y2=base+casa.h1,tope=eave-casa.pendiente*.78-.06
 const corrido=casa.balcon==='corrido'&&F.l>3.6&&clase==='principal'
 if(corrido){
  const ua=max(.3,centros[0]-.8),ub=min(F.l-.3,centros[centros.length-1]+.8)
  balconCorrido(k,F,ua,ub,y2,tope,n,casa,ocupa)
 }
 for(let i=0;i<centros.length;i++){
  const uc=centros[i]
  const cajon=casa.balcon==='cajon'&&clase==='principal'&&(i%2===0||centros.length<3)
  if(corrido||cajon){
   const w=min(F.l-.5,1.05)
   puerta(k,F,uc,y2,w,min(2.15,eave-.35-y2),n,casa,null)
   if(cajon)balconCajon(k,F,uc,min(F.l-.2,1.65),y2,n,casa,ocupa)
  }else{
   const w=min(F.l-.4,1.0),y0=y2+.85
   ventana(k,F,uc,y0,w,min(1.45,eave-.4-y0),n,casa,ocupa,{postigo:r()<.35,reja:r()<.3})
  }
 }
}
function fachadaRepublicana(k,casa,F,clase,n,ocupa){
 const {pal,base,eave,pisos,tipo}=casa,r=generador(semilla(casa.id,casa.k*89+round(F.l*10)))
 const terr=terrenoArista(k,F),top=eave+casa.parapeto
 muroSobreTerreno(k,F,top,pal.muro,n?3:10,.35,casa.ladrillo?'brick':CAL)
 veladura(k,F,eave-.56,pal.muro,n)
 zocalo(k,F,casa.hz,pal.zocalo,.045,n)
 const sobrio=tipo==='sobrio'
 // Cornisa, parapeto y su remate.
 if(n)caja(k,F,0,F.l,eave-.38,eave,0,sobrio?.14:.3,CAL,pal.moldura)
 else panel(k,F,0,F.l,eave-.38,eave,.05,CAL,pal.moldura)
 if(n){
  if(!sobrio)caja(k,F,0,F.l,eave-.56,eave-.38,0,.12,CAL,tono(pal.moldura,.94))
  caja(k,F,-.02,F.l+.02,top-.1,top+.03,-.24,.08,CAL,pal.moldura)
  panel(k,F,0,F.l,eave,top-.1,-.22,CAL,pal.lateral)
  k.cara([F.p(F.l,eave,-.22),F.p(0,eave,-.22),F.p(0,top-.1,-.22),F.p(F.l,top-.1,-.22)],CAL,pal.lateral,[-F.nx,0,-F.nz])
 }
 if(clase==='esquina'){
  const w=min(1.2,F.l-.2),y0=min(terr(F.l/2-w/2),terr(F.l/2+w/2))
  puerta(k,F,F.l/2,y0,w,min(2.8,base+casa.h1-.5-y0),n,casa,ocupa)
  return
 }
 const centros=repartir(F.l,casa.modulo)
 const nb=centros.length
 if(!nb)return
 // Pilastras entre ejes y ático central.
 if(n&&!sobrio){
  for(let i=0;i<=nb;i++){
   const u=min(F.l-.22,max(.22,i*F.l/nb))
   if(n===2)caja(k,F,u-.2,u+.2,base+casa.hz-.1,eave-.56,0,.07,CAL,pal.moldura)
   else panel(k,F,u-.2,u+.2,base+casa.hz-.1,eave-.56,.07,CAL,pal.moldura)
  }
  for(let j=1;j<pisos;j++){
   const y=base+casa.h1+casa.hp*(j-1)-.08
   losa(k,F,0,F.l,y-.18,y,.08,pal.moldura)
  }
  if(casa.atico&&F.l>7&&clase==='principal'){
   const w=min(3.8,F.l*.36),u=F.l/2
   caja(k,F,u-w/2,u+w/2,top-.1,top+.55,-.24,.03,CAL,pal.muro,false,true)
   caja(k,F,u-w/2-.06,u+w/2+.06,top+.55,top+.66,-.28,.08,CAL,pal.moldura)
   if(n===2)panel(k,F,u-w/2+.3,u+w/2-.3,top+.08,top+.42,.035,CAL,tono(pal.muro,.88))
  }
 }
 const medio=(nb-1)/2
 const iPuerta=clase==='principal'?(nb%2?medio:floor(medio)):(F.l>6&&r()<.3?nb-1:-1)
 const techo1=base+(pisos>1?casa.h1:casa.alero)-.6
 const comercio=sobrio&&clase==='principal'
 for(let i=0;i<nb;i++){
  const uc=centros[i]
  if(i===iPuerta||comercio&&r()<.45){
   const w=min(F.l-.5,sobrio?1.6:1.3+r()*.2),y0=min(terr(uc-w/2),terr(uc+w/2))+.02
   puerta(k,F,uc,y0,w,min(sobrio?2.5:3,techo1-y0),n,casa,ocupa,{portada:!sobrio&&i===iPuerta&&r()<.5,piedra:true})
  }else{
   const w=min(F.l-.4,sobrio?1.2:1.1),y0=max(terr(uc-w/2),terr(uc+w/2))+max(casa.hz+.15,.95)
   const h=min(sobrio?1.6:2.05,techo1-y0)
   if(h>.5)ventana(k,F,uc,y0,w,h,n,casa,ocupa,{reja:!sobrio||r()<.4,moldura:!sobrio,guardapolvo:!sobrio&&n>0})
  }
 }
 for(let j=1;j<pisos;j++){
  const y=base+casa.h1+casa.hp*(j-1),ultimo=j===pisos-1
  for(let i=0;i<nb;i++){
   const uc=centros[i]
   const balcon=clase==='principal'&&(casa.balcon==='todos'&&(!sobrio||j%2===1)||casa.balcon==='centro'&&abs(i-medio)<.6&&j===1)
   const h=min(balcon?2.15:sobrio?1.5:ultimo&&pisos===3?1.7:1.9,(ultimo?eave-.6:y+casa.hp-.5)-y-(balcon?0:.85))
   if(balcon){
    puerta(k,F,uc,y,min(F.l-.5,1.05),h,n,casa,null)
    balconHierro(k,F,uc,min(F.l-.2,sobrio?1.6:1.6),y,n,casa,ocupa)
    if(n&&!sobrio)caja(k,F,uc-.8,uc+.8,y+h+.2,y+h+.34,0,.12,CAL,pal.moldura)
   }else if(h>.5)ventana(k,F,uc,y+.85,min(F.l-.4,sobrio?1.2:1.05),h,n,casa,ocupa,{moldura:!sobrio,guardapolvo:!sobrio&&n>0})
  }
 }
}
function medianera(k,casa,F,n){
 muroSobreTerreno(k,F,casa.eave,casa.pal.lateral,n?6:1e9,.45,casa.ladrillo?'brick':CAL)
}

// --- Cubiertas ------------------------------------------------------------
// La cubierta es eave + pendiente·min(T, H₁…Hₙ): T es una sierra de crujías
// con cumbrera paralela a la calle principal y cada Hⱼ es la distancia a un
// frente, que hace caer el agua hacia todas las calles y forma el limatón de
// las esquinas. Cada trozo donde manda una función es plano: se recorta el
// predio por bandas y por las bisectrices y se triangula, así ningún pedazo
// sale de la planta aunque el lote sea cóncavo.
function funcionesTecho(casa){
 const {p,principal}=casa
 const F0=marco(p[principal],p[(principal+1)%p.length])
 const Lt=profundidad(F0)
 const ts=p.map(q=>valor(Lt,q)),tmax=max(...ts),tmin=min(...ts)
 const nc=max(1,round(tmax/casa.crujia)),D=max(2.4,tmax/nc)
 const hs=[]
 if(casa.conFrente)for(let i=0;i<p.length;i++){
  if(!p[i][2])continue
  const F=marco(p[i],p[(i+1)%p.length])
  if(F.l<1.2)continue
  const L=profundidad(F)
  if(abs(F.ux*F0.ux+F.uz*F0.uz)>.985&&abs(valor(Lt,p[i]))<.25&&abs(valor(Lt,p[(i+1)%p.length]))<.25)continue
  hs.push({L,F,i})
 }
 hs.sort((a,b)=>b.F.l-a.F.l)
 hs.length=min(hs.length,5)
 return {F0,Lt,D,tmin,tmax,hs}
}
function alturaTecho(f,x,z){
 const t=f.Lt[0]*x+f.Lt[1]*z+f.Lt[2],m=((t%f.D)+f.D)%f.D
 let h=f.D/2-abs(m-f.D/2)
 for(const H of f.hs){const v=H.L[0]*x+H.L[1]*z+H.L[2];if(v>=-1e-6&&v<h)h=max(0,v)}
 return h
}
function* techoTeja(k,casa,n,T){
 const f=funcionesTecho(casa),{p,eave,pendiente:s,pal}=casa
 const cos=1/sqrt(1+s*s),E=1.6
 const D=f.D,mitad=D/2
 const emitir=(trozo,L,G)=>{
  const tris=T.ShapeUtils.triangulateShape(trozo.map(q=>new T.Vector2(q[0],q[1])),[])
  const ux=G.ux,uz=G.uz,ax=G.a[0],az=G.a[1]
  for(const ids of tris){
   const q=ids.map(i=>trozo[i])
   const area=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])
   if(abs(area)<1e-5)continue
   const pts=q.map(([x,z])=>[x,eave+s*max(0,valor(L,[x,z])),z])
   const uv=q.flatMap(([x,z])=>[((x-ax)*ux+(z-az)*uz)/E,max(0,valor(L,[x,z]))/cos/E])
   k.cara(pts,TEJA,pal.teja,[0,1,0],uv)
  }
 }
 const b0=floor(f.tmin/mitad),b1=ceil(f.tmax/mitad)
 let cuenta=0
 for(let m=b0;m<b1;m++){
  const bandas=recortar(p,[f.Lt[0],f.Lt[1],f.Lt[2]-(m+1)*mitad]).flatMap(q=>recortar(q,[-f.Lt[0],-f.Lt[1],-f.Lt[2]+m*mitad]))
  if(!bandas.length)continue
  const par=((m%2)+2)%2===0
  const Tm=par?[f.Lt[0],f.Lt[1],f.Lt[2]-m*mitad]:[-f.Lt[0],-f.Lt[1],-f.Lt[2]+(m+1)*mitad]
  const Gm=f.F0
  // Separa cada trozo según la función mínima entre T y los frentes.
  const funciones=[{L:Tm,G:Gm}]
  const pendientes=f.hs.map(H=>({L:H.L,G:H.F}))
  const repartir=(trozo,activas,resto)=>{
   if(resto.length){
    const [H,...cola]=resto,vs=trozo.map(q=>valor(H.L,q))
    if(min(...vs)>=0)return repartir(trozo,[...activas,H],cola)
    if(max(...vs)<=0)return repartir(trozo,activas,cola)
    for(const a of recortar(trozo,[-H.L[0],-H.L[1],-H.L[2]]))repartir(a,[...activas,H],cola)
    for(const b of recortar(trozo,H.L))repartir(b,activas,cola)
    return
   }
   for(let i=0;i<activas.length;i++){
    let subs=[trozo]
    for(let j=0;j<activas.length&&subs.length;j++){
     if(i===j)continue
     const A=activas[i].L,B=activas[j].L,g=hypot(A[0]-B[0],A[1]-B[1])
     // Funciones casi paralelas: la diferencia es casi constante.
     const dif=g<1e-4?[0,0,A[2]-B[2]+(A[0]-B[0])*p[0][0]+(A[1]-B[1])*p[0][1]]:[(A[0]-B[0])/g,(A[1]-B[1])/g,(A[2]-B[2])/g]
     subs=subs.flatMap(sub=>{
      const vs=sub.map(q=>valor(dif,q))
      // En un empate exacto el trozo queda para la función de menor índice.
      if(j<i&&max(...vs.map(abs))<=1e-6)return []
      if(max(...vs)<=1e-6)return [sub]
      if(min(...vs)>=-1e-6)return []
      return recortar(sub,dif)
     })
    }
    for(const sub of subs)emitir(sub,activas[i].L,activas[i].G)
   }
  }
  for(const banda of bandas)repartir(banda,funciones,pendientes)
  if(++cuenta%4===0)yield
 }
 // Hastiales: tapan el muro entre el alero y la cubierta en cada arista.
 for(let i=0;i<p.length;i++){
  const A=p[i],B=p[(i+1)%p.length],F=marco(A,B)
  if(F.l<.05)continue
  const corte=[0,1]
  const lin=L=>[valor(L,A),valor(L,B)-valor(L,A)]
  const [t0,dt]=lin(f.Lt)
  if(abs(dt)>1e-6)for(let m=ceil(min(t0,t0+dt)/mitad);m*mitad<=max(t0,t0+dt);m++){const l=(m*mitad-t0)/dt;if(l>0&&l<1)corte.push(l)}
  const rectas=f.hs.map(H=>lin(H.L))
  for(const [a,d] of rectas){if(abs(d)>1e-6){const l=-a/d;if(l>0&&l<1)corte.push(l)}}
  for(let x=0;x<rectas.length;x++){
   const [a,d]=rectas[x]
   for(let y=x+1;y<rectas.length;y++){const [c,e]=rectas[y];if(abs(d-e)>1e-6){const l=(c-a)/(d-e);if(l>0&&l<1)corte.push(l)}}
   for(let m=floor(f.tmin/mitad)-1;m<=ceil(f.tmax/mitad)+1;m++){
    // T sube (+t) en bandas pares y baja en impares.
    const par=((m%2)+2)%2===0
    const c0=par?t0-m*mitad:(m+1)*mitad-t0,c1=par?dt:-dt
    if(abs(c1-d)>1e-6){const l=(a-c0)/(c1-d);if(l>0&&l<1){const t=t0+dt*l;if(t>=m*mitad-1e-6&&t<=(m+1)*mitad+1e-6)corte.push(l)}}
   }
  }
  corte.sort((a,b)=>a-b)
  for(let j=1;j<corte.length;j++){
   const la=corte[j-1],lb=corte[j]
   if(lb-la<1e-4)continue
   const xa=A[0]+(B[0]-A[0])*la,za=A[1]+(B[1]-A[1])*la,xb=A[0]+(B[0]-A[0])*lb,zb=A[1]+(B[1]-A[1])*lb
   const ha=s*alturaTecho(f,xa,za),hb=s*alturaTecho(f,xb,zb)
   if(ha<.01&&hb<.01)continue
   const N=[F.nx,0,F.nz]
   const pts=ha<.01?[[xa,eave,za],[xb,eave,zb],[xb,eave+hb,zb]]:hb<.01?[[xa,eave,za],[xb,eave,zb],[xa,eave+ha,za]]:
    [[xa,eave,za],[xb,eave,zb],[xb,eave+hb,zb],[xa,eave+ha,za]]
   k.cara(pts,CAL,casa.pal.lateral,N,uvPlano(pts))
  }
 }
 if(casa.vuelo)aleros(k,casa,f,n)
 yield
}
// Alero volado de teja sobre canecillos en cada frente que vierte a la calle.
function aleros(k,casa,f,n){
 const {p,eave,pendiente:s,vuelo:o,pal}=casa
 const cos=1/sqrt(1+s*s),E=1.6,yo=eave-s*o
 const lista=f.hs.map(H=>H.i)
 if(casa.conFrente&&!lista.includes(casa.principal))lista.push(casa.principal)
 for(let i=0;i<p.length;i++)if(p[i][2]===2&&!lista.includes(i))lista.push(i)
 const usados=new Set(lista)
 for(const i of lista){
  const F=marco(p[i],p[(i+1)%p.length])
  if(F.l<.6)continue
  const a=F.p(0,eave),b=F.p(F.l,eave),c=F.p(F.l,yo,o),d=F.p(0,yo,o)
  k.cara([a,b,c,d],TEJA,pal.teja,[0,1,0],[0,o/cos/E,F.l/E,o/cos/E,F.l/E,0,0,0])
  if(!n)continue
  k.cara([F.p(0,eave-.07),F.p(F.l,eave-.07),F.p(F.l,yo-.07,o),F.p(0,yo-.07,o)],'solid',MADERA_ALERO,[0,-1,0])
  panel(k,F,0,F.l,yo-.13,yo+.01,o,'solid',tono(MADERA_ALERO,.85))
  // Esquina saliente: cierra el hueco entre dos aleros.
  const sig=(i+1)%p.length
  if(usados.has(sig)){
   const G=marco(p[sig],p[(sig+1)%p.length])
   if(F.ux*G.uz-F.uz*G.ux>.05){
    k.cara([F.p(F.l,eave),c,G.p(0,yo,o)],TEJA,pal.teja,[0,1,0],[0,0,o/E,0,0,o/E])
    if(n)k.cara([F.p(F.l,eave-.07),F.p(F.l,yo-.07,o),G.p(0,yo-.07,o)],'solid',MADERA_ALERO,[0,-1,0])
   }
  }
  if(n===2&&casa.tipo==='colonial'&&p[i][2]!==3){
   const canes=floor(F.l/.85)
   for(let j=0;j<canes;j++){
    const u=(j+.5)*F.l/canes,w=.045,tip=o-.06
    const y=v=>eave-.075-s*v
    const L0=F.p(u-w,y(0),0),L1=F.p(u-w,y(tip),tip),R0=F.p(u+w,y(0),0),R1=F.p(u+w,y(tip),tip)
    const L2=F.p(u-w,y(tip)-.09,tip),R2=F.p(u+w,y(tip)-.09,tip),L3=F.p(u-w,y(0)-.17,0),R3=F.p(u+w,y(0)-.17,0)
    // Una sola lámina de doble cara hace el perfil del can.
    const M0=F.p(u,y(0),0),M1=F.p(u,y(tip),tip),M2=F.p(u,y(tip)-.09,tip),M3=F.p(u,y(0)-.17,0)
    k.cara([M3,M2,M1,M0],'solid',MADERA_ALERO,[F.ux,0,F.uz])
    k.cara([L3,R3,R2,L2],'solid',tono(MADERA_ALERO,.8),[0,-1,0])
   }
  }
 }
}
function techoPlano(k,casa,T){
 const {p,eave}=casa
 const tris=T.ShapeUtils.triangulateShape(p.map(q=>new T.Vector2(q[0],q[1])),[])
 for(const ids of tris){
  const pts=ids.map(i=>[p[i][0],eave+.05,p[i][1]])
  k.cara(pts,'cement','#8b877f',[0,1,0],ids.flatMap(i=>[p[i][0]/2.5,p[i][1]/2.5]))
 }
}

// --- Celda ------------------------------------------------------------------
function* dibujarCasa(k,casa,n,T,ocupacion){
 const {p,tipo}=casa
 for(let i=0;i<p.length;i++){
  const F=marco(p[i],p[(i+1)%p.length])
  if(F.l<.05)continue
  const frente=p[i][2]
  const ocupa=ocupacion?[]:null
  if(frente&&F.l>=.6){
   const clase=frente===2?'esquina':i===casa.principal?'principal':'lateral'
   // Los costados expuestos sin frente catastral llevan el detalle de n=1.
   const nivel=frente===3&&i!==casa.principal?min(n,1):n
   if(tipo==='colonial')fachadaColonial(k,casa,F,clase,nivel,ocupa)
   else fachadaRepublicana(k,casa,F,clase,nivel,ocupa)
  }else medianera(k,casa,F,n)
  if(ocupa?.length)ocupacion.push({casa:casa.k,a:p[i].slice(0,2),b:p[(i+1)%p.length].slice(0,2),vanos:ocupa})
 }
 if(ocupacion)return
 if(tipo==='sobrio')techoPlano(k,casa,T)
 else yield* techoTeja(k,casa,n,T)
}
// En la ladera una casa profunda se escalona en terrazas de una crujía, cada
// una con su propia cota, para que la parte de atrás no quede enterrada.
function terrazas(casa,altura){
 const cotas=casa.p.map(q=>altura(q[0],q[1]))
 if(max(...cotas)-min(...cotas)<2.4)return [casa]
 // Plano de mínimos cuadrados de la ladera bajo la casa.
 let sx=0,sz=0,sh=0
 const n0=casa.p.length
 casa.p.forEach((q,i)=>{sx+=q[0];sz+=q[1];sh+=cotas[i]})
 sx/=n0;sz/=n0;sh/=n0
 let xx=0,xz=0,zz=0,xh=0,zh=0
 casa.p.forEach((q,i)=>{const x=q[0]-sx,z=q[1]-sz,h=cotas[i]-sh;xx+=x*x;xz+=x*z;zz+=z*z;xh+=x*h;zh+=z*h})
 const det=xx*zz-xz*xz
 if(abs(det)<1e-6)return [casa]
 const ga=(xh*zz-zh*xz)/det,gb=(zh*xx-xh*xz)/det,g=hypot(ga,gb)
 if(g<.02)return [casa]
 const L=[ga/g,gb/g,0],ss=casa.p.map(q=>valor(L,q)),s0=min(...ss),s1=max(...ss)
 const n=min(8,ceil((s1-s0)*g/2.1))
 if(n<2)return [casa]
 const paso=(s1-s0)/n,salida=[]
 for(let m=0;m<n;m++){
  const a=s0+m*paso-(m?0:.01),b=m===n-1?s1+.01:s0+(m+1)*paso
  const trozos=recortar(casa.p,[L[0],L[1],-b]).flatMap(q=>recortar(q,[-L[0],-L[1],a]))
  trozos.forEach((p,j)=>{
   if(abs(areaFirmada(p))<3)return
   // Las terrazas de una misma casa comparten semilla: mismo color y alturas.
   salida.push({...casa,p,k:casa.k*64+m*8+j+1,rng:generador(semilla(casa.id,5000+casa.k)),familia:casa.k,terraza:m})
  })
 }
 return salida.length?salida:[casa]
}
// Costados sin frente en el catastro que dan a la calle o a un espacio
// abierto ancho: se visten como fachada lateral (marca 3) en vez de muro ciego.
function* expuestas(lista,predios){
 let lote=0
 const G=24,rejilla=new Map()
 for(const pr of predios){
  const r=pr[3]
  let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity
  for(const q of r){x0=min(x0,q[0]);x1=max(x1,q[0]);z0=min(z0,q[1]);z1=max(z1,q[1])}
  for(let i=floor(x0/G);i<=floor(x1/G);i++)for(let j=floor(z0/G);j<=floor(z1/G);j++){
   const c=i+'_'+j;let l=rejilla.get(c);if(!l)rejilla.set(c,l=[]);l.push(r)
  }
 }
 const ocupado=(x,z)=>(rejilla.get(floor(x/G)+'_'+floor(z/G))??[]).some(r=>dentro(r,x,z))
 for(const casa of lista){
  if(++lote%20===0)yield
  const p=casa.p
  for(let i=0;i<p.length;i++){
   if(p[i][2])continue
   const F=marco(p[i],p[(i+1)%p.length])
   if(F.l<3)continue
   let libre=true
   for(const t of [.25,.5,.75])for(const v of [1.2,5.5]){
    const [x,,z]=F.p(F.l*t,0,v)
    if(ocupado(x,z)){libre=false;break}
   }
   if(libre)p[i]=[p[i][0],p[i][1],3]
  }
 }
}
// Casas de la celda con su vestido; las vecinas no repiten color de muro.
// El constructor puede ceder el hilo entre predios. Las herramientas de
// inventario consumen las mismas etapas hasta obtener el resultado.
function terminar(etapas){
 let paso
 do{paso=etapas.next()}while(!paso.done)
 return paso.value
}
export function casasCelda(...args){return terminar(prepararCasas(...args))}
function* prepararCasas(d,sector,altura,n=2,ajeno=()=>false){
 const propiosCelda=propios[sector]
 if(!propiosCelda)return []
 let lote=0
 const lista=[]
 for(const predio of d[1]){
  const id=predio[0]
  if(!propiosCelda.has(id)||excluidosIds.has(id)||ajeno(id))continue
  if(++lote%8===0)yield
  for(const casa of casasDe(predio))lista.push(...terrazas(casa,altura))
 }
 yield* expuestas(lista,d[1])
 lista.sort((a,b)=>a.id-b.id||a.k-b.k)
 const clave=q=>round(q[0]*4)+','+round(q[1]*4)
 const vertices=new Map()
 for(const casa of lista)for(const q of casa.p){const c=clave(q);let s=vertices.get(c);if(!s)vertices.set(c,s=[]);s.push(casa)}
 for(const casa of lista){
  if(++lote%20===0)yield
  const evitar=new Set()
  for(const q of casa.p)for(const otra of vertices.get(clave(q)))if(otra!==casa&&otra.pal&&!(otra.id===casa.id&&otra.familia!==undefined&&otra.familia===casa.familia))evitar.add(otra.pal.muro)
  vestir(casa,altura,evitar)
 }
 return lista
}

function* crearTeja(T,mats){
 // Teja de barro: 8 canales de 20 cm y 4 hiladas de 40 cm en 1,6 m.
 const N=256,data=new Uint8Array(N*N*4)
 const azar=(a,b)=>((Math.imul(a+1291,1597334677)^Math.imul(b+683,3812015801))>>>0)/4294967296
 for(let j=0;j<N;j++){
  for(let i=0;i<N;i++){
   // Cada canal tiene sus hiladas desfasadas para que no se lea una cuadrícula.
   const canal=i>>5,c=(i&31)/32,desfase=floor(azar(canal,99)*64)
   const jj=(j+desfase)&255,fila=jj>>6,r=(jj&63)/64
   const cobija=(canal&1)===0
   let l=cobija?.5+.52*sin(PI*c):.46+.16*sin(PI*c)
   if(!cobija&&(c<.1||c>.9))l*=.62
   if(r<.05)l*=.62+r*6
   const t=azar(canal,fila)
   l*=.84+.3*t+.05*(azar(i,j)-.5)
   const tinte=azar(canal+40,fila+11)
   const musgo=azar(canal*3+1,fila*5+2)<.1&&azar(i>>2,j>>2)<.55
   const vejez=t<.2?.8:1
   const k=l*vejez
   const R=min(255,round(255*k*(musgo?.74:1))),G=min(255,round(255*k*(musgo?.78:tinte<.3?.9:tinte>.8?1:.95))),B=min(255,round(255*k*(musgo?.64:tinte<.3?.82:.9)))
   const a=(j*N+i)*4
   data[a]=R;data[a+1]=G;data[a+2]=B;data[a+3]=255
  }
  if(j%32===31)yield
 }
 const tex=new T.DataTexture(data,N,N)
 tex.colorSpace=T.SRGBColorSpace
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
 tex.generateMipmaps=true;tex.anisotropy=8;tex.needsUpdate=true
 mats[TEJA]=new T.MeshPhongMaterial({map:tex,vertexColors:true,specular:0x1c1611,shininess:8})
}

export function* dibujar(b,t,n,d,altura,T,mats){
 if(!propios[t.id]||!d||n===0&&solo12F(t.id))return
 if(mats&&!mats[TEJA])yield* crearTeja(T,mats)
 const grupos=typeof conjuntoDe==='function'?conjuntoDe(t.id)??[]:[]
 // Las casas por barrio (casasPopulares.js) ceden ante este módulo: si él también cediera, el lote quedaría vacío.
 const ajeno=id=>grupos.some(g=>g.mod.sustituye!==sustituye&&!g.mod.pisoBarrio&&!g.mod.materialesFamilia&&(g.mod.sustituye?.(id,t.id,n)||(g.ids?.has?g.ids.has(id):g.ids?.includes?.(id))))
 const k=kit(b,altura)
 const casas=yield* prepararCasas(d,t.id,altura,n,ajeno)
 yield
 for(const casa of casas){
  // En la Calle 12F, a media distancia basta el volumen con su teja y su color.
  yield* dibujarCasa(k,casa,n===1&&en12F(casa.cx,casa.cz)?0:n,T,null)
  yield
 }
}

// Intervalos ocupados por vanos, portadas y balcones en cada frente, para
// que el frente vida no ponga grafitis ni faroles encima. Devuelve
// Map(idPredio -> Map(i -> [[u0,u1,y0,y1,vuelo],...])) con i el vértice del
// anillo de d[1] tal como llega (arista i -> i+1), u en metros desde ese
// vértice, y0 e y1 en metros sobre el terreno en el centro del intervalo y
// el vuelo hacia la calle. Las aristas sin vanos no aparecen.
export function ocupacionTejido(...args){return terminar(prepararOcupacion(...args))}
export function* prepararOcupacion(sector,d,alturaTerreno=altura){
 const nulo={face(){}}
 const k=kit(nulo,alturaTerreno),salida=new Map()
 const anillos=new Map(d[1].map(p=>[p[0],p[3]]))
 const casas=yield* prepararCasas(d,sector,alturaTerreno,2)
 for(const casa of casas){
  yield
  const ocupacion=[]
  for(const _ of dibujarCasa(k,casa,2,null,ocupacion)){}
  const ring=anillos.get(casa.id)
  for(const {a,b,vanos} of ocupacion){
   const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2
   let mejor=-1,dist=Infinity
   for(let i=0;i<ring.length;i++){
    const P=ring[i],Q=ring[(i+1)%ring.length],dx=Q[0]-P[0],dz=Q[1]-P[1],l=dx*dx+dz*dz||1
    const t=max(0,min(1,((mx-P[0])*dx+(mz-P[1])*dz)/l))
    const e=hypot(P[0]+dx*t-mx,P[1]+dz*t-mz)
    if(e<dist){dist=e;mejor=i}
   }
   if(mejor<0||dist>1.2)continue
   const P=ring[mejor],Q=ring[(mejor+1)%ring.length],L=hypot(Q[0]-P[0],Q[1]-P[1]),ex=(Q[0]-P[0])/L,ez=(Q[1]-P[1])/L
   const la=hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/la,uz=(b[1]-a[1])/la
   let porPredio=salida.get(casa.id)
   if(!porPredio)salida.set(casa.id,porPredio=new Map())
   let lista=porPredio.get(mejor)
   if(!lista)porPredio.set(mejor,lista=[])
   for(const [u0,u1,y0,y1,vuelo] of vanos){
    const x0=a[0]+ux*u0,z0=a[1]+uz*u0,x1=a[0]+ux*u1,z1=a[1]+uz*u1
    const s0=(x0-P[0])*ex+(z0-P[1])*ez,s1=(x1-P[0])*ex+(z1-P[1])*ez
    const suelo=alturaTerreno((x0+x1)/2,(z0+z1)/2)
    const a0=max(0,min(s0,s1)),a1=min(L,max(s0,s1))
    if(a1-a0<.05)continue
    lista.push([+a0.toFixed(2),+a1.toFixed(2),+(y0-suelo).toFixed(2),+(y1-suelo).toFixed(2),vuelo])
   }
  }
 }
 return salida
}
export function dibujarCasaPrueba(b,casa,n,altura,T){return dibujarCasa(kit(b,altura),casa,n,T,null)}
