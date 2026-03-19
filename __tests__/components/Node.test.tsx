import { render, screen, fireEvent } from "@testing-library/react";
import Node from "@/app/components/Node";
import { Form, GraphNode } from "@/app/types/graph";

const mockForm: Form = {
  id: "form_1",
  name: "Test Form",
  description: "test",
  is_reusable: false,
  field_schema: {
    type: "object",
    properties: {
      name: { avantos_type: "short-text", type: "string", title: "Name" },
      email: { avantos_type: "short-text", type: "string", title: "Email" },
    },
    required: ["name"],
  },
  ui_schema: { type: "VerticalLayout", elements: [] },
  dynamic_field_config: {},
};

const mockNode: GraphNode = {
  id: "node_a",
  type: "form",
  position: { x: 0, y: 0 },
  data: {
    id: "data_a",
    component_key: "node_a",
    component_type: "form",
    component_id: "form_1",
    name: "Form A",
    prerequisites: [],
    permitted_roles: [],
    input_mapping: {},
    sla_duration: { number: 0, unit: "minutes" },
    approval_required: false,
    approval_roles: [],
  },
};

describe("Node", () => {
  it("renders the node name", () => {
    render(
      <Node node={mockNode} forms={[mockForm]} addFieldHandler={jest.fn()} />
    );
    expect(screen.getByText("Form A")).toBeInTheDocument();
  });

  it("does not show fields before toggle", () => {
    render(
      <Node node={mockNode} forms={[mockForm]} addFieldHandler={jest.fn()} />
    );
    expect(screen.queryByText("name")).not.toBeInTheDocument();
    expect(screen.queryByText("email")).not.toBeInTheDocument();
  });

  it("shows fields after clicking the toggle arrow", () => {
    render(
      <Node node={mockNode} forms={[mockForm]} addFieldHandler={jest.fn()} />
    );
    fireEvent.click(document.querySelector("svg")!);
    expect(screen.getByText("name")).toBeInTheDocument();
    expect(screen.getByText("email")).toBeInTheDocument();
  });

  it("hides fields again when toggle is clicked twice", () => {
    render(
      <Node node={mockNode} forms={[mockForm]} addFieldHandler={jest.fn()} />
    );
    const arrowWrapper = document.querySelector("svg")!;
    fireEvent.click(arrowWrapper);
    fireEvent.click(arrowWrapper);
    expect(screen.queryByText("name")).not.toBeInTheDocument();
  });

  it("calls addFieldHandler with the correct field and node when a field is clicked", () => {
    const addFieldHandler = jest.fn();
    render(
      <Node
        node={mockNode}
        forms={[mockForm]}
        addFieldHandler={addFieldHandler}
      />
    );
    fireEvent.click(document.querySelector("svg")!);
    fireEvent.click(screen.getByText("name"));
    expect(addFieldHandler).toHaveBeenCalledWith("name", mockNode);
  });

  it("shows 'No fields for this form' when the form has no fields", () => {
    const emptyForm: Form = {
      ...mockForm,
      id: "form_empty",
      field_schema: { type: "object", properties: {} },
    };
    const nodeWithEmptyForm: GraphNode = {
      ...mockNode,
      data: { ...mockNode.data, component_id: "form_empty" },
    };
    render(
      <Node
        node={nodeWithEmptyForm}
        forms={[emptyForm]}
        addFieldHandler={jest.fn()}
      />
    );
    expect(screen.getByText("No fields for this form")).toBeInTheDocument();
  });
});
