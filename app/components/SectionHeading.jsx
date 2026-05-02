export default function SectionHeading({ icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-accent/10 text-accent shadow-glow">
        {icon}
      </div>
      <div>
        <h2 className="text-2xl font-semibold text-white">{title}</h2>
        <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
      </div>
    </div>
  )
}
