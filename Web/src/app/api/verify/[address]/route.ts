import { NextRequest, NextResponse } from 'next/server'
import { ethers } from 'ethers'

const SHARDEUM_RPC = 'https://api-unstable.shardeum.org/'
const provider = new ethers.JsonRpcProvider(SHARDEUM_RPC)

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ address: string }> }
) {
  try {
    const { address } = await context.params

    // Validate address
    if (!ethers.isAddress(address)) {
      return NextResponse.json(
        {
          error: 'Invalid Ethereum address',
          address: address,
          verified: false
        },
        { status: 400 }
      )
    }

    // Simple verification using transaction count as proxy
    const txCount = await provider.getTransactionCount(address)
    const balance = await provider.getBalance(address)

    // Consider an address "verified" if it has made at least one transaction
    const verified = txCount > 0

    return NextResponse.json({
      address: address,
      hasSentTips: verified,
      transactionCount: txCount,
      balance: ethers.formatEther(balance),
      verified: verified,
      method: 'transaction_count_verification',
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('Error verifying address:', error)
    return NextResponse.json(
      {
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error',
        verified: false
      },
      { status: 500 }
    )
  }
}
