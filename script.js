/* ==========================================================================
   Binary Search Tree Visualizer - Logic & Interface (script.js)
   Functions: BST class, SVG drawing layout, copy actions, state management
   ========================================================================== */

// Predefined exercises from Tarea N° 08
const PREDEFINED_TREES = [
    {
        id: 1,
        title: "Árbol 1: Programación",
        subtitle: "Programación, Java, Python, IA, Base de Datos, Redes, Algoritmos",
        data: ["Programación", "Java", "Python", "IA", "Base de Datos", "Redes", "Algoritmos"]
    },
    {
        id: 2,
        title: "Árbol 2: Inteligencia Artificial",
        subtitle: "IA, ML, DL, Visión Artificial, OCR, Chatbot",
        data: ["IA", "ML", "DL", "Visión Artificial", "OCR", "Chatbot"]
    },
    {
        id: 3,
        title: "Árbol 3: Frutas",
        subtitle: "Manzana, pera, uva, naranja, fresa, Kiwi, Mango",
        data: ["Manzana", "pera", "uva", "naranja", "fresa", "Kiwi", "Mango"]
    },
    {
        id: 4,
        title: "Árbol 4: Números Simples",
        subtitle: "10, 5, 20, 3, 7, 15, 25",
        data: [10, 5, 20, 3, 7, 15, 25]
    },
    {
        id: 5,
        title: "Árbol 5: Números Complejos A",
        subtitle: "40, 18, 60, 12, 30, 50, 70, 25",
        data: [40, 18, 60, 12, 30, 50, 70, 25]
    },
    {
        id: 6,
        title: "Árbol 6: Números Complejos B",
        subtitle: "90, 50, 120, 30, 70, 100, 150, 60",
        data: [90, 50, 120, 30, 70, 100, 150, 60]
    },
    {
        id: 7,
        title: "Árbol 7: Números Densos",
        subtitle: "25, 10, 40, 5, 15, 35, 50, 1, 8, 12",
        data: [25, 10, 40, 5, 15, 35, 50, 1, 8, 12]
    },
    {
        id: 8,
        title: "Árbol 8: Alfanumérico A",
        subtitle: "70, b, 25, X, 15, a, 90",
        data: [70, "b", 25, "X", 15, "a", 90]
    },
    {
        id: 9,
        title: "Árbol 9: Alfanumérico B",
        subtitle: "M, 100, f, 80, t, 120, H",
        data: ["M", 100, "f", 80, "t", 120, "H"]
    },
    {
        id: 10,
        title: "Árbol 10: Mixto Complejo",
        subtitle: "P, 40, d, 20, y, 60, 1, 10",
        data: ["P", 40, "d", 20, "y", 60, 1, 10]
    }
];

// Helper to normalize input values into correct types (number or string)
function parseElement(val) {
    if (typeof val === 'number') return val;
    const trimmed = String(val).trim();
    const parsed = Number(trimmed);
    if (!isNaN(parsed) && trimmed !== '') {
        return parsed;
    }
    return trimmed;
}

// Custom value comparator based on sorting criteria
function compareValues(a, b, mode) {
    const normA = parseElement(a);
    const normB = parseElement(b);
    
    if (mode === 'lexicographical') {
        const strA = String(a).trim();
        const strB = String(b).trim();
        return strA.localeCompare(strB);
    }
    
    const typeA = typeof normA;
    const typeB = typeof normB;
    
    // Numbers are compared numerically
    if (typeA === 'number' && typeB === 'number') {
        return normA - normB;
    }
    
    // Numbers vs Strings (Numbers are always smaller in academic/ASCII)
    if (typeA === 'number' && typeB === 'string') {
        return -1;
    }
    if (typeA === 'string' && typeB === 'number') {
        return 1;
    }
    
    // Both are strings
    if (mode === 'academic') {
        // Case-insensitive alphabetical comparison (standard school rules)
        return normA.toLowerCase().localeCompare(normB.toLowerCase());
    } else {
        // Strict ASCII character comparison
        if (normA < normB) return -1;
        if (normA > normB) return 1;
        return 0;
    }
}

// Tree Node Structure
class BSTNode {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
        // Drawing coordinates
        this.x = 0;
        this.y = 0;
        this.depth = 0;
        this.isRoot = false;
        this.isLeaf = false;
    }
}

// Binary Search Tree (ABB) Class
class BinarySearchTree {
    constructor(mode = 'academic') {
        this.root = null;
        this.mode = mode;
        this.nodesList = []; // Track sequence
    }
    
    insert(val) {
        const newNode = new BSTNode(val);
        this.nodesList.push(newNode);
        
        if (this.root === null) {
            newNode.isRoot = true;
            this.root = newNode;
            return;
        }
        
        this._insertNode(this.root, newNode);
    }
    
    _insertNode(parent, newNode) {
        const comp = compareValues(newNode.value, parent.value, this.mode);
        if (comp < 0) {
            if (parent.left === null) {
                parent.left = newNode;
            } else {
                this._insertNode(parent.left, newNode);
            }
        } else {
            // Duplicates or larger elements go to the right
            if (parent.right === null) {
                parent.right = newNode;
            } else {
                this._insertNode(parent.right, newNode);
            }
        }
    }
}

// Traversal Algorithms
function getTreeHeight(node) {
    if (node === null) return -1;
    return 1 + Math.max(getTreeHeight(node.left), getTreeHeight(node.right));
}

function getLeaves(node, leaves = []) {
    if (node === null) return leaves;
    if (node.left === null && node.right === null) {
        node.isLeaf = true;
        leaves.push(node.value);
        return leaves;
    }
    getLeaves(node.left, leaves);
    getLeaves(node.right, leaves);
    return leaves;
}

function getPreOrder(node, result = []) {
    if (node === null) return result;
    result.push(node.value);
    getPreOrder(node.left, result);
    getPreOrder(node.right, result);
    return result;
}

function getInOrder(node, result = []) {
    if (node === null) return result;
    getInOrder(node.left, result);
    result.push(node.value);
    getInOrder(node.right, result);
    return result;
}

function getPostOrder(node, result = []) {
    if (node === null) return result;
    getPostOrder(node.left, result);
    getPostOrder(node.right, result);
    result.push(node.value);
    return result;
}

// Textual ASCII tree representation generator for homework copying
function generateAsciiTreeBinary(node, prefix = "", isLeft = null) {
    if (node === null) return "";
    
    let result = "";
    if (isLeft === null) {
        result += `[Raíz] ${node.value}\n`;
    } else {
        result += `${prefix}${isLeft ? "├── (Izq) " : "└── (Der) "}${node.value}\n`;
    }
    
    const childPrefix = prefix + (isLeft === null ? "" : (isLeft ? "│   " : "    "));
    
    if (node.left || node.right) {
        if (node.left) {
            result += generateAsciiTreeBinary(node.left, childPrefix, true);
        } else {
            result += `${childPrefix}├── (Izq) [Vacío]\n`;
        }
        
        if (node.right) {
            result += generateAsciiTreeBinary(node.right, childPrefix, false);
        } else {
            result += `${childPrefix}└── (Der) [Vacío]\n`;
        }
    }
    
    return result;
}

// Global App State
let currentTreeIndex = 0; // 0-9 predefined, -1 for playground custom tree
let currentCustomData = [];
let activeComparisonMode = 'academic';
let zoomState = { x: 0, y: 0, zoom: 1 };
let isDragging = false;
let startX, startY;

// Simulation State
let currentStep = 1;
let maxSteps = 1;
let isPlaying = false;
let playInterval = null;
let currentBst = null;

// SVG Defs template for gradients (to prevent losing them during redraws)
const SVG_DEFS = `
<defs>
    <linearGradient id="rootGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f43f5e" />
        <stop offset="100%" stop-color="#b91c1c" />
    </linearGradient>
    <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#06b6d4" />
        <stop offset="100%" stop-color="#0891b2" />
    </linearGradient>
    <linearGradient id="internalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#a855f7" />
        <stop offset="100%" stop-color="#6366f1" />
    </linearGradient>
</defs>
`;

// Calculate optimal 2D layouts for nodes
function calculateNodePositions(node, xMin, xMax, y, depth, levelHeight = 75) {
    if (node === null) return;
    
    node.x = (xMin + xMax) / 2;
    node.y = y;
    node.depth = depth;
    
    calculateNodePositions(node.left, xMin, node.x, y + levelHeight, depth + 1, levelHeight);
    calculateNodePositions(node.right, node.x, xMax, y + levelHeight, depth + 1, levelHeight);
}

// Genera una explicación paso a paso de la comparación del nodo insertado
function getInsertionTrace(tree, targetNode, limit) {
    if (!tree.root || !targetNode) return "Árbol vacío.";
    if (targetNode === tree.root) {
        return `Paso 1: Se establece '${targetNode.value}' como Nodo Raíz (el árbol estaba vacío).`;
    }
    
    let path = "";
    let curr = tree.root;
    let stepDescription = `Paso ${limit}: Insertando '${targetNode.value}'. `;
    
    while (curr) {
        if (curr.value === targetNode.value) {
            stepDescription += `Ubicado correctamente en el nodo libre.`;
            break;
        }
        
        const comp = compareValues(targetNode.value, curr.value, activeComparisonMode);
        if (comp < 0) {
            stepDescription += `'${targetNode.value}' < '${curr.value}' (ir a la Izquierda) ➔ `;
            curr = curr.left;
        } else {
            stepDescription += `'${targetNode.value}' >= '${curr.value}' (ir a la Derecha) ➔ `;
            curr = curr.right;
        }
    }
    return stepDescription;
}

// Render nodes and edges as SVGs up to a specific step limit
function renderTreeSVG(tree, stepLimit) {
    const svgGroup = document.getElementById('svg-zoom-group');
    svgGroup.innerHTML = '';
    
    if (!tree.root) {
        svgGroup.innerHTML = `<text x="400" y="250" text-anchor="middle" fill="var(--text-muted)">El árbol está vacío</text>`;
        return;
    }
    
    if (stepLimit === undefined) {
        stepLimit = tree.nodesList.length;
    }
    
    // Get the set of values that are allowed to be drawn at this step limit
    const allowedNodes = tree.nodesList.slice(0, stepLimit);
    const allowedValues = new Set(allowedNodes.map(n => n.value));
    
    // Assign positions using the full tree first
    const initialWidth = 1000;
    const initialLevelHeight = 85;
    
    calculateNodePositions(tree.root, 0, initialWidth, 55, 0, initialLevelHeight);
    
    // Draw Edges (only if both parent and child are in allowedValues)
    function drawEdges(node) {
        if (!node || !allowedValues.has(node.value)) return;
        
        if (node.left && allowedValues.has(node.left.value)) {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', node.x);
            line.setAttribute('y1', node.y);
            line.setAttribute('x2', node.left.x);
            line.setAttribute('y2', node.left.y);
            line.setAttribute('class', 'svg-edge');
            line.setAttribute('id', `edge-L-${node.value}-${node.left.value}`);
            svgGroup.appendChild(line);
            drawEdges(node.left);
        }
        if (node.right && allowedValues.has(node.right.value)) {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', node.x);
            line.setAttribute('y1', node.y);
            line.setAttribute('x2', node.right.x);
            line.setAttribute('y2', node.right.y);
            line.setAttribute('class', 'svg-edge');
            line.setAttribute('id', `edge-R-${node.value}-${node.right.value}`);
            svgGroup.appendChild(line);
            drawEdges(node.right);
        }
    }
    drawEdges(tree.root);
    
    // Draw Nodes
    function drawNodes(node) {
        if (!node || !allowedValues.has(node.value)) return;
        
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'svg-node-group');
        g.setAttribute('data-value', node.value);
        
        // Determine leaf dynamically based on the current step limit
        const isCurrentLeaf = (!node.left || !allowedValues.has(node.left.value)) && 
                              (!node.right || !allowedValues.has(node.right.value));
                              
        // Tooltip title
        const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
        title.textContent = `Valor: ${node.value}\nNivel: ${node.depth}\nTipo: ${node.isRoot ? 'Raíz' : (isCurrentLeaf ? 'Hoja' : 'Interno')}`;
        g.appendChild(title);
        
        // Circle
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', node.x);
        circle.setAttribute('cy', node.y);
        circle.setAttribute('r', '22');
        
        let nodeClass = 'svg-node-circle internal';
        if (node.isRoot) nodeClass = 'svg-node-circle root';
        else if (isCurrentLeaf) nodeClass = 'svg-node-circle leaf';
        
        circle.setAttribute('class', nodeClass);
        g.appendChild(circle);
        
        // Text
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', node.x);
        text.setAttribute('y', node.y);
        text.setAttribute('dy', '4');
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('class', 'svg-node-text');
        
        let displayVal = String(node.value);
        if (displayVal.length > 5) {
            displayVal = displayVal.substring(0, 4) + '..';
        }
        text.textContent = displayVal;
        g.appendChild(text);
        
        g.addEventListener('mouseenter', () => highlightPath(node, tree.root));
        g.addEventListener('mouseleave', () => clearHighlight());
        
        svgGroup.appendChild(g);
        
        if (node.left) drawNodes(node.left);
        if (node.right) drawNodes(node.right);
    }
    drawNodes(tree.root);
    
    // Add Defs (Gradients) back into the SVG
    const svgElement = document.getElementById('tree-svg');
    if (!svgElement.querySelector('defs')) {
        svgElement.insertAdjacentHTML('afterbegin', SVG_DEFS);
    }
    
    // Update simulation slider progress bar
    document.getElementById('sim-slider').value = stepLimit;
    document.getElementById('sim-step-indicator').textContent = `${stepLimit}/${tree.nodesList.length}`;
    
    // Write dynamic log step comparison trace
    const logElement = document.getElementById('sim-log');
    if (stepLimit > 0) {
        const lastNode = tree.nodesList[stepLimit - 1];
        logElement.textContent = getInsertionTrace(tree, lastNode, stepLimit);
    } else {
        logElement.textContent = "Árbol vacío. Listo para iniciar simulación.";
    }
    
    autoFitTree(tree.root);
}

// Highlight the path from a node to the root node (interactive visual feature)
function highlightPath(targetNode, rootNode) {
    clearHighlight();
    
    // Search path recursively
    const path = [];
    function findPath(curr, targetVal) {
        if (!curr) return false;
        path.push(curr);
        
        if (curr === targetNode) return true;
        
        const comp = compareValues(targetVal, curr.value, activeComparisonMode);
        if (comp < 0) {
            if (findPath(curr.left, targetVal)) return true;
        } else {
            if (findPath(curr.right, targetVal)) return true;
        }
        
        path.pop();
        return false;
    }
    
    findPath(rootNode, targetNode.value);
    
    // Highlight lines and nodes
    for (let i = 0; i < path.length - 1; i++) {
        const parent = path[i];
        const child = path[i+1];
        
        let edgeId = `edge-L-${parent.value}-${child.value}`;
        let edge = document.getElementById(edgeId);
        if (!edge) {
            edgeId = `edge-R-${parent.value}-${child.value}`;
            edge = document.getElementById(edgeId);
        }
        if (edge) {
            edge.classList.add('active');
        }
    }
}

// Reset highlights
function clearHighlight() {
    document.querySelectorAll('.svg-edge.active').forEach(el => {
        el.classList.remove('active');
    });
}

// Zoom and Pan Handlers
const svgCanvas = document.getElementById('tree-svg');
const zoomGroup = document.getElementById('svg-zoom-group');

svgCanvas.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    isDragging = true;
    startX = e.clientX - zoomState.x;
    startY = e.clientY - zoomState.y;
    svgCanvas.style.cursor = 'grabbing';
});

window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    zoomState.x = e.clientX - startX;
    zoomState.y = e.clientY - startY;
    updateZoomTransform();
});

window.addEventListener('mouseup', () => {
    isDragging = false;
    svgCanvas.style.cursor = 'grab';
});

svgCanvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const zoomIntensity = 0.08;
    const oldZoom = zoomState.zoom;
    
    // Focus zoom on cursor position
    const rect = svgCanvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    if (e.deltaY < 0) {
        zoomState.zoom = Math.min(3.5, zoomState.zoom + zoomIntensity);
    } else {
        zoomState.zoom = Math.max(0.3, zoomState.zoom - zoomIntensity);
    }
    
    zoomState.x = mouseX - (mouseX - zoomState.x) * (zoomState.zoom / oldZoom);
    zoomState.y = mouseY - (mouseY - zoomState.y) * (zoomState.zoom / oldZoom);
    
    updateZoomTransform();
});

function updateZoomTransform() {
    zoomGroup.setAttribute('transform', `translate(${zoomState.x}, ${zoomState.y}) scale(${zoomState.zoom})`);
}

// Auto fit tree layout in view bounds
function autoFitTree(rootNode) {
    if (!rootNode) return;
    
    let minX = Infinity, maxX = -Infinity;
    let minY = Infinity, maxY = -Infinity;
    
    function findBounds(node) {
        if (!node) return;
        if (node.x < minX) minX = node.x;
        if (node.x > maxX) maxX = node.x;
        if (node.y < minY) minY = node.y;
        if (node.y > maxY) maxY = node.y;
        findBounds(node.left);
        findBounds(node.right);
    }
    findBounds(rootNode);
    
    const padding = 55;
    const treeW = maxX - minX + padding * 2;
    const treeH = maxY - minY + padding * 2;
    
    const svgRect = svgCanvas.getBoundingClientRect();
    const clientW = svgRect.width || 800;
    const clientH = svgRect.height || 480;
    
    const zoomX = clientW / treeW;
    const zoomY = clientH / treeH;
    const finalZoom = Math.min(1.2, Math.min(zoomX, zoomY));
    
    const centerX = (minX + maxX) / 2;
    
    zoomState.zoom = finalZoom;
    zoomState.x = clientW / 2 - centerX * finalZoom;
    zoomState.y = padding * finalZoom;
    
    updateZoomTransform();
}

// Generate human-friendly markdown analysis
function generateAcademicReportMarkdown(tree, seq, title) {
    const rootVal = tree.root ? tree.root.value : "N/A";
    const height = getTreeHeight(tree.root);
    const levels = height + 1;
    
    const leavesList = [];
    getLeaves(tree.root, leavesList);
    
    const preOrder = getPreOrder(tree.root);
    const inOrder = getInOrder(tree.root);
    const postOrder = getPostOrder(tree.root);
    
    const asciiText = generateAsciiTreeBinary(tree.root);
    
    let balanceExplanation = "Árbol desbalanceado (las alturas de las ramas difieren de manera asimétrica).";
    const leftH = getTreeHeight(tree.root ? tree.root.left : null);
    const rightH = getTreeHeight(tree.root ? tree.root.right : null);
    if (Math.abs(leftH - rightH) <= 1) {
        balanceExplanation = "Árbol balanceado en sus niveles superiores (las alturas de sus ramas izquierda y derecha están equilibradas).";
    }
    
    const leftIn = tree.root && tree.root.left ? getInOrder(tree.root.left) : [];
    const rightIn = tree.root && tree.root.right ? getInOrder(tree.root.right) : [];
    
    // Generate step-by-step trace markdown
    let traceMarkdown = "";
    tree.nodesList.forEach((node, idx) => {
        const step = idx + 1;
        if (node === tree.root) {
            traceMarkdown += `*   **Paso 1: Inserción de '${node.value}'**: Se establece como nodo raíz.\n`;
        } else {
            let trace = `**Paso ${step}: Inserción de '${node.value}'**: `;
            let curr = tree.root;
            while (curr) {
                if (curr === node) {
                    trace += `[Ubicado]`;
                    break;
                }
                const comp = compareValues(node.value, curr.value, activeComparisonMode);
                if (comp < 0) {
                    trace += `'${node.value}' < '${curr.value}' (Izq) ➔ `;
                    curr = curr.left;
                } else {
                    trace += `'${node.value}' >= '${curr.value}' (Der) ➔ `;
                    curr = curr.right;
                }
            }
            traceMarkdown += `*   ${trace}\n`;
        }
    });
    
    return `### ACTIVIDAD: TAREA N° 08 - RESOLUCIÓN DE ÁRBOL
**Ejercicio:** ${title}
**Secuencia de entrada:** ${seq.join(', ')}
**Criterio de ordenamiento utilizado:** ${getModeReadableName(activeComparisonMode)}

---

#### 1. Nodo Raíz
El nodo raíz es **${rootVal}** (primer elemento en la secuencia de inserción).

#### 2. Dibujo del Árbol (Representación Gráfica)
\`\`\`text
${asciiText}
\`\`\`

#### 3. Recorridos
*   **Recorrido Preorden (Raíz, Izq, Der):**
    ${preOrder.join(' -> ')}
*   **Recorrido Inorden (Izq, Raíz, Der):**
    ${inOrder.join(' -> ')}  *(Ordenado ascendentemente)*
*   **Recorrido Postorden (Izq, Der, Raíz):**
    ${postOrder.join(' -> ')}

#### 4. Propiedades y Métricas
*   **Altura del Árbol:** ${height}
*   **Número de Niveles:** ${levels}
*   **Nodos Hoja (Terminales):** ${leavesList.join(', ')} (Total: ${leavesList.length} hojas)
*   **Subárbol Izquierdo (menores a la raíz):** ${leftIn.length > 0 ? leftIn.join(', ') : 'Ninguno'}
*   **Subárbol Derecho (mayores o iguales a la raíz):** ${rightIn.length > 0 ? rightIn.join(', ') : 'Ninguno'}

#### 5. Trazado de Inserción (Comparaciones Paso a Paso)
${traceMarkdown}

#### 6. Interpretación de Resultados
1.  **Construcción Jerárquica:** El árbol se inicia con la raíz \`${rootVal}\`. Los elementos subsiguientes se ramifican a la izquierda si son menores o a la derecha si son mayores o iguales.
2.  **Equilibrio:** El árbol cuenta con una altura de ${height}. ${balanceExplanation}
3.  **Recorrido Inorden:** La secuencia Inorden resultante \`[${inOrder.join(', ')}]\` valida la propiedad fundamental del Árbol Binario de Búsqueda, devolviendo el conjunto de datos ordenados de forma ascendente según las reglas aplicadas.
`;
}

function getModeReadableName(mode) {
    switch (mode) {
        case 'academic': return "Académico Común (Números numéricos, letras alfabéticas, Número < Letra)";
        case 'ascii': return "Código ASCII Estricto (Mayúsculas < Minúsculas)";
        case 'lexicographical': return "Lexicográfico Puro (Todo como texto)";
        default: return mode;
    }
}

// Display HTML analysis details on the UI
function displayTreeAnalysis(tree, rawSeq, title) {
    const rootVal = tree.root ? tree.root.value : "N/A";
    const height = getTreeHeight(tree.root);
    const levels = height + 1;
    
    // Stats boxes
    document.getElementById('res-root').textContent = rootVal;
    document.getElementById('res-height').textContent = `${levels} niveles (Alt. ${height})`;
    document.getElementById('res-total').textContent = tree.nodesList.length;
    
    // Leaves
    const leavesList = [];
    getLeaves(tree.root, leavesList);
    document.getElementById('res-leaves-count').textContent = leavesList.length;
    
    const leavesContainer = document.getElementById('res-leaves-list');
    leavesContainer.innerHTML = '';
    leavesList.forEach(l => {
        const span = document.createElement('span');
        span.className = 'node-tag leaf';
        span.innerHTML = `<i data-lucide="leaf" style="width:12px;height:12px;"></i> ${l}`;
        leavesContainer.appendChild(span);
    });
    
    // Sequence
    const seqContainer = document.getElementById('res-sequence');
    seqContainer.innerHTML = '';
    rawSeq.forEach((item, index) => {
        const span = document.createElement('span');
        span.className = 'sequence-item';
        span.textContent = item;
        seqContainer.appendChild(span);
        
        if (index < rawSeq.length - 1) {
            const arrow = document.createElement('span');
            arrow.className = 'sequence-arrow';
            arrow.innerHTML = '&rarr;';
            seqContainer.appendChild(arrow);
        }
    });
    
    // Traversals
    const preOrder = getPreOrder(tree.root);
    const inOrder = getInOrder(tree.root);
    const postOrder = getPostOrder(tree.root);
    
    document.getElementById('traversal-pre').textContent = preOrder.join('  ➔  ');
    document.getElementById('traversal-in').textContent = inOrder.join('  ➔  ');
    document.getElementById('traversal-post').textContent = postOrder.join('  ➔  ');
    
    // Interpretation HTML
    let balanceExplanation = "Este árbol muestra una estructura <strong>desbalanceada</strong>.";
    const leftH = getTreeHeight(tree.root ? tree.root.left : null);
    const rightH = getTreeHeight(tree.root ? tree.root.right : null);
    if (Math.abs(leftH - rightH) <= 1) {
        balanceExplanation = "Este árbol muestra una estructura relativamente <strong>balanceada</strong> en sus primeros niveles.";
    }
    
    const leftIn = tree.root && tree.root.left ? getInOrder(tree.root.left) : [];
    const rightIn = tree.root && tree.root.right ? getInOrder(tree.root.right) : [];
    
    // Generate step-by-step trace HTML
    let traceHTML = "";
    tree.nodesList.forEach((node, idx) => {
        const step = idx + 1;
        if (node === tree.root) {
            traceHTML += `<li style="margin-bottom: 8px;"><strong>Paso 1: Inserción de '${node.value}'</strong>: Se establece como nodo raíz.</li>`;
        } else {
            let trace = `<strong>Paso ${step}: Inserción de '${node.value}'</strong>: `;
            let curr = tree.root;
            while (curr) {
                if (curr === node) {
                    trace += `<span style="color: var(--color-secondary); font-weight: bold;">[Ubicado]</span>`;
                    break;
                }
                const comp = compareValues(node.value, curr.value, activeComparisonMode);
                if (comp < 0) {
                    trace += `<code>${node.value}</code> &lt; <code>${curr.value}</code> (Izq) ➔ `;
                    curr = curr.left;
                } else {
                    trace += `<code>${node.value}</code> &ge; <code>${curr.value}</code> (Der) ➔ `;
                    curr = curr.right;
                }
            }
            traceHTML += `<li style="margin-bottom: 8px;">${trace}</li>`;
        }
    });

    let explanationHTML = `
        <h3>Estructura del Árbol</h3>
        <p>El árbol binario de búsqueda (ABB) se ha construido dinámicamente con el criterio: <strong>${getModeReadableName(activeComparisonMode)}</strong>.</p>
        <ul>
            <li><strong>Nodo Raíz:</strong> <span class="node-tag root">${rootVal}</span>. Es el primer elemento ingresado en la secuencia y actúa como el centro de balance original.</li>
            <li><strong>Métricas de Profundidad:</strong> Altura de <strong>${height}</strong>, distribuyéndose en un total de <strong>${levels} niveles jerárquicos</strong>.</li>
            <li><strong>Nodos Hoja:</strong> Se identifican <strong>${leavesList.length} nodos hoja</strong> (terminales): ${leavesList.map(l => `<code>${l}</code>`).join(', ')}.</li>
        </ul>
        
        <h3>Distribución de Ramas</h3>
        <ul>
            <li><strong>Subárbol Izquierdo (menores a la raíz):</strong> ${leftIn.length > 0 ? leftIn.map(x => `<code>${x}</code>`).join(', ') : '<em>Vacío</em>'}.</li>
            <li><strong>Subárbol Derecho (mayores/iguales a la raíz):</strong> ${rightIn.length > 0 ? rightIn.map(x => `<code>${x}</code>`).join(', ') : '<em>Vacío</em>'}.</li>
        </ul>
        <p>${balanceExplanation} La diferencia de altura entre la rama izquierda y la derecha es de ${Math.abs(leftH - rightH)} niveles.</p>

        <h3>Trazado de Inserción (Comparaciones Paso a Paso)</h3>
        <p>Este es el camino que recorre cada nodo desde la raíz comparando sus valores para posicionarse en su celda libre:</p>
        <div style="background: rgba(0,0,0,0.15); padding: 16px; border-radius: 8px; border: 1px solid var(--border-color); font-family: var(--font-sans); font-size: 0.85rem; line-height: 1.6; max-height: 250px; overflow-y: auto; margin-bottom: 16px;">
            <ol style="padding-left: 20px; margin: 0;">
                ${traceHTML}
            </ol>
        </div>

        <h3>Propiedad de Búsqueda</h3>
        <p>Al recorrer el árbol en <strong>Inorden</strong> (Izq - Raíz - Der), los nodos se ordenan automáticamente de forma ascendente: <code>[${inOrder.join(', ')}]</code>, lo que verifica la consistencia e integridad estructural del ABB.</p>
    `;
    
    document.getElementById('res-interpretation').innerHTML = explanationHTML;
    
    // Update Lucide icons loaded dynamically
    lucide.createIcons();
}

// Build and draw selected tree
function loadSelectedTree() {
    let data = [];
    let title = "";
    
    if (currentTreeIndex >= 0) {
        const item = PREDEFINED_TREES[currentTreeIndex];
        data = item.data;
        title = item.title;
        document.getElementById('current-tree-title').textContent = item.title;
        document.getElementById('current-tree-subtitle').textContent = item.subtitle;
    } else {
        data = currentCustomData;
        title = "Árbol Personalizado (Playground)";
        document.getElementById('current-tree-title').textContent = title;
        document.getElementById('current-tree-subtitle').textContent = "Visualización de tu secuencia personalizada";
    }
    
    // Construct BST
    currentBst = new BinarySearchTree(activeComparisonMode);
    data.forEach(x => currentBst.insert(x));
    
    // Configure simulation boundaries
    maxSteps = data.length;
    currentStep = maxSteps;
    
    const slider = document.getElementById('sim-slider');
    slider.max = maxSteps;
    slider.value = currentStep;
    
    // Stop any active simulation playing
    stopSimulation();
    
    // Render and update UI
    renderTreeSVG(currentBst, currentStep);
    displayTreeAnalysis(currentBst, data, title);
}

// Generate the sidebar menu dynamically
function buildSidebarMenu() {
    const list = document.getElementById('tree-list');
    list.innerHTML = '';
    
    PREDEFINED_TREES.forEach((tree, idx) => {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.className = `tree-item-btn ${idx === currentTreeIndex ? 'active' : ''}`;
        
        btn.innerHTML = `
            <span class="tree-badge">${tree.id}</span>
            <div style="overflow:hidden;">
                <span style="display:block;font-weight:600;">${tree.title}</span>
                <span class="tree-preview">${tree.subtitle}</span>
            </div>
        `;
        
        btn.addEventListener('click', () => {
            currentTreeIndex = idx;
            document.querySelectorAll('.tree-item-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            loadSelectedTree();
        });
        
        li.appendChild(btn);
        list.appendChild(li);
    });
}

// Toast notification helper
function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-message').textContent = message;
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 2500);
}

// Initialize application events
document.addEventListener('DOMContentLoaded', () => {
    // Build initial menu & draw
    buildSidebarMenu();
    loadSelectedTree();
    
    // Comparison Mode Change
    document.getElementById('comparison-mode').addEventListener('change', (e) => {
        activeComparisonMode = e.target.value;
        loadSelectedTree();
        showToast(`Criterio cambiado a: ${getModeReadableName(activeComparisonMode)}`);
    });
    
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(btn.getAttribute('data-tab')).classList.add('active');
        });
    });
    
    // Zoom control buttons
    document.getElementById('btn-zoom-in').addEventListener('click', () => {
        zoomState.zoom = Math.min(3.5, zoomState.zoom + 0.15);
        updateZoomTransform();
    });
    
    document.getElementById('btn-zoom-out').addEventListener('click', () => {
        zoomState.zoom = Math.max(0.3, zoomState.zoom - 0.15);
        updateZoomTransform();
    });
    
    document.getElementById('btn-reset-view').addEventListener('click', () => {
        loadSelectedTree(); // Recalculates auto-fit
    });
    
    // Copy all homework answers
    document.getElementById('btn-copy-all').addEventListener('click', () => {
        let data = [];
        let title = "";
        if (currentTreeIndex >= 0) {
            data = PREDEFINED_TREES[currentTreeIndex].data;
            title = PREDEFINED_TREES[currentTreeIndex].title;
        } else {
            data = currentCustomData;
            title = "Árbol Personalizado (Playground)";
        }
        
        const bst = new BinarySearchTree(activeComparisonMode);
        data.forEach(x => bst.insert(x));
        
        const markdown = generateAcademicReportMarkdown(bst, data, title);
        navigator.clipboard.writeText(markdown).then(() => {
            showToast("Reporte completo copiado en formato Markdown");
        });
    });
    
    // Copy small traversals
    document.querySelectorAll('.btn-copy-small').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const codeText = document.getElementById(targetId).textContent;
            navigator.clipboard.writeText(codeText).then(() => {
                showToast("Recorrido copiado al portapapeles");
            });
        });
    });
    
    // Playground Build Custom Tree
    document.getElementById('btn-build-custom').addEventListener('click', () => {
        const inputVal = document.getElementById('playground-input').value;
        const elements = inputVal.split(',')
            .map(x => x.trim())
            .filter(x => x !== "")
            .map(x => parseElement(x));
            
        if (elements.length === 0) {
            showToast("Por favor, ingresa elementos válidos");
            return;
        }
        
        currentTreeIndex = -1;
        currentCustomData = elements;
        
        // Remove active state from sidebar
        document.querySelectorAll('.tree-item-btn').forEach(b => b.classList.remove('active'));
        
        loadSelectedTree();
        showToast("Árbol personalizado construido con éxito");
    });
    
    // Download SVG button
    document.getElementById('btn-download-svg').addEventListener('click', () => {
        const svgElement = document.getElementById('tree-svg');
        const serializer = new XMLSerializer();
        let source = serializer.serializeToString(svgElement);
        
        // Add namespaces if missing
        if (!source.match(/^<svg[^>]+xmlns="http:\/\/www\.w3\.org\/2000\/svg"/)) {
            source = source.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
        }
        if (!source.match(/^<svg[^>]+xmlns:xlink="http:\/\/www\.w3\.org\/1999\/xlink"/)) {
            source = source.replace(/^<svg/, '<svg xmlns:xlink="http://www.w3.org/1999/xlink"');
        }
        
        // Add CSS styles inline into the SVG for complete rendering outside the browser
        const svgStyle = `
            <style>
                .svg-edge { stroke: #64748b; stroke-width: 2px; stroke-dasharray: 4 4; opacity: 0.4; }
                .svg-edge.active { stroke: #8e5cf6; stroke-width: 3px; stroke-dasharray: 0; opacity: 0.9; }
                .svg-node-circle { stroke-width: 2px; }
                .svg-node-circle.root { fill: #f43f5e; stroke: #b91c1c; }
                .svg-node-circle.leaf { fill: #06b6d4; stroke: #0891b2; }
                .svg-node-circle.internal { fill: #a855f7; stroke: #6366f1; }
                .svg-node-text { fill: #ffffff; font-family: sans-serif; font-weight: 700; font-size: 13px; text-anchor: middle; }
            </style>
        `;
        source = source.replace(/<defs>/, `<defs>${svgStyle}`);
        
        const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(source);
        const downloadLink = document.createElement("a");
        downloadLink.href = url;
        
        let filename = "arbol_binario.svg";
        if (currentTreeIndex >= 0) {
            filename = `arbol_${currentTreeIndex + 1}_${PREDEFINED_TREES[currentTreeIndex].title.split(':')[1].trim().toLowerCase().replace(/\s+/g, '_')}.svg`;
        } else {
            filename = "arbol_personalizado.svg";
        }
        
        downloadLink.download = filename;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        showToast("Archivo SVG descargado");
    });

    // Download PNG button
    document.getElementById('btn-download-png').addEventListener('click', () => {
        const svgElement = document.getElementById('tree-svg');
        const serializer = new XMLSerializer();
        let source = serializer.serializeToString(svgElement);
        
        // Add namespaces if missing
        if (!source.match(/^<svg[^>]+xmlns="http:\/\/www\.w3\.org\/2000\/svg"/)) {
            source = source.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
        }
        if (!source.match(/^<svg[^>]+xmlns:xlink="http:\/\/www\.w3\.org\/1999\/xlink"/)) {
            source = source.replace(/^<svg/, '<svg xmlns:xlink="http://www.w3.org/1999/xlink"');
        }
        
        // Add CSS styles inline into the SVG
        const svgStyle = `
            <style>
                .svg-edge { stroke: #64748b; stroke-width: 2px; stroke-dasharray: 4 4; opacity: 0.4; }
                .svg-edge.active { stroke: #8e5cf6; stroke-width: 3px; stroke-dasharray: 0; opacity: 0.9; }
                .svg-node-circle { stroke-width: 2px; }
                .svg-node-circle.root { fill: #f43f5e; stroke: #b91c1c; }
                .svg-node-circle.leaf { fill: #06b6d4; stroke: #0891b2; }
                .svg-node-circle.internal { fill: #a855f7; stroke: #6366f1; }
                .svg-node-text { fill: #ffffff; font-family: sans-serif; font-weight: 700; font-size: 13px; text-anchor: middle; }
            </style>
        `;
        source = source.replace(/<defs>/, `<defs>${svgStyle}`);
        
        // Create SVG blob URL
        const svgBlob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
        const blobURL = URL.createObjectURL(svgBlob);
        
        const img = new Image();
        const svgRect = svgElement.getBoundingClientRect();
        const width = svgRect.width || 1000;
        const height = svgRect.height || 600;
        
        img.onload = function() {
            const canvas = document.createElement('canvas');
            const scale = 2; // high definition scale
            canvas.width = width * scale;
            canvas.height = height * scale;
            
            const ctx = canvas.getContext('2d');
            const isLightTheme = document.body.getAttribute('data-theme') === 'light';
            ctx.fillStyle = isLightTheme ? '#ffffff' : '#0a0a12';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            ctx.scale(scale, scale);
            ctx.drawImage(img, 0, 0, width, height);
            
            canvas.toBlob(function(blob) {
                const pngURL = URL.createObjectURL(blob);
                const downloadLink = document.createElement("a");
                downloadLink.href = pngURL;
                
                let filename = "arbol_binario.png";
                if (currentTreeIndex >= 0) {
                    filename = `arbol_${currentTreeIndex + 1}_${PREDEFINED_TREES[currentTreeIndex].title.split(':')[1].trim().toLowerCase().replace(/\s+/g, '_')}.png`;
                } else {
                    filename = "arbol_personalizado.png";
                }
                
                downloadLink.download = filename;
                document.body.appendChild(downloadLink);
                downloadLink.click();
                document.body.removeChild(downloadLink);
                URL.revokeObjectURL(pngURL);
                showToast("Imagen PNG descargada con éxito");
            }, 'image/png');
            
            URL.revokeObjectURL(blobURL);
        };
        
        img.src = blobURL;
    });
    
    // Light/Dark Theme Switcher
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme');
        if (currentTheme === 'light') {
            document.body.removeAttribute('data-theme');
            themeToggle.innerHTML = '<i data-lucide="sun"></i>';
            showToast("Modo oscuro activado");
        } else {
            document.body.setAttribute('data-theme', 'light');
            themeToggle.innerHTML = '<i data-lucide="moon"></i>';
            showToast("Modo claro activado");
        }
        lucide.createIcons();
    });
    
    // Simulation controls event listeners
    document.getElementById('sim-slider').addEventListener('input', (e) => {
        stopSimulation();
        currentStep = parseInt(e.target.value);
        renderTreeSVG(currentBst, currentStep);
    });
    
    document.getElementById('btn-sim-prev').addEventListener('click', () => {
        stopSimulation();
        if (currentStep > 0) {
            currentStep--;
            renderTreeSVG(currentBst, currentStep);
        }
    });
    
    document.getElementById('btn-sim-next').addEventListener('click', () => {
        stopSimulation();
        if (currentStep < maxSteps) {
            currentStep++;
            renderTreeSVG(currentBst, currentStep);
        }
    });
    
    document.getElementById('btn-sim-reset').addEventListener('click', () => {
        stopSimulation();
        currentStep = 0;
        renderTreeSVG(currentBst, currentStep);
    });
    
    document.getElementById('btn-sim-play').addEventListener('click', () => {
        if (isPlaying) {
            stopSimulation();
        } else {
            isPlaying = true;
            document.getElementById('btn-sim-play').innerHTML = '<i data-lucide="pause"></i>';
            lucide.createIcons();
            
            if (currentStep >= maxSteps) {
                currentStep = 0;
                renderTreeSVG(currentBst, currentStep);
            }
            
            playInterval = setInterval(() => {
                if (currentStep < maxSteps) {
                    currentStep++;
                    renderTreeSVG(currentBst, currentStep);
                } else {
                    stopSimulation();
                }
            }, 1200);
        }
    });
});

// Helper globally accessible to stop simulation playing
function stopSimulation() {
    isPlaying = false;
    const playBtn = document.getElementById('btn-sim-play');
    if (playBtn) playBtn.innerHTML = '<i data-lucide="play"></i>';
    if (playInterval) {
        clearInterval(playInterval);
        playInterval = null;
    }
    lucide.createIcons();
}
