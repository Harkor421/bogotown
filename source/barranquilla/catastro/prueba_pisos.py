"""Casos de ambigüedad de contornos y continuidad de plantas."""
from pisos_bajos import estimar
from unittest import TestCase,main
import numpy as np
import shapely as s
from vincular_pisos import coincidencias
from contrastar_plantas import agrupar,asignar

class Pisos(TestCase):
    def setUp(self):
        self.mapas=s.box(np.array([0,20,40,60,80,100]),0,np.array([10,30,50,70,90,110]),10)
        self.cat=s.box(np.array([1,22,40,45,60,80,80,100]),0,np.array([11,32,45,50,70,90,90,103]),10)
    def test_correspondencia_mutua(self):
        i,j,q=coincidencias(self.mapas,self.cat)
        # Se descartan desalineación, división, duplicación y contacto parcial.
        self.assertEqual(i.tolist(),[0,3])
        self.assertEqual(j.tolist(),[0,4])
        self.assertAlmostEqual(q[0],9/11)
        self.assertEqual(q[1],1)
    def test_continuidad(self):
        p=agrupar(self.mapas,self.cat,np.array([2,3,2,2,2,2,3,2]))
        self.assertEqual(asignar(p),{0:2,2:2,3:2,4:3})
    def test_unidades_superpuestas_no_se_suman(self):
        d=s.box(np.array([0,0]),0,np.array([4,4]),10)
        p=agrupar(self.mapas,d,np.array([2,2]))
        self.assertEqual(p[0][2],.4)
        self.assertEqual(asignar(p),{})
    def test_dos_edificios_compiten_por_la_misma_unidad(self):
        p=agrupar(np.repeat(self.mapas[:1],2),self.cat[:1],np.array([2]))
        self.assertEqual(p,{})
    def test_vivienda_baja(self):
        # Dos unidades de igual planta, duplicado parcial, conflicto de 20 %,
        # torre, doble registro de igual planta y cobertura insuficiente.
        c=s.box(np.array([0,5,20,20,40,48,60,80,80,100]),0,
                np.array([5,10,24,24,48,50,70,90,90,103]),10)
        a,b,n,partes=estimar(self.mapas,c,np.array([2,2,2,2,1,3,5,2,2,2]))
        self.assertEqual(np.flatnonzero(a>=.6).tolist(),[0,4])
        self.assertEqual(a[4],1)
        self.assertEqual(partes[0],2)
if __name__=='__main__':
    main()
