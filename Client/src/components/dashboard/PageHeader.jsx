// Heading + content area. Sidebar and user menu come from layouts/DashboardLayout.
export default function PageHeader({ subtitle, action, children }) {
  return (
    <div className="w-full px-5 pt-24 pb-8 md:px-11">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">Your projects</h1>
          <p className="mt-2 text-gray-500">{subtitle}</p>
        </div>
        {action}
      </header>
      <div className="space-y-5">{children}</div>
    </div>
  )
}
