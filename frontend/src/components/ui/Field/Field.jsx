import "./Field.css";

export function Field({ className, ...props }) {
  return (
    <div
      data-slot="field"
      className={className ? `field ${className}` : "field"}
      {...props}
    />
  );
}

export function FieldGroup({ className, ...props }) {
  return (
    <div
      data-slot="field-group"
      className={className ? `field-group ${className}` : "field-group"}
      {...props}
    />
  );
}
