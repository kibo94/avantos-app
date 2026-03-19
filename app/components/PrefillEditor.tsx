import React from "react";
import { IoMdCloseCircle } from "react-icons/io";
import { InputMappingEntry } from "@/app/types/graph";

interface PrefillEditorProps {
  inputMapping: InputMappingEntry[];
  removeFieldHandler: (id: number) => void;
}

const PrefillEditor = ({ inputMapping, removeFieldHandler }: PrefillEditorProps) => {
  return (
    <div>
      {inputMapping.map(({ id, sourceForm, sourceField }) => (
        <div key={id} className="flex flex-row gap-5 border mb-2">
          <div className="flex gap-1">
            <h3>{sourceForm}.</h3>
            <h4>{sourceField}</h4>
          </div>
          <IoMdCloseCircle onClick={() => removeFieldHandler(id)} />
        </div>
      ))}
    </div>
  );
};

export default PrefillEditor;
