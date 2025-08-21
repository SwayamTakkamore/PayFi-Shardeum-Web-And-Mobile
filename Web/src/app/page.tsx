'use client'

import { useState } from 'react'
import TipJar from '@/components/TipJar'
import WalletConnect from '@/components/WalletConnect'

export default function Home() {
  const [account, setAccount] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Floating Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl floating-animation"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl floating-animation" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl floating-animation" style={{animationDelay: '4s'}}></div>
        
        {/* Cyber Grid Background */}
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
        
        {/* Floating Particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-purple-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-1/3 left-1/2 w-1.5 h-1.5 bg-pink-400 rounded-full animate-pulse" style={{animationDelay: '3s'}}></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="px-6 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-xl flex items-center justify-center shadow-2xl" style={{
                    boxShadow: '0 0 30px rgba(0, 212, 255, 0.5), 0 0 60px rgba(139, 92, 246, 0.3)'
                  }}>
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
                    </svg>
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    CryptoTip
                  </h1>
                  <p className="text-cyan-300 text-sm">Next-Gen PayFi Protocol</p>
                </div>
              </div>
              
              <div className="hidden md:flex items-center space-x-6">
                <div className="flex items-center space-x-2 text-sm">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-gray-300">Shardeum Live</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <svg className="w-4 h-4 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  <span className="text-gray-300">Verified Smart Contracts</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="px-6 pb-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-8">
              
              {/* Left Column - Hero & Features */}
              <div className="lg:col-span-5 space-y-8">
                
                {/* Hero Section */}
                <div className="backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 shadow-2xl rounded-3xl p-8 text-center" style={{
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                }}>
                  <div className="mb-6">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl mb-4 border border-cyan-500/30" style={{
                      boxShadow: '0 0 40px rgba(0, 212, 255, 0.3)'
                    }}>
                      <svg className="w-10 h-10 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                      Lightning Fast Payments
                    </h2>
                    <p className="text-gray-300 text-lg leading-relaxed">
                      Experience the future of digital payments with instant, secure, and gasless transactions on Shardeum&apos;s cutting-edge blockchain.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gradient-to-br from-cyan-500/20 to-transparent p-4 rounded-xl border border-cyan-500/30">
                      <div className="text-3xl mb-2">⚡</div>
                      <div className="text-cyan-400 font-semibold text-sm">Instant</div>
                      <div className="text-gray-400 text-xs">&lt; 2s confirmation</div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-500/20 to-transparent p-4 rounded-xl border border-purple-500/30">
                      <div className="text-3xl mb-2">🔒</div>
                      <div className="text-purple-400 font-semibold text-sm">Secure</div>
                      <div className="text-gray-400 text-xs">Military-grade encryption</div>
                    </div>
                    <div className="bg-gradient-to-br from-pink-500/20 to-transparent p-4 rounded-xl border border-pink-500/30">
                      <div className="text-3xl mb-2">💎</div>
                      <div className="text-pink-400 font-semibold text-sm">Low Cost</div>
                      <div className="text-gray-400 text-xs">Micro transaction fees</div>
                    </div>
                    <div className="bg-gradient-to-br from-green-500/20 to-transparent p-4 rounded-xl border border-green-500/30">
                      <div className="text-3xl mb-2">🌐</div>
                      <div className="text-green-400 font-semibold text-sm">Global</div>
                      <div className="text-gray-400 text-xs">Borderless payments</div>
                    </div>
                  </div>
                </div>

                {/* Blockchain Stats */}
                <div className="backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 shadow-2xl rounded-3xl p-6">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                    <svg className="w-6 h-6 text-cyan-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    Network Analytics
                  </h3>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="border-r border-white/20">
                      <div className="text-2xl font-bold text-cyan-400">8080</div>
                      <div className="text-xs text-gray-400 uppercase tracking-wider">Chain ID</div>
                    </div>
                    <div className="border-r border-white/20">
                      <div className="text-2xl font-bold text-purple-400">SHM</div>
                      <div className="text-xs text-gray-400 uppercase tracking-wider">Native Token</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-400">99.9%</div>
                      <div className="text-xs text-gray-400 uppercase tracking-wider">Uptime</div>
                    </div>
                  </div>
                </div>

                {/* Developer API */}
                <div className="backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 shadow-2xl rounded-3xl p-6">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                    <svg className="w-6 h-6 text-purple-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                    Developer SDK
                  </h3>
                  <div className="space-y-3">
                    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
                      <div className="flex items-center justify-between mb-2">
                        <code className="text-cyan-400 text-sm font-mono">GET /api/verify/&#123;address&#125;</code>
                        <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">LIVE</span>
                      </div>
                      <p className="text-gray-400 text-xs">Real-time transaction verification</p>
                    </div>
                    <button className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 text-sm" style={{
                      background: 'linear-gradient(45deg, #00d4ff, #8b5cf6, #00d4ff)',
                      backgroundSize: '200% 200%'
                    }}>
                      <div className="flex items-center justify-center space-x-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span>View Documentation</span>
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column - Wallet & Tip Form */}
              <div className="lg:col-span-7">
                <div className="space-y-6">
                  <div className="backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 shadow-2xl rounded-3xl p-8">
                    <WalletConnect account={account} setAccount={setAccount} />
                  </div>
                  
                  {account && (
                    <div className="backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 shadow-2xl rounded-3xl p-8">
                      <TipJar account={account} />
                    </div>
                  )}
                  
                  {!account && (
                    <div className="backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 shadow-2xl rounded-3xl p-12 text-center">
                      <div className="w-24 h-24 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-cyan-500/30" style={{
                        boxShadow: '0 0 40px rgba(0, 212, 255, 0.3)'
                      }}>
                        <svg className="w-12 h-12 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-4">Enter the Metaverse</h3>
                      <p className="text-gray-400 max-w-md mx-auto mb-6">
                        Connect your Web3 wallet to unlock the power of decentralized finance and instant global payments.
                      </p>
                      <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                          <span>MetaMask Ready</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                          <span>Unstablenet Active</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="px-6 py-8 border-t border-white/10">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-gray-400">
                <span>© 2025 CryptoTip Protocol</span>
                <span>•</span>
                <span>Built on Shardeum</span>
                <span>•</span>
                <span>Open Source</span>
              </div>
              <div className="flex items-center space-x-4">
                <a href="https://github.com/Yash11778/Tip-Jar" target="_blank" rel="noopener noreferrer" 
                   className="text-gray-400 hover:text-cyan-400 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.373 0 12 0 17.302 3.438 21.8 8.207 23.387c.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>

      <style jsx>{`
        @keyframes floating-animation {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(-5px) rotate(-1deg); }
        }
        
        .floating-animation {
          animation: floating-animation 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
