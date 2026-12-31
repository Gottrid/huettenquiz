import os,subprocess
def comp(s):
  open('/tmp/comp.js','w').write(s)
  o=subprocess.run(['node','/tmp/t/bab.js','/tmp/comp.js'],capture_output=True,text=True,check=True).stdout
  assert len(o)>100000
  return o.replace('</script','<\\/script')
d=os.path.dirname(os.path.abspath(__file__));f=lambda n:open(d+'/'+n).read()
import time
B=str(int(time.time()))
open(d+'/version.txt','w').write(B)
core='const BUILD='+B+';\n'+f('core.js').replace('/*SPIEL*/',f('spiel.js')).replace('/*SILV*/',f('silvester.js')).replace('/*VIEW*/',f('view.js'))
open(d+'/index.html','w').write('''<!DOCTYPE html>
<html lang="de" translate="no"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hüttenquiz für die Familie</title><meta name="theme-color" content="#1a1440"><meta name="robots" content="noindex"><meta name="apple-mobile-web-app-capable" content="yes">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@600;800&display=swap">
<style>
'''+f('style.css')+'''</style></head><body><canvas id="gl" aria-hidden="true"></canvas><div id="veil"></div><main id="app"><h1>Hüttenquiz</h1><p>Wird geladen …</p></main><div id="ov"></div>
<script src="https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js"></script><script src="https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js"></script>
<script>window.addEventListener("error",function(e){var a=document.getElementById("app");if(e.message&&a&&/Wird geladen/.test(a.textContent))a.innerHTML="<h1>Hüttenquiz</h1><p>Dieser Browser hat ein Problem gemeldet. Bitte Seite neu laden. ("+String(e.message).replace(/[<>&]/g,"").slice(0,120)+")</p>"})</script>
<script>
// Format: gebündelt für ältere Geräte
'''+comp('(function(){\n'+f('data.js')+f('more.js')+f('songs.js')+f('ru.js')+f('plus.js')+f('plus2.js')+f('film.js')+f('mehr2.js')+f('szene.js')+f('mehr3.js')+f('mehr4.js')+f('werbin.js')+f('hart.js')+core+'\n})();')+'''</script>
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js"}}</script>
</body></html>
''')
