"""Fichas de Chapinero -> dist/fichasChapinero.js

Carrera 13 y Carrera 7 entre calles 57 y 67.

Cada línea es lo visto en fotos de calle (imágenes de 2025 y 2026), una
mirada por lado cada 42 m. id corto = últimas cifras del predio (prefijos 22188,
22191 y 22194). Campos: id | pisos | uso | acabado | color | cubierta | rasgos | extras | avisos
  uso: 0 vivienda, 2 oficinas (ventana corrida), 3 comercio; acabado: 0 ladrillo, 3 pañete
  piel 'v' en acabado = muro de vidrio. rasgos: ver detalleCentro.js
  extras: av punto medio del frente sobre la 13, donde van los avisos; gr grafiti, mu mural en planta baja, pbc=#color de la planta baja
  avisos: texto~fondo~tinta[~alto en m]; el alto lo vuelve letrero grande de fachada
Los pisos corrigen al catastro cuando en la calle se cuentan otros.
Regenerar: node source/predios_corredor.mjs && python3 source/fichas_chapinero.py && python3 source/versionar_modulos.py
"""
import json, re, pathlib
RAIZ = pathlib.Path(__file__).resolve().parent.parent
TRECE = """
21192|9|0|0|c9a06a|l|I8d8f90||
21173|2|3|3|d9cfb4|t9a5b41|Vrc5bb9e A8a5a3c|gr|
21200|3|3|3|d9a441|l|Vr8a6a2c|mu|Electro Igom~f2f2ee~1f4fa0
21201|2|3|3|3a2f4a|l||gr|
21199|2|3|3|3a2f4a|l||gr|
21198|3|2|3|c9a878|l|Lc9a878||
21197|4|2|3|c9a878|l|Lc9a878||Cerámica~2a2a2c~e8dcc0
21216|17|2|3|e6e6e2|l|Le6e6e2|gr|SENA~ffffff~e2572b
21222|2|3|0|5fae4a|l||gr|Kippe 13~2f6a9a~ffffff
21221|3|3|3|b03a3f|l|||
21218|1|3|3|1c1d1f|l|Z1c1d1f||LOUD~1c1d1f~d8d8d8~1.5
21220|1|3|3|1c1d1f|l|Z1c1d1f|gr|
21217|2|3|0|b5643c|l|||
25289|4|0|0|b0603c|l|Vre8e6e0||Claro
25288|3|3|3|eceae4|l|Zeceae4||Centro Empresarial~eceae4~2b2d30~.9
25290|5|2|v|2b2d30|l||gr|OXXO~da291c~f7c600
25295|4|2|3|e9e6de|l|Le9e6de|gr|Dunkin'~2a2326~ef6a2d~.8
25294|5|2|0|b0603c|l|N8b8a84 Lb0603c||McDonald's~da291c~ffffff;Droguerías del Dr. Simi~dfe8ef~1f4fa0
25243|1|3|3|3f8fd0|l|Z3f8fd0|gr|
25242|2|3|3|8cc63f|l|||
25241|5|2|3|3f9a55|l|||Cruz Verde~ffffff~12803c
25240|7|2|3|e7e5df|l|N8fb0d0||
25239|2|3|3|f0eee8|tc9962f|Qa0583a||Calivea~d8282a~ffffff~.9
25238|3|3|3|8e6bb0|l|Z8e6bb0||Pink~f1eef2~d0407a~1
25237|7|2|3|eeeeea|l|Leeeeea||
29458|3|3|3|2b2b2e|l|Jb8322c|gr|La Parrilla~e6b73a~8a2a1c~1.2
65296|4|2|3|5a5a5c|l|||
65293|2|3|3|d8cba4|l|Zd8cba4||Parqueadero Universal~ffffff~c8302c
65292|2|2|3|eceae4|l|Neceae4|gr|Banco de Bogotá~123a8a~ffffff~1
65219|5|2|0|b0603c|l|Lb0603c||
65218|5|2|0|b0603c|l|Lb0603c||Droguería~5a2f86~ffffff
65229|5|2|3|2f3236|l|L2f3236|gr pbc=f07d22|ara~f07d22~ffffff~1.3
65230|2|3|0|b98a62|l|||
65217|2|3|3|dfe2e2|l|Rcfcfca||
65216|2|3|3|e7b3cf|l|||Rose García~f4f0f2~222222
65215|2|3|3|26272a|l|||Oxygen~d8d4c8~c87a10
65214|2|3|3|e98fb8|l|Ze98fb8||Punk Makeup~e98fb8~ffffff~1.3
65239|4|2|3|f0f0ee|l|Lf0f0ee||ONLY~f0f0ee~c8202c~1.2
65238|2|2|3|f0f0ee|l|Lf0f0ee||
69342|2|3|3|f0eee8|l|Jd8282a||Plaza Shopping 59~c8282a~ffffff~1.2;Camisería Europea~1f3f8a~ffffff
69341|2|3|3|3a3b3e|l|C55575a||Plica~3a3b3e~ffffff~.8
69340|2|3|3|2350a0|l|||Skechers~f2b632~1d3f8a~1
69339|2|3|3|c9cbcc|l||gr|
69338|2|3|3|c9cbcc|l|||
69333|2|3|3|dfe3e6|l||gr|
69332|2|3|3|dfe3e6|l|||
69331|2|3|3|2f62b0|l|||
69330|2|3|3|dfe3e6|l|||
69329|9|2|v|dcdcd8|l|Ndcdcd8||Banco Caja Social
69352|3|2|3|8d9093|l|L8d9093||Banco de Occidente~12429a~ffffff~1.1;OXXO~da291c~f7c600
69351|5|2|3|5c6066|l|Ne0a32e L5c6066|pbc=3a3a3a|Cámara de la Diversidad~f0f0ee~1f3f8a;Ceniza~3a3a3a~ffffff
69350|4|2|3|c8282a|l|Lc8282a N1f1f22|gr|Outlet~ef8a2a~ffffff;La 13~2f8fd0~ffffff;Electron~1f1f22~ffffff
69369|6|2|v|2f62b0|l|L2f62b0||Healthy~1f4f8a~ffffff
69368|2|3|3|d8d6d0|l||gr|Paga Todo~c8282a~ffffff
69367|4|2|3|a9a79f|l|La9a79f|gr|FDS~b83a6a~ffffff
69366|2|3|3|b9b6ad|l||gr|
69378|2|3|3|cfc5b2|l|Zcfc5b2||Totto~2a2a2c~ffffff
69365|4|2|3|e6e3da|l|Le6e3da||Los Caballeros~1f1f22~f0eee8;Banco Pichincha~f2c200~1f2f5a
69364|5|2|3|cdbfa2|l|Lcdbfa2|gr|Cruz Verde~ffffff~12803c
73478|2|3|3|2a2a2d|l|Sc8282a|pbc=eeeeea|ABC Barber's~2a2a2d~ffffff~1;La Rebaja~f2b632~c8202c
73484|2|3|3|e9e7e1|l|Ze9e7e1|gr|
73477|2|3|3|c8282a|l|Ze8e8e6|gr|K-Food~e8e8e6~c8202c~1.1
73476|2|3|3|1f1f21|l||gr|
73475|3|3|3|d9dce0|l|Zd9dce0|mu|Cherry Girls~1f1f21~ffffff
73461|4|2|3|d8a070|l|Ld8a070|gr|
73460|5|0|3|e4e2da|l|Le4e2da|mu gr|Bloom~202024~8cd040
73459|templo|0|0|a9502f|l||
73457|2|3|0|a9502f|l|Seceae4|gr|
73456|6|2|3|a03a3a|l||gr|Teatro Cabaret~2a1c22~e8d8d0
21122|2|3|0|8a3f33|l|||Clouds~2a2a2c~e0b070
21121|17|2|3|dfe1de|l|Ldfe1de|gr|
21120|9|0|0|c98d4a|l|I8d8f90||
21132|1|3|3|1d2026|l|Z1d2026||Steren~1d2026~ffffff~1.3
21124|6|2|0|b5643c|l|Lb5643c||
21146|1|3|3|8a2f35|l|||Inter Light~2f8fd0~ffffff;DO~2a2350~ffffff
21147|2|3|3|b08a50|l|Zb5b2aa|gr|
21148|2|3|3|3f2b27|l|Z3f2b27||SixtyNine~3f2b27~d8b45a~1.1;Electro Daluces~d9dbdc~c8202c
21134|5|2|3|cdbfa0|l|Lcdbfa0|gr|Electro Super~1f4fa0~ffffff
21163|3|3|3|a5332f|l|Pe8e2d4||Hunk~232326~ffffff
21164|3|3|3|a5332f|l|Pe8e2d4||
21169|3|3|3|9ec4b0|l|||
21165|2|3|3|8f8d86|l|Z8f8d86|gr|Iluminación LED~1f1f22~e8e0d0
21166|5|2|3|c7b48c|l|Lc7b48c|pbc=232326|Big Feta~232326~e0402c~.8
21168|3|3|0|8c6a58|l|B6a4a40 R333333||
25251|2|3|3|9a9890|l||gr|
25252|5|0|3|b9cfa8|l|Pd8c48c||
25253|1|3|3|d9822b|l|F2b2b2e||Kodak~e8e8e6~c8202c;JFK Cooperativa~4a2f86~ffffff
25244|7|2|3|c2ad78|l|Lc2ad78|gr|Scotiabank Colpatria
25274|2|3|3|3a2a26|l|||
25275|3|3|3|e9b52c|l|T3a3d40||TRISTE~ecebe4~1d3f7a~1.5;Qbano~ef5a24~ffffff
25276|1|3|3|16265c|l|Z16265c||Domino's~16265c~ffffff~1.1
25277|2|3|3|1d1d20|l|Z1d1d20|gr|Smart Fit~1d1d20~f5b21c~1.4
25278|2|3|3|5a5a5c|l||gr|
25279|1|3|3|d8d8d4|l|Zd8d8d4|gr|
25280|2|3|3|25272c|l|Z25272c||KOAJ~25272c~e8e0c8~1.2
25259|3|2|3|b09a74|l|Zb09a74||SEGUROS BOLÍVAR~b09a74~2f4a3a~1;Totto~2a2a2c~ffffff
25281|3|2|v|30383f|l||pbc=d8cf8a|Centro Parque 63~d8cf8a~2a2a2c
25254|7|0|3|b3a183|l|Ib3a183||Drogas La Economía~e9e6f2~4a2f86
25234|3|3|0|9a5238|l|Tc6dde4||Market~6a2a22~f0e8d8
25235|6|2|3|c9c4b8|l|||
25236|2|3|3|3a3a3e|l|||
25230|2|3|3|e9e9ea|l||mu|Banco Agrario de Colombia~3a3b3e~ffffff~.7
29411|2|3|3|1f7a3c|l|Z1f7a3c||Verde~1f7a3c~f0c040~1.5
29412|2|3|3|a9abac|l|||Konzo Jeans~1f1f22~ffffff
29413|2|3|3|8a8c8c|l|||
29414|2|3|3|8a8c8c|l|||
29406|3|2|0|9a4a34|l|Le4e4e2|gr|
29405|7|2|v|2a5fa0|l|||
29415|8|2|3|8b8d8f|l|L8b8d8f|gr pbc=8f2a30|Supercentro 61~e8d03c~2a4a2a
29441|8|2|v|24272b|l|N3a2a22||Bancolombia~1f1f22~ffffff
65184|5|2|3|8f8468|l|L8f8468||Tattoo~26262a~d8d8e0;La Boutique~1f1f22~e0c060
65187|3|3|3|ecebe6|l|Tc6dde4|gr|
65186|3|3|3|d0502c|l|||
65188|5|2|v|2a4a80|l|N2a4a80||
65185|2|3|3|d8262c|t5a4a44|||
65190|3|2|v|6f97a8|l||pbc=e0402c|Panamericana~e8e8e6~1f1f22;Parqueadero~e0402c~ffffff
65189|2|3|0|9a4a3a|l|||
69284|2|2|3|e4e5e6|l|||
69283|1|3|3|d9dbdb|l|Zd0d2d2|gr|
69280|4|2|3|8f8a7c|l|Bb0603c|gr|Oro Express~1f1f22~f2b632
69299|2|3|3|dddcd6|l||gr|La Castreña~2a2c22~e0d020~.9
69300|2|3|3|e0a82a|l|Ze0a82a||Feria del Zapato~f2d020~1f4fa0
69301|2|3|3|d9d9d6|l|||Jhor's~5a2350~ffffff
69309|2|3|3|f0b020|l|||Happy~f0b020~c8202c
69297|3|3|3|1d1d20|l|Z1d1d20||
69302|2|3|3|e6e7e8|l|Ze6e7e8|gr|Movistar~0f84d8~ffffff~1.3
69303|3|2|v|3a4450|l|||Las Villas~5ab02e~ffffff~1.3
69304|4|2|3|a89c84|l|La89c84||
69305|1|3|3|e9e9e6|l|Ze9e9e6|mu|Latitud 58~e9e9e6~2a2c30~1
69306|4|2|3|a39370|l|La39370||
69307|4|2|3|a39370|l|La39370||
69289|1|3|3|e0662a|l|m*|gr|
69287|1|3|3|1f1f22|l|Z1f1f22||adidas~1f1f22~ffffff~1.3
69286|4|2|3|d6d6d2|l|Ld6d6d2|gr|
69316|5|2|3|cfcbbd|l|Lcfcbbd||CityDent~17338c~ffffff~1
73397|3|3|3|efefec|l|Vr5a3a3a|pbc=1f3fb0|
73386|3|3|3|efefec|l|Vr5a3a3a|pbc=1f3fb0|Drogas La Economía~e9e6f2~4a2f86
73412|5|2|3|c9a070|l|Lc9a070||
73413|5|0|3|e9e9e6|l|Le9e9e6|gr|Olímpica~d8202c~ffffff~.8
73414|2|3|3|b9b6ad|l||gr|
73416|4|3|3|2a2a3a|l|m*|gr|TAC~2a2f6a~ffffff~1.4
73398|4|3|0|a9583c|l|Be6e4de Vre6e4de|gr|El Botón~2a6ab8~ffffff
73438|2|3|3|1f4fd8|l|S1f4fd8||Farmatodo~1f3fa8~ffffff~.9
73439|obra|0|3|2b2d30|l||
73437|2|3|3|e0407a|l|Ze0407a|gr|Adornos JS~e0407a~ffffff~.8
"""
SEPTIMA = """
76492|12|2|0|b5673f|l|Lb5673f N8f8c86||Droguería Francomar~2a4f9a~ffffff
76493|5|0|0|a85a3a|l|X9a5236||
76490|3|2|0|a85a3a|l|La85a3a||
76481|14|0|0|b0603c|l|Ib0603c|pbc=2a2a2c|Beer~2a2a2c~e0402c;Idara~3a3028~f0e8d8
76480|12|0|0|b0603c|l|Ib0603c||
76517|1|3|3|1f2a24|l|Z1f2a24|gr|
76509|2|3|3|8f8a7c|l||gr|
76508|21|2|3|a98f62|l|La98f62||Papelería~2a2a2c~e8e0d0;Alfon~1f1f22~ffffff
76546|11|2|0|b0523a|l|Lb0523a||BBVA~12306a~ffffff~.9
76544|11|2|0|b0523a|l|Lb0523a||Falabella~5a9a2e~ffffff
76547|8|2|v|e9ebec|l|Le9ebec|pbc=e9ebec|Chapelo~e8a0c0~2a2a2c
76530|8|0|3|e9ebec|l|Ic9a86a||
76507|12|0|3|8f9190|l|Vrd8d8d4 I85888a||
76560|8|0|0|a8553a|l|Vrf0eee8||
76561|6|0|0|a8553a|l|Ia8553a||
76562|9|0|0|a8553a|l|Vrd8d0c0 N8a2f35||
76506|5|2|0|a2452f|l|Be9e6de||Colegio Sagrado Corazón de Jesús Bethlemitas~a2452f~f0eee8~1.8
76505|5|0|3|26282a|l|Vrd8d8d4||
76549|7|0|0|b0603c|l|Vrc8c4b8||Mercure~b0603c~f0eee8~1.2
80590|4|0|0|a2452f|l|Bd0c8b8||
80588|5|2|3|ddd6c4|l|Iddd6c4||
80586|5|2|3|cfc6ba|l|Icfc6ba||
80585|5|2|3|e2ddcf|l|Le2ddcf||
80583|5|2|3|e6e2d6|l|Le6e2d6 J8a4a3a||Tostao'~e4e2dc~2a1c18~.9
80601|11|2|v|2c2f33|l|Bc9c2b0||
80629|2|0|0|8a2a30|l|Vaf2efe6@1 Vrf2efe6@0 Bf2efe6|gr|
80630|2|0|0|b87048|l|Vaf2efe6@0 Vrf2efe6@1 Bf2efe6|gr|
80633|4|0|3|b0a38c|l|Ib0a38c||
80623|12|2|0|b0653f|l|Lb0653f||Edificio Acevedo~b0653f~2a1c18~.8
80645|4|2|3|ecebe6|l|Lecebe6||
80646|1|3|3|3a3b3e|l|Z3a3b3e||
80647|2|3|3|3a3b3e|l|Jd8d8d4 Sc8502c||BODYTECH~3a3b3e~e4e4e2~1.8
80636|2|3|3|3a3b3e|l|S2f3a34||Bodytech Sede~3a3b3e~e4e4e2
80658|1|3|3|8f8c80|l|Z8f8c80||Carulla FreshMarket~6a9a2a~ffffff~1
80659|1|3|3|2a2426|l|||Metro Pandebono~1f1f22~e0402c
80661|2|3|3|b8322c|l||gr|
80662|2|3|3|e8e4da|l||gr|
80663|9|0|3|cfc3ae|l|Ie9e6de Nb89a78||
80648|14|0|3|ececea|l|Vr3a3c40|gr|
84740|1|3|3|e0b02c|t8a4a3a|m*|gr|
84680|4|0|0|b0704c|l|Bb8a890||Restaurante~26282a~e8d8b0
84681|2|3|0|a85a3a|l|||
84679|3|2|v|2f3236|l|||Homek~d8dcde~c8302c
84678|2|3|3|cdbf9e|l|Scdbf9e|gr|
84743|5|0|0|a8753f|l|N2f5a4a||Davivienda~d8282a~ffffff
84741|18|2|3|f0f0ee|l|If0f0ee Lf0f0ee||Secret Box~2a2a2c~ffffff
84742|1|3|3|3a4a40|l||gr|
84691|14|0|0|a0522f|l|Vrd8d0c0|gr|
84761|18|2|0|b0573a|l|Lb0573a||éxito express~f2d020~1f1f22~1.1
84768|16|0|3|f0f0f0|l|Vrb8bab8|pbc=2f6a4a|Deprisa~1f4f9a~ffffff
84763|3|0|0|9a4a34|l|Vrf4f1ea||
84744|3|0|0|9a4a34|l|Vrf4f1ea||
84745|3|0|0|9a4a34|l|Vrf4f1ea||
84690|7|2|3|6f7276|l|L6f7276||Oberón~6f7276~ffffff~1.1
84689|5|2|0|a0563c|l|La0563c||Sambo~3f9a3a~f0e02c;Market~a83a2c~f0eee8
84706|2|0|3|2a2c2e|l|Vre8602c||Keep&Go~2a2c2e~ffffff~1
84705|5|2|3|2a2c2e|l|L2a2c2e||
84704|12|0|3|7c7f7e|l|Id6cfbf||
84703|14|0|0|a8502f|l|Vrc8c0b0|pbc=8a7a5a|Vino y Pan~2a2426~d03a6a
88782|10|2|v|33373b|l|B8f9294||Toyo~2a2a2c~f0402c
88775|2|3|3|6a3f9a|l|S26262a||Vetas~6a3f9a~ffffff
88774|4|2|v|3a4048|l|||GF Cobranzas Jurídicas~2a3a5a~d8dce0
88781|6|2|3|e4e2da|l|Le4e2da||Bozzom~1f4fa0~ffffff
88787|15|0|0|7a2f33|l|N7a2f33 Id8d0c4||Pizza Hut~1f1f22~ffffff~1.1
88786|1|3|3|1f3a66|l|Z1f3a66||BBC Chapinero~1f3a66~ffffff~1
88785|2|3|3|c9b89a|l|||
88799|1|3|0|8f7a62|l|Z8f7a62|gr|
88795|7|0|0|2f5a44|l|Z2f5a44||
88794|5|2|0|8a4a34|l|X8a4a34|mu|Ortizo~f0eee8~2a1c22~1
88793|2|0|3|c9684c|tb0623f|Vrf0e4d4 k2b2b2b Ab0623f||
92864|12|0|0|a8432f|l|Vrd8d0c0|gr|
92865|12|2|v|2a2d31|l|Ne9e8e4||Buffalo Wings~2a2a2c~e0502c~1
92868|10|0|3|2b2d30|l|Nb0603c k3a3d40||
92874|2|3|3|b9b6ad|l||gr|
92873|10|2|3|a39a86|l|La39a86 N8f8772||Tecnical Music~f0c820~2a3a8a~1.2
88877|1|3|3|e87a2c|l|Ze87a2c||Primax~e87a2c~ffffff~1
88878|1|3|3|77726a|l|||Subway~2f7a3c~f2d020
88863|2|3|3|c9b89a|l|||
88864|3|2|3|4a4c50|l|||
88865|4|2|3|5a5450|l|B8a7a68||Anima 57~2a2a2c~ffffff~.9
88866|2|0|3|f2f0ea|l|Pf6f4ee Df6f4ee Vaf6f4ee@0||
88867|2|3|3|2a2c2e|l|Z2a2c2e||
88868|2|3|3|c9b98a|l|Vr3a6a4a|gr|
88869|5|2|v|3a3034|l|||La Colonial~f0d820~1f1f22~1
88870|18|0|3|8b8d8c|l|I4a4c50|pbc=2a2a2c|Musical Cedar~2a3a4a~ffffff~1
88826|13|2|3|9a9c9a|l|Vr8a8c8a L9a9c9a||Figaro~1f1f22~ffffff
88883|15|2|3|d6d8da|l|N2a4a9a Ld6d8da|gr|Magic Body Colombia~3a2a7a~ffffff~1.2
92926|12|2|0|a0563a|l|La0563a||Balmoral~e8e6e0~2a2a2c;Bellissima~d8b8a0~2a1c18
92927|1|3|3|1f4a34|l|m*||Carulla Express~6a9a2a~ffffff~.9
92928|6|2|0|a86a48|l|Ld8cfa8||Droguería La 57~8a2a7a~ffffff
92929|3|2|3|6a7078|l|L6a7078||Félix~6a7078~e0402c~.8;Los Hornitos~2a2a2c~e8d0a0
92921|4|2|3|e4e2dc|l|Le4e2dc|gr|
92948|2|2|3|efeeea|l|Lefeeea||Compensar Salud~efeeea~e0702c~.9
"""
def main():
    pred, visto = {}, TRECE+SEPTIMA
    for via in ('trece', 'septima'):
        for p in json.loads((RAIZ/f'source/cotejo_chapinero/{via}.json').read_text()): pred.setdefault(str(p['id']), p)
    corto = {k[-5:]: k for k in pred}
    assert len(corto) == len(pred)
    celdas, marcas, rasgos = {}, {}, []
    for l in filter(None, visto.splitlines()):
        c, pisos, uso, ac, color, cub, ras, ext, avisos = (l.split('|')+['']*9)[:9]
        pid = int(corto[c]); p = pred[str(pid)]
        vidrio = ac == 'v'; uso = int(uso); ac = 3 if vidrio else int(ac)
        serie = pid % 8
        if uso == 2 and serie == 1: serie = 2
        n = p['pisos'] if pisos in ('obra', 'templo') else int(pisos)
        tipo = pisos if pisos in ('obra', 'templo') else 'torre' if n > 9 else 'bloque' if n > 3 else 'casa'
        x = {'ver': 1, 'av': [p['x'], p['z']]}
        for e in ext.split():
            if e.startswith('pbc='): x['pbc'] = '#'+e[4:]
            else: x[e] = 1
        rot = []
        for a in filter(None, avisos.split(';')):
            t, *r = a.split('~')
            if r: marcas[t] = ['#'+r[0], '#'+r[1]]
            rot.append([t, float(r[2])] if len(r) > 2 else t)
        if rot: x['rot'] = rot
        teja = cub[1:] if cub[0] == 't' else ''
        celdas.setdefault(p['c'], []).append([pid, tipo, n, uso, ac, serie, '#'+color, cub[0], '#'+teja if teja else '#8b8984', 'l', 'vidrio' if vidrio else 'ladrillo' if ac == 0 else '', 0, '', 0, 0, x])
        if ras: rasgos.append(f'{pid} {ras}')
    j = lambda v: json.dumps(v, ensure_ascii=False, separators=(',', ':'))
    t = '// Carreras 13 y 7 entre calles 57 y 67. Generado por source/fichas_chapinero.py: no editar aquí.\n'
    t += 'export const fichasChapinero={\n' + ''.join(f" '{c}':[\n" + ''.join('  '+j(f)+',\n' for f in fs) + ' ],\n' for c, fs in sorted(celdas.items())) + '}\n'
    t += 'export const marcasChapinero=' + j(marcas) + '\nexport const rasgosChapinero=`\n' + '\n'.join(rasgos) + '\n`\n'
    (RAIZ/'dist/fichasChapinero.js').write_text(t)
    print({c: len(f) for c, f in celdas.items()}, len(marcas), 'marcas')
if __name__ == '__main__': main()
