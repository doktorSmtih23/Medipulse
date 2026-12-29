"""Aplica las correcciones de un bloque de auditoría. Las citas se recortan del texto de la fuente, no se transcriben.

Uso (dentro de medipulse/):  python3 -I tools/auditoria/aplicar.py <parche.py> <carpeta-de-textos>

El parche es código propio (se ejecuta), se guarda fuera del repositorio y usa:
  mas(id, desde, hasta=None, donde=None)  agrega la cita literal que va de «desde» a «hasta»
  quitar(id, fragmento)                   quita las citas que contienen el fragmento
  opc(id, "B", analisis=None, texto=None) cambia una opción o su línea de porOpcion
  sust(id, campo, antes, despues)         reemplaza un fragmento de un campo
  pon(id, campo=valor)                    fija un campo
  cuatro(id, opciones, porOpcion, correcta=None, **campos)  cambia las cuatro opciones a la vez
Si el texto marca sus páginas con «=== página N ===», la cita nueva anota la página.
Cada caso tocado queda con «verificado» y su archivo con «actualizado» en la fecha de hoy.
"""
import datetime
import glob
import json
import re
import sys

parche, textos = sys.argv[1], sys.argv[2]
HOY = datetime.date.today().isoformat()
archivos = {f: open(f).read() for f in glob.glob("data/contenido/*.js") if not re.search("registro|armar", f)}
dec = json.JSONDecoder()
cambios = {}


def ubicar(cid):
    pat = re.compile(r'"id":\s*"%s"\s*,' % re.escape(cid))
    hits = [(f, m) for f, t in archivos.items() for m in pat.finditer(t)]
    assert len(hits) == 1, (cid, "apariciones", len(hits))
    f, m = hits[0]
    inicio = archivos[f].rindex("{", 0, m.start())
    obj, fin = dec.raw_decode(archivos[f], inicio)
    assert str(obj["id"]) == cid
    return f, inicio, fin, obj


def val(cid, campo):
    return cambios[cid][campo] if campo in cambios.get(cid, {}) else ubicar(cid)[3][campo]


def pon(cid, **campos):
    cambios.setdefault(cid, {}).update(campos)


def sust(cid, campo, antes, despues):
    v = val(cid, campo)
    assert antes in v, (cid, campo, antes, v)
    pon(cid, **{campo: v.replace(antes, despues)})


def opc(cid, letra, analisis=None, texto=None):
    i = "ABCD".index(letra)
    for campo, nuevo in (("porOpcion", analisis), ("options", texto)):
        if nuevo:
            lista = list(val(cid, campo))
            lista[i] = nuevo
            pon(cid, **{campo: lista})


def _junto(s):
    return re.sub(r"\s+", "", s)


def quitar(cid, fragmento):
    citas = val(cid, "cita")
    quedan = [c for c in citas if fragmento not in c["texto"]]
    assert len(quedan) < len(citas), (cid, "no hay cita con", fragmento)
    pon(cid, cita=quedan)


def mas(cid, desde, hasta=None, donde=None):
    src = ubicar(cid)[3]["src"]
    t = open(f"{textos}/{src}.txt").read()
    i = t.find(desde)
    assert i >= 0, (cid, src, "no está el inicio", desde)
    texto = desde
    if hasta:
        j = t.find(hasta, i)
        assert j >= 0 and j - i < 900, (cid, src, "no está el final", hasta)
        texto = t[i:j + len(hasta)]
    texto = re.sub(r"\s*\n\s*", " ", texto).replace("\\<", "<").replace("\\>", ">").strip()
    assert "===" not in texto, (cid, "la cita cruza un salto de página: pártela en dos", texto)
    paginas = re.findall(r"=== página (\d+) ===", t[:i])
    if not donde and paginas:
        base = re.sub(r", tabla [^,]*", "", re.sub(r", p\. \d+$", "", val(cid, "cita")[0]["donde"]))
        donde = f"{base}, p. {paginas[-1]}"
    if not donde:
        base = val(cid, "cita")[0]["donde"].rsplit(", ", 1)[0]
        titulos = re.findall(r"(?m)^#{1,4}\s+(.+?)\s*$", t[:i])
        donde = f"{base}, {titulos[-1].strip('* .') if titulos else 'texto completo'}"
    citas = [c for c in val(cid, "cita") if _junto(c["texto"]).rstrip(".") not in _junto(texto)]
    if not any(_junto(texto) in _junto(c["texto"]) for c in citas):
        citas.append({"donde": donde, "texto": texto})
    pon(cid, cita=citas)


def cuatro(cid, opciones, analisis, correcta=None, **campos):
    pon(cid, options=opciones, porOpcion=analisis, **campos)
    if correcta is not None:
        pon(cid, correct=correcta)
    marcadas = [i for i, linea in enumerate(analisis) if linea.startswith("Correcta")]
    assert marcadas == [val(cid, "correct")], (cid, "la línea «Correcta» no coincide con la respuesta", marcadas, val(cid, "correct"))


exec(open(parche).read())

tocados = set()
for cid, nuevos in cambios.items():
    f, inicio, fin, obj = ubicar(cid)
    t = archivos[f]
    obj.update(nuevos)
    obj["verificado"] = HOY
    sangria = len(t[inicio + 1:fin].split('"id"')[0].lstrip("\n"))
    linea = t.rfind("\n", 0, inicio) + 1
    margen = t[linea:inicio] if not t[linea:inicio].strip() else ""
    texto = json.dumps(obj, ensure_ascii=False, indent=max(1, sangria - len(margen))).replace("\n", "\n" + margen)
    archivos[f] = t[:inicio] + texto + t[fin:]
    tocados.add(f)
for f in tocados:
    archivos[f] = re.sub(r'("actualizado":\s*)"[\d-]+"', r'\1"%s"' % HOY, archivos[f], count=1)
    with open(f, "w") as salida:
        salida.write(archivos[f])
print(len(cambios), "casos en", len(tocados), "archivos")
