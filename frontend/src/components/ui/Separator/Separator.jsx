import "./Separator.css";

export default function Separator({ className, ...props }) {
  return (
    <div
      role="separator"
      data-slot="separator"
      className={className ? `separator ${className}` : "separator"}
      {...props}
    />
  );
}
