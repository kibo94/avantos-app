import {
  getFormForNode,
  getNodeFields,
  getPrerequisiteNodes,
  getDependentNodes,
  getTopologicalOrder,
} from "@/lib/graph";
import { Form, GraphNode } from "@/app/types/graph";

const makeNode = (
  id: string,
  componentId: string,
  prerequisites: string[] = []
): GraphNode => ({
  id,
  type: "form",
  position: { x: 0, y: 0 },
  data: {
    id: `data_${id}`,
    component_key: id,
    component_type: "form",
    component_id: componentId,
    name: `Node ${id}`,
    prerequisites,
    permitted_roles: [],
    input_mapping: {},
    sla_duration: { number: 0, unit: "minutes" },
    approval_required: false,
    approval_roles: [],
  },
});

const makeForm = (id: string, fields: string[]): Form => ({
  id,
  name: `Form ${id}`,
  description: "test",
  is_reusable: false,
  field_schema: {
    type: "object",
    properties: Object.fromEntries(
      fields.map((f) => [f, { avantos_type: "short-text", type: "string" }])
    ),
    required: [],
  },
  ui_schema: { type: "VerticalLayout", elements: [] },
  dynamic_field_config: {},
});

describe("getFormForNode", () => {
  it("returns the matching form for a node", () => {
    const form = makeForm("form_1", ["name", "email"]);
    const node = makeNode("node_a", "form_1");
    expect(getFormForNode(node, [form])).toBe(form);
  });

  it("returns undefined when no form matches", () => {
    const form = makeForm("form_1", ["name"]);
    const node = makeNode("node_a", "form_2");
    expect(getFormForNode(node, [form])).toBeUndefined();
  });

  it("returns undefined when forms array is empty", () => {
    const node = makeNode("node_a", "form_1");
    expect(getFormForNode(node, [])).toBeUndefined();
  });
});

describe("getNodeFields", () => {
  it("returns field names from the node's form", () => {
    const form = makeForm("form_1", ["name", "email", "id"]);
    const node = makeNode("node_a", "form_1");
    expect(getNodeFields(node, [form])).toEqual(["name", "email", "id"]);
  });

  it("returns empty array when form is not found", () => {
    const node = makeNode("node_a", "form_missing");
    expect(getNodeFields(node, [])).toEqual([]);
  });

  it("returns empty array when form has no properties", () => {
    const form: Form = {
      ...makeForm("form_1", []),
      field_schema: { type: "object", properties: {} },
    };
    const node = makeNode("node_a", "form_1");
    expect(getNodeFields(node, [form])).toEqual([]);
  });
});

describe("getPrerequisiteNodes", () => {
  it("returns nodes that are prerequisites", () => {
    const nodeA = makeNode("a", "form_1");
    const nodeB = makeNode("b", "form_1", ["a"]);
    expect(getPrerequisiteNodes(nodeB, [nodeA, nodeB])).toEqual([nodeA]);
  });

  it("returns empty array when node has no prerequisites", () => {
    const nodeA = makeNode("a", "form_1");
    expect(getPrerequisiteNodes(nodeA, [nodeA])).toEqual([]);
  });

  it("returns multiple prerequisite nodes", () => {
    const nodeA = makeNode("a", "form_1");
    const nodeB = makeNode("b", "form_1");
    const nodeC = makeNode("c", "form_1", ["a", "b"]);
    const result = getPrerequisiteNodes(nodeC, [nodeA, nodeB, nodeC]);
    expect(result).toEqual([nodeA, nodeB]);
  });
});

describe("getDependentNodes", () => {
  it("returns nodes that depend on the given nodeId", () => {
    const nodeA = makeNode("a", "form_1");
    const nodeB = makeNode("b", "form_1", ["a"]);
    const nodeC = makeNode("c", "form_1", ["a"]);
    expect(getDependentNodes("a", [nodeA, nodeB, nodeC])).toEqual([
      nodeB,
      nodeC,
    ]);
  });

  it("returns empty array when no dependents exist", () => {
    const nodeA = makeNode("a", "form_1");
    expect(getDependentNodes("a", [nodeA])).toEqual([]);
  });
});

describe("getTopologicalOrder", () => {
  it("returns a single node unchanged", () => {
    const nodeA = makeNode("a", "form_1");
    expect(getTopologicalOrder([nodeA])).toEqual([nodeA]);
  });

  it("places prerequisite nodes before dependents", () => {
    const nodeA = makeNode("a", "form_1");
    const nodeB = makeNode("b", "form_1", ["a"]);
    const result = getTopologicalOrder([nodeB, nodeA]);
    expect(result.indexOf(nodeA)).toBeLessThan(result.indexOf(nodeB));
  });

  it("handles a chain A -> B -> C", () => {
    const nodeA = makeNode("a", "form_1");
    const nodeB = makeNode("b", "form_1", ["a"]);
    const nodeC = makeNode("c", "form_1", ["b"]);
    const result = getTopologicalOrder([nodeC, nodeB, nodeA]);
    expect(result.indexOf(nodeA)).toBeLessThan(result.indexOf(nodeB));
    expect(result.indexOf(nodeB)).toBeLessThan(result.indexOf(nodeC));
  });

  it("includes all nodes", () => {
    const nodeA = makeNode("a", "form_1");
    const nodeB = makeNode("b", "form_1", ["a"]);
    const nodeC = makeNode("c", "form_1");
    const result = getTopologicalOrder([nodeA, nodeB, nodeC]);
    expect(result).toHaveLength(3);
  });
});
