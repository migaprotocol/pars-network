import { ExternalLink, Book, Server, Shield, Terminal } from 'lucide-react'

const docs = [
  {
    icon: Server,
    title: 'Validator Setup',
    description: 'Complete guide to setting up and running a PARS validator node.',
    href: 'https://docs.pars.network/validators/setup',
  },
  {
    icon: Terminal,
    title: 'CLI Reference',
    description: 'Command-line interface documentation for validator operations.',
    href: 'https://docs.pars.network/cli',
  },
  {
    icon: Shield,
    title: 'Security Best Practices',
    description: 'Security guidelines and recommendations for validator operators.',
    href: 'https://docs.pars.network/security',
  },
  {
    icon: Book,
    title: 'Staking Guide',
    description: 'How to stake tokens and delegate to validators.',
    href: 'https://docs.pars.network/staking',
  },
]

export function Docs() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="gradient-text">Documentation</span>
          </h1>
          <p className="text-white/60 mb-8">
            Learn how to run validators, stake tokens, and participate in the PARS network.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {docs.map((doc) => (
              <a
                key={doc.title}
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-6 hover:border-pars-gold/30 transition-all group"
              >
                <doc.icon className="w-10 h-10 text-pars-gold mb-4 group-hover:scale-110 transition-transform" />
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-semibold">{doc.title}</h3>
                  <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-pars-gold transition-colors" />
                </div>
                <p className="text-white/60">{doc.description}</p>
              </a>
            ))}
          </div>

          {/* Quick Start */}
          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold mb-6">Quick Start</h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-pars-gold mb-2">1. Hardware Requirements</h3>
                <div className="bg-pars-deep p-4 rounded-lg">
                  <ul className="space-y-2 text-sm text-white/80">
                    <li>CPU: 8+ cores (16+ recommended)</li>
                    <li>RAM: 32GB minimum (64GB recommended)</li>
                    <li>Storage: 2TB NVMe SSD</li>
                    <li>Network: 1 Gbps connection</li>
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-pars-gold mb-2">2. Install Node Software</h3>
                <code className="block bg-pars-deep p-4 rounded-lg text-sm font-mono">
                  curl -sSL https://install.pars.network | bash
                </code>
              </div>

              <div>
                <h3 className="font-semibold text-pars-gold mb-2">3. Initialize Validator</h3>
                <code className="block bg-pars-deep p-4 rounded-lg text-sm font-mono">
                  pars-node init --validator --stake 32
                </code>
              </div>

              <div>
                <h3 className="font-semibold text-pars-gold mb-2">4. Start Node</h3>
                <code className="block bg-pars-deep p-4 rounded-lg text-sm font-mono">
                  pars-node start --config /etc/pars/config.yaml
                </code>
              </div>

              <div>
                <h3 className="font-semibold text-pars-gold mb-2">Supported Chains</h3>
                <div className="flex flex-wrap gap-2">
                  {['Ethereum', 'Arbitrum', 'Base', 'Polygon', 'Lux'].map((chain) => (
                    <span key={chain} className="px-3 py-1 bg-pars-deep rounded-full text-sm">
                      {chain}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Support */}
          <div className="mt-8 p-6 border border-pars-gold/20 rounded-lg bg-pars-gold/5 text-center">
            <h3 className="font-bold text-lg mb-2">Need Help?</h3>
            <p className="text-white/60 mb-4">
              Join our Discord for validator support and community discussions.
            </p>
            <a
              href="https://discord.gg/pars"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90"
            >
              Join Discord
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
