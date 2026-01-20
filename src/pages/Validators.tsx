import { Link } from 'react-router-dom'
import { Server, CheckCircle, AlertCircle, Clock } from 'lucide-react'

interface Validator {
  id: string
  name: string
  address: string
  stake: string
  uptime: number
  status: 'active' | 'pending' | 'offline'
  rewards: string
  delegators: number
}

const validators: Validator[] = [
  {
    id: '1',
    name: 'PARS Genesis',
    address: '0x1234...5678',
    stake: '320 ETH',
    uptime: 0.9998,
    status: 'active',
    rewards: '12.4 ETH',
    delegators: 156,
  },
  {
    id: '2',
    name: 'Persian Node',
    address: '0x8765...4321',
    stake: '128 ETH',
    uptime: 0.9995,
    status: 'active',
    rewards: '5.2 ETH',
    delegators: 89,
  },
  {
    id: '3',
    name: 'MIGA Validator',
    address: '0xabcd...efgh',
    stake: '64 ETH',
    uptime: 0.9990,
    status: 'active',
    rewards: '2.8 ETH',
    delegators: 45,
  },
  {
    id: '4',
    name: 'Community Node',
    address: '0x9876...5432',
    stake: '32 ETH',
    uptime: 0,
    status: 'pending',
    rewards: '0 ETH',
    delegators: 12,
  },
]

const statusConfig = {
  active: { icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-400/10', label: 'Active' },
  pending: { icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-400/10', label: 'Pending' },
  offline: { icon: AlertCircle, color: 'text-red-400', bg: 'bg-red-400/10', label: 'Offline' },
}

export function Validators() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                <span className="gradient-text">Validators</span>
              </h1>
              <p className="text-white/60">
                Active validators securing the PARS network.
              </p>
            </div>
            <Link
              to="/docs"
              className="hidden md:inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90"
            >
              Run a Validator
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-bold gradient-text">4</p>
              <p className="text-sm text-white/60">Total Validators</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-bold text-green-400">3</p>
              <p className="text-sm text-white/60">Active</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-bold gradient-text">544 ETH</p>
              <p className="text-sm text-white/60">Total Staked</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-bold gradient-text">99.94%</p>
              <p className="text-sm text-white/60">Avg Uptime</p>
            </div>
          </div>

          {/* Validators List */}
          <div className="space-y-4">
            {validators.map((validator) => {
              const config = statusConfig[validator.status]
              const Icon = config.icon

              return (
                <div key={validator.id} className="glass-card p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pars-gold/20 to-pars-bronze/20 flex items-center justify-center">
                        <Server className="w-6 h-6 text-pars-gold" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-semibold">{validator.name}</h3>
                          <span className={"inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs " + config.bg + " " + config.color}>
                            <Icon className="w-3 h-3" />
                            {config.label}
                          </span>
                        </div>
                        <p className="text-white/40 text-sm font-mono">{validator.address}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-white/40 text-sm">Stake</p>
                      <p className="font-semibold">{validator.stake}</p>
                    </div>
                    <div>
                      <p className="text-white/40 text-sm">Uptime</p>
                      <p className="font-semibold">{validator.status === 'pending' ? '—' : (validator.uptime * 100).toFixed(2) + '%'}</p>
                    </div>
                    <div>
                      <p className="text-white/40 text-sm">Rewards Earned</p>
                      <p className="font-semibold text-pars-gold">{validator.rewards}</p>
                    </div>
                    <div>
                      <p className="text-white/40 text-sm">Delegators</p>
                      <p className="font-semibold">{validator.delegators}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-3">
                    <button className="flex-1 py-2 bg-pars-gold/10 text-pars-gold rounded-lg hover:bg-pars-gold/20 transition-colors">
                      Delegate
                    </button>
                    <button className="px-4 py-2 border border-white/10 text-white/70 rounded-lg hover:bg-white/5 transition-colors">
                      Details
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
