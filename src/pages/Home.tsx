import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Server, Coins, Activity, Clock, Zap } from 'lucide-react'

const stats = [
  { label: 'Active Validators', value: '0', change: 'Coming soon' },
  { label: 'Total Staked', value: '$0', change: 'Coming soon' },
  { label: 'Network Uptime', value: '—', change: 'Coming soon' },
  { label: 'Avg. APR', value: '—', change: 'Coming soon' },
]

const features = [
  {
    icon: Server,
    title: 'Run Validator Nodes',
    description: 'Deploy validator nodes across EVM chains. Secure the network and earn consistent rewards.',
  },
  {
    icon: Coins,
    title: 'Staking Rewards',
    description: 'Stake tokens to validators and earn proportional rewards from network fees and emissions.',
  },
  {
    icon: Shield,
    title: 'Network Security',
    description: 'Contribute to network security through proof-of-stake consensus across multiple chains.',
  },
  {
    icon: Activity,
    title: '99.9% Uptime Target',
    description: 'Professional-grade infrastructure with monitoring, alerting, and automatic failover.',
  },
  {
    icon: Clock,
    title: 'Real-Time Monitoring',
    description: 'Track validator performance, rewards, and network health in real-time dashboards.',
  },
  {
    icon: Zap,
    title: 'Multi-Chain Support',
    description: 'Validate across Ethereum, Arbitrum, Base, Polygon, and Lux Network simultaneously.',
  },
]

export function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pars-gold/10 border border-pars-gold/20 mb-8">
            <span className="text-pars-gold text-sm font-medium">Validator Infrastructure</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">Secure the Network</span>
          </h1>

          <p className="text-xl text-white/70 max-w-2xl mx-auto mb-10">
            Run validators, stake tokens, and earn rewards securing the PARS infrastructure across EVM chains.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/validators"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              Become a Validator
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/stake"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-semibold rounded-lg hover:bg-white/5 transition-colors"
            >
              Stake Tokens
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</p>
                <p className="text-white/60 text-sm">{stat.label}</p>
                <p className="text-pars-gold text-xs mt-1">{stat.change}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Validator Requirements */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="glass-card p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
              Validator Requirements
            </h2>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-pars-gold font-semibold mb-2">Minimum Stake</p>
                <p className="text-2xl font-bold mb-1">32 ETH</p>
                <p className="text-white/70 text-sm">
                  Or equivalent in supported tokens
                </p>
              </div>
              <div>
                <p className="text-pars-gold font-semibold mb-2">Hardware</p>
                <p className="text-2xl font-bold mb-1">8 vCPU / 32GB</p>
                <p className="text-white/70 text-sm">
                  Minimum server specifications
                </p>
              </div>
              <div>
                <p className="text-pars-gold font-semibold mb-2">Uptime</p>
                <p className="text-2xl font-bold mb-1">99.9%</p>
                <p className="text-white/70 text-sm">
                  Required for maximum rewards
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="gradient-text">Why Run a PARS Validator?</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="glass-card p-6">
                <feature.icon className="w-10 h-10 text-pars-gold mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-white/60">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to secure the network?
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Join the PARS validator network and earn rewards while securing infrastructure
            for the Persian diaspora.
          </p>
          <Link
            to="/validators"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90 transition-opacity glow-gold"
          >
            Get Started
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
