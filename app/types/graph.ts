export interface Position {
  x: number;
  y: number;
}

export interface SlaDuration {
  number: number;
  unit: string;
}

export interface NodeData {
  id: string;
  component_key: string;
  component_type: string;
  component_id: string;
  name: string;
  prerequisites: string[];
  permitted_roles: string[];
  input_mapping: Record<string, unknown>;
  sla_duration: SlaDuration;
  approval_required: boolean;
  approval_roles: string[];
}

export interface GraphNode {
  id: string;
  type: string;
  position: Position;
  data: NodeData;
}

export interface Edge {
  source: string;
  target: string;
}

export interface FieldSchemaProperty {
  avantos_type: string;
  title?: string;
  type: string;
  format?: string;
  items?: {
    enum?: string[];
    type: string;
  };
  uniqueItems?: boolean;
  enum?: unknown[] | null;
}

export interface FieldSchema {
  type: string;
  properties: Record<string, FieldSchemaProperty>;
  required?: string[];
}

export interface UiSchemaElement {
  type: string;
  scope: string;
  label: string;
  options?: Record<string, unknown>;
}

export interface UiSchema {
  type: string;
  elements: UiSchemaElement[];
}

export interface PayloadField {
  type: string;
  value: string;
}

export interface DynamicFieldConfig {
  selector_field: string;
  payload_fields: Record<string, PayloadField>;
  endpoint_id: string;
}

export interface Form {
  id: string;
  name: string;
  description: string;
  is_reusable: boolean;
  field_schema: FieldSchema;
  ui_schema: UiSchema;
  dynamic_field_config: Record<string, DynamicFieldConfig>;
}

export interface Graph {
  $schema: string;
  id: string;
  tenant_id: string;
  name: string;
  description: string;
  category: string;
  nodes: GraphNode[];
  edges: Edge[];
  forms: Form[];
  branches: unknown[];
  triggers: unknown[];
}

export interface InputMappingEntry {
  id: number;
  sourceForm: string;
  sourceField: string;
}
