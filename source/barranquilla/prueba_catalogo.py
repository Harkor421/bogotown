import importlib.util,json,pathlib,sqlite3,tempfile,unittest
spec=importlib.util.spec_from_file_location('catalogar',pathlib.Path(__file__).with_name('catalogar.py'))
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class Catalogo(unittest.TestCase):
 def test_conserva_datos_sin_inventar(self):
  with tempfile.TemporaryDirectory() as d:
   p=pathlib.Path(d);entrada=p/'datos.ndjson'
   filas=[[42,{'building':'yes','name':'Sin altura'},[0,0,100,0,100,100,0,0]],[-7,{'shop':'supermarket','brand':'Real'},[10,10]],[43,{'building':'yes','height':'10 ft'},[0,0,20,0,20,20]]]
   entrada.write_text(''.join(json.dumps(f)+'\n' for f in filas));m.catalogar(entrada,p/'salida')
   db=sqlite3.connect(p/'salida/catalogo.sqlite')
   self.assertEqual(db.execute("SELECT altura_m,altura_fuente FROM elementos WHERE id='way/42'").fetchone(),(None,'desconocida'))
   self.assertAlmostEqual(db.execute("SELECT altura_m FROM elementos WHERE id='way/43'").fetchone()[0],3.048)
   self.assertEqual(db.execute("SELECT poligono_cerrado FROM elementos WHERE id='way/43'").fetchone()[0],0)
   self.assertEqual(json.loads(db.execute("SELECT etiquetas_json FROM elementos WHERE id='node/7'").fetchone()[0])['brand'],'Real')
   self.assertEqual(db.execute("SELECT count(*) FROM elementos WHERE estado='pendiente_referencias'").fetchone()[0],3)
   db.close()
 def test_no_convierte_valores_ambiguos_en_alturas(self):
  for valor in ('12;15','~12','3 floors','-2','0','NaN'):
   self.assertIsNone(m.altura_metros(valor))
if __name__=='__main__':unittest.main()
