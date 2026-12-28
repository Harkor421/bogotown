"""Usar el mismo PBF de la ciudad y la proyección métrica del extractor principal."""
from pathlib import Path
import sys, tempfile, subprocess, shutil
base=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as carpeta:
    t=Path(carpeta)
    shutil.copyfile(base/'extraer.mjs',t/'extraer.mjs')
    (t/'etiquetas.mjs').write_text("""const tags=new Set(('name alt_name addr:street addr:housenumber highway width junction lanes bridge oneway service landuse leisure sport amenity natural barrier foot access military '+
        'building water garden:type vehicle motorcar motor_vehicle bicycle surface lit entrance playground playground:theme fence_type wall height locked man_made '+
        'construction covered wheelchair operator parking parking:orientation type tourism boundary material colour description source').split(' '))
export const conservarEtiqueta=k=>tags.has(k)
export const conservarNodo=t=>Boolean(t.barrier||t.entrance||t.leisure||t.amenity||t.playground||t.natural==='tree')
""")
    # El extractor general también entrega edificios. Se omiten para reducir el inventario.
    p=t/'extraer.mjs'
    original='if(!Object.keys(t).length)return'
    assert original in p.read_text()
    p.write_text(p.read_text().replace(original,"if(!(t.barrier||t.highway||t.landuse||t.leisure||t.amenity||t.playground||t.entrance||t.natural==='tree'))return"))
    subprocess.run(['node',str(p),sys.argv[1]],check=True)
