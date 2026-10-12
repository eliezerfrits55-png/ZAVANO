export default function Button({
  children,
  variant = "primary",
  className = "",
  as: As = "button",
  ...props
}) {
  const base = "inline-flex items-center justify-center gap-2 rounded-xl text-sm font-medium transition px-4 py-2.5 disabled:opacity-60 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-zavano-600 hover:bg-zavano-500 text-white shadow-glow",
    secondary: "bg-dark-700 hover:bg-dark-600 text-white border border-purple-900/40",
    ghost: "hover:bg-dark-700 text-gray-300",
    danger: "bg-red-600/90 hover:bg-red-600 text-white",
  };

  return (
    <As className={`${base} ${variants[variant] || variants.primary} ${className}`} {...props}>
      {children}
    </As>
  );
}
