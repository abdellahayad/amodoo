import "./Label.css";

export default function Label({ className, ...props }) {
  return (
    <label
      data-slot="label"
      className={className ? `label ${className}` : "label"}
      {...props}
    />
  );
}
