export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="text-center py-16">
      {Icon && <Icon className="w-12 h-12 text-gray-600 mx-auto mb-4" />}
      <h3 className="font-semibold text-lg mb-1">{title}</h3>
      {description && <p className="text-gray-400 text-sm mb-5">{description}</p>}
      {action}
    </div>
  );
}
