export default function DataTable({ columns, rows, renderRow, emptyMessage = "Aucune donnée." }) {
  if (!rows?.length) {
    return <div className="text-center py-12 text-gray-400 text-sm">{emptyMessage}</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500 border-b border-purple-900/30">
            {columns.map((c) => (
              <th key={c} className="py-3 px-3 font-medium">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-purple-900/20">
          {rows.map((row, i) => renderRow(row, i))}
        </tbody>
      </table>
    </div>
  );
}
