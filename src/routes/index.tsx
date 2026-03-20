import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'

export const Route = createFileRoute('/')({
  component: BountyTradeLanding,
})

// ─── Types ────────────────────────────────────────────────────────────────────

interface TickerItem {
  symbol: string
  price: number
  change: number
  changePercent: number
}

interface Plan {
  name: string
  badge?: string
  minDeposit: number
  maxDeposit: number
  dailyReturn: string
  duration: number
  features: string[]
  highlighted?: boolean
}

interface FaqItem {
  q: string
  a: string
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const INITIAL_TICKERS: TickerItem[] = [
  { symbol: 'BTC/USD', price: 68420.5, change: 1240.3, changePercent: 1.85 },
  { symbol: 'ETH/USD', price: 3782.9, change: 84.2, changePercent: 2.28 },
  { symbol: 'AAPL', price: 189.45, change: -1.23, changePercent: -0.64 },
  { symbol: 'TSLA', price: 248.3, change: 5.6, changePercent: 2.31 },
  { symbol: 'GOLD', price: 2318.4, change: 12.8, changePercent: 0.56 },
  { symbol: 'S&P 500', price: 5248.6, change: 34.2, changePercent: 0.66 },
  { symbol: 'EUR/USD', price: 1.0842, change: 0.0031, changePercent: 0.29 },
  { symbol: 'XRP/USD', price: 0.6124, change: -0.012, changePercent: -1.92 },
  { symbol: 'SOL/USD', price: 178.5, change: 8.9, changePercent: 5.24 },
  { symbol: 'OIL', price: 82.4, change: -0.8, changePercent: -0.96 },
]

const PLANS: Plan[] = [
  {
    name: 'Starter',
    minDeposit: 500,
    maxDeposit: 4999,
    dailyReturn: '1.5%',
    duration: 30,
    features: [
      'Daily profit distribution',
      'Principal returned on maturity',
      'Email support',
      'Basic portfolio dashboard',
      'Minimum withdrawal: $50',
    ],
  },
  {
    name: 'Growth',
    badge: 'Most Popular',
    minDeposit: 5000,
    maxDeposit: 24999,
    dailyReturn: '2.5%',
    duration: 45,
    features: [
      'Daily profit distribution',
      'Principal returned on maturity',
      'Priority support 24/7',
      'Advanced analytics dashboard',
      'Minimum withdrawal: $100',
      'Dedicated account manager',
    ],
    highlighted: true,
  },
  {
    name: 'Professional',
    minDeposit: 25000,
    maxDeposit: 99999,
    dailyReturn: '3.5%',
    duration: 60,
    features: [
      'Twice-daily profit distribution',
      'Principal returned on maturity',
      'VIP 24/7 support',
      'Real-time trading insights',
      'Minimum withdrawal: $250',
      'Personal investment advisor',
    ],
  },
  {
    name: 'Institutional',
    badge: 'Elite',
    minDeposit: 100000,
    maxDeposit: 999999,
    dailyReturn: '5.0%',
    duration: 90,
    features: [
      'Hourly profit distribution',
      'Principal returned on maturity',
      'Dedicated relationship manager',
      'Custom trading strategies',
      'Minimum withdrawal: $1,000',
      'White-glove onboarding',
      'Private market access',
    ],
  },
]

const FAQS: FaqItem[] = [
  {
    q: 'How does BountyTrade generate returns?',
    a: 'BountyTrade employs a team of quantitative analysts and algorithmic traders who operate across forex, equities, commodities, and cryptocurrency markets. Our proprietary multi-strategy approach combines arbitrage, trend following, and market-making to generate consistent returns while managing risk through institutional-grade hedging.',
  },
  {
    q: 'How do I get started with an investment plan?',
    a: 'Creating an account takes less than 5 minutes. Complete our KYC verification, choose an investment plan that fits your goals, and fund your account via bank wire, crypto transfer, or credit card. Your plan activates within 24 hours of deposit confirmation.',
  },
  {
    q: 'When and how are profits distributed?',
    a: 'Profits are distributed directly to your BountyTrade wallet on the schedule defined in your plan (daily, twice-daily, or hourly for institutional). You can reinvest earnings or withdraw to your linked bank account or crypto wallet at any time, subject to the plan\'s minimum withdrawal amount.',
  },
  {
    q: 'Is my principal investment safe?',
    a: 'Your principal is returned in full at the end of the plan duration. BountyTrade maintains a segregated client fund structure, keeping investor capital separate from operational funds. We also carry institutional insurance coverage through Lloyd\'s of London for additional protection.',
  },
  {
    q: 'What are the withdrawal procedures?',
    a: 'Withdrawals are processed within 24–72 business hours. Bank wire transfers typically arrive within 1–3 business days after processing; crypto withdrawals are completed same-day. There is no cap on withdrawal amounts beyond the plan minimums.',
  },
  {
    q: 'Are there any fees?',
    a: 'BountyTrade charges no management fees or account maintenance fees. The quoted returns are net returns — what you see is what you earn. A performance fee of 10% applies only to profits above the stated daily rate, incentivizing our team to outperform for you.',
  },
  {
    q: 'Can I have multiple active plans?',
    a: 'Yes. There is no limit to the number of concurrent investment plans you can hold. Many investors diversify across plan tiers to balance risk and liquidity, maintaining a portion in shorter-duration plans for flexibility while committing larger allocations to higher-yield institutional plans.',
  },
  {
    q: 'How is BountyTrade regulated?',
    a: 'BountyTrade operates under licences issued by the Financial Services Authority (FSA) and is registered with the Financial Crimes Enforcement Network (FinCEN). All client funds are held in segregated accounts at Tier-1 banking institutions. Our compliance team ensures full adherence to AML and KYC regulations.',
  },
]

const STATS = [
  { value: '$2.4B+', label: 'Assets Under Management' },
  { value: '47,000+', label: 'Active Investors' },
  { value: '98.7%', label: 'On-Time Payout Rate' },
  { value: '8 Years', label: 'Track Record' },
]

const PARTNERS = [
  'Goldman Sachs', 'BlackRock', 'Fidelity', 'JPMorgan', 'Vanguard', 'Citadel',
]

// ─── Sub-components ────────────────────────────────────────────────────────────

function LiveTicker({ items }: { items: TickerItem[] }) {
  const doubled = [...items, ...items]
  return (
    <div className="bg-[#0d1019] border-b border-[#1e2535] overflow-hidden py-2">
      <div className="flex items-center gap-3 px-4 mb-1">
        <span className="relative flex items-center gap-1.5 shrink-0">
          <span className="live-dot relative inline-block w-2 h-2 rounded-full bg-green-500" />
          <span className="text-green-400 text-xs font-semibold uppercase tracking-widest">Live Markets</span>
        </span>
      </div>
      <div className="overflow-hidden">
        <div className="ticker-track flex gap-10 w-max">
          {doubled.map((item, i) => (
            <div key={i} className="flex items-center gap-2 shrink-0">
              <span className="text-white font-semibold text-sm">{item.symbol}</span>
              <span className="text-[#e2e8f0] text-sm">{item.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}</span>
              <span className={`text-xs font-medium ${item.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {item.change >= 0 ? '▲' : '▼'} {Math.abs(item.changePercent).toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Navbar({ onNav }: { onNav: (id: string) => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = ['Plans', 'Calculator', 'Stats', 'FAQ', 'Contact']

  return (
    <nav className="sticky top-0 z-50 bg-[#0a0d14]/95 backdrop-blur border-b border-[#1e2535]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#c9a84c] to-[#9a7b30] flex items-center justify-center">
            <span className="text-black font-black text-sm">BT</span>
          </div>
          <span className="text-white font-bold text-lg tracking-tight">BountyTrade</span>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <button key={l} onClick={() => onNav(l.toLowerCase())}
              className="text-[#8892a4] hover:text-[#c9a84c] text-sm font-medium transition-colors cursor-pointer">
              {l}
            </button>
          ))}
          <button onClick={() => onNav('contact')}
            className="ml-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#c9a84c] to-[#9a7b30] text-black font-semibold text-sm hover:opacity-90 transition-opacity">
            Get Started
          </button>
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden text-white p-2" onClick={() => setMenuOpen(!menuOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[#1e2535] bg-[#0d1019] px-4 py-4 flex flex-col gap-3">
          {links.map(l => (
            <button key={l} onClick={() => { onNav(l.toLowerCase()); setMenuOpen(false) }}
              className="text-[#8892a4] hover:text-[#c9a84c] text-sm font-medium text-left transition-colors">
              {l}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}

function HeroSection({ onNav }: { onNav: (id: string) => void }) {
  return (
    <section className="hero-gradient min-h-[90vh] flex flex-col justify-center items-center text-center px-4 py-24 relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: 'linear-gradient(#c9a84c 1px, transparent 1px), linear-gradient(90deg, #c9a84c 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#c9a84c]/30 bg-[#c9a84c]/10 text-[#c9a84c] text-sm font-medium mb-8">
          <span className="relative inline-block w-2 h-2 rounded-full bg-[#c9a84c]" />
          Institutional-Grade Investment Platform
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-tight mb-6">
          Grow Your Wealth
          <span className="block bg-gradient-to-r from-[#c9a84c] to-[#e8c97a] bg-clip-text text-transparent gold-glow-text">
            With Precision
          </span>
        </h1>

        <p className="text-xl text-[#8892a4] max-w-2xl mx-auto mb-10 leading-relaxed">
          BountyTrade combines quantitative strategies, AI-powered analytics, and institutional
          infrastructure to deliver consistent, transparent returns — starting at $500.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => onNav('plans')}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#c9a84c] to-[#9a7b30] text-black font-bold text-lg hover:opacity-90 transition-opacity gold-glow">
            View Investment Plans
          </button>
          <button onClick={() => onNav('calculator')}
            className="px-8 py-4 rounded-xl border border-[#1e2535] bg-[#111520] text-white font-semibold text-lg hover:border-[#c9a84c]/50 transition-colors">
            Calculate Returns
          </button>
        </div>

        {/* Trust signals */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {STATS.map(s => (
            <div key={s.label} className="flex flex-col items-center">
              <span className="text-2xl font-black text-[#c9a84c] stat-number">{s.value}</span>
              <span className="text-xs text-[#8892a4] mt-1 text-center">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function StatsSection() {
  return (
    <section id="stats" className="py-20 px-4 bg-[#0d1019]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-black text-white mb-4">Platform Performance</h2>
          <p className="text-[#8892a4] text-lg max-w-xl mx-auto">
            Independently audited figures from our most recent quarterly report.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: '💰', value: '$2.4B+', label: 'Assets Under Management', sub: '+12% QoQ' },
            { icon: '👥', value: '47,000+', label: 'Active Investors', sub: '120+ countries' },
            { icon: '✅', value: '98.7%', label: 'On-Time Payout Rate', sub: 'Since inception' },
            { icon: '📈', value: '340%+', label: 'Average Annual Return', sub: 'Top-tier plan' },
          ].map(s => (
            <div key={s.label} className="card-gradient border border-[#1e2535] rounded-2xl p-6 text-center hover:border-[#c9a84c]/30 transition-colors">
              <div className="text-4xl mb-3">{s.icon}</div>
              <div className="text-3xl font-black text-[#c9a84c] mb-1">{s.value}</div>
              <div className="text-white font-semibold text-sm mb-1">{s.label}</div>
              <div className="text-[#8892a4] text-xs">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Partners */}
        <div className="mt-16 text-center">
          <p className="text-[#8892a4] text-sm uppercase tracking-widest mb-6">Trusted by leaders in finance</p>
          <div className="flex flex-wrap justify-center gap-8">
            {PARTNERS.map(p => (
              <span key={p} className="text-[#3a4560] font-bold text-lg hover:text-[#8892a4] transition-colors">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function PlansSection() {
  return (
    <section id="plans" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[#c9a84c] text-sm font-semibold uppercase tracking-widest">Investment Plans</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">Choose Your Growth Path</h2>
          <p className="text-[#8892a4] text-lg max-w-2xl mx-auto">
            Every plan returns 100% of principal at maturity. Select based on your capital, timeline, and return expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {PLANS.map(plan => (
            <div key={plan.name}
              className={`relative rounded-2xl border p-6 flex flex-col transition-all ${
                plan.highlighted
                  ? 'border-[#c9a84c] bg-gradient-to-b from-[#c9a84c]/10 to-[#111520] gold-glow'
                  : 'border-[#1e2535] card-gradient hover:border-[#c9a84c]/30'
              }`}>
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#c9a84c] to-[#9a7b30] text-black text-xs font-bold whitespace-nowrap">
                    {plan.badge}
                  </span>
                </div>
              )}

              <h3 className="text-xl font-black text-white mb-1">{plan.name}</h3>
              <div className="text-[#8892a4] text-sm mb-4">
                ${plan.minDeposit.toLocaleString()} – {plan.maxDeposit >= 999999 ? '$999,999+' : `$${plan.maxDeposit.toLocaleString()}`}
              </div>

              <div className="my-4 text-center">
                <span className="text-5xl font-black text-[#c9a84c]">{plan.dailyReturn}</span>
                <span className="text-[#8892a4] text-sm block mt-1">daily return</span>
                <span className="text-white text-sm font-medium mt-2 block">{plan.duration} days duration</span>
              </div>

              <div className="flex-1">
                <ul className="space-y-3 mt-4">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-[#8892a4]">
                      <svg className="w-4 h-4 text-[#c9a84c] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                className={`mt-6 w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-[#c9a84c] to-[#9a7b30] text-black hover:opacity-90'
                    : 'border border-[#c9a84c]/50 text-[#c9a84c] hover:bg-[#c9a84c]/10'
                }`}>
                Invest Now
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-[#8892a4] text-xs mt-8">
          * All plans include 100% principal return at maturity. Returns quoted are indicative and subject to market conditions.
          Past performance does not guarantee future results.
        </p>
      </div>
    </section>
  )
}

function ProfitCalculator() {
  const [amount, setAmount] = useState(10000)
  const [planIdx, setPlanIdx] = useState(1)

  const plan = PLANS[planIdx]
  const dailyRate = parseFloat(plan.dailyReturn) / 100
  const totalReturn = amount * dailyRate * plan.duration
  const totalValue = amount + totalReturn
  const roi = ((totalReturn / amount) * 100).toFixed(1)

  return (
    <section id="calculator" className="py-20 px-4 bg-[#0d1019]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[#c9a84c] text-sm font-semibold uppercase tracking-widest">Profit Calculator</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">Estimate Your Returns</h2>
          <p className="text-[#8892a4] text-lg">
            See exactly how much you could earn before committing any capital.
          </p>
        </div>

        <div className="card-gradient border border-[#1e2535] rounded-2xl p-8">
          {/* Plan selector */}
          <div className="mb-6">
            <label className="text-white font-semibold text-sm mb-3 block">Select Plan</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {PLANS.map((p, i) => (
                <button key={p.name} onClick={() => setPlanIdx(i)}
                  className={`py-2 rounded-lg text-sm font-semibold transition-all ${
                    i === planIdx
                      ? 'bg-gradient-to-r from-[#c9a84c] to-[#9a7b30] text-black'
                      : 'border border-[#1e2535] text-[#8892a4] hover:border-[#c9a84c]/30'
                  }`}>
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {/* Amount slider */}
          <div className="mb-8">
            <label className="text-white font-semibold text-sm mb-2 block">
              Investment Amount: <span className="text-[#c9a84c]">${amount.toLocaleString()}</span>
            </label>
            <input type="range" min={plan.minDeposit} max={plan.maxDeposit} step={100}
              value={Math.min(Math.max(amount, plan.minDeposit), plan.maxDeposit)}
              onChange={e => setAmount(Number(e.target.value))}
              className="w-full h-2 rounded-full appearance-none cursor-pointer"
              style={{ background: `linear-gradient(to right, #c9a84c ${((Math.min(Math.max(amount, plan.minDeposit), plan.maxDeposit) - plan.minDeposit) / (plan.maxDeposit - plan.minDeposit)) * 100}%, #1e2535 0%)` }}
            />
            <div className="flex justify-between text-xs text-[#8892a4] mt-1">
              <span>${plan.minDeposit.toLocaleString()}</span>
              <span>{plan.maxDeposit >= 999999 ? '$999,999+' : `$${plan.maxDeposit.toLocaleString()}`}</span>
            </div>
          </div>

          {/* Results */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: 'Total Profit', value: `$${totalReturn.toLocaleString(undefined, { maximumFractionDigits: 0 })}`, accent: true },
              { label: 'Total Value at Maturity', value: `$${totalValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}` },
              { label: `ROI (${plan.duration} days)`, value: `${roi}%` },
            ].map(r => (
              <div key={r.label} className={`rounded-xl p-4 text-center ${r.accent ? 'bg-[#c9a84c]/10 border border-[#c9a84c]/30' : 'bg-[#0a0d14] border border-[#1e2535]'}`}>
                <div className={`text-2xl font-black mb-1 ${r.accent ? 'text-[#c9a84c]' : 'text-white'}`}>{r.value}</div>
                <div className="text-[#8892a4] text-xs">{r.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-xl bg-[#0a0d14] border border-[#1e2535] text-sm text-[#8892a4]">
            <strong className="text-white">Plan summary:</strong> {plan.name} plan at {plan.dailyReturn} daily return
            over {plan.duration} days. Daily earning: ${(amount * dailyRate).toLocaleString(undefined, { maximumFractionDigits: 2 })}.
          </div>
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    { num: '01', title: 'Create Your Account', desc: 'Sign up in minutes. Complete KYC verification and get access to your personal investment dashboard.' },
    { num: '02', title: 'Choose a Plan', desc: 'Select from our four tiers based on your investment amount, risk profile, and return expectations.' },
    { num: '03', title: 'Fund Your Account', desc: 'Deposit via bank wire, ACH, or cryptocurrency. Funds are held in segregated, insured client accounts.' },
    { num: '04', title: 'Earn Daily Returns', desc: 'Watch profits accumulate in real time. Withdraw anytime or reinvest to compound your gains.' },
  ]

  return (
    <section id="how-it-works" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[#c9a84c] text-sm font-semibold uppercase tracking-widest">How It Works</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">Start Earning in 4 Steps</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={s.num} className="relative card-gradient border border-[#1e2535] rounded-2xl p-6 hover:border-[#c9a84c]/30 transition-colors">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-3 w-6 text-[#c9a84c] text-xl z-10">→</div>
              )}
              <div className="text-5xl font-black text-[#c9a84c]/20 mb-4">{s.num}</div>
              <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-[#8892a4] text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyUsSection() {
  const features = [
    { icon: '🔒', title: 'Segregated Client Funds', desc: 'Your capital is held separately from operational funds in Tier-1 bank accounts, never co-mingled.' },
    { icon: '📊', title: 'Transparent Reporting', desc: 'Real-time dashboard with full trade history, profit breakdowns, and independent quarterly audits.' },
    { icon: '⚡', title: 'Algorithmic Precision', desc: 'Proprietary quant models execute thousands of micro-trades daily, capturing alpha across markets 24/7.' },
    { icon: '🌍', title: 'Global Coverage', desc: 'Trading across 50+ markets — forex, equities, crypto, commodities — for uncorrelated diversification.' },
    { icon: '🛡️', title: 'Institutional Insurance', desc: 'Lloyd\'s of London insurance policy covers client funds against operational and custodial risks.' },
    { icon: '📱', title: '24/7 Support', desc: 'Dedicated account managers and round-the-clock support for Growth, Professional, and Institutional clients.' },
  ]

  return (
    <section id="why-us" className="py-20 px-4 bg-[#0d1019]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[#c9a84c] text-sm font-semibold uppercase tracking-widest">Why BountyTrade</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">Built for Serious Investors</h2>
          <p className="text-[#8892a4] text-lg max-w-2xl mx-auto">
            We apply the same standards used by the world's largest hedge funds — now available to individual investors.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(f => (
            <div key={f.title} className="card-gradient border border-[#1e2535] rounded-2xl p-6 hover:border-[#c9a84c]/30 transition-colors">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-[#8892a4] text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  return (
    <section id="faq" className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[#c9a84c] text-sm font-semibold uppercase tracking-widest">FAQ</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">Frequently Asked Questions</h2>
          <p className="text-[#8892a4] text-lg">Everything you need to know before investing.</p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div key={i} className={`border rounded-xl overflow-hidden transition-colors ${openIdx === i ? 'border-[#c9a84c]/50' : 'border-[#1e2535]'}`}>
              <button
                className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-[#111520] transition-colors"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}>
                <span className="text-white font-semibold text-sm pr-4">{faq.q}</span>
                <svg className={`w-5 h-5 text-[#c9a84c] shrink-0 transition-transform ${openIdx === i ? 'rotate-45' : ''}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
              {openIdx === i && (
                <div className="px-6 pb-5 bg-[#111520]">
                  <p className="text-[#8892a4] text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '', plan: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-20 px-4 bg-[#0d1019]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[#c9a84c] text-sm font-semibold uppercase tracking-widest">Contact Us</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">Ready to Start Investing?</h2>
          <p className="text-[#8892a4] text-lg max-w-xl mx-auto">
            Speak with an investment advisor or submit your interest and we'll reach out within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact info */}
          <div className="space-y-6">
            {[
              { icon: '📧', label: 'Email', value: 'invest@bountytrade.io' },
              { icon: '📞', label: 'Phone', value: '+1 (800) 555-TRADE' },
              { icon: '🕐', label: 'Support Hours', value: '24/7 for institutional clients\nMon–Fri 9am–6pm EST for others' },
              { icon: '🏢', label: 'Headquarters', value: '245 Park Avenue, Suite 3900\nNew York, NY 10167' },
            ].map(c => (
              <div key={c.label} className="flex items-start gap-4 card-gradient border border-[#1e2535] rounded-xl p-4">
                <span className="text-2xl">{c.icon}</span>
                <div>
                  <div className="text-[#8892a4] text-xs font-semibold uppercase tracking-widest mb-1">{c.label}</div>
                  <div className="text-white text-sm whitespace-pre-line">{c.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="card-gradient border border-[#1e2535] rounded-2xl p-6">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-white font-bold text-xl mb-2">Message Received!</h3>
                <p className="text-[#8892a4] text-sm">An advisor will contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[#8892a4] text-xs font-semibold uppercase tracking-widest mb-2 block">Name</label>
                    <input required type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-[#0a0d14] border border-[#1e2535] rounded-lg px-4 py-3 text-white text-sm focus:border-[#c9a84c]/50 focus:outline-none transition-colors"
                      placeholder="Jane Doe" />
                  </div>
                  <div>
                    <label className="text-[#8892a4] text-xs font-semibold uppercase tracking-widest mb-2 block">Email</label>
                    <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-[#0a0d14] border border-[#1e2535] rounded-lg px-4 py-3 text-white text-sm focus:border-[#c9a84c]/50 focus:outline-none transition-colors"
                      placeholder="jane@example.com" />
                  </div>
                </div>
                <div>
                  <label className="text-[#8892a4] text-xs font-semibold uppercase tracking-widest mb-2 block">Interested In</label>
                  <select value={form.plan} onChange={e => setForm({ ...form, plan: e.target.value })}
                    className="w-full bg-[#0a0d14] border border-[#1e2535] rounded-lg px-4 py-3 text-white text-sm focus:border-[#c9a84c]/50 focus:outline-none transition-colors">
                    <option value="">Select a plan…</option>
                    {PLANS.map(p => <option key={p.name} value={p.name}>{p.name} ({p.dailyReturn}/day)</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[#8892a4] text-xs font-semibold uppercase tracking-widest mb-2 block">Message</label>
                  <textarea rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-[#0a0d14] border border-[#1e2535] rounded-lg px-4 py-3 text-white text-sm focus:border-[#c9a84c]/50 focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your investment goals…" />
                </div>
                <button type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#c9a84c] to-[#9a7b30] text-black font-bold text-sm hover:opacity-90 transition-opacity">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer({ onNav }: { onNav: (id: string) => void }) {
  return (
    <footer className="border-t border-[#1e2535] bg-[#0a0d14] px-4 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#c9a84c] to-[#9a7b30] flex items-center justify-center">
                <span className="text-black font-black text-sm">BT</span>
              </div>
              <span className="text-white font-bold text-lg">BountyTrade</span>
            </div>
            <p className="text-[#8892a4] text-sm leading-relaxed">
              Institutional-grade investment management for the modern investor. Regulated, transparent, and results-driven.
            </p>
          </div>

          {[
            { heading: 'Products', links: ['Starter Plan', 'Growth Plan', 'Professional Plan', 'Institutional Plan'] },
            { heading: 'Company', links: ['About Us', 'Careers', 'Press', 'Compliance'] },
            { heading: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Risk Disclosure', 'AML Policy'] },
          ].map(col => (
            <div key={col.heading}>
              <h4 className="text-white font-semibold text-sm mb-4">{col.heading}</h4>
              <ul className="space-y-2">
                {col.links.map(l => (
                  <li key={l}>
                    <span className="text-[#8892a4] text-sm hover:text-[#c9a84c] cursor-pointer transition-colors">{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#1e2535] pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-[#8892a4] text-xs">© 2024 BountyTrade Ltd. All rights reserved. FSA Licensed · FinCEN Registered</p>
          <p className="text-[#3a4560] text-xs max-w-md text-right">
            Risk Warning: Investments involve risk. Past performance is not indicative of future results. Capital at risk.
          </p>
        </div>
      </div>
    </footer>
  )
}

// ─── Main Component ────────────────────────────────────────────────────────────

function BountyTradeLanding() {
  const [tickers, setTickers] = useState<TickerItem[]>(INITIAL_TICKERS)

  // Simulate live price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTickers(prev => prev.map(t => {
        const delta = (Math.random() - 0.48) * t.price * 0.003
        const newPrice = Math.max(t.price + delta, 0.001)
        const newChange = t.change + delta
        const newPct = (newChange / (newPrice - newChange)) * 100
        return { ...t, price: newPrice, change: newChange, changePercent: newPct }
      }))
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#0a0d14]">
      <LiveTicker items={tickers} />
      <Navbar onNav={scrollTo} />
      <HeroSection onNav={scrollTo} />
      <StatsSection />
      <PlansSection />
      <ProfitCalculator />
      <HowItWorks />
      <WhyUsSection />
      <FaqSection />
      <ContactSection />
      <Footer onNav={scrollTo} />
    </div>
  )
}
