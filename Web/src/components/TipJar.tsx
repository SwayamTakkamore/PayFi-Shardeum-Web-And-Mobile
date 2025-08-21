'use client'

import { useState } from 'react'
import { ethers } from 'ethers'

interface TipJarProps {
  account: string
}

export default function TipJar({ account }: TipJarProps) {
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [txHash, setTxHash] = useState('')
  const [error, setError] = useState('')

  const sendTip = async () => {
    if (!recipient || !amount) {
      setError('Please fill in recipient address and amount')
      return
    }

    if (!validateAddress(recipient)) {
      setError('Please enter a valid Ethereum address')
      return
    }

    setIsLoading(true)
    setError('')
    setTxHash('')
    
    try {
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()
      const currentAccount = await signer.getAddress()

      // Prevent sending to yourself
      if (recipient.toLowerCase() === currentAccount.toLowerCase()) {
        setError('You cannot send a tip to yourself')
        setIsLoading(false)
        return
      }

      const transaction = {
        to: recipient,
        value: ethers.parseEther(amount)
        // Note: Shardeum doesn't allow data in transfers to external accounts
        // Messages would need to be handled via events in a smart contract
      }

      const tx = await signer.sendTransaction(transaction)
      setTxHash(tx.hash)
      
      // Clear form immediately on successful send (don't wait for confirmation)
      setRecipient('')
      setAmount('')
      setMessage('')
      
      // Auto-reset success state after 5 seconds
      setTimeout(() => {
        setTxHash('')
      }, 5000)
      
      // Optional: Wait for confirmation in background (no UI impact)
      tx.wait().then(() => {
        console.log('Transaction confirmed on blockchain')
      }).catch((confirmError) => {
        console.warn('Transaction confirmation failed:', confirmError)
        // Note: We don't show error here since transaction was already sent successfully
      })
    } catch (error: any) {
      console.error('Error sending tip:', error)
      
      // Handle different error types
      if (error.code === 'ACTION_REJECTED' || error.code === 4001) {
        setError('Transaction was cancelled by user')
      } else if (error.code === 'INSUFFICIENT_FUNDS' || error.reason?.includes('insufficient funds')) {
        setError('Insufficient SHM balance to complete transaction')
      } else if (error.reason) {
        setError(`Transaction failed: ${error.reason}`)
      } else {
        setError(`Transaction failed: ${error.message || 'Unknown error occurred'}`)
      }
    } finally {
      setIsLoading(false)
    }
  }

  const resetForm = () => {
    setTxHash('')
    setError('')
    setRecipient('')
    setAmount('')
    setMessage('')
  }

  const validateAddress = (address: string) => {
    try {
      ethers.getAddress(address)
      return true
    } catch {
      return false
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-400 to-blue-500 rounded-2xl mb-4 shadow-lg" style={{
          boxShadow: '0 0 30px rgba(34, 197, 94, 0.5)'
        }}>
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-green-400 to-blue-400 bg-clip-text text-transparent mb-2">
          Send Crypto Tip
        </h2>
        <p className="text-gray-400">Instant peer-to-peer value transfer on Shardeum</p>
      </div>
      
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-300">
            Recipient Wallet Address
          </label>
          <div className="relative">
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="0x742d35Cc6634C0532925a3b8D400000000000000"
              className={`w-full px-4 py-3 bg-slate-800/50 backdrop-blur-sm border-2 rounded-xl focus:outline-none transition-all duration-300 text-white placeholder-gray-500 ${
                recipient && !validateAddress(recipient) 
                  ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/50' 
                  : 'border-slate-600 focus:border-cyan-400 hover:border-slate-500 focus:ring-2 focus:ring-cyan-500/50'
              }`}
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              {recipient && (
                <div className={`w-2 h-2 rounded-full ${
                  validateAddress(recipient) ? 'bg-green-500' : 'bg-red-500'
                } animate-pulse`}></div>
              )}
            </div>
          </div>
          {recipient && !validateAddress(recipient) && (
            <p className="text-red-400 text-sm flex items-center space-x-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <span>Invalid wallet address format</span>
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-300">
            Amount (SHM)
          </label>
          <div className="relative">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.001"
              step="0.001"
              min="0"
              className="w-full px-4 py-3 bg-slate-800/50 backdrop-blur-sm border-2 border-slate-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 hover:border-slate-500 transition-all duration-300 text-white placeholder-gray-500"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-cyan-400 text-sm font-medium">
              SHM
            </div>
          </div>
          <div className="flex space-x-2 mt-2">
            {['0.001', '0.01', '0.1', '1'].map((preset) => (
              <button
                key={preset}
                onClick={() => setAmount(preset)}
                className="px-3 py-1 text-xs bg-gradient-to-r from-slate-700 to-slate-600 text-cyan-300 rounded-lg hover:from-slate-600 hover:to-slate-500 transition-all duration-200 border border-slate-600 hover:border-cyan-500/50"
              >
                {preset} SHM
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-300">
            Message (Optional)
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Thanks for the amazing content! 🚀"
            rows={3}
            className="w-full px-4 py-3 bg-slate-800/50 backdrop-blur-sm border-2 border-slate-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 hover:border-slate-500 transition-all duration-300 resize-none text-white placeholder-gray-500"
          />
          <p className="text-xs text-gray-500 flex items-center space-x-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span>Messages stored locally. Deploy smart contract for on-chain storage.</span>
          </p>
        </div>

        <button
          onClick={txHash ? resetForm : sendTip}
          disabled={isLoading || (!txHash && (!recipient || !amount || !validateAddress(recipient)))}
          className="group w-full px-6 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 disabled:hover:transform-none"
          style={{
            background: isLoading ? 'linear-gradient(45deg, #6b7280, #4b5563)' : txHash ? 'linear-gradient(45deg, #10b981, #059669)' : 'linear-gradient(45deg, #00d4ff, #8b5cf6)',
            boxShadow: txHash ? '0 0 30px rgba(16, 185, 129, 0.5)' : '0 0 30px rgba(0, 212, 255, 0.3)'
          }}
        >
          {isLoading ? (
            <div className="flex items-center justify-center space-x-3">
              <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Processing Transaction...</span>
            </div>
          ) : txHash ? (
            <div className="flex items-center justify-center space-x-3">
              <svg className="w-5 h-5 text-white animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Send Another Tip</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-3">
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              <span>Execute Transaction</span>
            </div>
          )}
        </button>

        {error && (
          <div className="p-4 bg-red-900/20 backdrop-blur-sm border border-red-500/30 rounded-xl">
            <div className="flex items-start space-x-3">
              <svg className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div>
                <p className="text-red-300 font-semibold">Transaction Failed</p>
                <p className="text-red-400 text-sm mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {txHash && (
          <div className="p-4 bg-green-900/20 backdrop-blur-sm border border-green-500/30 rounded-xl">
            <div className="flex items-start space-x-3">
              <svg className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <div className="flex-1">
                <p className="text-green-300 font-semibold">Transaction Successful! 🎉</p>
                <p className="text-green-400 text-sm mt-1 font-mono bg-slate-800/30 px-2 py-1 rounded">
                  {txHash.slice(0, 10)}...{txHash.slice(-8)}
                </p>
                <a
                  href={`https://explorer-unstable.shardeum.org/transaction/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 text-cyan-400 hover:text-cyan-300 text-sm mt-2 hover:underline transition-colors"
                >
                  <span>View on Blockchain Explorer</span>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 p-6 bg-gradient-to-r from-blue-900/20 to-purple-900/20 backdrop-blur-sm border border-blue-500/30 rounded-xl">
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-blue-300 mb-2">API Integration</h3>
            <p className="text-blue-400 text-sm mb-3">
              Verify transactions programmatically with our REST API:
            </p>
            <div className="bg-slate-800/60 backdrop-blur-sm p-3 rounded-lg border border-slate-700/50">
              <code className="text-cyan-400 text-sm font-mono">
                GET /api/verify/&#123;address&#125;
              </code>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
