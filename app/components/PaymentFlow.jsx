const payments = [
  { label: 'Entrada', amount: 'R$ 300,00', description: '30% no início do projeto' },
  { label: 'Entrega', amount: 'R$ 500,00', description: '50% na entrega do site' },
  { label: 'Final', amount: 'R$ 200,00', description: '20% final ou parcelado' },
]

export default function PaymentFlow() {
  return (
    <div className="mt-6 space-y-5">
      <div className="rounded-3xl border border-accent/20 bg-white/5 p-6 text-slate-200 shadow-glow">
        <div className="flex items-center justify-between gap-4 text-sm text-slate-300">
          <span>Total estimado</span>
          <strong className="text-white">R$ 1.000,00</strong>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {payments.map((item) => (
          <div key={item.label} className="rounded-3xl border border-white/10 bg-panel p-5 text-slate-200 transition hover:border-accent/50 hover:bg-white/5">
            <p className="text-sm uppercase tracking-[0.24em] text-accent/80">{item.label}</p>
            <p className="mt-3 text-2xl font-semibold text-white">{item.amount}</p>
            <p className="mt-2 text-sm text-slate-400">{item.description}</p>
          </div>
        ))}
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-slate-300">
        <p className="text-sm leading-relaxed">
          Pagamento dividido para dar segurança e clareza: você paga 30% na entrada, 50% na entrega do site e os últimos 20% podem ser parcelados ou pagos ao final.
        </p>
      </div>
    </div>
  )
}
