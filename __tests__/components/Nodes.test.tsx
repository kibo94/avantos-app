import { render, screen } from "@testing-library/react";
import Nodes from "@/app/components/Nodes";
import { Form, GraphNode } from "@/app/types/graph";

const makeNode = (id: string, name: string): GraphNode => ({
  id,
  type: "form",
  position: { x: 0, y: 0 },
  data: {
    id: `data_${id}`,
    component_key: id,
    component_type: "form",
    component_id: "form_1",
    name,
    prerequisites: [],
    permitted_roles: [],
    input_mapping: {},
    sla_duration: { number: 0, unit: "minutes" },
    approval_required: false,
    approval_roles: [],
  },
});

const mockForm: Form = {
  id: "form_1",
  name: "Test Form",
  description: "test",
  is_reusable: false,
  field_schema: {
    type: "object",
    properties: {
      name: { avantos_type: "short-text", type: "string" },
    },
  },
  ui_schema: { type: "VerticalLayout", elements: [] },
  dynamic_field_config: {},
};

describe("Nodes", () => {
  it("renders 'No data' when nodes array is empty", () => {
    render(<Nodes nodes={[]} forms={[mockForm]} addFieldHandler={jest.fn()} />);
    expect(screen.getByText("No data")).toBeInTheDocument();
  });

  it("renders a node for each item in nodes", () => {
    const nodes = [makeNode("a", "Form A"), makeNode("b", "Form B")];
    render(
      <Nodes nodes={nodes} forms={[mockForm]} addFieldHandler={jest.fn()} />
    );
    expect(screen.getByText("Form A")).toBeInTheDocument();
    expect(screen.getByText("Form B")).toBeInTheDocument();
  });

  it("renders the correct number of nodes", () => {
    const nodes = [
      makeNode("a", "Form A"),
      makeNode("b", "Form B"),
      makeNode("c", "Form C"),
    ];
    render(
      <Nodes nodes={nodes} forms={[mockForm]} addFieldHandler={jest.fn()} />
    );
    expect(screen.getAllByText(/Form [ABC]/)).toHaveLength(3);
  });
});
