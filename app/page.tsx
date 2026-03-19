"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import { Form, GraphNode, InputMappingEntry } from "@/app/types/graph";
import Nodes from "./components/Nodes";
import PrefillEditor from "./components/PrefillEditor";

export default function Home() {
  const [nodes, setNodes] = useState<GraphNode[]>([]);
  const [forms, setForms] = useState<Form[]>([]);
  const [inputMapping, setInputMapping] = useState<InputMappingEntry[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await axios(
      "http://localhost:3000/api/v1/123/actions/blueprints/bp_456/graph"
    );
    const data = res.data;
    setNodes(data.nodes);
    setForms(data.forms);
  };

  const addFieldHandler = (field: string, node: GraphNode) => {
    const alreadyAdded = inputMapping.some(
      (input) =>
        input.sourceForm === node.data.name && input.sourceField === field
    );
    if (alreadyAdded) return;

    setInputMapping((prev) => [
      ...prev,
      {
        sourceForm: node.data.name,
        sourceField: field,
        id: prev.length + 1,
      },
    ]);
  };

  const removeFieldHandler = (id: number) => {
    setInputMapping((prev) => prev.filter((input) => input.id !== id));
  };

  return (
    <div className="flex min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <Nodes nodes={nodes} forms={forms} addFieldHandler={addFieldHandler} />
      <PrefillEditor
        inputMapping={inputMapping}
        removeFieldHandler={removeFieldHandler}
      />
    </div>
  );
}
