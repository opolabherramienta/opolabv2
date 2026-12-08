"""Genera, a partir del Excel de Silvia, el SQL con los 69 temarios y el
catálogo de especialidades por grupos que usa la app.

Uso (desde la raíz del proyecto):

    python -I scripts/generar-temarios.py "Temarios de oposiciones de Secundaria · 69 temarios · 4755 temas.xlsx"

Escribe:
- supabase/proposals/20261201_todos_los_temarios_1de3.sql (y 2de3, 3de3)
- lib/specialties/catalog.ts

Si se cambia un grupo o una familia, se cambia aquí y se vuelve a generar.
"""

import json
import re
import sys
import unicodedata
from collections import defaultdict
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parent.parent
SQL_DIR = ROOT / "supabase" / "proposals"
SQL_NAME = "20261201_todos_los_temarios_{part}de{parts}.sql"
SQL_PARTS = 3

# Ya cargada el 23 de noviembre con los enunciados revisados; el Excel trae
# erratas de transcripción en ella ("Gemorfología", "platelmitos"...).
KEEP_TOPICS = {"biologia-y-geologia"}
TS_OUT = ROOT / "lib" / "specialties" / "catalog.ts"

# Grupos, en el orden en que salen en la lista. Decidido con Dani y Silvia el
# 27 de noviembre: sin separar Ciencias y Letras; FP por familias.
GROUPS = [
    ("eso-bachillerato", "Asignaturas de ESO y Bachillerato"),
    ("idiomas", "Idiomas"),
    ("lenguas-comunidad", "Lenguas de cada comunidad"),
    ("artes-ef", "Artes y Educación Física"),
    ("orientacion", "Orientación"),
    ("fp-administracion", "FP · Administración y gestión"),
    ("fp-agraria", "FP · Agraria"),
    ("fp-artes-graficas", "FP · Artes gráficas"),
    ("fp-comercio", "FP · Comercio y marketing"),
    ("fp-edificacion", "FP · Edificación y obra civil"),
    ("fp-electricidad", "FP · Electricidad y electrónica"),
    ("fp-energia", "FP · Energía, instalación y mantenimiento"),
    ("fp-fabricacion", "FP · Fabricación mecánica"),
    ("fp-hosteleria", "FP · Hostelería y turismo"),
    ("fp-imagen-personal", "FP · Imagen personal"),
    ("fp-imagen-sonido", "FP · Imagen y sonido"),
    ("fp-alimentarias", "FP · Industrias alimentarias"),
    ("fp-informatica", "FP · Informática y comunicaciones"),
    ("fp-madera", "FP · Madera y mueble"),
    ("fp-maritimo", "FP · Marítimo-pesquera"),
    ("fp-quimica", "FP · Química"),
    ("fp-sanidad", "FP · Sanidad"),
    ("fp-socioculturales", "FP · Servicios socioculturales y a la comunidad"),
    ("fp-textil", "FP · Textil, confección y piel"),
    ("fp-vehiculos", "FP · Transporte y mantenimiento de vehículos"),
    ("fp-vidrio", "FP · Vidrio y cerámica"),
    ("fp-comun", "FP · Común a todas las familias"),
]

# Especialidad (como sale en el Excel) -> grupo.
GROUP_OF = {
    "Biología y geología": "eso-bachillerato",
    "Economía": "eso-bachillerato",
    "Filosofía": "eso-bachillerato",
    "Física y química": "eso-bachillerato",
    "Geografía e historia": "eso-bachillerato",
    "Griego": "eso-bachillerato",
    "Latín": "eso-bachillerato",
    "Lengua castellana y literatura": "eso-bachillerato",
    "Matemáticas": "eso-bachillerato",
    "Tecnología": "eso-bachillerato",
    "Alemán": "idiomas",
    "Francés": "idiomas",
    "Inglés": "idiomas",
    "Italiano": "idiomas",
    "Portugués": "idiomas",
    "Lengua catalana y literatura": "lenguas-comunidad",
    "Lengua gallega y literatura": "lenguas-comunidad",
    "Lengua y literatura valenciana": "lenguas-comunidad",
    "Lengua y literatura vasca": "lenguas-comunidad",
    "Llengua catalana i literatura": "lenguas-comunidad",
    "Dibujo": "artes-ef",
    "Educación física": "artes-ef",
    "Música": "artes-ef",
    "Orientación educativa": "orientacion",
    "Administración de empresas": "fp-administracion",
    "Procesos de gestión administrativa": "fp-administracion",
    "Operaciones y equipos de producción agraria": "fp-agraria",
    "Procesos de producción agraria": "fp-agraria",
    "Procesos y productos en artes gráficas": "fp-artes-graficas",
    "Organización y gestión comercial": "fp-comercio",
    "Procesos comerciales": "fp-comercio",
    "Construcciones civiles y edificación": "fp-edificacion",
    "Oficina de proyectos de construcción": "fp-edificacion",
    "Equipos electrónicos": "fp-electricidad",
    "Instalaciones electrotécnicas": "fp-electricidad",
    "Sistemas electrónicos": "fp-electricidad",
    "Sistemas electrotécnicos y automáticos": "fp-electricidad",
    "Instalación y mantenimiento de equipos térmicos y de fluidos": "fp-energia",
    "Máquinas, servicios y producción": "fp-energia",
    "Organización y proyectos de sistemas energéticos": "fp-energia",
    "Oficina de proyectos de fabricación mecánica": "fp-fabricacion",
    "Organización y proyectos de fabricación mecánica": "fp-fabricacion",
    "Hostelería y turismo": "fp-hosteleria",
    "Asesoría y procesos de imagen personal": "fp-imagen-personal",
    "Procesos y medios de comunicación": "fp-imagen-sonido",
    "Técnicas y procedimientos de imagen y sonido": "fp-imagen-sonido",
    "Operaciones y equipos de elaboración de productos alimentarios": "fp-alimentarias",
    "Procesos en la industria alimentaria": "fp-alimentarias",
    "Informática": "fp-informatica",
    "Sistemas y aplicaciones informáticas": "fp-informatica",
    "Procesos y productos en madera y mueble": "fp-madera",
    "Instalaciones y equipos de cría y cultivo": "fp-maritimo",
    "Navegación e instalaciones marinas": "fp-maritimo",
    "Procesos de cultivo acuícola": "fp-maritimo",
    "Análisis y química industrial": "fp-quimica",
    "Laboratorio": "fp-quimica",
    "Operaciones de procesos": "fp-quimica",
    "Procedimientos de diagnóstico clínico y ortoprotésico": "fp-sanidad",
    "Procedimientos sanitarios y asistenciales": "fp-sanidad",
    "Procesos diagnósticos clínicos y productos ortoprotésicos": "fp-sanidad",
    "Procesos sanitarios": "fp-sanidad",
    "Intervención sociocomunitaria": "fp-socioculturales",
    "Servicios a la comunidad": "fp-socioculturales",
    "Procesos y productos de textil, confección y piel": "fp-textil",
    "Producción textil y tratamientos físico-químicos": "fp-textil",
    "Organización y procesos de mantenimiento de vehículos": "fp-vehiculos",
    "Procesos y productos de vidrio y cerámica": "fp-vidrio",
    "Formación y orientación laboral": "fp-comun",
}

# Ámbito del Excel -> slug de la comunidad en autonomous_communities.
COMMUNITY_OF_SCOPE = {
    "Estatal": None,
    "Illes Balears": "islas-baleares",
    "Galicia": "galicia",
    "Comunitat Valenciana": "comunidad-valenciana",
    "Navarra": "navarra",
    "País Vasco": "pais-vasco",
    "Catalunya": "cataluna",
}

# Nombre para leer cuando no se ha elegido comunidad (formulario de la lista de espera).
COMMUNITY_LABEL = {
    "islas-baleares": "Islas Baleares",
    "galicia": "Galicia",
    "comunidad-valenciana": "Comunidad Valenciana",
    "navarra": "Navarra",
    "pais-vasco": "País Vasco",
    "cataluna": "Cataluña",
}

SMALL_WORDS = {"y", "e", "i", "de", "del", "la", "las", "el", "los", "en", "a", "o", "para", "con", "por"}


def official_case(name: str) -> str:
    """'Física y química' -> 'Física y Química', como en el BOE y en la app."""
    words = name.split(" ")
    out = []
    for index, word in enumerate(words):
        if index > 0 and word in SMALL_WORDS:
            out.append(word)
            continue
        out.append("-".join(part[:1].upper() + part[1:] for part in word.split("-")))
    return " ".join(out)


def slugify(text: str) -> str:
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def sql_text(value: str) -> str:
    return "'" + value.replace("'", "''") + "'"


def main(xlsx: str) -> None:
    wb = openpyxl.load_workbook(xlsx, read_only=True)
    topics = defaultdict(list)
    for row in list(wb["Temas"].iter_rows(values_only=True))[3:]:
        name, scope, number, title = row[:4]
        if not name:
            continue
        topics[(name.strip(), scope.strip())].append((int(number), " ".join(str(title).split())))

    norms = {}
    for row in list(wb["Fuentes"].iter_rows(values_only=True))[3:]:
        if row[0]:
            norms[(row[0].strip(), row[1].strip())] = row[4]

    specialties = []
    names_seen = defaultdict(int)
    for name, _ in topics:
        names_seen[name] += 1

    for (name, scope), rows in sorted(topics.items()):
        numbers = sorted(n for n, _ in rows)
        assert numbers == list(range(1, len(rows) + 1)), f"Numeración rota en {name} ({scope})"
        assert name in GROUP_OF, f"Sin grupo: {name}"
        community = COMMUNITY_OF_SCOPE[scope]
        # El euskera sale dos veces (Navarra y País Vasco), con temarios distintos.
        slug = slugify(name) if names_seen[name] == 1 else f"{slugify(name)}-{community}"
        specialties.append(
            {
                "excel": name,
                "scope": scope,
                "name": official_case(name),
                "slug": slug,
                "group": GROUP_OF[name],
                "community": community,
                "norm": norms.get((name, scope)),
                "topics": sorted(rows),
            }
        )

    assert len(specialties) == 69, len(specialties)
    assert sum(len(s["topics"]) for s in specialties) == 4755
    assert len({s["slug"] for s in specialties}) == 69
    group_ids = {g for g, _ in GROUPS}
    assert all(s["group"] in group_ids for s in specialties)

    write_sql(specialties)
    write_ts(specialties)
    write_public(specialties)
    print(f"{len(specialties)} especialidades, {sum(len(s['topics']) for s in specialties)} temas")


def write_public(specialties) -> None:
    """Los enunciados para las páginas públicas /temario/<especialidad>.

    Biología y Geología no sale del Excel (trae erratas): sale del SQL del
    23 de noviembre, que es la versión revisada que está en la app.
    """
    data = {}
    for s in specialties:
        topics = [title for _, title in s["topics"]]
        if s["slug"] in KEEP_TOPICS:
            sql = (SQL_DIR / "20261123_biologia_geologia_temario.sql").read_text(encoding="utf-8")
            rows = re.findall(r"^\s*\((\d+), '((?:[^']|'')*)'\)", sql, flags=re.M)
            assert [int(n) for n, _ in rows] == list(range(1, 76)), "Biología: numeración rota"
            topics = [title.replace("''", "'") for _, title in rows]
        data[s["slug"]] = {"norm": s["norm"], "topics": topics}
    assert sum(len(d["topics"]) for d in data.values()) == 4755
    path = ROOT / "lib" / "specialties" / "temarios-data.json"
    path.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def write_sql(specialties) -> None:
    to_load = [s for s in specialties if s["slug"] not in KEEP_TOPICS]
    size = -(-len(to_load) // SQL_PARTS)
    chunks = [to_load[i : i + size] for i in range(0, len(to_load), size)]
    for old in SQL_DIR.glob("20261201_todos_los_temarios*.sql"):
        old.unlink()
    for index, chunk in enumerate(chunks, start=1):
        path = SQL_DIR / SQL_NAME.format(part=index, parts=len(chunks))
        path.write_text(sql_part(chunk, index, len(chunks)), encoding="utf-8")


def sql_part(chunk, part: int, parts: int) -> str:
    n_topics = sum(len(s["topics"]) for s in chunk)
    names = ", ".join(s["name"] for s in chunk)
    lines = [
        f"-- Fase C1 (1 de diciembre de 2026): temarios del Excel de Silvia, parte {part} de {parts}.",
        "-- Generado con scripts/generar-temarios.py; no editar a mano.",
        f"-- {len(chunk)} especialidades y {n_topics} temas: {names}.",
        "--",
        "-- Las partes son independientes y se pueden ejecutar en cualquier orden,",
        "-- y más de una vez sin duplicar nada. Cada una es todo o nada.",
        "--",
        "-- Qué hace:",
        "-- 1. Crea las especialidades que faltan y pone a las que ya había el nombre",
        "--    oficial y la norma de su temario. No borra ninguna.",
        "-- 2. Pone a cada tema su enunciado oficial: los 5 temas de relleno de",
        "--    Geografía e Historia, Lengua, Inglés, Matemáticas y Educación Física",
        "--    se quedan (con su id, así no se pierde nada de quien los tuviera",
        "--    elegidos) con el enunciado real, y se añaden los que faltan.",
        "-- Biología y Geología no se toca: ya tiene sus 75 temas revisados.",
        "",
        "begin;",
        "",
        "create temp table c1_specialties (slug text primary key, name text not null, description text) on commit drop;",
        "create temp table c1_topics (slug text not null, topic_number int not null, title text not null, primary key (slug, topic_number)) on commit drop;",
        "",
        "insert into c1_specialties (slug, name, description) values",
    ]
    sp_values = []
    for s in chunk:
        description = f"Temario: {s['norm']}" if s["norm"] else None
        sp_values.append(
            f"  ({sql_text(s['slug'])}, {sql_text(s['name'])}, {sql_text(description) if description else 'null'})"
        )
    lines.append(",\n".join(sp_values) + ";")
    lines.append("")

    for s in chunk:
        lines.append(f"-- {s['name']} ({s['scope']}): {len(s['topics'])} temas")
        lines.append("insert into c1_topics (slug, topic_number, title) values")
        lines.append(
            ",\n".join(f"  ({sql_text(s['slug'])}, {n}, {sql_text(t)})" for n, t in s["topics"]) + ";"
        )
        lines.append("")

    lines += [
        "-- 1. Especialidades",
        "update public.specialties sp",
        "set name = c.name, description = c.description, is_active = true",
        "from c1_specialties c",
        "where sp.slug = c.slug;",
        "",
        "insert into public.specialties (education_stage_id, name, slug, description, is_active)",
        "select (select id from public.education_stages where slug = 'secundaria'), c.name, c.slug, c.description, true",
        "from c1_specialties c",
        "where not exists (select 1 from public.specialties sp where sp.slug = c.slug);",
        "",
        "-- 2. Temas: primero se corrigen los que ya existen, después se añaden los que faltan",
        "update public.base_topics b",
        "set title = t.title, description = null, is_active = true",
        "from c1_topics t",
        "join public.specialties sp on sp.slug = t.slug",
        "where b.specialty_id = sp.id and b.topic_number = t.topic_number",
        "  and (b.title is distinct from t.title or b.description is not null or not b.is_active);",
        "",
        "insert into public.base_topics (specialty_id, topic_number, title, is_active)",
        "select sp.id, t.topic_number, t.title, true",
        "from c1_topics t",
        "join public.specialties sp on sp.slug = t.slug",
        "where not exists (",
        "  select 1 from public.base_topics b",
        "  where b.specialty_id = sp.id and b.topic_number = t.topic_number",
        ");",
        "",
        f"-- Comprobación: tienen que salir {len(chunk)} especialidades y {n_topics} temas.",
        "do $$",
        "declare",
        "  n_specialties int;",
        "  n_topics int;",
        "begin",
        "  select count(*) into n_specialties from public.specialties sp join c1_specialties c on c.slug = sp.slug;",
        "  select count(*) into n_topics from public.base_topics b",
        "    join public.specialties sp on sp.id = b.specialty_id",
        "    join c1_topics t on t.slug = sp.slug and t.topic_number = b.topic_number",
        "    where b.title = t.title;",
        f"  if n_specialties <> {len(chunk)} or n_topics <> {n_topics} then",
        "    raise exception 'Algo no cuadra: % especialidades y % temas', n_specialties, n_topics;",
        "  end if;",
        f"  raise notice 'Parte {part} de {parts} bien: % especialidades y % temas', n_specialties, n_topics;",
        "end $$;",
        "",
        "commit;",
        "",
    ]
    return "\n".join(lines)


def write_ts(specialties) -> None:
    catalog = {
        s["slug"]: {
            "name": s["name"],
            "group": s["group"],
            **({"community": s["community"]} if s["community"] else {}),
            "topics": len(s["topics"]),
        }
        for s in sorted(specialties, key=lambda s: s["slug"])
    }
    groups = [{"id": g, "label": label} for g, label in GROUPS]
    text = f"""// Generado con scripts/generar-temarios.py a partir del Excel de Silvia
// (69 temarios, 4.755 temas). No editar a mano: cambiar el script y volver
// a generarlo.

export type SpecialtyGroupId =
{chr(10).join(f'  | "{g}"' for g, _ in GROUPS)};

export type SpecialtyGroup = {{ id: SpecialtyGroupId; label: string }};

export type CatalogSpecialty = {{
  name: string;
  group: SpecialtyGroupId;
  /** Lengua propia: solo para quien se presenta en esta comunidad (slug). */
  community?: string;
  topics: number;
}};

/** En el orden en que salen en la lista. */
export const SPECIALTY_GROUPS: SpecialtyGroup[] = {json.dumps(groups, ensure_ascii=False, indent=2)};

/** Por slug de la especialidad. */
export const SPECIALTY_CATALOG: Record<string, CatalogSpecialty> = {json.dumps(catalog, ensure_ascii=False, indent=2)};

/** Nombre de la comunidad de cada lengua propia, para leerlo sin la base de datos. */
export const COMMUNITY_LABELS: Record<string, string> = {json.dumps(COMMUNITY_LABEL, ensure_ascii=False, indent=2)};
"""
    TS_OUT.parent.mkdir(parents=True, exist_ok=True)
    TS_OUT.write_text(text, encoding="utf-8")


if __name__ == "__main__":
    main(sys.argv[1])
