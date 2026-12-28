"""Combina los recuentos catastrales y descarta divergencias explícitas."""
import csv,gzip,json,pathlib,sys,hashlib
from collections import Counter

def consolidar(osm,carpeta,salida):
    leer=lambda n:json.loads((carpeta/f'{n}.json').read_text())
    catastro=leer('pisos')
    plantas=leer('por_planta')
    altas=leer('altas')
    sugerencias=leer('sugerencias')
    diagnostico=leer('diagnostico')
    unidades=leer('fuente_unidades')
    desacuerdos={k for k,v in catastro.items() if k in sugerencias and sugerencias[k]!=v}
    contradicciones={k for k,v in catastro.items() if any(int(p)>v and q>=.35 for p,q in plantas.get(k,{}).items())}
    omitir=desacuerdos|contradicciones
    final={int(k):v for k,v in catastro.items() if k not in omitir}
    for k,v in altas.items():
        assert k not in catastro
        final[int(k)]=v
    if not all(isinstance(v,int) and 1<=v<=55 for v in final.values()): raise ValueError('Recuento de planta inválido')
    norte=[]
    vistas=set()
    muestra=[]
    sello=hashlib.sha256()
    with osm.open('rb') as f:
        for linea in f:
            sello.update(linea)
            id,t,p=json.loads(linea)
            if id not in final: continue
            if t.get('height') or t.get('building:levels') or not t.get('building'): raise ValueError('Conflicto con OSM')
            vistas.add(id)
            if sum(p[:-2:2])<4500*(len(p)//2-1) and sum(p[1:-2:2])<13000*(len(p)//2-1):
                norte.append(final[id])
            if final[id]>=12:
                muestra.append(dict(via=id,nombre=t.get('name'),pisos=final[id],origen='305' if str(id) in altas else '310+305' if str(id) in sugerencias else '310'))
    if len(vistas)!=len(final) or sello.hexdigest()!=diagnostico['sha256_osm']: raise ValueError('El recorte OSM cambió')
    salida.mkdir(parents=True,exist_ok=True)
    plano=json.dumps(final,separators=(',',':'),sort_keys=True).encode()
    (salida/'pisos.json').write_bytes(plano)
    datos=gzip.compress(plano,9,mtime=0)
    (salida/'pisos.bin').write_bytes(datos)
    diagnostico=dict(cruce_310=diagnostico,unidades_305=unidades,
        coincidencias_ambas_capas=sum(k in sugerencias and sugerencias[k]==v for k,v in catastro.items()),
        excluidas_total_y_secuencia_distintos=len(desacuerdos),
        excluidas_indicios_planta_superior_sin_secuencia=len(contradicciones-desacuerdos),
        adicionales_por_secuencia_de_plantas=len(altas),total_vias_con_pisos=len(final),
        distribucion_final=dict(sorted(Counter(final.values()).items())),
        al_norte_x_menor_450_z_menor_1300=dict(total=len(norte),de_seis_o_mas=sum(v>=6 for v in norte),
        de_diez_o_mas=sum(v>=10 for v in norte)),sha256_json=hashlib.sha256(plano).hexdigest(),
        bytes_gzip=len(datos))
    (salida/'diagnostico_pisos.json').write_text(json.dumps(diagnostico,indent=2,ensure_ascii=False)+'\n')
    (salida/'torres.json').write_text(json.dumps(muestra,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({k:v for k,v in diagnostico.items() if k not in ('cruce_310','unidades_305')},indent=2))
if __name__=='__main__':
    consolidar(*(pathlib.Path(x) for x in sys.argv[1:]))
