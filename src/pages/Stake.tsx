import { useState } from 'react'
import { useAccount } from 'wagmi'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Coins, Clock, TrendingUp, Info } from 'lucide-react'
import { formatNumber, calculateRewards } from '@/lib/utils'

const stakingPeriods = [
  { days: 30, label: '1 Month', apr: 4.0 },
  { days: 90, label: '3 Months', apr: 5.5 },
  { days: 180, label: '6 Months', apr: 7.0 },
  { days: 365, label: '1 Year', apr: 9.0 },
  { days: 730, label: '2 Years', apr: 11.0 },
]

export function Stake() {
  const { isConnected } = useAccount()
  const [amount, setAmount] = useState('')
  const [selectedPeriod, setSelectedPeriod] = useState(stakingPeriods[3])

  const stakeAmount = parseFloat(amount) || 0
  const estimatedRewards = calculateRewards(stakeAmount, selectedPeriod.apr, selectedPeriod.days)

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="gradient-text">Stake Tokens</span>
          </h1>
          <p className="text-white/60 mb-8">
            Stake to validators and earn rewards for securing the network.
          </p>

          {!isConnected ? (
            <div className="glass-card p-12 text-center">
              <Coins className="w-12 h-12 text-pars-gold mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-4">Connect Your Wallet</h2>
              <p className="text-white/60 mb-6">
                Connect your EVM wallet to start staking.
              </p>
              <ConnectButton />
            </div>
          ) : (
            <div className="space-y-6">
              {/* Amount Input */}
              <div className="glass-card p-6">
                <h2 className="font-semibold mb-4 flex items-center gap-2">
                  <Coins className="w-5 h-5 text-pars-gold" />
                  Stake Amount
                </h2>

                <div>
                  <label className="block text-sm text-white/60 mb-2">Amount (ETH)</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full bg-pars-deep border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-pars-gold"
                    />
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 text-pars-gold text-sm hover:underline">
                      MAX
                    </button>
                  </div>
                  <p className="text-xs text-white/40 mt-1">Balance: 0.00 ETH</p>
                </div>

                <div className="mt-4 p-3 bg-pars-gold/10 rounded-lg flex items-start gap-2">
                  <Info className="w-4 h-4 text-pars-gold mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-white/70">
                    Staked tokens are delegated to validators. Longer staking periods earn higher APR.
                  </p>
                </div>
              </div>

              {/* Staking Period */}
              <div className="glass-card p-6">
                <h2 className="font-semibold mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-pars-gold" />
                  Staking Period
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {stakingPeriods.map((period) => (
                    <button
                      key={period.days}
                      onClick={() => setSelectedPeriod(period)}
                      className={"p-4 rounded-lg border transition-all " +
                        (selectedPeriod.days === period.days
                          ? 'border-pars-gold bg-pars-gold/10'
                          : 'border-white/10 hover:border-white/20')
                      }
                    >
                      <p className="font-semibold">{period.label}</p>
                      <p className="text-sm text-pars-gold">{period.apr}% APR</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Preview */}
              <div className="glass-card p-6">
                <h2 className="font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-pars-gold" />
                  Staking Preview
                </h2>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-white/60">Amount to stake</span>
                    <span>{formatNumber(stakeAmount)} ETH</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Staking period</span>
                    <span>{selectedPeriod.label}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">APR</span>
                    <span className="text-pars-gold">{selectedPeriod.apr}%</span>
                  </div>
                  <div className="border-t border-white/10 pt-3 flex justify-between">
                    <span className="text-white/60">Estimated rewards</span>
                    <span className="text-xl font-bold gradient-text">{formatNumber(estimatedRewards)} ETH</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                disabled={stakeAmount === 0}
                className="w-full py-4 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {stakeAmount === 0 ? 'Enter Amount' : 'Stake Tokens'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
