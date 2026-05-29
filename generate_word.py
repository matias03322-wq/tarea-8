import os
import docx
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

# --- XML Helper Functions for Styling word-docx ---
def set_cell_background(cell, fill_hex):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tcPr.append(shd)

def set_cell_margins(cell, top=120, bottom=120, left=180, right=180):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement('w:tcMar')
    for m, val in [('w:top', top), ('w:bottom', bottom), ('w:left', left), ('w:right', right)]:
        node = OxmlElement(m)
        node.set(qn('w:w'), str(val))
        node.set(qn('w:type'), 'dxa')
        tcMar.append(node)
    tcPr.append(tcMar)

def add_code_block(doc, text):
    # Add a single-cell table to act as a shaded box for code/ASCII diagrams
    table = doc.add_table(rows=1, cols=1)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    
    # Set width to 100% (approx 6 inches)
    table.columns[0].width = Inches(6.0)
    
    cell = table.cell(0, 0)
    cell.width = Inches(6.0)
    set_cell_background(cell, "F8FAFC") # slate-50 light background
    set_cell_margins(cell, top=140, bottom=140, left=200, right=200)
    
    # Remove standard borders and add a thick purple left border
    tblPr = table._tbl.tblPr
    tblBorders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        f'<w:top w:val="none"/>'
        f'<w:left w:val="single" w:sz="24" w:space="0" w:color="8E5CF6"/>' # Violet thick border
        f'<w:bottom w:val="none"/>'
        f'<w:right w:val="none"/>'
        f'</w:tblBorders>'
    )
    tblPr.append(tblBorders)
    
    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(0)
    p.paragraph_format.line_spacing = 1.15
    
    lines = text.split('\n')
    for i, line in enumerate(lines):
        if i > 0:
            p = cell.add_paragraph()
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.15
        run = p.add_run(line)
        run.font.name = 'Consolas'
        run.font.size = Pt(9.0)
        run.font.color.rgb = RGBColor(0x33, 0x41, 0x55) # slate-700
    
    # Add spacing after table
    p_after = doc.add_paragraph()
    p_after.paragraph_format.space_before = Pt(0)
    p_after.paragraph_format.space_after = Pt(6)

# --- Document Initialization ---
doc = Document()

# Set standard margins (1 inch)
sections = doc.sections
for section in sections:
    section.top_margin = Inches(1.0)
    section.bottom_margin = Inches(1.0)
    section.left_margin = Inches(1.0)
    section.right_margin = Inches(1.0)

# Set base styles
style_normal = doc.styles['Normal']
style_normal.font.name = 'Arial'
style_normal.font.size = Pt(11)
style_normal.font.color.rgb = RGBColor(0x1E, 0x29, 0x3B) # slate-800

# Colors
PRIMARY_COLOR = RGBColor(0x1E, 0x3A, 0x8A) # Deep Blue
SECONDARY_COLOR = RGBColor(0x0D, 0x94, 0x88) # Teal
MUTED_COLOR = RGBColor(0x64, 0x74, 0x8B) # slate-500

# ==========================================
# PORTADA (COVER PAGE)
# ==========================================
# University / Title Area
title_p = doc.add_paragraph()
title_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
title_p.paragraph_format.space_before = Pt(60)
title_p.paragraph_format.space_after = Pt(12)

run_uni = title_p.add_run("UNIVERSIDAD NACIONAL DE INGENIERÍA\n")
run_uni.font.name = 'Arial'
run_uni.font.size = Pt(16)
run_uni.font.bold = True
run_uni.font.color.rgb = PRIMARY_COLOR

run_fac = title_p.add_run("FACULTAD DE INGENIERÍA INDUSTRIAL Y DE SISTEMAS\n")
run_fac.font.name = 'Arial'
run_fac.font.size = Pt(12)
run_fac.font.color.rgb = MUTED_COLOR

# Project title
project_p = doc.add_paragraph()
project_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
project_p.paragraph_format.space_before = Pt(80)
project_p.paragraph_format.space_after = Pt(12)

run_title = project_p.add_run("TRABAJO DE INVESTIGACIÓN Y DESARROLLO\n")
run_title.font.name = 'Arial'
run_title.font.size = Pt(14)
run_title.font.bold = True
run_title.font.color.rgb = SECONDARY_COLOR

run_main_title = project_p.add_run("TAREA N° 08: ÁRBOLES BINARIOS DE BÚSQUEDA (ABB)\n")
run_main_title.font.name = 'Arial'
run_main_title.font.size = Pt(22)
run_main_title.font.bold = True
run_main_title.font.color.rgb = PRIMARY_COLOR

# Subtitle
sub_p = doc.add_paragraph()
sub_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
sub_p.paragraph_format.space_after = Pt(100)
run_sub = sub_p.add_run("Desarrollo, Visualización e Interpretación de Estructuras Jerárquicas Mixtas")
run_sub.font.italic = True
run_sub.font.size = Pt(12)
run_sub.font.color.rgb = MUTED_COLOR

# Student details
details_p = doc.add_paragraph()
details_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
details_p.paragraph_format.space_after = Pt(80)

run_course = details_p.add_run("CURSO: Estructuras de Datos y Algoritmos\n")
run_course.font.bold = True
run_course.font.size = Pt(11)

run_student = details_p.add_run("INTEGRANTE: Laboratorio de Estructuras de Datos (Lab301)\n")
run_student.font.size = Pt(11)

run_date = details_p.add_run("FECHA: Mayo, 2026")
run_date.font.size = Pt(10)
run_date.font.color.rgb = MUTED_COLOR

# Page break after cover page
doc.add_page_break()

# ==========================================
# INTRODUCCIÓN TEÓRICA
# ==========================================
h_intro = doc.add_paragraph()
run_h_intro = h_intro.add_run("1. INTRODUCCIÓN TEÓRICA Y MARCO REFERENCIAL")
run_h_intro.font.name = 'Arial'
run_h_intro.font.size = Pt(16)
run_h_intro.font.bold = True
run_h_intro.font.color.rgb = PRIMARY_COLOR
h_intro.paragraph_format.space_before = Pt(12)
h_intro.paragraph_format.space_after = Pt(12)

p_intro_1 = doc.add_paragraph(
    "Un Árbol Binario de Búsqueda (ABB) es una estructura de datos jerárquica no lineal donde cada nodo "
    "puede tener a lo sumo dos hijos: un subárbol izquierdo y un subárbol derecho. La propiedad clave que define "
    "un ABB establece que para cualquier nodo dado N, todos los elementos contenidos en su subárbol izquierdo "
    "poseen valores menores que el valor de N, mientras que todos los elementos en su subárbol derecho poseen "
    "valores mayores o iguales que N."
)
p_intro_1.paragraph_format.space_after = Pt(8)

p_intro_2 = doc.add_paragraph(
    "En aplicaciones avanzadas de Inteligencia Artificial (IA) y Machine Learning (ML), tales como "
    "árboles de decisión en Java (usando ecosistemas Oracle), a menudo nos encontramos con secuencias "
    "de datos heterogéneas. Para procesar de forma automatizada números enteros y caracteres de texto, se "
    "implementa un comparador adaptativo (MixedTypeComparator) regido por las siguientes directivas matemáticas:"
)
p_intro_2.paragraph_format.space_after = Pt(8)

# List of rules
r1 = doc.add_paragraph(style='List Bullet')
run_r1_b = r1.add_run("Regla del Tipo de Dato (Números < Letras): ")
run_r1_b.font.bold = True
r1.add_run("Los números se consideran intrínsecamente menores que las letras, ubicándose siempre a la izquierda de estas en la estructura.")

r2 = doc.add_paragraph(style='List Bullet')
run_r2_b = r2.add_run("Comparación Numérica Directa: ")
run_r2_b.font.bold = True
r2.add_run("Si ambos elementos son números, se realiza una comparación aritmética directa de tipo flotante (80 < 100).")

r3 = doc.add_paragraph(style='List Bullet')
run_r3_b = r3.add_run("Comparación Lexicográfica Alfabética: ")
run_r3_b.font.bold = True
r3.add_run("Si ambos elementos son textos/letras, se evalúan alfabéticamente (A-Z) de forma insensible a mayúsculas para un correcto balance académico.")

# Page break before exercise responses
doc.add_page_break()

# ==========================================
# EJERCICIOS
# ==========================================
h_exercises = doc.add_paragraph()
run_h_exe = h_exercises.add_run("2. RESOLUCIÓN DE LOS 10 EJERCICIOS PROPUESTOS")
run_h_exe.font.name = 'Arial'
run_h_exe.font.size = Pt(16)
run_h_exe.font.bold = True
run_h_exe.font.color.rgb = PRIMARY_COLOR
h_exercises.paragraph_format.space_before = Pt(12)
h_exercises.paragraph_format.space_after = Pt(18)

# Exercises data list
exercises = [
    {
        "id": 1,
        "title": "Árbol 1: Programación",
        "seq": "Programación, Java, Python, IA, Base de Datos, Redes, Algoritmos",
        "root": "Programación",
        "height": "4 (Niveles: 5)",
        "leaves": "Algoritmos, Redes",
        "pre": "Programación -> Java -> IA -> Base de Datos -> Algoritmos -> Python -> Redes",
        "in": "Algoritmos -> Base de Datos -> IA -> Java -> Programación -> Python -> Redes",
        "post": "Algoritmos -> Base de Datos -> IA -> Java -> Redes -> Python -> Programación",
        "ascii": (
            "[Raíz] Programación\n"
            "├── (Izq) Java\n"
            "│   ├── (Izq) IA\n"
            "│   │   ├── (Izq) Base de Datos\n"
            "│   │   │   ├── (Izq) Algoritmos\n"
            "│   │   │   └── (Der) [Vacío]\n"
            "│   │   └── (Der) [Vacío]\n"
            "│   └── (Der) [Vacío]\n"
            "└── (Der) Python\n"
            "    ├── (Izq) [Vacío]\n"
            "    └── (Der) Redes"
        ),
        "trace": [
            "Paso 1: Inserción de 'Programación': Se establece como nodo raíz del árbol.",
            "Paso 2: Inserción de 'Java': 'Java' < 'Programación' (ir a Izquierda) ➔ [Ubicado]",
            "Paso 3: Inserción de 'Python': 'Python' >= 'Programación' (ir a Derecha) ➔ [Ubicado]",
            "Paso 4: Inserción de 'IA': 'IA' < 'Programación' (Izq) ➔ 'IA' < 'Java' (Izq) ➔ [Ubicado]",
            "Paso 5: Inserción de 'Base de Datos': 'Base de Datos' < 'Programación' (Izq) ➔ 'Base de Datos' < 'Java' (Izq) ➔ 'Base de Datos' < 'IA' (Izq) ➔ [Ubicado]",
            "Paso 6: Inserción de 'Redes': 'Redes' >= 'Programación' (Der) ➔ 'Redes' < 'Python' (Izq) ➔ [Ubicado]",
            "Paso 7: Inserción de 'Algoritmos': 'Algoritmos' < 'Programación' (Izq) ➔ 'Algoritmos' < 'Java' (Izq) ➔ 'Algoritmos' < 'IA' (Izq) ➔ 'Algoritmos' < 'Base de Datos' (Izq) ➔ [Ubicado]"
        ]
    },
    {
        "id": 2,
        "title": "Árbol 2: Inteligencia Artificial",
        "seq": "IA, ML, DL, Visión Artificial, OCR, Chatbot",
        "root": "IA",
        "height": "3 (Niveles: 4)",
        "leaves": "Chatbot, OCR",
        "pre": "IA -> DL -> Chatbot -> ML -> Visión Artificial -> OCR",
        "in": "Chatbot -> DL -> IA -> ML -> OCR -> Visión Artificial",
        "post": "Chatbot -> DL -> OCR -> Visión Artificial -> ML -> IA",
        "ascii": (
            "[Raíz] IA\n"
            "├── (Izq) DL\n"
            "│   ├── (Izq) Chatbot\n"
            "│   └── (Der) [Vacío]\n"
            "└── (Der) ML\n"
            "    ├── (Izq) [Vacío]\n"
            "    └── (Der) Visión Artificial\n"
            "        ├── (Izq) OCR\n"
            "        └── (Der) [Vacío]"
        ),
        "trace": [
            "Paso 1: Inserción de 'IA': Se establece como nodo raíz del árbol.",
            "Paso 2: Inserción de 'ML': 'ML' >= 'IA' (ir a Derecha) ➔ [Ubicado]",
            "Paso 3: Inserción de 'DL': 'DL' < 'IA' (ir a Izquierda) ➔ [Ubicado]",
            "Paso 4: Inserción de 'Visión Artificial': 'Visión Artificial' >= 'IA' (Der) ➔ 'Visión Artificial' >= 'ML' (Der) ➔ [Ubicado]",
            "Paso 5: Inserción de 'OCR': 'OCR' >= 'IA' (Der) ➔ 'OCR' >= 'ML' (Der) ➔ 'OCR' < 'Visión Artificial' (Izq) ➔ [Ubicado]",
            "Paso 6: Inserción de 'Chatbot': 'Chatbot' < 'IA' (Izq) ➔ 'Chatbot' < 'DL' (Izq) ➔ [Ubicado]"
        ]
    },
    {
        "id": 3,
        "title": "Árbol 3: Frutas",
        "seq": "Manzana, pera, uva, naranja, fresa, Kiwi, Mango",
        "root": "Manzana",
        "height": "3 (Niveles: 4)",
        "leaves": "Mango, naranja, uva",
        "pre": "Manzana -> fresa -> Kiwi -> Mango -> pera -> naranja -> uva",
        "in": "fresa -> Kiwi -> Mango -> Manzana -> naranja -> pera -> uva",
        "post": "Mango -> Kiwi -> fresa -> naranja -> uva -> pera -> Manzana",
        "ascii": (
            "[Raíz] Manzana\n"
            "├── (Izq) fresa\n"
            "│   ├── (Izq) [Vacío]\n"
            "│   └── (Der) Kiwi\n"
            "│       ├── (Izq) [Vacío]\n"
            "│       └── (Der) Mango\n"
            "└── (Der) pera\n"
            "    ├── (Izq) naranja\n"
            "    └── (Der) uva"
        ),
        "trace": [
            "Paso 1: Inserción de 'Manzana': Se establece como nodo raíz.",
            "Paso 2: Inserción de 'pera': 'pera' >= 'Manzana' (ir a Derecha) ➔ [Ubicado]",
            "Paso 3: Inserción de 'uva': 'uva' >= 'Manzana' (Der) ➔ 'uva' >= 'pera' (Der) ➔ [Ubicado]",
            "Paso 4: Inserción de 'naranja': 'naranja' >= 'Manzana' (Der) ➔ 'naranja' < 'pera' (Izq) ➔ [Ubicado]",
            "Paso 5: Inserción de 'fresa': 'fresa' < 'Manzana' (ir a Izquierda) ➔ [Ubicado]",
            "Paso 6: Inserción de 'Kiwi': 'Kiwi' < 'Manzana' (Izq) ➔ 'Kiwi' >= 'fresa' (Der) ➔ [Ubicado]",
            "Paso 7: Inserción de 'Mango': 'Mango' < 'Manzana' (Izq) ➔ 'Mango' >= 'fresa' (Der) ➔ 'Mango' >= 'Kiwi' (Der) ➔ [Ubicado]"
        ]
    },
    {
        "id": 4,
        "title": "Árbol 4: Números Simples",
        "seq": "10, 5, 20, 3, 7, 15, 25",
        "root": "10",
        "height": "2 (Niveles: 3)",
        "leaves": "3, 7, 15, 25",
        "pre": "10 -> 5 -> 3 -> 7 -> 20 -> 15 -> 25",
        "in": "3 -> 5 -> 7 -> 10 -> 15 -> 20 -> 25",
        "post": "3 -> 7 -> 5 -> 15 -> 25 -> 20 -> 10",
        "ascii": (
            "[Raíz] 10\n"
            "├── (Izq) 5\n"
            "│   ├── (Izq) 3\n"
            "│   └── (Der) 7\n"
            "└── (Der) 20\n"
            "    ├── (Izq) 15\n"
            "    └── (Der) 25"
        ),
        "trace": [
            "Paso 1: Inserción de 10: Se establece como nodo raíz.",
            "Paso 2: Inserción de 5: 5 < 10 (ir a Izquierda) ➔ [Ubicado]",
            "Paso 3: Inserción de 20: 20 >= 10 (ir a Derecha) ➔ [Ubicado]",
            "Paso 4: Inserción de 3: 3 < 10 (Izq) ➔ 3 < 5 (Izq) ➔ [Ubicado]",
            "Paso 5: Inserción de 7: 7 < 10 (Izq) ➔ 7 >= 5 (Der) ➔ [Ubicado]",
            "Paso 6: Inserción de 15: 15 >= 10 (Der) ➔ 15 < 20 (Izq) ➔ [Ubicado]",
            "Paso 7: Inserción de 25: 25 >= 10 (Der) ➔ 25 >= 20 (Der) ➔ [Ubicado]"
        ]
    },
    {
        "id": 5,
        "title": "Árbol 5: Números Complejos A",
        "seq": "40, 18, 60, 12, 30, 50, 70, 25",
        "root": "40",
        "height": "3 (Niveles: 4)",
        "leaves": "12, 25, 50, 70",
        "pre": "40 -> 18 -> 12 -> 30 -> 25 -> 60 -> 50 -> 70",
        "in": "12 -> 18 -> 25 -> 30 -> 40 -> 50 -> 60 -> 70",
        "post": "12 -> 25 -> 30 -> 18 -> 50 -> 70 -> 60 -> 40",
        "ascii": (
            "[Raíz] 40\n"
            "├── (Izq) 18\n"
            "│   ├── (Izq) 12\n"
            "│   └── (Der) 30\n"
            "│       ├── (Izq) 25\n"
            "│       └── (Der) [Vacío]\n"
            "└── (Der) 60\n"
            "    ├── (Izq) 50\n"
            "    └── (Der) 70"
        ),
        "trace": [
            "Paso 1: Inserción de 40: Se establece como nodo raíz.",
            "Paso 2: Inserción de 18: 18 < 40 (ir a Izquierda) ➔ [Ubicado]",
            "Paso 3: Inserción de 60: 60 >= 40 (ir a Derecha) ➔ [Ubicado]",
            "Paso 4: Inserción de 12: 12 < 40 (Izq) ➔ 12 < 18 (Izq) ➔ [Ubicado]",
            "Paso 5: Inserción de 30: 30 < 40 (Izq) ➔ 30 >= 18 (Der) ➔ [Ubicado]",
            "Paso 6: Inserción de 50: 50 >= 40 (Der) ➔ 50 < 60 (Izq) ➔ [Ubicado]",
            "Paso 7: Inserción de 70: 70 >= 40 (Der) ➔ 70 >= 60 (Der) ➔ [Ubicado]",
            "Paso 8: Inserción de 25: 25 < 40 (Izq) ➔ 25 >= 18 (Der) ➔ 25 < 30 (Izq) ➔ [Ubicado]"
        ]
    },
    {
        "id": 6,
        "title": "Árbol 6: Números Complejos B",
        "seq": "90, 50, 120, 30, 70, 100, 150, 60",
        "root": "90",
        "height": "3 (Niveles: 4)",
        "leaves": "30, 60, 100, 150",
        "pre": "90 -> 50 -> 30 -> 70 -> 60 -> 120 -> 100 -> 150",
        "in": "30 -> 50 -> 60 -> 70 -> 90 -> 100 -> 120 -> 150",
        "post": "30 -> 60 -> 70 -> 50 -> 100 -> 150 -> 120 -> 90",
        "ascii": (
            "[Raíz] 90\n"
            "├── (Izq) 50\n"
            "│   ├── (Izq) 30\n"
            "│   └── (Der) 70\n"
            "│       ├── (Izq) 60\n"
            "│       └── (Der) [Vacío]\n"
            "└── (Der) 120\n"
            "    ├── (Izq) 100\n"
            "    └── (Der) 150"
        ),
        "trace": [
            "Paso 1: Inserción de 90: Se establece como raíz.",
            "Paso 2: Inserción de 50: 50 < 90 (ir a Izquierda) ➔ [Ubicado]",
            "Paso 3: Inserción de 120: 120 >= 90 (ir a Derecha) ➔ [Ubicado]",
            "Paso 4: Inserción de 30: 30 < 90 (Izq) ➔ 30 < 50 (Izq) ➔ [Ubicado]",
            "Paso 5: Inserción de 70: 70 < 90 (Izq) ➔ 70 >= 50 (Der) ➔ [Ubicado]",
            "Paso 6: Inserción de 100: 100 >= 90 (Der) ➔ 100 < 120 (Izq) ➔ [Ubicado]",
            "Paso 7: Inserción de 150: 150 >= 90 (Der) ➔ 150 >= 120 (Der) ➔ [Ubicado]",
            "Paso 8: Inserción de 60: 60 < 90 (Izq) ➔ 60 >= 50 (Der) ➔ 60 < 70 (Izq) ➔ [Ubicado]"
        ]
    },
    {
        "id": 7,
        "title": "Árbol 7: Números Densos",
        "seq": "25, 10, 40, 5, 15, 35, 50, 1, 8, 12",
        "root": "25",
        "height": "3 (Niveles: 4)",
        "leaves": "1, 8, 12, 35, 50",
        "pre": "25 -> 10 -> 5 -> 1 -> 8 -> 15 -> 12 -> 40 -> 35 -> 50",
        "in": "1 -> 5 -> 8 -> 10 -> 12 -> 15 -> 25 -> 35 -> 40 -> 50",
        "post": "1 -> 8 -> 5 -> 12 -> 15 -> 10 -> 35 -> 50 -> 40 -> 25",
        "ascii": (
            "[Raíz] 25\n"
            "├── (Izq) 10\n"
            "│   ├── (Izq) 5\n"
            "│   │   ├── (Izq) 1\n"
            "│   │   └── (Der) 8\n"
            "│   └── (Der) 15\n"
            "│       ├── (Izq) 12\n"
            "│       └── (Der) [Vacío]\n"
            "└── (Der) 40\n"
            "    ├── (Izq) 35\n"
            "    └── (Der) 50"
        ),
        "trace": [
            "Paso 1: Inserción de 25: Se establece como raíz.",
            "Paso 2: Inserción de 10: 10 < 25 (ir a Izquierda) ➔ [Ubicado]",
            "Paso 3: Inserción de 40: 40 >= 25 (ir a Derecha) ➔ [Ubicado]",
            "Paso 4: Inserción de 5: 5 < 25 (Izq) ➔ 5 < 10 (Izq) ➔ [Ubicado]",
            "Paso 5: Inserción de 15: 15 < 25 (Izq) ➔ 15 >= 10 (Der) ➔ [Ubicado]",
            "Paso 6: Inserción de 35: 35 >= 25 (Der) ➔ 35 < 40 (Izq) ➔ [Ubicado]",
            "Paso 7: Inserción de 50: 50 >= 25 (Der) ➔ 50 >= 40 (Der) ➔ [Ubicado]",
            "Paso 8: Inserción de 1: 1 < 25 (Izq) ➔ 1 < 10 (Izq) ➔ 1 < 5 (Izq) ➔ [Ubicado]",
            "Paso 9: Inserción de 8: 8 < 25 (Izq) ➔ 8 < 10 (Izq) ➔ 8 >= 5 (Der) ➔ [Ubicado]",
            "Paso 10: Inserción de 12: 12 < 25 (Izq) ➔ 12 >= 10 (Der) ➔ 12 < 15 (Izq) ➔ [Ubicado]"
        ]
    },
    {
        "id": 8,
        "title": "Árbol 8: Alfanumérico A",
        "seq": "70, b, 25, X, 15, a, 90",
        "root": "70",
        "height": "3 (Niveles: 4)",
        "leaves": "15, 90, X",
        "pre": "70 -> 25 -> 15 -> b -> a -> 90 -> X",
        "in": "15 -> 25 -> 70 -> 90 -> a -> b -> X",
        "post": "15 -> 25 -> 90 -> a -> X -> b -> 70",
        "ascii": (
            "[Raíz] 70\n"
            "├── (Izq) 25\n"
            "│   ├── (Izq) 15\n"
            "│   └── (Der) [Vacío]\n"
            "└── (Der) b\n"
            "    ├── (Izq) a\n"
            "    │   ├── (Izq) 90\n"
            "    │   └── (Der) [Vacío]\n"
            "    └── (Der) X"
        ),
        "trace": [
            "Paso 1: Inserción de 70: Se establece como raíz.",
            "Paso 2: Inserción de 'b': 'b' es letra, 70 es número ➔ 'b' >= 70 (ir a Derecha) ➔ [Ubicado]",
            "Paso 3: Inserción de 25: 25 < 70 (ir a Izquierda) ➔ [Ubicado]",
            "Paso 4: Inserción de 'X': 'X' >= 70 (Der) ➔ 'X' >= 'b' (en caso insensible x >= b) ➔ [Ubicado]",
            "Paso 5: Inserción de 15: 15 < 70 (Izq) ➔ 15 < 25 (Izq) ➔ [Ubicado]",
            "Paso 6: Inserción de 'a': 'a' >= 70 (Der) ➔ 'a' < 'b' (Izq) ➔ [Ubicado]",
            "Paso 7: Inserción de 90: 90 >= 70 (Der) ➔ 90 < 'b' (Der vs Izq, número < letra) ➔ 90 < 'a' (Izq) ➔ [Ubicado]"
        ]
    },
    {
        "id": 9,
        "title": "Árbol 9: Alfanumérico B (Latino)",
        "seq": "M, 100, f, 80, t, 120, H",
        "root": "M",
        "height": "3 (Niveles: 4)",
        "leaves": "80, 120, H, t",
        "pre": "M -> 100 -> 80 -> f -> 120 -> H -> t",
        "in": "80 -> 100 -> 120 -> f -> H -> M -> t",
        "post": "80 -> 120 -> H -> f -> 100 -> t -> M",
        "ascii": (
            "[Raíz] M\n"
            "├── (Izq) 100\n"
            "│   ├── (Izq) 80\n"
            "│   └── (Der) f\n"
            "│       ├── (Izq) 120\n"
            "│       └── (Der) H\n"
            "└── (Der) t"
        ),
        "trace": [
            "Paso 1: Inserción de 'M': Se establece como raíz.",
            "Paso 2: Inserción de 100: 100 es número, 'M' es letra ➔ 100 < 'M' (ir a Izquierda) ➔ [Ubicado]",
            "Paso 3: Inserción de 'f': 'f' < 'M' (Izq) ➔ 'f' >= 100 (Letra > Número, ir a Derecha) ➔ [Ubicado]",
            "Paso 4: Inserción de 80: 80 < 'M' (Izq) ➔ 80 < 100 (Izq) ➔ [Ubicado]",
            "Paso 5: Inserción de 't': 't' >= 'M' (ir a Derecha) ➔ [Ubicado]",
            "Paso 6: Inserción de 120: 120 < 'M' (Izq) ➔ 120 >= 100 (Der) ➔ 120 < 'f' (Número < Letra, ir a Izquierda) ➔ [Ubicado]",
            "Paso 7: Inserción de 'H': 'H' < 'M' (Izq) ➔ 'H' >= 100 (Der) ➔ 'H' >= 'f' (Der) ➔ [Ubicado]"
        ]
    },
    {
        "id": 10,
        "title": "Árbol 10: Mixto Complejo",
        "seq": "P, 40, d, 20, y, 60, 1, 10",
        "root": "P",
        "height": "4 (Niveles: 5)",
        "leaves": "10, 60, y",
        "pre": "P -> 40 -> 20 -> 1 -> 10 -> d -> 60 -> y",
        "in": "1 -> 10 -> 20 -> 40 -> 60 -> d -> P -> y",
        "post": "10 -> 1 -> 20 -> 60 -> d -> 40 -> y -> P",
        "ascii": (
            "[Raíz] P\n"
            "├── (Izq) 40\n"
            "│   ├── (Izq) 20\n"
            "│   │   ├── (Izq) 1\n"
            "│   │   │   ├── (Izq) [Vacío]\n"
            "│   │   │   └── (Der) 10\n"
            "│   │   └── (Der) [Vacío]\n"
            "│   └── (Der) d\n"
            "│       ├── (Izq) 60\n"
            "│       └── (Der) [Vacío]\n"
            "└── (Der) y"
        ),
        "trace": [
            "Paso 1: Inserción de 'P': Se establece como raíz.",
            "Paso 2: Inserción de 40: 40 < 'P' (Número < Letra, ir a Izquierda) ➔ [Ubicado]",
            "Paso 3: Inserción de 'd': 'd' < 'P' (Izq) ➔ 'd' >= 40 (Letra > Número, ir a Derecha) ➔ [Ubicado]",
            "Paso 4: Inserción de 20: 20 < 'P' (Izq) ➔ 20 < 40 (Izq) ➔ [Ubicado]",
            "Paso 5: Inserción de 'y': 'y' >= 'P' (ir a Derecha) ➔ [Ubicado]",
            "Paso 6: Inserción de 60: 60 < 'P' (Izq) ➔ 60 >= 40 (Der) ➔ 60 < 'd' (Número < Letra, ir a Izquierda) ➔ [Ubicado]",
            "Paso 7: Inserción de 1: 1 < 'P' (Izq) ➔ 1 < 40 (Izq) ➔ 1 < 20 (Izq) ➔ [Ubicado]",
            "Paso 8: Inserción de 10: 10 < 'P' (Izq) ➔ 10 < 40 (Izq) ➔ 10 < 20 (Izq) ➔ 10 >= 1 (Der) ➔ [Ubicado]"
        ]
    }
]

# ==========================================
# GENERATION OF EXERCISE SECTIONS
# ==========================================
for item in exercises:
    h_item = doc.add_paragraph()
    run_h_item = h_item.add_run(f"Ejercicio N° {item['id']}: {item['title']}")
    run_h_item.font.name = 'Arial'
    run_h_item.font.size = Pt(13)
    run_h_item.font.bold = True
    run_h_item.font.color.rgb = SECONDARY_COLOR
    h_item.paragraph_format.space_before = Pt(12)
    h_item.paragraph_format.space_after = Pt(6)

    # Info Paragraph
    p_info = doc.add_paragraph()
    p_info.paragraph_format.space_after = Pt(4)
    p_info.paragraph_format.line_spacing = 1.15
    
    p_info.add_run("• Secuencia original: ").font.bold = True
    p_info.add_run(f"{item['seq']}\n")
    
    p_info.add_run("• Nodo Raíz: ").font.bold = True
    r_run = p_info.add_run(f"{item['root']}")
    r_run.font.bold = True
    r_run.font.color.rgb = PRIMARY_COLOR
    p_info.add_run("\n")
    
    p_info.add_run("• Altura: ").font.bold = True
    p_info.add_run(f"{item['height']}\n")
    
    p_info.add_run("• Nodos Hoja: ").font.bold = True
    p_info.add_run(f"{item['leaves']}\n")
    
    p_info.add_run("• Preorden: ").font.bold = True
    p_info.add_run(f"{item['pre']}\n")
    
    p_info.add_run("• Inorden: ").font.bold = True
    p_info.add_run(f"{item['in']}\n")
    
    p_info.add_run("• Postorden: ").font.bold = True
    p_info.add_run(f"{item['post']}")

    # Render ASCII structure
    p_label = doc.add_paragraph()
    p_label.add_run("Estructura del Árbol (Representación Gráfica):").font.bold = True
    p_label.paragraph_format.space_before = Pt(6)
    p_label.paragraph_format.space_after = Pt(4)
    
    add_code_block(doc, item['ascii'])

    # Trace steps
    p_trace_lbl = doc.add_paragraph()
    p_trace_lbl.add_run("Trazado Comparativo de Inserción Paso a Paso:").font.bold = True
    p_trace_lbl.paragraph_format.space_before = Pt(6)
    p_trace_lbl.paragraph_format.space_after = Pt(4)
    
    for t_step in item['trace']:
        p_t = doc.add_paragraph(style='List Bullet')
        p_t.paragraph_format.space_before = Pt(0)
        p_t.paragraph_format.space_after = Pt(2)
        p_t.paragraph_format.line_spacing = 1.15
        
        # Format "Paso X: " as bold
        parts = t_step.split(': ', 1)
        if len(parts) == 2:
            p_t.add_run(parts[0] + ": ").font.bold = True
            p_t.add_run(parts[1])
        else:
            p_t.add_run(t_step)
            
    # Add spacing after steps
    doc.add_paragraph().paragraph_format.space_after = Pt(12)

# ==========================================
# CONCLUSIONES
# ==========================================
doc.add_page_break()

h_concl = doc.add_paragraph()
run_h_con = h_concl.add_run("3. CONCLUSIONES Y ANÁLISIS ESTRUCTURAL")
run_h_con.font.name = 'Arial'
run_h_con.font.size = Pt(16)
run_h_con.font.bold = True
run_h_con.font.color.rgb = PRIMARY_COLOR
h_concl.paragraph_format.space_before = Pt(12)
h_concl.paragraph_format.space_after = Pt(12)

p_con1 = doc.add_paragraph(
    "1. La regla de que los números son inferiores a las letras (Números < Letras) permite realizar un agrupamiento "
    "exacto y segmentar los datos de manera estructurada en un solo árbol de tipos múltiples. Esto es análogo a la "
    "Indexación Polimórfica utilizada en gestores de bases de datos relacionales."
)
p_con1.paragraph_format.space_after = Pt(8)

p_con2 = doc.add_paragraph(
    "2. El primer elemento ingresado define rigurosamente el nodo raíz del árbol, determinando el balanceo inicial de "
    "todas las ramas subsiguientes. Secuencias desordenadas o con tendencias crecientes/decrecientes (como en los ejercicios "
    "1 y 3) causan un desbalanceo asimétrico, elevando la altura del árbol a O(n). Secuencias equilibradas (como en el ejercicio 4) "
    "logran un balance óptimo con altura mínima de O(log n)."
)
p_con2.paragraph_format.space_after = Pt(8)

p_con3 = doc.add_paragraph(
    "3. La consistencia del algoritmo se demuestra formalmente mediante el recorrido Inorden, el cual valida que la ordenación "
    "secuencial resultante es ascendente en todos los ejercicios y respeta las leyes de tipo y de comparación numérica aplicadas."
)
p_con3.paragraph_format.space_after = Pt(12)

# Save Document
filename = "c:\\Users\\Lab301_Pc03\\Downloads\\xd\\Tarea_N8_Arboles_Binarios.docx"
doc.save(filename)
print(f"Documento Word guardado exitosamente en: {filename}")
