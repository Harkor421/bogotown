"""Extrae las columnas de la tabla distrital del 30 de septiembre de 2025 mediante Poppler."""
from bisect import bisect_left
from pathlib import Path
from xml.etree import ElementTree
import collections
import hashlib
import re
import sys
import json
import subprocess
import unicodedata

FUENTE='https://barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/10/censo-de-establecimientos-barranquilla-corte-30-sept-2025.pdf'
SELLO='ef16579ce4c641f37afa1f63e39b2b1006db35d38733b808ba95ec02a8c71e8f'


def texto(s):
    return unicodedata.normalize('NFD',s.upper()).encode('ascii','ignore').decode().strip()


def leer(pdf):
    if hashlib.sha256(pdf.read_bytes()).hexdigest()!=SELLO:
        raise ValueError('Revisar edición y columnas del censo.')
    xml=subprocess.check_output(['pdftotext','-bbox',str(pdf),'-'])
    paginas=ElementTree.fromstring(xml).findall('.//{*}page')
    assert len(paginas)==37
    for pag,hoja in enumerate(paginas,1):
        palabras=[(float(w.get('yMin')),float(w.get('xMin')),w.text or '') for w in hoja]
        # Los encabezados de fila se alinean con la última línea incluso en celdas partidas.
        finales=sorted((y+2.1,int(t)-2) for y,x,t in palabras if x<90 and t.isdigit() and int(t)>=3)
        filas=collections.defaultdict(lambda:[[] for i in range(6)])
        for y,x,t in sorted(palabras):
            if y<94 or x<90:continue
            i=bisect_left(finales,(y,))
            if i==len(finales):continue
            j=bisect_left((118,334,522,631,721),x)
            filas[finales[i][1]][j].append(t)
        for num,datos in sorted(filas.items()):
            n,nombre,direccion,barrio,localidad,tipo=[' '.join(l) for l in datos]
            if n!=str(num):raise ValueError((num,n,nombre,direccion))
            yield dict(num=num,pagina=pag,nombre=nombre,direccion=direccion,barrio=barrio,tipo=tipo)


def normalizar(d):
    v=texto(d).replace('N°','N').replace('.','').replace('NO ','# ')
    v=re.sub(r'\s+',' ',v).strip()
    v=re.sub(r'(?<=\d) ([A-Z])(?=[ -])',r'\1',v)
    v=re.sub(r'(?<=[A-Z0-9]) SUR(?=[ -])','SUR',v)
    m=re.match(r'^(CALLE|CLL?|CARRERA|CRA|KR[A]?|CR|TRANSVERSAL|TV|DIAGONAL|DIAG|DG|VIA)\s*(\d{1,3}(?:[A-Z]\d?)?(?:SUR)?)\s*(?:#|N[O]?)\s*(\d{1,3}(?:[A-Z]\d?)?(?:SUR)?)\s*-\s*(\d{1,3})(?=\s|$)',v)
    if not m:return None
    clase={'CALLE':'CL','CLL':'CL','CARRERA':'KR','CRA':'KR','KRA':'KR','CR':'KR','TRANSVERSAL':'TV','DIAGONAL':'DG','DIAG':'DG','VIA':'VI'}.get(m[1],m[1])
    return f'{clase} {m[2]} {m[3]}-{int(m[4])}'


if __name__=='__main__':
    registros=list(leer(Path(sys.argv[1])))
    assert [r['num'] for r in registros]==list(range(1,1503))
    for r in registros:r['clave']=normalizar(r['direccion'])
    print(collections.Counter(r['tipo'] for r in registros).most_common(10))
    print(sum(bool(r['clave']) for r in registros),'direcciones estructuradas')
    print(registros[63])
    Path(sys.argv[2]).write_text(json.dumps(registros,ensure_ascii=False,indent=1))
