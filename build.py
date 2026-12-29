#!/usr/bin/env python3
"""Build Alongside: src/ -> app.js (+ index.html shell).
   python3 build.py          -> builds into next/  (test path)
   python3 build.py --live   -> builds into next/ AND the root (live app)
"""
import json, os, shutil, sys
ROOT=os.path.dirname(os.path.abspath(__file__))
src=lambda f: open(os.path.join(ROOT,"src",f),encoding="utf-8").read()
css, markup, main = src("styles.css"), src("markup.html"), src("main.js")
boot = """/* Alongside — built by build.py. Edit src/, not this file. */
(function(){
  var CSS=%s, MARKUP=%s;
  document.querySelectorAll("style,link[rel=stylesheet]:not(#alongside-fonts)").forEach(function(n){n.remove();});
  if(!document.getElementById("alongside-fonts")){ var lk=document.createElement("link"); lk.id="alongside-fonts"; lk.rel="stylesheet"; lk.href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"; document.head.appendChild(lk); }
  var st=document.createElement("style"); st.id="alongside-css"; st.textContent=CSS; document.head.appendChild(st);
  document.body.innerHTML=MARKUP;
  var vp=document.querySelector('meta[name=viewport]');
  if(vp) vp.setAttribute("content","width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover");
})();
""" % (json.dumps(css), json.dumps(markup))
out = boot + main
shell = src("shell.html")
targets=[os.path.join(ROOT,"next")]
if "--live" in sys.argv: targets.append(ROOT)
for t in targets:
    open(os.path.join(t,"app.js"),"w",encoding="utf-8").write(out)
    open(os.path.join(t,"index.html"),"w",encoding="utf-8").write(shell)
    print("built ->", os.path.relpath(t,ROOT) or ".", f"({len(out)//1024} KB)")
