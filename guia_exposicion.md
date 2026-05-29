# Guía de Exposición: Árboles Binarios de Búsqueda (Tarea N° 08)

Esta guía te ayudará a estructurar tu exposición frente al docente y tus compañeros, destacando los aspectos más complejos del trabajo de forma profesional.

---

## 📌 1. Introducción y Conceptos Clave (Primeros 2 minutos)
*   **Definición de ABB (Árbol Binario de Búsqueda):** Es una estructura de datos dinámica no lineal de tipo jerárquico. Su regla fundamental es:
    *   Cualquier nodo a la **izquierda** es estrictamente **menor** que el nodo padre.
    *   Cualquier nodo a la **derecha** es **mayor o igual** que el nodo padre.
*   **Importancia del Recorrido Inorden:** Explica que el recorrido *Inorden* (Izquierda ➔ Raíz ➔ Derecha) de cualquier ABB siempre devuelve los elementos **ordenados de forma ascendente**. Si el inorden no está ordenado, el árbol está mal construido. Esta es tu herramienta de validación principal.

---

## 📌 2. El Desafío Técnico: Datos Mixtos (Alfanuméricos) (3 minutos)
*   **El Problema:** Los ejercicios 8, 9 y 10 combinan números enteros y letras/palabras. En lenguajes de tipado estricto (como Java o C++), comparar un entero con un string provoca un error en tiempo de compilación o ejecución (`ClassCastException` en Java).
*   **La Solución:** Para resolver esto de forma experta, se diseñó e implementó un comparador de tipo mixto (`MixedTypeComparator`) con tres reglas de precedencia claras:
    1.  **Regla de Tipo (Números < Letras):** Cualquier número es menor que cualquier letra. Por ende, los números se agrupan en el subárbol izquierdo de las letras.
    2.  **Comparación Numérica:** Si ambos elementos son números, se comparan por su valor matemático (`Double.compare`), evitando el ordenamiento lexicográfico (donde `"100"` se ordenaría erróneamente antes que `"80"`).
    3.  **Comparación Alfabética (Insensible a Mayúsculas):** Si ambos son letras, se comparan en orden alfabético (`A-Z`), ignorando si están en mayúsculas o minúsculas para un criterio académico estándar.

---

## 📌 3. Casos de Estudio Críticos a Explicar (3 minutos)

### 🔹 Ejercicio 8: `70, b, 25, X, 15, a, 90`
*   **Punto a destacar:** Muestra cómo el número `90` queda ubicado en el subárbol derecho de la raíz `70`, pero al chocar con las letras `b` y `a`, al ser un número (`90` < `a` y `90` < `b`), viaja hasta el extremo izquierdo del subárbol de las letras, ubicándose como el hijo izquierdo de `a`.
*   **Estructura visual a proyectar:**
    *   La raíz es `70`.
    *   A la izquierda queda el bloque netamente numérico (`25` y `15`).
    *   A la derecha queda el bloque alfanumérico (`b`, `a`, `90` y `X`).

### 🔹 Ejercicio 9: `M, 100, f, 80, t, 120, H`
*   **La Corrección de Unicode:** Explica que originalmente las letras del problema venían en formato cirílico de teclado, lo que alteraba sus valores decimales Unicode. Se corrigieron a caracteres latinos estándar para que la lógica alfabética fuese perfecta.
*   **Punto a destacar:** La letra `t` se sitúa en la **derecha** de la raíz `M` porque alfabéticamente `t > M`. La letra `H` es menor que `M`, pero mayor que `f`, ubicándose en la rama de la izquierda de `M` ➔ a la derecha de `f`.

---

## 📌 4. Demostración en Vivo con la Aplicación Web (2 minutos)
*   **Paso 1:** Abre el visualizador en **`http://localhost:8000`**.
*   **Paso 2:** Selecciona el Ejercicio 8 o 10.
*   **Paso 3:** Utiliza el panel de **Simulación Paso a Paso**:
    *   Haz clic en "Reiniciar Simulación" y luego en **"Reproducir"** (Play).
    *   Señala la barra de log inferior, la cual explica en lenguaje natural las comparaciones matemáticas que hace el algoritmo paso a paso (ej: `10 < 20 (ir a la Izquierda) ➔ Ubicado correctamente`).
*   **Paso 4:** Pasa el ratón sobre un nodo para ver cómo se ilumina dinámicamente el camino completo de búsqueda hacia la raíz. Esto demuestra el concepto de complejidad temporal de búsqueda $O(\log n)$.

---

## 📌 5. Conclusiones
*   Los ABB son la base para estructuras indexadas eficientes en bases de datos (como los índices B/B+) y algoritmos de Machine Learning (como los árboles de decisión en IA).
*   La implementación del algoritmo tanto en Frontend (JavaScript interactivo) como en Backend (Java SE con Comparator genérico) demuestra la versatilidad de la solución y garantiza su portabilidad.
