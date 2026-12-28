"""Verifica las nueve ondulaciones de EGM2008. Depende de curl, tifffile e imagecodecs."""
import io,json,math,subprocess
import tifffile
def rango(inicio,longitud):
    url='https://cdn.proj.org/us_nga_egm08_25.tif'
    b=subprocess.check_output(['curl','-fsSL','--max-time','45','--range',f'{inicio}-{inicio+longitud-1}','--max-filesize',str(longitud),url])
    if len(b)!=longitud:
        raise ValueError('La respuesta no coincide con el intervalo solicitado')
    return b
with tifffile.TiffFile(io.BytesIO(rango(0,16384))) as t:
    p=t.pages[0]
    assert p.shape==(4321,8640) and p.tilewidth==p.tilelength==256
    assert p.tags['ModelTiepointTag'].value[3:5]==(-180.,90.)
    assert abs(p.tags['ModelPixelScaleTag'].value[0]-1/24)<1e-10
    i=7*math.ceil(p.shape[1]/p.tilewidth)+9
    bloque=rango(p.dataoffsets[i],p.databytecounts[i])
    z=p.decode(bloque,i)[0].squeeze()
    print(json.dumps([[round(float(x),6)for x in r]for r in z[103:106,219:222]]))
