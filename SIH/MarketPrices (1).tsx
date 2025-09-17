'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { useLanguage } from '@/hooks/useLanguage'
import {
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Search,
  MapPin,
  Calendar,
  DollarSign,
  BarChart3,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  AlertCircle
} from 'lucide-react'

interface MarketPrice {
  id: string
  crop: string
  variety: string
  market: string
  state: string
  minPrice: number
  maxPrice: number
  modalPrice: number
  date: string
  unit: string
  trend: 'up' | 'down' | 'stable'
  change: number
}

interface MarketInsight {
  type: 'gainer' | 'decliner'
  crop: string
  change: number
  price: number
}

export default function MarketPrices() {
  const [prices, setPrices] = useState<MarketPrice[]>([])
  const [filteredPrices, setFilteredPrices] = useState<MarketPrice[]>([])
  const [selectedCrop, setSelectedCrop] = useState<string>('')
  const [selectedMarket, setSelectedMarket] = useState<string>('')
  const [selectedState, setSelectedState] = useState<string>('')
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [insights, setInsights] = useState<MarketInsight[]>([])
  const { t } = useLanguage()

  // Mock market data
  const mockPrices: MarketPrice[] = [
    {
      id: '1',
      crop: t('wheat'),
      variety: 'HD-2967',
      market: t('delhi'),
      state: 'Delhi',
      minPrice: 2100,
      maxPrice: 2300,
      modalPrice: 2200,
      date: '2024-01-15',
      unit: 'quintal',
      trend: 'up',
      change: 50
    },
    {
      id: '2',
      crop: t('rice'),
      variety: 'Basmati',
      market: t('mumbai'),
      state: 'Maharashtra',
      minPrice: 3500,
      maxPrice: 4000,
      modalPrice: 3750,
      date: '2024-01-15',
      unit: 'quintal',
      trend: 'down',
      change: -100
    },
    {
      id: '3',
      crop: t('cotton'),
      variety: 'Shankar-6',
      market: t('ahmedabad'),
      state: 'Gujarat',
      minPrice: 6500,
      maxPrice: 7200,
      modalPrice: 6850,
      date: '2024-01-15',
      unit: 'quintal',
      trend: 'up',
      change: 200
    },
    {
      id: '4',
      crop: t('sugarcane'),
      variety: 'Co-86032',
      market: t('lucknow'),
      state: 'Uttar Pradesh',
      minPrice: 350,
      maxPrice: 380,
      modalPrice: 365,
      date: '2024-01-15',
      unit: 'quintal',
      trend: 'stable',
      change: 0
    },
    {
      id: '5',
      crop: t('onion'),
      variety: 'Red',
      market: t('pune'),
      state: 'Maharashtra',
      minPrice: 800,
      maxPrice: 1200,
      modalPrice: 1000,
      date: '2024-01-15',
      unit: 'quintal',
      trend: 'up',
      change: 150
    },
    {
      id: '6',
      crop: t('potato'),
      variety: 'Jyoti',
      market: t('kolkata'),
      state: 'West Bengal',
      minPrice: 1200,
      maxPrice: 1500,
      modalPrice: 1350,
      date: '2024-01-15',
      unit: 'quintal',
      trend: 'down',
      change: -80
    },
    {
      id: '7',
      crop: t('tomato'),
      variety: 'Hybrid',
      market: t('bangalore'),
      state: 'Karnataka',
      minPrice: 1500,
      maxPrice: 2000,
      modalPrice: 1750,
      date: '2024-01-15',
      unit: 'quintal',
      trend: 'up',
      change: 300
    },
    {
      id: '8',
      crop: t('maize'),
      variety: 'Yellow',
      market: t('hyderabad'),
      state: 'Telangana',
      minPrice: 1800,
      maxPrice: 2100,
      modalPrice: 1950,
      date: '2024-01-15',
      unit: 'quintal',
      trend: 'stable',
      change: 10
    }
  ]

  const crops = [
    t('wheat'), t('rice'), t('cotton'), t('sugarcane'), t('maize'),
    t('soybean'), t('groundnut'), t('mustard'), t('sunflower'), t('chickpea'),
    t('onion'), t('potato'), t('tomato'), t('chilli'), t('turmeric')
  ]

  const markets = [
    t('delhi'), t('mumbai'), t('bangalore'), t('jaipur'), t('hyderabad'),
    t('chennai'), t('pune'), t('ahmedabad'), t('kolkata'), t('lucknow')
  ]

  const states = ['Delhi', 'Maharashtra', 'Karnataka', 'Rajasthan', 'Telangana', 'Tamil Nadu', 'Gujarat', 'West Bengal', 'Uttar Pradesh']

  useEffect(() => {
    // Load initial data
    fetchPrices()
  }, [])

  useEffect(() => {
    // Filter prices when filters change
    applyFilters()
  }, [prices, selectedCrop, selectedMarket, selectedState, searchTerm])

  const fetchPrices = async () => {
    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setPrices(mockPrices)
      
      // Generate market insights
      const gainers = mockPrices.filter(p => p.trend === 'up').slice(0, 3)
      const decliners = mockPrices.filter(p => p.trend === 'down').slice(0, 3)
      
      const marketInsights: MarketInsight[] = [
        ...gainers.map(p => ({ type: 'gainer' as const, crop: p.crop, change: p.change, price: p.modalPrice })),
        ...decliners.map(p => ({ type: 'decliner' as const, crop: p.crop, change: Math.abs(p.change), price: p.modalPrice }))
      ]
      
      setInsights(marketInsights)
    } catch (error) {
      console.error('Error fetching prices:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const applyFilters = () => {
    let filtered = prices

    if (selectedCrop) {
      filtered = filtered.filter(p => p.crop.toLowerCase().includes(selectedCrop.toLowerCase()))
    }

    if (selectedMarket) {
      filtered = filtered.filter(p => p.market.toLowerCase().includes(selectedMarket.toLowerCase()))
    }

    if (selectedState) {
      filtered = filtered.filter(p => p.state === selectedState)
    }

    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.variety.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.market.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredPrices(filtered)
  }

  const clearFilters = () => {
    setSelectedCrop('')
    setSelectedMarket('')
    setSelectedState('')
    setSearchTerm('')
  }

  const getTrendIcon = (trend: string, change: number) => {
    switch (trend) {
      case 'up':
        return <ArrowUpRight className="w-4 h-4 text-green-600" />
      case 'down':
        return <ArrowDownRight className="w-4 h-4 text-red-600" />
      case 'stable':
        return <Minus className="w-4 h-4 text-gray-600" />
      default:
        return <Minus className="w-4 h-4 text-gray-600" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'text-green-600'
      case 'down':
        return 'text-red-600'
      case 'stable':
        return 'text-gray-600'
      default:
        return 'text-gray-600'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-emerald-200 bg-gradient-to-r from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="w-6 h-6 text-emerald-600" />
            <span>{t('marketPrices')}</span>
          </CardTitle>
          <CardDescription>
            Real-time commodity prices from major agricultural markets across India.
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Market Insights */}
      {insights.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Price Gainers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-lg">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span>{t('priceGainers')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {insights.filter(i => i.type === 'gainer').map((insight, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <span className="font-medium">{insight.crop}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">₹{insight.price}</span>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      +₹{insight.change}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Price Decliners */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-lg">
                <TrendingDown className="w-5 h-5 text-red-600" />
                <span>{t('priceDecliners')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {insights.filter(i => i.type === 'decliner').map((insight, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <span className="font-medium">{insight.crop}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">₹{insight.price}</span>
                    <Badge variant="secondary" className="bg-red-100 text-red-800">
                      -₹{insight.change}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-lg">
            <Filter className="w-5 h-5" />
            <span>Filter & Search</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search crops..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={selectedCrop} onValueChange={setSelectedCrop}>
              <SelectTrigger>
                <SelectValue placeholder={t('selectCrop')} />
              </SelectTrigger>
              <SelectContent>
                {crops.map((crop) => (
                  <SelectItem key={crop} value={crop}>{crop}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedMarket} onValueChange={setSelectedMarket}>
              <SelectTrigger>
                <SelectValue placeholder={t('selectMarket')} />
              </SelectTrigger>
              <SelectContent>
                {markets.map((market) => (
                  <SelectItem key={market} value={market}>{market}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger>
                <SelectValue placeholder="Select State" />
              </SelectTrigger>
              <SelectContent>
                {states.map((state) => (
                  <SelectItem key={state} value={state}>{state}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex space-x-2">
              <Button variant="outline" onClick={clearFilters}>
                {t('clearFilters')}
              </Button>
              <Button onClick={fetchPrices} disabled={isLoading}>
                <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                {t('refresh')}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Price List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <BarChart3 className="w-5 h-5" />
              <span>{t('currentPriceList')}</span>
            </div>
            <Badge variant="outline" className="flex items-center space-x-1">
              <Calendar className="w-3 h-3" />
              <span>{new Date().toLocaleDateString()}</span>
            </Badge>
          </CardTitle>
          <CardDescription>
            Showing {filteredPrices.length} of {prices.length} markets
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">
              <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-emerald-600" />
              <p className="text-lg font-medium">{t('loading')} market data...</p>
            </div>
          ) : filteredPrices.length > 0 ? (
            <div className="space-y-3">
              {filteredPrices.map((price) => (
                <Card key={price.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-6 gap-4 items-center">
                      <div className="md:col-span-2">
                        <h4 className="font-semibold">{price.crop}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{price.variety}</p>
                      </div>

                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <div>
                          <p className="font-medium text-sm">{price.market}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">{price.state}</p>
                        </div>
                      </div>

                      <div className="text-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">{t('lowestPrice')}</p>
                        <p className="font-semibold">₹{price.minPrice}</p>
                      </div>

                      <div className="text-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">{t('highestPrice')}</p>
                        <p className="font-semibold">₹{price.maxPrice}</p>
                      </div>

                      <div className="text-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">{t('averagePrice')}</p>
                        <div className="flex items-center justify-center space-x-2">
                          <p className="font-bold text-lg">₹{price.modalPrice}</p>
                          <div className="flex items-center space-x-1">
                            {getTrendIcon(price.trend, price.change)}
                            {price.change !== 0 && (
                              <span className={`text-sm font-medium ${getTrendColor(price.trend)}`}>
                                {price.change > 0 ? '+' : ''}₹{price.change}
                              </span>
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-gray-600 dark:text-gray-400">per {price.unit}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                {t('noPricesFound')}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {t('tryChangingFilters')}
              </p>
              <Button onClick={clearFilters} variant="outline">
                {t('clearFilters')}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Market Tips */}
      <Card className="border-yellow-200 bg-yellow-50 dark:bg-yellow-900/20">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <DollarSign className="w-5 h-5 text-yellow-600" />
            <span>{t('marketTips')}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start space-x-2">
              <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full mt-2 flex-shrink-0"></span>
              <span>{t('monitorPricesRegularly')}</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full mt-2 flex-shrink-0"></span>
              <span>{t('compareMultipleMarkets')}</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full mt-2 flex-shrink-0"></span>
              <span>{t('chooseRightTimeToSell')}</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full mt-2 flex-shrink-0"></span>
              <span>{t('analyzeCostBenefitRatios')}</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}