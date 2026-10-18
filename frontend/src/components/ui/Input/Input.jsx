import "./Input.css";

export default function Input({ className, type, ...props }) {
  return (
    <input
      type={type}
      data-slot="input"
      className={className ? `input ${className}` : "input"}
      {...props}
    />
  );
}
