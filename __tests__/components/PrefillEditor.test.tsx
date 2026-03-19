import { render, screen, fireEvent } from "@testing-library/react";
import PrefillEditor from "@/app/components/PrefillEditor";
import { InputMappingEntry } from "@/app/types/graph";

const mockEntries: InputMappingEntry[] = [
  { id: 1, sourceForm: "Form A", sourceField: "name" },
  { id: 2, sourceForm: "Form B", sourceField: "email" },
];

describe("PrefillEditor", () => {
  it("renders nothing when inputMapping is empty", () => {
    const { container } = render(
      <PrefillEditor inputMapping={[]} removeFieldHandler={jest.fn()} />
    );
    expect(container.firstChild).toBeEmptyDOMElement();
  });

  it("renders each mapping entry", () => {
    render(
      <PrefillEditor
        inputMapping={mockEntries}
        removeFieldHandler={jest.fn()}
      />
    );
    expect(screen.getByText("Form A.")).toBeInTheDocument();
    expect(screen.getByText("name")).toBeInTheDocument();
    expect(screen.getByText("Form B.")).toBeInTheDocument();
    expect(screen.getByText("email")).toBeInTheDocument();
  });

  it("calls removeFieldHandler with the correct id when close icon is clicked", () => {
    const removeFieldHandler = jest.fn();
    render(
      <PrefillEditor
        inputMapping={mockEntries}
        removeFieldHandler={removeFieldHandler}
      />
    );
    const closeIcons = document.querySelectorAll("svg");
    fireEvent.click(closeIcons[0]);
    expect(removeFieldHandler).toHaveBeenCalledWith(1);
  });

  it("calls removeFieldHandler with the correct id for the second entry", () => {
    const removeFieldHandler = jest.fn();
    render(
      <PrefillEditor
        inputMapping={mockEntries}
        removeFieldHandler={removeFieldHandler}
      />
    );
    const closeIcons = document.querySelectorAll("svg");
    fireEvent.click(closeIcons[1]);
    expect(removeFieldHandler).toHaveBeenCalledWith(2);
  });
});
