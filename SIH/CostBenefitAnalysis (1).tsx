'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useLanguage } from '@/hooks/useLanguage'
import {
  Calculator,
  TrendingUp,
  TrendingDown,
  DollarSign,
  PieChart,
  BarChart3,
  Lightbulb,
  AlertCircle,
  Percent,
  IndianRupee,
  Leaf,
  MapPin
} from 'lucide-react'

interface CostData {
  seeds: number
  fertilizer: number
  pesticides: number
  labor: number
  irrigation: number
  machinery: number
  other: number
}

interface RevenueData {
  expectedYield: number
  marketPrice: number
  totalRevenue: number
}

interface AnalysisResult {
  totalCost: number
  totalRevenue: number
  profit: number
  profitMargin: number
  profitPerAcre: number
  breakEvenPrice: number
  roi: number
}

export default function CostBenefitAnalysis() {
  const [selectedCrop, setSelectedCrop] = useState<string>('')
  const [selectedMarket, setSelectedMarket] = useState<string>('')
  const [acreage, setAcreage] = useState<number>(1)
  const [costs, setCosts] = useState<CostData>({
    seeds: 0,
    fertilizer: 0,
    pesticides: 0,
    labor: 0,
    irrigation: 0,
    machinery: 0,
    other: 0
  })
  const [revenue, setRevenue] = useState<RevenueData>({
    expectedYield: 0,
    marketPrice: 0,
    totalRevenue: 0
  })
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null)
  const { t } = useLanguage()

  // Crop data with estimated costs and yields
  const cropData: Record<string, any> = {
    [t('wheat')]: {
      averageYield: 40, // quintals per acre
      averagePrice: 2200, // per quintal
      costs: {
        seeds: 2500,
        fertilizer: 4000,
        pesticides: 1500,
        labor: 8000,
        irrigation: 2000,
        machinery: 3000,
        other: 1000
      }
    },
    [t('rice')]: {
      averageYield: 35,
      averagePrice: 2800,
      costs: {
        seeds: 3000,
        fertilizer: 5000,
        pesticides: 2000,
        labor: 10000,
        irrigation: 4000,
        machinery: 2500,
        other: 1500
      }
    },
    [t('cotton')]: {
      averageYield: 8,
      averagePrice: 6500,
      costs: {
        seeds: 4000,
        fertilizer: 6000,
        pesticides: 8000,
        labor: 12000,
        irrigation: 5000,
        machinery: 4000,
        other: 2000
      }
    },
    [t('sugarcane')]: {
      averageYield: 500,
      averagePrice: 350,
      costs: {
        seeds: 15000,
        fertilizer: 8000,
        pesticides: 3000,
        labor: 25000,
        irrigation: 10000,
        machinery: 8000,
        other: 3000
      }
    },
    [t('maize')]: {
      averageYield: 25,
      averagePrice: 1950,
      costs: {
        seeds: 2000,
        fertilizer: 3500,
        pesticides: 1200,
        labor: 6000,
        irrigation: 2500,
        machinery: 2500,
        other: 800
      }
    },
    [t('tomato')]: {
      averageYield: 150,
      averagePrice: 1800,
      costs: {
        seeds: 5000,
        fertilizer: 8000,
        pesticides: 6000,
        labor: 15000,
        irrigation: 6000,
        machinery: 3000,
        other: 2000
      }
    }
  }

  const crops = [
    t('wheat'), t('rice'), t('cotton'), t('sugarcane'), 
    t('maize'), t('soybean'), t('groundnut'), t('mustard'), 
    t('sunflower'), t('chickpea'), t('tomato'), t('onion'), t('potato')
  ]

  const markets = [
    t('delhi'), t('mumbai'), t('bangalore'), t('jaipur'), t('hyderabad'),
    t('chennai'), t('pune'), t('ahmedabad'), t('kolkata'), t('lucknow')
  ]

  useEffect(() => {
    if (selectedCrop && cropData[selectedCrop]) {
      const data = cropData[selectedCrop]
      setCosts(data.costs)
      setRevenue({
        expectedYield: data.averageYield,
        marketPrice: data.averagePrice,
        totalRevenue: data.averageYield * data.averagePrice
      })
    }
  }, [selectedCrop])

  useEffect(() => {
    setRevenue(prev => ({
      ...prev,
      totalRevenue: prev.expectedYield * prev.marketPrice
    }))
  }, [revenue.expectedYield, revenue.marketPrice])

  const handleCostChange = (field: keyof CostData, value: string) => {
    const numValue = parseFloat(value) || 0
    setCosts(prev => ({ ...prev, [field]: numValue }))
  }

  const handleRevenueChange = (field: keyof RevenueData, value: string) => {
    const numValue = parseFloat(value) || 0
    if (field === 'totalRevenue') return // This is calculated
    setRevenue(prev => ({ ...prev, [field]: numValue }))
  }

  const calculateAnalysis = () => {
    const totalCost = Object.values(costs).reduce((sum, cost) => sum + cost, 0) * acreage
    const totalRevenue = revenue.totalRevenue * acreage
    const profit = totalRevenue - totalCost
    const profitMargin = totalRevenue > 0 ? (profit / totalRevenue) * 100 : 0
    const profitPerAcre = profit / acreage
    const breakEvenPrice = revenue.expectedYield > 0 ? totalCost / (revenue.expectedYield * acreage) : 0
    const roi = totalCost > 0 ? (profit / totalCost) * 100 : 0

    const result: AnalysisResult = {
      totalCost,
      totalRevenue,
      profit,
      profitMargin,
      profitPerAcre,
      breakEvenPrice,
      roi
    }

    setAnalysis(result)
  }

  const resetAnalysis = () => {
    setSelectedCrop('')
    setSelectedMarket('')
    setAcreage(1)
    setCosts({
      seeds: 0,
      fertilizer: 0,
      pesticides: 0,
      labor: 0,
      irrigation: 0,
      machinery: 0,
      other: 0
    })
    setRevenue({
      expectedYield: 0,
      marketPrice: 0,
      totalRevenue: 0
    })
    setAnalysis(null)
  }

  const getProfitabilityBadge = (profitMargin: number) => {
    if (profitMargin > 30) {
      return <Badge className="bg-green-500">Highly Profitable</Badge>
    } else if (profitMargin > 15) {
      return <Badge className="bg-blue-500">Profitable</Badge>
    } else if (profitMargin > 0) {
      return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Moderately Profitable</Badge>
    } else {
      return <Badge variant="destructive">Loss Making</Badge>
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-purple-200 bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calculator className="w-6 h-6 text-purple-600" />
            <span>{t('costBenefit')}</span>
          </CardTitle>
          <CardDescription>
            Calculate profitability and return on investment for your crops with detailed cost-benefit analysis.
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>{t('selectCrop')}</Label>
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
                </div>

                <div>
                  <Label>{t('selectMarket')}</Label>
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
                </div>
              </div>

              <div>
                <Label>Farm Area (Acres)</Label>
                <Input
                  type="number"
                  value={acreage}
                  onChange={(e) => setAcreage(parseFloat(e.target.value) || 1)}
                  placeholder="Enter farm area in acres"
                  min="0.1"
                  step="0.1"
                />
              </div>
            </CardContent>
          </Card>

          {/* Cost Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <DollarSign className="w-5 h-5" />
                <span>{t('productionCost')} (Per Acre)</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Seeds Cost (₹)</Label>
                  <Input
                    type="number"
                    value={costs.seeds}
                    onChange={(e) => handleCostChange('seeds', e.target.value)}
                    placeholder="0"
                  />
                </div>

                <div>
                  <Label>Fertilizer Cost (₹)</Label>
                  <Input
                    type="number"
                    value={costs.fertilizer}
                    onChange={(e) => handleCostChange('fertilizer', e.target.value)}
                    placeholder="0"
                  />
                </div>

                <div>
                  <Label>Pesticides Cost (₹)</Label>
                  <Input
                    type="number"
                    value={costs.pesticides}
                    onChange={(e) => handleCostChange('pesticides', e.target.value)}
                    placeholder="0"
                  />
                </div>

                <div>
                  <Label>Labor Cost (₹)</Label>
                  <Input
                    type="number"
                    value={costs.labor}
                    onChange={(e) => handleCostChange('labor', e.target.value)}
                    placeholder="0"
                  />
                </div>

                <div>
                  <Label>Irrigation Cost (₹)</Label>
                  <Input
                    type="number"
                    value={costs.irrigation}
                    onChange={(e) => handleCostChange('irrigation', e.target.value)}
                    placeholder="0"
                  />
                </div>

                <div>
                  <Label>Machinery Cost (₹)</Label>
                  <Input
                    type="number"
                    value={costs.machinery}
                    onChange={(e) => handleCostChange('machinery', e.target.value)}
                    placeholder="0"
                  />
                </div>
              </div>

              <div>
                <Label>Other Costs (₹)</Label>
                <Input
                  type="number"
                  value={costs.other}
                  onChange={(e) => handleCostChange('other', e.target.value)}
                  placeholder="Transport, storage, etc."
                />
              </div>
            </CardContent>
          </Card>

          {/* Revenue Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5" />
                <span>Revenue Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Expected Yield (Quintals/Acre)</Label>
                  <Input
                    type="number"
                    value={revenue.expectedYield}
                    onChange={(e) => handleRevenueChange('expectedYield', e.target.value)}
                    placeholder="0"
                    step="0.1"
                  />
                </div>

                <div>
                  <Label>{t('averageMarketPrice')} (₹/Quintal)</Label>
                  <Input
                    type="number"
                    value={revenue.marketPrice}
                    onChange={(e) => handleRevenueChange('marketPrice', e.target.value)}
                    placeholder="0"
                  />
                </div>
              </div>

              <div>
                <Label>Total Revenue Per Acre (₹)</Label>
                <Input
                  type="number"
                  value={revenue.totalRevenue}
                  disabled
                  className="bg-gray-50 dark:bg-gray-800"
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex space-x-3">
            <Button onClick={calculateAnalysis} className="flex-1" size="lg">
              <Calculator className="w-4 h-4 mr-2" />
              Calculate Analysis
            </Button>
            <Button variant="outline" onClick={resetAnalysis}>
              Reset
            </Button>
          </div>
        </div>

        {/* Results Section */}
        {analysis && (
          <div className="space-y-6 animate-fade-in">
            {/* Summary Cards */}
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Cost</p>
                      <p className="text-2xl font-bold text-red-600">{formatCurrency(analysis.totalCost)}</p>
                    </div>
                    <TrendingDown className="w-8 h-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Revenue</p>
                      <p className="text-2xl font-bold text-green-600">{formatCurrency(analysis.totalRevenue)}</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Net Profit</p>
                      <p className={`text-2xl font-bold ${analysis.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {formatCurrency(analysis.profit)}
                      </p>
                    </div>
                    {analysis.profit >= 0 ? 
                      <TrendingUp className="w-8 h-8 text-green-600" /> : 
                      <TrendingDown className="w-8 h-8 text-red-600" />
                    }
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Profit Margin</p>
                      <p className={`text-2xl font-bold ${analysis.profitMargin >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {analysis.profitMargin.toFixed(1)}%
                      </p>
                    </div>
                    <Percent className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Detailed Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <BarChart3 className="w-5 h-5" />
                    <span>Detailed Analysis</span>
                  </div>
                  {getProfitabilityBadge(analysis.profitMargin)}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex justify-between">
                    <span className="font-medium">{t('profitPerAcre')}:</span>
                    <span className={analysis.profitPerAcre >= 0 ? 'text-green-600' : 'text-red-600'}>
                      {formatCurrency(analysis.profitPerAcre)}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="font-medium">Break-even Price:</span>
                    <span className="text-orange-600">
                      {formatCurrency(analysis.breakEvenPrice)}/quintal
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="font-medium">Return on Investment:</span>
                    <span className={analysis.roi >= 0 ? 'text-green-600' : 'text-red-600'}>
                      {analysis.roi.toFixed(1)}%
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="font-medium">Farm Area:</span>
                    <span>{acreage} acres</span>
                  </div>
                </div>

                {/* Cost Breakdown Chart */}
                <div className="border-t pt-4">
                  <h4 className="font-medium mb-3">Cost Breakdown (Per Acre)</h4>
                  <div className="space-y-2">
                    {Object.entries(costs).map(([key, value]) => {
                      const totalCostPerAcre = Object.values(costs).reduce((sum, cost) => sum + cost, 0)
                      const percentage = totalCostPerAcre > 0 ? (value / totalCostPerAcre) * 100 : 0
                      return (
                        <div key={key} className="flex items-center justify-between text-sm">
                          <span className="capitalize">{key}:</span>
                          <div className="flex items-center space-x-2">
                            <span>{formatCurrency(value)}</span>
                            <span className="text-gray-500">({percentage.toFixed(1)}%)</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card className="border-blue-200 bg-blue-50 dark:bg-blue-900/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Lightbulb className="w-5 h-5 text-blue-600" />
                  <span>{t('recommendation')}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span>{t('monitorPricesRegularly')}</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span>{t('compareMultipleMarkets')}</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span>{t('chooseRightTimeToSell')}</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span>Consider value addition and direct marketing to increase profits</span>
                  </li>
                  {analysis.profitMargin < 15 && (
                    <li className="flex items-start space-x-2">
                      <AlertCircle className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
                      <span className="text-orange-700 dark:text-orange-300">
                        Consider optimizing costs or exploring higher-value crops for better profitability
                      </span>
                    </li>
                  )}
                </ul>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}