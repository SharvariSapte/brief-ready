export default function StatCards({ stats }) {
  return (
    <section className="grid gap-4 sm:grid-cols-3">
      {stats.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="flex items-center gap-4 rounded-xl border border-violet-100 bg-white/60 p-4">
          <Icon size={32} className={color} />
          <div>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-sm text-gray-600">{label}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
