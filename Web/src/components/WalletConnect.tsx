'use client'

import { useState, useEffect } from 'react'

interface WalletConnectProps {
  account: string | null
  setAccount: (account: string | null) => void
}

declare global {
  interface Window {
    ethereum?: any
  }
}

export default function WalletConnect({ account, setAccount }: WalletConnectProps) {
  const [isConnecting, setIsConnecting] = useState(false)
  const [isSwitching, setIsSwitching] = useState(false)
  const [currentNetwork, setCurrentNetwork] = useState('')

  const SHARDEUM_NETWORK = {
    chainId: '0x1F90', // 8080 in hex - Unstablenet
    chainName: 'Shardeum Unstablenet',
    rpcUrls: [
      'https://api-unstable.shardeum.org/'
    ],
    nativeCurrency: {
      name: 'Shardeum',
      symbol: 'SHM',
      decimals: 18,
    },
    blockExplorerUrls: ['https://explorer-unstable.shardeum.org/'],
  }

  useEffect(() => {
    const checkConnection = async () => {
      if (typeof window.ethereum !== 'undefined') {
        try {
          const accounts = await window.ethereum.request({ method: 'eth_accounts' })
          if (accounts.length > 0) {
            setAccount(accounts[0])
            
            // Check current network
            const chainId = await window.ethereum.request({ method: 'eth_chainId' })
            if (chainId === SHARDEUM_NETWORK.chainId) {
              setCurrentNetwork('Shardeum Unstablenet ✅')
            } else {
              setCurrentNetwork(`Wrong Network (${chainId}) ❌`)
            }
          }
        } catch (error) {
          console.error('Error checking wallet connection:', error)
        }
      }
    }
    checkConnection()
  }, [setAccount, SHARDEUM_NETWORK.chainId])

  const addShardeumNetwork = async () => {
    try {
      await window.ethereum.request({
        method: 'wallet_addEthereumChain',
        params: [SHARDEUM_NETWORK],
      })
      return true
    } catch (error) {
      console.error('Error adding Shardeum network:', error)
      return false
    }
  }

  const switchToShardeum = async () => {
    setIsSwitching(true)
    try {
      console.log('Attempting to switch to Shardeum Unstablenet...')
      
      // First try to switch to existing network
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: SHARDEUM_NETWORK.chainId }],
      })
      
      console.log('Successfully switched to Shardeum Unstablenet')
      setCurrentNetwork('Shardeum Unstablenet ✅')
      alert('Successfully switched to Shardeum Unstablenet!')
      return true
      
    } catch (switchError: any) {
      console.log('Switch failed, attempting to add network...', switchError)
      
      // Network not found, add it
      if (switchError.code === 4902) {
        try {
          const added = await addShardeumNetwork()
          if (added) {
            alert('Shardeum Unstablenet added successfully!')
            return true
          } else {
            alert('Failed to add Shardeum Unstablenet. Please add manually.')
            return false
          }
        } catch (addError) {
          console.error('Error adding network:', addError)
          alert('Failed to add network. Please add manually in MetaMask.')
          return false
        }
      } else if (switchError.code === 4001) {
        // User rejected the request
        alert('Network switch was cancelled by user.')
        return false
      } else {
        console.error('Error switching network:', switchError)
        alert(`Failed to switch network: ${switchError.message || 'Unknown error'}`)
        return false
      }
    } finally {
      setIsSwitching(false)
    }
  }

  const connectWallet = async () => {
    if (typeof window.ethereum === 'undefined') {
      alert('Please install MetaMask!')
      return
    }

    setIsConnecting(true)
    try {
      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      })
      
      // Check if we're on the correct network
      const chainId = await window.ethereum.request({ method: 'eth_chainId' })
      if (chainId !== SHARDEUM_NETWORK.chainId) {
        const switched = await switchToShardeum()
        if (!switched) {
          alert('Please switch to Shardeum Unstablenet to use this DApp')
          setIsConnecting(false)
          return
        }
      }
      
      setAccount(accounts[0])
    } catch (error) {
      console.error('Error connecting wallet:', error)
    } finally {
      setIsConnecting(false)
    }
  }

  const disconnectWallet = () => {
    setAccount(null)
    setCurrentNetwork('')
  }

  const switchWallet = async () => {
    if (typeof window.ethereum === 'undefined') {
      alert('Please install MetaMask!')
      return
    }

    setIsConnecting(true)
    try {
      // Request account access (this will open MetaMask to select account)
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      })
      
      // Check if we're on the correct network
      const chainId = await window.ethereum.request({ method: 'eth_chainId' })
      if (chainId !== SHARDEUM_NETWORK.chainId) {
        const switched = await switchToShardeum()
        if (!switched) {
          alert('Please switch to Shardeum Unstablenet to use this DApp')
          setIsConnecting(false)
          return
        }
      }
      
      setAccount(accounts[0])
    } catch (error) {
      console.error('Error switching wallet:', error)
    } finally {
      setIsConnecting(false)
    }
  }

  if (account) {
    return (
      <div className="space-y-4">
        <div className="backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 shadow-2xl rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <div>
                <h3 className="text-lg font-semibold text-white">Wallet Connected</h3>
                <p className="text-gray-300 font-mono text-sm bg-slate-800/30 px-2 py-1 rounded">
                  {account.slice(0, 8)}...{account.slice(-6)}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={switchWallet}
                disabled={isConnecting}
                className="group px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                style={{
                  boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)'
                }}
              >
                {isConnecting ? (
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Switching...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                    </svg>
                    <span>Switch Wallet</span>
                  </div>
                )}
              </button>
              <button
                onClick={disconnectWallet}
                className="px-4 py-2 bg-red-500/80 text-white text-sm rounded-lg hover:bg-red-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 backdrop-blur-sm"
              >
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <span>Disconnect</span>
                </div>
              </button>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg border border-slate-700/50">
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium text-gray-300">
                Network: {currentNetwork || 'Checking...'}
              </span>
            </div>
            
            {!currentNetwork.includes('✅') && (
              <button
                onClick={switchToShardeum}
                disabled={isSwitching}
                className="px-3 py-1 bg-orange-500/80 text-white text-xs rounded-md hover:bg-orange-600 transition-all duration-200 disabled:opacity-50 backdrop-blur-sm"
              >
                {isSwitching ? 'Switching...' : 'Fix Network'}
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="text-center space-y-6">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-400 to-pink-500 rounded-2xl mb-4 shadow-lg" style={{
        boxShadow: '0 0 30px rgba(251, 146, 60, 0.5)'
      }}>
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      </div>
      
      <div>
        <h3 className="text-2xl font-bold text-white mb-2">Connect Your Wallet</h3>
        <p className="text-gray-400 mb-6 max-w-md mx-auto">
          Connect your MetaMask wallet to access the decentralized finance ecosystem on Shardeum Unstablenet.
        </p>
      </div>
      
      <button
        onClick={connectWallet}
        disabled={isConnecting}
        className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
        style={{
          background: 'linear-gradient(45deg, #00d4ff, #8b5cf6)',
          boxShadow: '0 0 30px rgba(0, 212, 255, 0.3)'
        }}
      >
        {isConnecting ? (
          <div className="flex items-center space-x-3">
            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Connecting...</span>
          </div>
        ) : (
          <div className="flex items-center space-x-3">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0L7.5 4.5h3V12h3V4.5h3L12 0z"/>
              <path d="M20.25 12a8.25 8.25 0 11-16.5 0 8.25 8.25 0 0116.5 0z" fill="none" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
            <span>Connect MetaMask</span>
          </div>
        )}
        
        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300"></div>
      </button>
      
      <div className="text-xs text-gray-500 space-y-2">
        <p>
          Don&apos;t have MetaMask? 
          <a href="https://metamask.io" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 hover:underline ml-1">
            Download here
          </a>
        </p>
        <div className="flex items-center justify-center space-x-4 pt-2">
          <div className="flex items-center space-x-1">
            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"></div>
            <span>Shardeum Unstablenet</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse"></div>
            <span>Chain ID: 8080</span>
          </div>
        </div>
      </div>
    </div>
  )
}
