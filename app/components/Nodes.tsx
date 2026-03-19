import { Form, GraphNode } from "@/app/types/graph";
import Node from "./Node";

interface NodesProps {
  nodes: GraphNode[];
  forms: Form[];
  addFieldHandler: (field: string, node: GraphNode) => void;
}

const Nodes = ({ nodes, forms, addFieldHandler }: NodesProps) => {
  return (
    <div className="border p-2 rounded w-[300px]">
      {nodes.length > 0 ? (
        nodes.map((node) => (
          <Node
            key={node.id}
            node={node}
            forms={forms}
            addFieldHandler={addFieldHandler}
          />
        ))
      ) : (
        <h1>No data</h1>
      )}
    </div>
  );
};

export default Nodes;
