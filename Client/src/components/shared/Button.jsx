const styles = {
  primary: 'bg-deep text-white border-deep',
  outline: 'bg-white border-[#cfc5f3]',
  soft: 'bg-lilac text-deep border-[#d9cffb]',
}
export default function Button({ variant = 'primary', className = '', ...props }) {
  return <button className={`flex items-center justify-center gap-3 rounded-xl border px-6 py-3 font-semibold hover:brightness-95 ${styles[variant]} ${className}`} {...props} />
}
