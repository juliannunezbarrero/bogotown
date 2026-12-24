"""Resuelve los 129 ejes sin coincidencia y la parcial del inventario inicial."""
import argparse
import csv
from collections import Counter
from pathlib import Path

from cruces_especiales import CICLORRUTA, PASARELAS, SUBTERRANEOS

ROOT = Path(__file__).resolve().parents[1]

# El grupo define el tratamiento y lo que pasa por cada nivel. La planta de
# los elementos enumerados se verificó por ID, extremos conectados y cruces.
GRUPOS = (
    ([89502459,479965962,479966782,479967604,530355715,533414030,553919119,627896609,627896611,661065460,661065464,661065466,661065469,661074328,661074340,908198140,911039438,1014405158,1014405159,1015709949,1015950859,1015950860,1015950864,1174656274,1174656275,1195020501,1289860180,1289860181,1289860182],
     'existente_94', 'Calles, ciclorruta y cruces peatonales del intercambiador', 'Ramales vehiculares dirigidos del deprimido', 'Corregida la categoría de exportación de los ejes existentes'),
    ([88514793,111290098,175365128,187810202,750286051],
     'existente_virrey', 'Puentes del sendero de El Virrey', 'Canal abierto del Virrey', 'Corregida la exportación de los puentes existentes'),
    ([1015822270,1098941002,1443042657,1443042658],
     'existente_metro_en_obra', 'Viaducto en construcción del metro, modelado sobre el eje de diseño', 'Caracas, conexiones BRT y calles de superficie', 'Incluido el trazado construido/en obra en el cotejo del juego'),
    ([1319289074,1319289075],
     'andenes_estacion_metro_en_obra', 'Plataformas de la estación 16 sobre Caracas', 'Calzadas y accesos del intercambiador de la 72', 'El cotejo arquitectónico corresponde a la estación en obra. La proximidad a la vía férrea no acredita andenes habilitados'),
    ([1319289076,1319289077,1319289078,1319289079,1319289080,1319289081,1319289082,1319289083],
     'accesos_metro_en_obra', 'Accesos peatonales proyectados a la estación 16', 'Andenes y calzadas de Caracas', 'Edificios de acceso en obra; no hay circulación por pasarelas de la estación'),
    ([1286654857,1286654858],
     'proyecto_metro_l1_extension', 'Prolongación propuesta de la línea 1 al norte de Héroes', 'Calles, corredores principales y espacio público a ras', 'Se conserva como trazado de proyecto según proposed:railway'),
    ([1426765552,1513886483,1573448111,1574229801],
     'proyecto_metro_l2_l3', 'Calles de superficie', 'Túneles propuestos de las líneas 2 y 3', 'Sin circulación subterránea en el juego'),
    ([188692619,188694073,1017903860,1074346323,1409640903],
     'añadida_pasarela_estacion', 'Pasarelas y conexiones peatonales de las estaciones Avenida Chile, La Castellana y NQS Calle 75', 'Ferrocarril de La Sabana en el corredor central', 'Incorporados el eje ferroviario de superficie y los accesos conectados'),
    ([344310242,1074348251,1074348261],
     'añadida_pasarela_cauce', 'Escalinata de La Vieja o ciclorruta del Río Salitre, según el ID', 'Cauce abierto de la quebrada o del río', 'Añadidos los puentes confirmados por el cruce de ambos ejes'),
    ([545994911], 'añadida_cubierta_peatonal', 'Sendero del intercambiador de la Calle 80', 'Dos túneles BRT de la Carrera 50', 'Piso peatonal a ras sobre la cubierta'),
    ([1014108033], 'añadida_cubierta_peatonal', 'Sendero peatonal sobre Río Molinos', 'Río Molinos canalizado y cubierto', 'Piso peatonal a ras sobre la cubierta'),
    ([848605639], 'añadida_pasarela_brt', 'Acceso de la estación Escuela Militar', 'Dos calzadas BRT próximas a la Calle 80', 'Pasarela conectada al sendero conservando el piso inferior de buses'),
    (CICLORRUTA, 'repuesto_sendero_bajo_tablero', 'Tableros de las vías o pasarelas que cruzan el corredor', 'Ciclorruta continua por debajo de los tableros', 'Repuestos 13 segmentos cortos, de 1,5 a 3,3 m, omitidos por el filtro de longitud de senderos'),
    ([344384216], 'añadido_tunel_peatonal', 'Carrera 2 Este en ambas calzadas', 'Escalinata peatonal de la Quebrada La Vieja', 'Modelados piso, cubierta y accesos; el paso es peatonal'),
    ([795757803], 'añadido_tunel_peatonal', 'Ramal vial de la NQS', 'Sendero peatonal enlazado en ambos extremos', 'Modelados piso, cubierta y accesos; el paso es peatonal'),
    ([71553378,708918298,708918303,1023117543,1026284347,1026284348,1148050589,1250508744,1447050266,1447050267,1447050268,1021940364],
     'acceso_servicio_no_publico', 'Predio y calles exteriores', 'Rampas, garajes y viales de parqueo bajo el predio', 'El grafo público conserva el recorrido de superficie'),
    ([1447157009,1447157011], 'acceso_servicio_no_publico', 'Accesos de servicio privados de 5–8 m', 'Vano local dentro del predio', 'Se conserva la circulación exterior'),
    ([1012542813], 'pasarela_privada', 'Pasarela militar del Cantón Norte', 'Carrera 11 en ambos sentidos', 'El acceso está marcado como privado en el PBF'),
    ([657984521], 'interior_unicentro', 'Conexión interna de Unicentro con el parqueadero de varios pisos', 'Accesos cubiertos de servicio del centro comercial', 'La conexión termina en la huella comercial y no comunica dos calles'),
    ([997331953,1025948244], 'interior_centro_comercial', 'Corredor interior elevado entre volúmenes comerciales', 'Carrera 16', 'Corredor dentro del edificio puente según ambas ways'),
    ([1589188185], 'interior_clinica', 'Conexión corta entre edificios de la Clínica Los Nogales', 'Separación interior de los predios', 'No cruza la calle ni conecta con un sendero público'),
    ([405799201,1185436425], 'conexion_local_sin_cruce', 'Sendero de plaza o recorrido interior', 'Sin calzada, cauce ni vía férrea cruzada', 'Tramos de alrededor de 2 m dentro de la misma red peatonal. No se infiere un nuevo desnivel público'),
    ([1472213875], 'cruce_peatonal_a_ras', 'Calle 97A y cruce peatonal demarcado', 'Capa inferior de parqueadero cercada y separada', 'Las etiquetas de cruce demarcado y los nodos adyacentes indican una cebra de calzada, sin accesos de pasarela'),
    ([28317104,39990846,40114869,47057421,58948641,188989767,644308445],
     'cauce_entubado', 'Calles, andenes y superficie de la zona', 'Cauce cubierto, sin circulación por carretera o sendero', 'Clasificado como agua subterránea según waterway y tunnel'),
    ([1074307277,1074307278,1219111932], 'obra_brt_suba', 'Red de superficie de la Calle 100 y avenida Suba', 'Túnel reservado del proyecto BRT, sin apertura verificada', 'El PBF registra obra y acceso no; se conserva sin circulación'),
    ([1074335625,1074335626], 'obra_brt_avenida_68', 'Tableros reservados del corredor Avenida 68/Calle 100', 'Red vial y espacio público de superficie', 'Ejes BRT en obra. No se da por abierta la troncal'),
    ([1074348258], 'obra_brt_salitre_coincidencia_vecina', 'Tablero BRT en obra sobre Río Salitre, separado del tablero de tráfico mixto', 'Río Salitre; el tablero mixto vecino cruza el mismo cauce', 'El 44,3% de cobertura inicial se debe al tablero de la calzada general dentro del radio de 8 m'),
    ([1074348240,1074348242,1074348246,1535670690], 'obra_pasarela_salitre', 'Pasarela en obra y escaleras hacia un tablero con access=no', 'Calzadas abiertas de la Avenida 68 y Río Salitre', 'Las escaleras heredan el cierre de la estructura. Las dos ciclorrutas vecinas se verificaron por separado'),
    ([1354470552,1354470553,1354470554], 'obra_pasarela_novena', 'Pasarela proyectada y sus dos rampas', 'Avenida Novena y corredor central', 'El extracto identifica los tres tramos como construcción. Apertura sin confirmar'),
    ([1589188187], 'obra_pasarela_clinica', 'Conexión peatonal en construcción, próxima a la Clínica Los Nogales', 'Corredor vial existente', 'Fecha de apertura sin confirmar en el extracto'),
    ([1163974571], 'cierre_ciclorruta_rio_molinos', 'Ciclorruta etiquetada con acceso no en ambos extremos', 'Canal Río Molinos bajo la superficie', 'El trazado queda fuera de la circulación'),
    ([1020773804,1372252932,1372252933,1557754761,1557754763,1557754764],
     'obra_quora', 'Calles y accesos actuales de las carreras 14 y 15', 'Ramas futuras de la Calle 86A', 'Obra etiquetada y definida en el proyecto Quora, sin apertura comprobada'),
)


def cargar(ruta):
    with ruta.open(newline='') as f:
        return {int(r['osm_way_id']):r for r in csv.DictReader(f,delimiter='\t')}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--inventario',type=Path,default=ROOT/'source'/'inventario_cruces_osm.tsv')
    p.add_argument('--salida',type=Path,default=ROOT/'source'/'revision_cruces.tsv')
    args=p.parse_args()
    datos=cargar(args.inventario)
    res={}
    for ids,estado,superior,inferior,decision in GRUPOS:
        for id in ids:
            assert id not in res and id in datos,id
            previo='coincidencia_parcial' if id==1074348258 else 'sin_coincidencia_geometrica'
            fila=datos[id]
            res[id]=[previo,estado,superior,inferior,decision,fila['estado_geometrico'],fila['cobertura_en_buffer_8m_pct']]
    assert len(res)==130,len(res)
    with args.salida.open('w',newline='') as f:
        w=csv.writer(f,delimiter='\t',lineterminator='\n')
        w.writerow(['osm_way_id','cotejo_inicial','tratamiento','nivel_superior','nivel_inferior','decision','cotejo_actual','cobertura_actual_pct'])
        for id in sorted(res):
            w.writerow([id,*res[id]])
    print(f'{len(res)} way IDs resueltas. {dict(Counter(r[1] for r in res.values()))}')

if __name__=='__main__':
    main()
