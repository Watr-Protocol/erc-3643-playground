/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
// import { publicClient } from "@/lib/viemClient"; // Or use wagmi's client
import { parseAbiItem } from 'viem'
import {
  Coins,
  Send,
  Snowflake,
  Unlock,
  Info,
  AlertTriangle,
  TrendingUp,
  Hash,
  DollarSign,
} from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { writeContract, readContract } from '@wagmi/core'
import ERC3643TokenABI from '../../../contracts-abi-files/ERC3643TokenABI.json'
import { usePublicClient } from 'wagmi'
import { CONTRACT_ADDRESSES } from '@/lib/config'

interface TokenTransaction {
  type: 'mint' | 'transfer' | 'freeze' | 'unfreeze'
  userAddress: string
  amount?: string
  timestamp: string
  status: 'success' | 'failed'
}

interface TokenDetails {
  name: string
  symbol: string
  totalSupply: string
  decimals: number
}

const ERC3643TokenAddress =
  CONTRACT_ADDRESSES.ERC3643_CONTRACT_ADDRESS as `0x${string}`

export function TokenManagerTab() {
  const [transactions, setTransactions] = useState<TokenTransaction[]>([])
  const [mintForm, setMintForm] = useState({ address: '', amount: '' })
  const [tokenDetails, setTokenDetails] = useState<TokenDetails | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [isLoadingDetails, setIsLoadingDetails] = useState(true)
  const { toast } = useToast()
  const publicClient = usePublicClient()

  const fetchRecentTransactions = async () => {
    const parsedMintEvent = parseAbiItem(
      'event TokensMinted(address indexed to, uint256 amount)'
    )
    const parsedForcedTransferEvent = parseAbiItem(
      'event ForcedTransfer(address indexed from, address indexed to, uint256 amount)'
    )
    try {
      const logs = await publicClient.getLogs({
        address: ERC3643TokenAddress,
        fromBlock: BigInt(0), // or specify the block range you want
        toBlock: 'latest' as const,
        events: [parsedMintEvent, parsedForcedTransferEvent] as const,
      })

      const parsedTxs: TokenTransaction[] = logs.map(log => {
        if (log.eventName === 'TokensMinted') {
          return {
            type: 'mint',
            userAddress: log.args.to || '', // Ensure userAddress is always a string
            amount: (log.args.amount ?? 0).toString(),
            timestamp: new Date().toISOString(),
            status: 'success',
          }
        } else if (log.eventName === 'ForcedTransfer') {
          return {
            type: 'transfer',
            userAddress: `${log.args.from} → ${log.args.to}`,
            amount: (log.args.amount ?? 0).toString(),
            timestamp: new Date().toISOString(),
            status: 'success',
          }
        } else {
          // fallback type safety
          return {
            type: 'mint', // or throw error
            userAddress: '',
            amount: '0',
            timestamp: new Date().toISOString(),
            status: 'failed',
          }
        }
      })
      setTransactions(parsedTxs.reverse())
    } catch (error) {
      console.error('Failed to fetch events', error)
    }
  }

  useEffect(() => {
    fetchRecentTransactions()
  }, [transactions])

  // Fetch token details on component mount
  useEffect(() => {
    fetchTokenDetails()
  }, [])

  const fetchTokenDetails = async () => {
    try {
      setIsLoadingDetails(true)

      const [name, symbol, totalSupply, decimals] = await Promise.all([
        readContract({
          address: ERC3643TokenAddress,
          abi: ERC3643TokenABI,
          functionName: 'name',
        }),
        readContract({
          address: ERC3643TokenAddress,
          abi: ERC3643TokenABI,
          functionName: 'symbol',
        }),
        readContract({
          address: ERC3643TokenAddress,
          abi: ERC3643TokenABI,
          functionName: 'totalSupply',
        }),
        readContract({
          address: ERC3643TokenAddress,
          abi: ERC3643TokenABI,
          functionName: 'decimals',
        }),
      ])

      setTokenDetails({
        name: name as string,
        symbol: symbol as string,
        totalSupply: (totalSupply as bigint).toString(),
        decimals: decimals as number,
      })
    } catch (error) {
      console.error('Failed to fetch token details:', error)
      toast({
        title: 'Failed to load token details',
        description: 'Could not fetch contract information',
        variant: 'destructive',
      })
    } finally {
      setIsLoadingDetails(false)
    }
  }

  const handleMintTokens = async () => {
    if (!mintForm.address || !mintForm.amount) {
      toast({
        title: 'Missing Information',
        description: 'Please provide both recipient address and amount',
        variant: 'destructive',
      })
      return
    }

    setIsProcessing(true)

    try {
      const result = await writeContract({
        address: ERC3643TokenAddress,
        abi: ERC3643TokenABI,
        functionName: 'mint',
        args:
          mintForm.address && mintForm.amount
            ? [mintForm.address, mintForm.amount]
            : undefined,
        // enabled: !!mintForm.address && mintForm.amount,
      })
      if (result) {
        console.log('result', result)
        toast({
          title: 'Tokens Minted Successfully',
          description: `${
            mintForm.amount
          } tokens minted to ${mintForm.address.slice(
            0,
            6
          )}...${mintForm.address.slice(-4)}`,
          variant: 'default',
        })

        // Refresh token details after minting
        await fetchTokenDetails()
      }

      setMintForm({ address: '', amount: '' })
    } catch (error: any) {
      toast({
        title: 'Minting Failed',
        description: 'Transaction failed. Please try again.',
        variant: 'destructive',
      })
      console.log('error', error)
    } finally {
      setIsProcessing(false)
    }
  }

  const formatAddress = (addr: string) => {
    if (addr.includes('→')) return addr
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  const formatTimestamp = (timestamp: string) => {
    return (
      new Date(timestamp).toLocaleDateString() +
      ' ' +
      new Date(timestamp).toLocaleTimeString()
    )
  }

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'mint':
        return <Coins className="h-4 w-4" />
      case 'transfer':
        return <Send className="h-4 w-4" />
      case 'freeze':
        return <Snowflake className="h-4 w-4" />
      case 'unfreeze':
        return <Unlock className="h-4 w-4" />
      default:
        return <Coins className="h-4 w-4" />
    }
  }

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'mint':
        return 'bg-success/70 text-success-foreground'
      case 'transfer':
        return 'bg-primary/70 text-primary-foreground'
      case 'freeze':
        return 'bg-destructive/70 text-destructive-foreground'
      case 'unfreeze':
        return 'bg-warning/70 text-warning-foreground'
      default:
        return 'bg-secondary/70 text-secondary-foreground'
    }
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="mint" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-secondary/50">
          <TabsTrigger value="mint">Mint Tokens</TabsTrigger>
        </TabsList>

        <TabsContent value="mint">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Coins className="h-5 w-5" />
                  Mint ERC-3643 Tokens
                </CardTitle>
                <CardDescription>
                  Mint tokens to eligible users with valid identity and claims
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <Info className="h-4 w-4 text-primary mt-0.5" />
                  <p className="text-sm text-muted-foreground">
                    Only users with verified identity and valid claims can
                    receive tokens. The compliance contract automatically
                    validates eligibility.
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <Label htmlFor="mint-address">Recipient Address</Label>
                    <Input
                      id="mint-address"
                      placeholder="0x..."
                      value={mintForm.address}
                      onChange={e =>
                        setMintForm({ ...mintForm, address: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <Label htmlFor="mint-amount">Amount</Label>
                    <Input
                      id="mint-amount"
                      type="number"
                      placeholder="100"
                      value={mintForm.amount}
                      onChange={e =>
                        setMintForm({ ...mintForm, amount: e.target.value })
                      }
                    />
                  </div>

                  <Button
                    onClick={handleMintTokens}
                    className="w-full"
                    variant="default"
                    disabled={isProcessing}
                  >
                    {isProcessing ? 'Minting...' : 'Mint Tokens'}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Token Details
                </CardTitle>
                <CardDescription>
                  ERC-3643 compliant token contract information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {isLoadingDetails ? (
                  <div className="space-y-3">
                    <div className="h-4 bg-secondary/50 rounded animate-pulse" />
                    <div className="h-4 bg-secondary/50 rounded animate-pulse" />
                    <div className="h-4 bg-secondary/50 rounded animate-pulse" />
                    <div className="h-4 bg-secondary/50 rounded animate-pulse" />
                  </div>
                ) : tokenDetails ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Hash className="h-4 w-4 text-primary" />
                          <Label className="text-sm font-medium">
                            Token Name
                          </Label>
                        </div>
                        <p className="text-sm text-muted-foreground font-mono bg-secondary/30 p-2 rounded">
                          {tokenDetails.name}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <DollarSign className="h-4 w-4 text-primary" />
                          <Label className="text-sm font-medium">Symbol</Label>
                        </div>
                        <p className="text-sm text-muted-foreground font-mono bg-secondary/30 p-2 rounded">
                          {tokenDetails.symbol}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Coins className="h-4 w-4 text-primary" />
                          <Label className="text-sm font-medium">
                            Total Supply
                          </Label>
                        </div>
                        <p className="text-sm text-muted-foreground font-mono bg-secondary/30 p-2 rounded">
                          {parseFloat(tokenDetails.totalSupply)}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Info className="h-4 w-4 text-primary" />
                          <Label className="text-sm font-medium">
                            Decimals
                          </Label>
                        </div>
                        <p className="text-sm text-muted-foreground font-mono bg-secondary/30 p-2 rounded">
                          {tokenDetails.decimals}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Hash className="h-4 w-4 text-primary" />
                        <Label className="text-sm font-medium">
                          Contract Address
                        </Label>
                      </div>
                      <p className="text-xs text-muted-foreground font-mono bg-secondary/30 p-2 rounded break-all">
                        {ERC3643TokenAddress}
                      </p>
                    </div>

                    <Button
                      onClick={fetchTokenDetails}
                      variant="outline"
                      size="sm"
                      className="w-full"
                      disabled={isLoadingDetails}
                    >
                      Refresh Details
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <AlertTriangle className="h-8 w-8 mx-auto mb-2 text-destructive" />
                    <p className="text-sm text-muted-foreground">
                      Failed to load token details
                    </p>
                    <Button
                      onClick={fetchTokenDetails}
                      variant="outline"
                      size="sm"
                      className="mt-2"
                    >
                      Retry
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <Card className="bg-gradient-card shadow-card">
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Token management operations history</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {transactions.map((tx, index) => (
              <div
                key={index}
                className="p-3 rounded-lg border border-border bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Badge className={getTransactionColor(tx.type)}>
                      {getTransactionIcon(tx.type)}
                      {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
                    </Badge>
                    <div>
                      <p className="text-sm font-medium">
                        {formatAddress(tx.userAddress)}
                      </p>
                      {tx.amount && (
                        <p className="text-xs text-muted-foreground">
                          Amount: {tx.amount}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">
                      {formatTimestamp(tx.timestamp)}
                    </p>
                    <Badge
                      variant={
                        tx.status === 'success' ? 'default' : 'destructive'
                      }
                      className="text-xs"
                    >
                      {tx.status}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}

            {transactions.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Coins className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No transactions yet</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
