import io,math,subprocess,json,tifffile
def rango(a,n):
 u='https://cdn.proj.org/us_nga_egm96_15.tif'
 b=subprocess.check_output(['curl','--max-time','30','-fsSL','--range',f'{a}-{a+n-1}','--max-filesize',str(n),u])
 assert len(b)==n
 return b
with tifffile.TiffFile(io.BytesIO(rango(0,16384)))as t:
 p=t.pages[0]
 print(p.shape,p.tilewidth,p.tilelength,p.tags['ModelPixelScaleTag'].value,p.tags['ModelTiepointTag'].value,p.tags['Copyright'].value)
 if p.tilewidth:
  i=(316//p.tilelength)*math.ceil(p.shape[1]/p.tilewidth)+420//p.tilewidth
  print(i)
  z=p.decode(rango(p.dataoffsets[i],p.databytecounts[i]),i)[0].squeeze()
  r=316%p.tilelength;c=420%p.tilewidth
  print(z[r-1:r+2,c:c+2])
