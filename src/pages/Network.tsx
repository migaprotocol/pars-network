import { Activity, Server, Globe, Zap, Shield, BarChart3 } from 'lucide-react'

const chains = [
  {
    name: 'Ethereum',
    id: 1,
    validators: 12,
    staked: '1,280 ETH',
    status: 'active',
    uptime: 99.98,
  },
  {
    name: 'Arbitrum',
    id: 42161,
    validators: 8,
    staked: '640 ETH',
    status: 'active',
    uptime: 99.95,
  },
  {
    name: 'Base',
    id: 8453,
    validators: 6,
    staked: '320 ETH',
    status: 'active',
    uptime: 99.92,
  },
  {
    name: 'Polygon',
    id: 137,
    validators: 10,
    staked: '800 ETH',
    status: 'active',
    uptime: 99.90,
  },
  {
    name: 'Lux Network',
    id: 7777,
    validators: 4,
    staked: '160 ETH',
    status: 'active',
    uptime: 99.99,
  },
]

const networkStats = [
  { icon: Server, label: 'Total Validators', value: '40' },
  { icon: Activity, label: 'Blocks Validated', value: '1.2M+' },
  { icon: Shield, label: 'Network Uptime', value: '99.95%' },
  { icon: Zap, label: 'Avg Block Time', value: '12.1s' },
]

export function Network() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">Network Status</span>
            </h1>
            <p className="text-white/60 max-w-2xl mx-auto">
              Real-time overview of PARS validator infrastructure across supported EVM chains.
            </p>
          </div>

          {/* Network Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {networkStats.map((stat) => (
              <div key={stat.label} className="glass-card p-6 text-center">
                <stat.icon className="w-8 h-8 text-pars-gold mx-auto mb-3" />
                <p className="text-2xl font-bold gradient-text mb-1">{stat.value}</p>
                <p className="text-sm text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Chain Status */}
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Globe className="w-6 h-6 text-pars-gold" />
            Chain Status
          </h2>

          <div className="space-y-4">
            {chains.map((chain) => (
              <div key={chain.id} className="glass-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pars-gold/20 to-pars-bronze/20 flex items-center justify-center">
                      <Globe className="w-6 h-6 text-pars-gold" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{chain.name}</h3>
                      <p className="text-white/40 text-sm">Chain ID: {chain.id}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                    <span className="text-green-400 text-sm">Online</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-white/40 text-sm">Validators</p>
                    <p className="font-semibold">{chain.validators}</p>
                  </div>
                  <div>
                    <p className="text-white/40 text-sm">Total Staked</p>
                    <p className="font-semibold">{chain.staked}</p>
                  </div>
                  <div>
                    <p className="text-white/40 text-sm">Uptime</p>
                    <p className="font-semibold text-green-400">{chain.uptime}%</p>
                  </div>
                  <div>
                    <p className="text-white/40 text-sm">Status</p>
                    <p className="font-semibold text-green-400 capitalize">{chain.status}</p>
                  </div>
                </div>

                {/* Uptime Bar */}
                <div className="mt-4">
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 to-green-400 rounded-full"
                      style={{ width: chain.uptime + '%' }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Health Overview */}
          <div className="mt-12 glass-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="w-6 h-6 text-pars-gold" />
              <h2 className="text-xl font-bold">Network Health</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-green-500/10 rounded-lg">
                <p className="text-3xl font-bold text-green-400 mb-2">Healthy</p>
                <p className="text-white/60 text-sm">All systems operational</p>
              </div>
              <div className="text-center p-4 bg-pars-gold/10 rounded-lg">
                <p className="text-3xl font-bold gradient-text mb-2">5</p>
                <p className="text-white/60 text-sm">Active chains</p>
              </div>
              <div className="text-center p-4 bg-pars-gold/10 rounded-lg">
                <p className="text-3xl font-bold gradient-text mb-2">0</p>
                <p className="text-white/60 text-sm">Incidents (30d)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
