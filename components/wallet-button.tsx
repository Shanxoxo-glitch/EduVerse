"use client"

import { Wallet, LogOut } from "lucide-react"
import { useWallet } from "@/components/wallet-provider"

export default function WalletButton() {
  const { address, isConnected, connect, disconnect } = useWallet()

  const shortenAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  return (
    <button
      onClick={isConnected ? disconnect : connect}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
        isConnected
          ? "bg-secondary/20 text-secondary border border-secondary/50 hover:border-secondary glow-gold"
          : "bg-accent/20 text-accent border border-accent/50 hover:border-accent glow-cyan"
      }`}
    >
      {isConnected ? (
        <>
          <LogOut size={18} />
          <span className="hidden sm:inline text-sm font-heading font-bold">
            {address ? shortenAddress(address) : "Disconnect"}
          </span>
        </>
      ) : (
        <>
          <Wallet size={18} />
          <span className="hidden sm:inline text-sm font-heading font-bold">Connect Wallet</span>
        </>
      )}
    </button>
  )
}
