export default function Input({ icon: Icon, className = "", ...props }) {
  return (
    <div className="relative">
      {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />}
      <input
        {...props}
        className={`w-full bg-dark-900 border border-purple-900/40 rounded-xl ${Icon ? "pl-10" : "pl-4"} pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-zavano-500 transition ${className}`}
      />
    </div>
  );
}
