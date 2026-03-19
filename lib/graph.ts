import { Form, GraphNode } from "@/app/types/graph";

/**
 * Finds the Form definition associated with a given node.
 */
export function getFormForNode(
  node: GraphNode,
  forms: Form[]
): Form | undefined {
  return forms.find((f) => f.id === node.data.component_id);
}

/**
 * Returns the field names from a node's associated form.
 */
export function getNodeFields(node: GraphNode, forms: Form[]): string[] {
  const form = getFormForNode(node, forms);
  if (!form) return [];
  return Object.keys(form.field_schema.properties);
}

/**
 * Returns the GraphNode objects that are prerequisites for the given node.
 */
export function getPrerequisiteNodes(
  node: GraphNode,
  nodes: GraphNode[]
): GraphNode[] {
  return nodes.filter((n) => node.data.prerequisites.includes(n.id));
}

/**
 * Returns all nodes that depend on the given nodeId (direct dependents).
 */
export function getDependentNodes(
  nodeId: string,
  nodes: GraphNode[]
): GraphNode[] {
  return nodes.filter((n) => n.data.prerequisites.includes(nodeId));
}

/**
 * Returns nodes sorted in topological order (prerequisites before dependents).
 * Nodes with no prerequisites come first.
 */
export function getTopologicalOrder(nodes: GraphNode[]): GraphNode[] {
  const visited = new Set<string>();
  const result: GraphNode[] = [];
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  const visit = (node: GraphNode) => {
    if (visited.has(node.id)) return;
    visited.add(node.id);
    for (const prereqId of node.data.prerequisites) {
      const prereqNode = nodeMap.get(prereqId);
      if (prereqNode) visit(prereqNode);
    }
    result.push(node);
  };

  for (const node of nodes) {
    visit(node);
  }

  return result;
}
