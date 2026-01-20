import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { mainnet, arbitrum, base, polygon } from 'wagmi/chains'

// Lux Network chain configuration
const lux = {
  id: 7777,
  name: 'Lux Network',
  nativeCurrency: { name: 'LUX', symbol: 'LUX', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://api.lux.network'] },
  },
  blockExplorers: {
    default: { name: 'Lux Explorer', url: 'https://explore.lux.network' },
  },
} as const

export const wagmiConfig = getDefaultConfig({
  appName: 'PARS Network',
  projectId: process.env.VITE_WALLET_CONNECT_PROJECT_ID || 'pars-network',
  chains: [mainnet, arbitrum, base, polygon, lux],
  ssr: false,
})

// Validator contract addresses
export const CONTRACTS = {
  mainnet: {
    ValidatorRegistry: '0x0000000000000000000000000000000000000000',
    StakingPool: '0x0000000000000000000000000000000000000000',
    RewardsDistributor: '0x0000000000000000000000000000000000000000',
  },
  arbitrum: {
    ValidatorRegistry: '0x0000000000000000000000000000000000000000',
    StakingPool: '0x0000000000000000000000000000000000000000',
    RewardsDistributor: '0x0000000000000000000000000000000000000000',
  },
  base: {
    ValidatorRegistry: '0x0000000000000000000000000000000000000000',
    StakingPool: '0x0000000000000000000000000000000000000000',
    RewardsDistributor: '0x0000000000000000000000000000000000000000',
  },
  polygon: {
    ValidatorRegistry: '0x0000000000000000000000000000000000000000',
    StakingPool: '0x0000000000000000000000000000000000000000',
    RewardsDistributor: '0x0000000000000000000000000000000000000000',
  },
  lux: {
    ValidatorRegistry: '0x0000000000000000000000000000000000000000',
    StakingPool: '0x0000000000000000000000000000000000000000',
    RewardsDistributor: '0x0000000000000000000000000000000000000000',
  },
} as const
