import { ArrowRight, Clock, Monitor, Phone, Sparkles, Shield, Wrench } from 'lucide-react'
import SectionHeading from './components/SectionHeading'
import PaymentFlow from './components/PaymentFlow'

const whatsappNumber = '5541987864329'
const serviceWeb = encodeURIComponent('Queria ver qual o preço pra esse site...')
const serviceHardware = encodeURIComponent('Gostaria de agendar um serviço de otimização e limpeza remota de PC.')
const whatsappLinkWeb = `https://wa.me/${whatsappNumber}?text=${serviceWeb}`
const whatsappLinkHardware = `https://wa.me/${whatsappNumber}?text=${serviceHardware}`

const stats = [
  { label: 'Idade', value: '15 anos' },
  { label: 'Atendimento', value: '13:30 - 18:00' },
  { label: 'Resposta', value: 'Rápida e direta' },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-surface text-white antialiased">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8 lg:px-10">
        <header className="mb-16 flex flex-col gap-10 xl:flex-row xl:items-center xl:justify-between">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-white/5 px-4 py-2 text-sm text-accent shadow-glow">
              <Sparkles className="h-4 w-4" />
              Desenvolvedor Front-end
            </span>
            <div className="max-w-2xl space-y-6">
              <p className="text-sm uppercase tracking-[0.3em] text-accent/75">Desenvolvedor Front-end Sênior</p>
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                Desenvolvedor de 15 anos de idade focado em sites de alta qualidade para negócios locais.
              </h1>
              <p className="text-lg leading-relaxed text-slate-300 sm:text-xl">
                Crio experiências web completas com design moderno, performance otimizada e conversão para barbeiros, comércios locais e serviços de hardware.
              </p>Web
              <div className="flex flex-wrap gap-4">
                <a href={whatsappLinkWeb} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-surface transition hover:bg-white/90">
                  Agendar via WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#servicos" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-white transition hover:border-accent hover:text-accent">
                  Ver serviços
                </a>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-panel p-8 shadow-glow backdrop-blur-xl">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.28em] text-accent/80">Meu Perfil</p>
              <div className="space-y-3">
                {stats.map((item) => (
                  <div key={item.label} className="flex items-center justify-between rounded-2xl bg-white/5 px-5 py-4">
                    <span className="text-sm text-slate-300">{item.label}</span>
                    <strong className="text-base text-white">{item.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </header>

        <section id="servicos" className="space-y-14">
          <div className="grid gap-8 xl:grid-cols-2">
            <article className="rounded-3xl border border-white/10 bg-panel p-8 shadow-glow">
              <SectionHeading icon={<Monitor className="h-6 w-6 text-accent" />} title="Desenvolvimento Web" subtitle="Sites para barbeiros e comércio local" />
              <p className="mt-4 text-slate-300">
                Desenvolvimento de sites rápidos, responsivos e pensados para conversão local. Aplicação de SEO técnico, UI limpa e chamadas diretas para ação.
              </p>
              <ul className="mt-6 space-y-3 text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-accent"></span>
                  Sites personalizados para barbeiros e comércios locais.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-accent"></span>
                  Conversão otimizada com agendamento direto por WhatsApp.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-accent"></span>
                  Performance, SEO e design elegante com foco mobile.
                </li>
              </ul>
              <a href={whatsappLinkWeb} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/5 px-5 py-3 text-sm text-white transition hover:bg-accent hover:text-surface">
                Agendar projeto
              </a>
            </article>

            <article className="rounded-3xl border border-white/10 bg-panel p-8 shadow-glow">
              <SectionHeading icon={<Wrench className="h-6 w-6 text-accent" />} title="Serviços de Hardware" subtitle="Otimização e limpeza remota" />
              <p className="mt-4 text-slate-300">
                Limpeza de sistemas e otimização remota para PCs com foco em performance Ryzen/Radeon, estabilidade e experiência fluida.
              </p>
              <ul className="mt-6 space-y-3 text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-accent"></span>
                  Diagnóstico remoto e melhoria de performance.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-accent"></span>
                  Configuração e limpeza de drivers para Ryzen/Radeon.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-accent"></span>
                  Suporte especializado com orientação clara e resultado rápido.
                </li>
              </ul>
              <a href={whatsappLinkHardware} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/5 px-5 py-3 text-sm text-white transition hover:bg-accent hover:text-surface">
                Agendar serviço de hardware
              </a>
            </article>
          </div>

          <div className="grid gap-8 xl:grid-cols-2">
            <article className="rounded-3xl border border-white/10 bg-panel p-8 shadow-glow">
              <SectionHeading icon={<Clock className="h-6 w-6 text-accent" />} title="Horário de Atendimento" subtitle="Atendimento eficiente e confidencial" />
              <div className="mt-6 rounded-3xl bg-white/5 p-6 text-slate-200">
                <p className="text-sm uppercase tracking-[0.25em] text-accent/80">Horário comercial</p>
                <p className="mt-4 text-3xl font-semibold text-white">13:30 às 18:00</p>
                <p className="mt-3 text-slate-300">Atendo com rapidez, compromisso e respostas objetivas durante o horário comercial.</p>
                <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-300">
                  <span className="rounded-full bg-white/5 px-4 py-2">Resposta rápida</span>
                  <span className="rounded-full bg-white/5 px-4 py-2">Suporte via WhatsApp</span>
                  <span className="rounded-full bg-white/5 px-4 py-2">Agendamento claro</span>
                </div>
              </div>
            </article>

            <article className="rounded-3xl border border-white/10 bg-panel p-8 shadow-glow">
              <SectionHeading icon={<Shield className="h-6 w-6 text-accent" />} title="Pagamento Transparente" subtitle="Fluxo claro e confiável" />
              <p className="mt-4 text-slate-300">
                Trabalho com pagamento escalonado e explicativo para você ter controle total sobre cada fase do projeto.
              </p>
              <PaymentFlow />
            </article>
          </div>
        </section>

        <footer className="mt-16 rounded-3xl border border-white/10 bg-panel p-8 text-center text-slate-400 shadow-glow">
          <p className="text-sm">
            Contato: +55 41 98786-4329
          </p>
        </footer>
      </div>
    </main>
  )
}
