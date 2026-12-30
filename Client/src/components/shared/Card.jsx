export default function Card({ className = '', ...props }) {
  return <section className={`rounded-2xl border border-lilac bg-white/60 p-6 ${className}`} {...props} />
}
