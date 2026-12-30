export default function PrimaryButton({ icon: Icon, children, ...props }) {
  return (
    <button
      type="button"
      className="flex items-center justify-center gap-2 rounded-xl bg-violet-800 px-5 py-3 font-semibold text-white hover:bg-violet-900 disabled:opacity-50"
      {...props}
    >
      {Icon && <Icon size={18} />}
      {children}
    </button>
  );
}
