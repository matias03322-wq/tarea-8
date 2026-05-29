import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/**
 * Solución e Implementación en Java (Ecosistema Oracle) para la Tarea N° 08.
 * Diseñado bajo principios de Estructuras de Datos aplicados a Machine Learning.
 * 
 * Esta clase implementa un Árbol Binario de Búsqueda (ABB) capaz de manejar tipos
 * mixtos (números y letras) bajo la regla de negocio: Números < Letras.
 */
public class BinarySearchTreeApp {

    // Nodo Genérico del Árbol
    public static class BSTNode {
        public Object value;
        public BSTNode left;
        public BSTNode right;

        public BSTNode(Object value) {
            this.value = value;
            this.left = null;
            this.right = null;
        }

        @Override
        public String toString() {
            return value.toString();
        }
    }

    // Comparador Avanzado para Tipos Mixtos (Criterio Académico / Oracle Java SE)
    public static class MixedTypeComparator implements Comparator<Object> {
        @Override
        public int compare(Object o1, Object o2) {
            if (o1 == null && o2 == null) return 0;
            if (o1 == null) return -1;
            if (o2 == null) return 1;

            boolean isNum1 = isNumeric(o1);
            boolean isNum2 = isNumeric(o2);

            // Regla 1: Ambos son numéricos (comparación numérica exacta)
            if (isNum1 && isNum2) {
                double n1 = getDoubleValue(o1);
                double n2 = getDoubleValue(o2);
                return Double.compare(n1, n2);
            }

            // Regla 2: Número vs Letra (Números son siempre menores)
            if (isNum1 && !isNum2) {
                return -1;
            }
            if (!isNum1 && isNum2) {
                return 1;
            }

            // Regla 3: Ambos son cadenas/letras (comparación alfabética insensible a mayúsculas/minúsculas)
            String s1 = o1.toString().trim();
            String s2 = o2.toString().trim();
            return s1.compareToIgnoreCase(s2);
        }

        private boolean isNumeric(Object obj) {
            if (obj instanceof Number) return true;
            try {
                String str = obj.toString().trim();
                if (str.isEmpty()) return false;
                Double.parseDouble(str);
                return true;
            } catch (NumberFormatException e) {
                return false;
            }
        }

        private double getDoubleValue(Object obj) {
            if (obj instanceof Number) {
                return ((Number) obj).doubleValue();
            }
            return Double.parseDouble(obj.toString().trim());
        }
    }

    // Estructura del Árbol Binario de Búsqueda
    public static class BinarySearchTree {
        public BSTNode root;
        private final Comparator<Object> comparator;

        public BinarySearchTree(Comparator<Object> comparator) {
            this.root = null;
            this.comparator = comparator;
        }

        public void insert(Object val) {
            root = insertRec(root, val);
        }

        private BSTNode insertRec(BSTNode root, Object val) {
            if (root == null) {
                return new BSTNode(val);
            }

            int comp = comparator.compare(val, root.value);
            if (comp < 0) {
                root.left = insertRec(root.left, val);
            } else {
                root.right = insertRec(root.right, val);
            }
            return root;
        }

        // Recorrido Preorden (Raíz, Izq, Der)
        public List<Object> getPreOrder() {
            List<Object> result = new ArrayList<>();
            preOrderRec(root, result);
            return result;
        }

        private void preOrderRec(BSTNode node, List<Object> res) {
            if (node != null) {
                res.add(node.value);
                preOrderRec(node.left, res);
                preOrderRec(node.right, res);
            }
        }

        // Recorrido Inorden (Izq, Raíz, Der)
        public List<Object> getInOrder() {
            List<Object> result = new ArrayList<>();
            inOrderRec(root, result);
            return result;
        }

        private void inOrderRec(BSTNode node, List<Object> res) {
            if (node != null) {
                inOrderRec(node.left, res);
                res.add(node.value);
                inOrderRec(node.right, res);
            }
        }

        // Recorrido Postorden (Izq, Der, Raíz)
        public List<Object> getPostOrder() {
            List<Object> result = new ArrayList<>();
            postOrderRec(root, result);
            return result;
        }

        private void postOrderRec(BSTNode node, List<Object> res) {
            if (node != null) {
                postOrderRec(node.left, res);
                postOrderRec(node.right, res);
                res.add(node.value);
            }
        }

        // Calcular la Altura (basada en bordes)
        public int getHeight() {
            return calculateHeight(root);
        }

        private int calculateHeight(BSTNode node) {
            if (node == null) return -1;
            return 1 + Math.max(calculateHeight(node.left), calculateHeight(node.right));
        }

        // Obtener Hojas
        public List<Object> getLeaves() {
            List<Object> leaves = new ArrayList<>();
            findLeaves(root, leaves);
            return leaves;
        }

        private void findLeaves(BSTNode node, List<Object> leaves) {
            if (node == null) return;
            if (node.left == null && node.right == null) {
                leaves.add(node.value);
                return;
            }
            findLeaves(node.left, leaves);
            findLeaves(node.right, leaves);
        }

        // Representación en árbol de texto jerárquico
        public String renderAsciiTree(BSTNode node, String prefix, Boolean isLeft) {
            if (node == null) return "";
            
            StringBuilder sb = new StringBuilder();
            if (isLeft == null) {
                sb.append("[Raíz] ").append(node.value).append("\n");
            } else {
                sb.append(prefix).append(isLeft ? "├── (Izq) " : "└── (Der) ").append(node.value).append("\n");
            }
            
            String childPrefix = prefix + (isLeft == null ? "" : (isLeft ? "│   " : "    "));
            
            if (node.left != null || node.right != null) {
                if (node.left != null) {
                    sb.append(renderAsciiTree(node.left, childPrefix, true));
                } else {
                    sb.append(childPrefix).append("├── (Izq) [Vacío]\n");
                }
                
                if (node.right != null) {
                    sb.append(renderAsciiTree(node.right, childPrefix, false));
                } else {
                    sb.append(childPrefix).append("└── (Der) [Vacío]\n");
                }
            }
            return sb.toString();
        }
    }

    public static void main(String[] args) {
        System.out.println("=========================================================");
        System.out.println("   RESOLUCIÓN DE ÁRBOLES BINARIOS DE BÚSQUEDA - JAVA SE  ");
        System.out.println("=========================================================\n");

        Comparator<Object> comparator = new MixedTypeComparator();

        // 10 Casos de la Tarea N° 08
        Object[][] testCases = {
            {"Programación", "Java", "Python", "IA", "Base de Datos", "Redes", "Algoritmos"},
            {"IA", "ML", "DL", "Visión Artificial", "OCR", "Chatbot"},
            {"Manzana", "pera", "uva", "naranja", "fresa", "Kiwi", "Mango"},
            {10, 5, 20, 3, 7, 15, 25},
            {40, 18, 60, 12, 30, 50, 70, 25},
            {90, 50, 120, 30, 70, 100, 150, 60},
            {25, 10, 40, 5, 15, 35, 50, 1, 8, 12},
            {70, "b", 25, "X", 15, "a", 90},
            {"M", 100, "f", 80, "t", 120, "H"},
            {"P", 40, "d", 20, "y", 60, 1, 10}
        };

        for (int i = 0; i < testCases.length; i++) {
            System.out.println("---------------------------------------------------------");
            System.out.println("EJERCICIO N° " + (i + 1));
            System.out.println("---------------------------------------------------------");
            
            BinarySearchTree bst = new BinarySearchTree(comparator);
            for (Object val : testCases[i]) {
                bst.insert(val);
            }
            
            System.out.println("Nodo Raíz: " + bst.root.value);
            System.out.println("Altura: " + bst.getHeight() + " (Niveles: " + (bst.getHeight() + 1) + ")");
            System.out.println("Hojas: " + bst.getLeaves());
            System.out.println("Preorden: " + bst.getPreOrder());
            System.out.println("Inorden: " + bst.getInOrder());
            System.out.println("Postorden: " + bst.getPostOrder());
            System.out.println("\nEstructura del Árbol:");
            System.out.print(bst.renderAsciiTree(bst.root, "", null));
            System.out.println();
        }
    }
}
