import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { Form, GraphNode } from "@/app/types/graph";
import { getNodeFields } from "@/lib/graph";

interface NodeProps {
  node: GraphNode;
  forms: Form[];
  addFieldHandler: (field: string, node: GraphNode) => void;
}

const Node = ({ node, forms, addFieldHandler }: NodeProps) => {
  const fields = getNodeFields(node, forms);
  const [isOpen, setIsOpen] = useState(false);

  const toggleForm = () => setIsOpen((prev) => !prev);

  return (
    <div>
      <div className="flex flex-row gap-[10px]">
        <h1>{node.data.name}</h1>
        <IoIosArrowDown size={30} onClick={toggleForm} />
      </div>
      {fields.length > 0 ? (
        isOpen &&
        fields.map((field) => (
          <p key={field} onClick={() => addFieldHandler(field, node)}>
            {field}
          </p>
        ))
      ) : (
        <h2>No fields for this form</h2>
      )}
    </div>
  );
};

export default Node;
