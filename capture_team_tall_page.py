from pathlib import Path
import shutil
import subprocess

root = Path(__file__).resolve().parent
capture = root / "capture-states"
if capture.exists():
    shutil.rmtree(capture)
capture.mkdir()
for name in ("index.html", "script.js", "style.css"):
    shutil.copy2(root / name, capture / name)
shutil.copytree(root / "assets", capture / "assets")
html = (capture / "index.html").read_text(encoding="utf-8")
inline = """
<style>
html,body{width:1366px!important;height:1800px!important;overflow:hidden!important}
.pages{height:1800px!important;overflow:hidden!important}
.page-track{height:1800px!important}
.page{height:1800px!important;overflow:visible!important}
.letters-page{height:1800px!important;min-height:1800px!important;overflow:visible!important}
.letters-carousel{height:auto!important;min-height:0!important;flex:none!important;overflow:visible!important}
.letters-grid{height:auto!important;flex:none!important;align-items:flex-start!important}
.letter{height:auto!important;min-height:0!important;overflow:visible!important}
.letter:not(.team-member-group){display:none!important}
.category-next{display:none!important}
*{animation:none!important;transition:none!important}
</style>
<script>
setTimeout(()=>{
  document.getElementById('pages').classList.add('is-letters-open');
  const track=document.querySelector('.letters-grid');
  track.style.transition='none';
  track.style.transform='translateX(-33.333333%)';
},1200);
</script>
"""
html = html.replace("</body>", inline + "</body>")
page = capture / "team-tall.html"
page.write_text(html, encoding="utf-8")
browser = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
profile = root / "edge-capture-profile"
output = root / "team-members-tall.png"
args = [browser, "--headless", "--no-sandbox", "--disable-gpu", "--disable-software-rasterizer",
        "--disable-gpu-sandbox", "--disable-features=Vulkan,UseSkiaRenderer", "--disable-dev-shm-usage",
        f"--user-data-dir={profile}", "--hide-scrollbars", "--virtual-time-budget=2200",
        f"--screenshot={output}", "--window-size=1366,1800", page.as_uri()]
subprocess.run(args, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=30)
print(output)
