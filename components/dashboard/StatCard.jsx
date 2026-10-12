export default function StatCard({ label, value, sub, icon: Icon, color = "text-zavano-400" }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-400">{label}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
          {sub && <p className={`text-xs mt-1 ${color}`}>{sub}</p>}
        </div>
        {Icon && <Icon className={`w-8 h-8 ${color}`} />}
      </div>
    </div>
  );
}
