"""Extrae puntos públicos y numeración de la red vial. Se omiten titulares, nombres y complementos."""
from pathlib import Path
import sys
import time

import descargar_catastro as cat


def descargar(destino):
    consulta = cat.consulta
    def pedir(**params):
        time.sleep(.40)
        return consulta(**params)
    cat.consulta = pedir
    cat.BASE = cat.BASE.replace('/310','/105')
    cat.FILTRO = "estado_direccion=1 AND tipo_direccion='Estructurada'"
    cat.CAMPOS = ('objectid,clase_via_principal,valor_via_principal,letra_via_principal,'
                  'valor_via_generadora,letra_via_generadora,numero_predio,sector_predio,sector_ciudad')
    cat.descargar(destino)

if __name__=='__main__':
    descargar(Path(sys.argv[1]))
