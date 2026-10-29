import "./Badge.css";

const variants = {
  default: "badge badge--default",
  secondary: "badge badge--secondary",
  destructive: "badge badge--destructive",
  outline: "badge badge--outline",
  ghost: "badge badge--ghost",
  link: "badge badge--link",
};

export default function Badge({ className, variant = "default", ...props }) {
  const base = variants[variant] ?? variants.default;
  return (
    <span
      data-slot="badge"
      className={className ? `${base} ${className}` : base}
      {...props}
    />
  );
}
