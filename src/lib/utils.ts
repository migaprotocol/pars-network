import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatAddress(address: string): string {
  return address.slice(0, 6) + '...' + address.slice(-4)
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 2,
  }).format(num)
}

export function formatUptime(uptime: number): string {
  return (uptime * 100).toFixed(2) + '%'
}

export function calculateRewards(
  staked: number,
  apr: number,
  days: number
): number {
  return staked * (apr / 100) * (days / 365)
}
