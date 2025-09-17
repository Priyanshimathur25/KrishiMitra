'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Calculator, 
  TrendingUp, 
  TrendingDown,
  IndianRupee,
  Sprout,
  DollarSign,
  BarChart3,
  Info,
  Lightbulb
} from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'

interface CostBenefitAnalysisProps {
  voiceEnabled: boolean
  onSpeak: (text: string) => void
}

interface CropData {
  name: string
  costPerAcre: number
  expectedYieldPerAcre: number
  averagePricePerKg: number
  seasonLength: number
}

const cropDatabase: Record<string, CropData> = {
  wheat: {
    name: 'Wheat',
    costPerAcre: 15000,
    expectedYieldPerAcre: 2500,
    averagePricePerKg: 2.5,
    seasonLength: 120
  },
  rice: {
    name: 'Rice',
    costPerAcre: 18000,
    expectedYieldPerAcre: 3000,
    averagePricePerKg: 3.0,
    seasonLength: 150
  },
  cotton: {
    name: 'Cotton',
    costPerAcre: 25000,
    expectedYieldPerAcre: 400,
    averagePricePerKg: 45,
    seasonLength: 180
  },
  sugarcane: {
    name: 'Sugarcane',
    costPerAcre: 35000,
    expectedYieldPerAcre: 40000,
    averagePricePerKg: 0.35,
    seasonLength: 365
  },
  maize: {
    name: 'Maize',
    costPerAcre: 12000,
    expectedYieldPerAcre: 2800,
    averagePricePerKg: 2.2,
    seasonLength: 90
  },
  soybean: {
    name: 'Soybean',
    costPerAcre: 16000,
    expectedYieldPerAcre: 1800,
    averagePricePerKg: 4.5,
    seasonLength: 120
  },
  groundnut: {
    name: 'Groundnut',
    costPerAcre: 14000,
    expectedYieldPerAcre: 1200,
    averagePricePerKg: 6.0,
    seasonLength: 110
  },
  mustard: {
    name: 'Mustard',
    costPerAcre: 8000,
    expectedYieldPerAcre: 800,
    averagePricePerKg: 8.0,
    seasonLength: 100
  },
  sunflower: {
    name: 'Sunflower',
    costPerAcre: 10000,
    expectedYieldPerAcre: 900,
    averagePricePerKg: 7.5,
    seasonLength: 95
  },
  chickpea: {
    name: 'Chickpea',
    costPerAcre: 12000,
    expectedYieldPerAcre: 1000,
    averagePricePerKg: 9.0,
    seasonLength: 120
  },
  pigeon_pea: {
    name: 'Pigeon Pea',
    costPerAcre: 11000,
    expectedYieldPerAcre: 800,
    averagePricePerKg: 8.5,
    seasonLength: 150
  },
  lentil: {
    name: 'Lentil',
    costPerAcre: 10000,
    expectedYieldPerAcre: 700,
    averagePricePerKg: 12.0,
    seasonLength: 110
  }
}

export function CostBenefitAnalysis({ voiceEnabled, onSpeak }: CostBenefitAnalysisProps) {
  const { t, language } = useLanguage()
  const [selectedCrop, setSelectedCrop] = useState('')
  const [landArea, setLandArea] = useState('')
  const [marketPrice, setMarketPrice] = useState('')
  const [analysis, setAnalysis] = useState<any>(null)
  const [isCalculating, setIsCalculating] = useState(false)

  const calculateProfit = () => {
    if (!selectedCrop || !landArea || !marketPrice) return

    setIsCalculating(true)
    
    // Simulate calculation delay
    setTimeout(() => {
      const crop = cropDatabase[selectedCrop]
      const area = parseFloat(landArea)
      const price = parseFloat(marketPrice)

      const totalCost = crop.costPerAcre * area
      const totalYield = crop.expectedYieldPerAcre * area
      const totalRevenue = totalYield * price
      const netProfit = totalRevenue - totalCost
      const profitMargin = (netProfit / totalRevenue) * 100
      const roiPercentage = (netProfit / totalCost) * 100

      const result = {
        crop: crop.name,
        area,
        totalCost,
        totalYield,
        totalRevenue,
        netProfit,
        profitMargin,
        roiPercentage,
        costPerKg: totalCost / totalYield,
        revenuePerKg: price,
        profitPerKg: price - (totalCost / totalYield),
        breakEvenPrice: totalCost / totalYield,
        seasonLength: crop.seasonLength
      }

      setAnalysis(result)
      setIsCalculating(false)

      // Speak result if voice is enabled
      if (voiceEnabled) {
        const message = language === 'hi' 
          ? `${crop.name} की फसल से आपका अनुमानित लाभ ₹${netProfit.toFixed(0)} होगा।`
          : `Your estimated profit from ${crop.name} crop will be ₹${netProfit.toFixed(0)}.`
        onSpeak(message)
      }
    }, 1000)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getCropNameInLanguage = (crop: string) => {
    const translations: Record<string, string> = {
      'Wheat': language === 'hi' ? 'गेहूं' : 'Wheat',
      'Rice': language === 'hi' ? 'चावल' : 'Rice',
      'Cotton': language === 'hi' ? 'कपास' : 'Cotton',
      'Sugarcane': language === 'hi' ? 'गन्ना' : 'Sugarcane',
      'Maize': language === 'hi' ? 'मक्का' : 'Maize',
      'Soybean': language === 'hi' ? 'सोयाबीन' : 'Soybean',
      'Groundnut': language === 'hi' ? 'मूंगफली' : 'Groundnut',
      'Mustard': language === 'hi' ? 'सरसों' : 'Mustard',
      'Sunflower': language === 'hi' ? 'सूरजमुखी' : 'Sunflower',
      'Chickpea': language === 'hi' ? 'चना' : 'Chickpea',
      'Pigeon Pea': language === 'hi' ? 'अरहर' : 'Pigeon Pea',
      'Lentil': language === 'hi' ? 'मसूर' : 'Lentil'
    }
    return translations[crop] || crop
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Input Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="w-6 h-6 text-green-600" />
            {t('profitCalculator')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            {/* Crop Selection */}
            <div className="space-y-2">
              <Label>{t('selectCrop')}</Label>
              <Select value={selectedCrop} onValueChange={setSelectedCrop}>
                <SelectTrigger>
                  <SelectValue placeholder={language === 'hi' ? 'फसल चुनें' : 'Select Crop'} />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(cropDatabase).map(([key, crop]) => (
                    <SelectItem key={key} value={key}>
                      {getCropNameInLanguage(crop.name)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Land Area */}
            <div className="space-y-2">
              <Label>
                {language === 'hi' ? 'भूमि क्षेत्र (एकड़)' : 'Land Area (Acres)'}
              </Label>
              <Input
                type="number"
                placeholder={language === 'hi' ? 'एकड़ में क्षेत्र' : 'Area in acres'}
                value={landArea}
                onChange={(e) => setLandArea(e.target.value)}
              />
            </div>

            {/* Market Price */}
            <div className="space-y-2">
              <Label>
                {language === 'hi' ? 'बाजार मूल्य (₹/किलो)' : 'Market Price (₹/kg)'}
              </Label>
              <Input
                type="number"
                step="0.1"
                placeholder={language === 'hi' ? 'प्रति किलो कीमत' : 'Price per kg'}
                value={marketPrice}
                onChange={(e) => setMarketPrice(e.target.value)}
              />
            </div>
          </div>

          <Button 
            onClick={calculateProfit}
            disabled={!selectedCrop || !landArea || !marketPrice || isCalculating}
            className="w-full md:w-auto"
          >
            {isCalculating ? (
              <>
                <Calculator className="w-4 h-4 mr-2 animate-spin" />
                {language === 'hi' ? 'गणना कर रहे हैं...' : 'Calculating...'}
              </>
            ) : (
              <>
                <Calculator className="w-4 h-4 mr-2" />
                {language === 'hi' ? 'लाभ की गणना करें' : 'Calculate Profit'}
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Analysis Results */}
      {analysis && (
        <>
          {/* Profit Summary */}
          <Card className={`border-2 ${analysis.netProfit >= 0 ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <IndianRupee className="w-5 h-5" />
                  {language === 'hi' ? 'लाभ सारांश' : 'Profit Summary'}
                </span>
                <Badge variant={analysis.netProfit >= 0 ? 'default' : 'destructive'} className="text-lg px-3 py-1">
                  {analysis.netProfit >= 0 ? '✓ ' : '✗ '}
                  {formatCurrency(analysis.netProfit)}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="text-center p-3 bg-white rounded-lg border">
                  <DollarSign className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <div className="text-2xl font-bold text-blue-600">
                    {formatCurrency(analysis.totalRevenue)}
                  </div>
                  <div className="text-sm text-gray-600">
                    {language === 'hi' ? 'कुल आय' : 'Total Revenue'}
                  </div>
                </div>

                <div className="text-center p-3 bg-white rounded-lg border">
                  <TrendingDown className="w-8 h-8 mx-auto mb-2 text-red-600" />
                  <div className="text-2xl font-bold text-red-600">
                    {formatCurrency(analysis.totalCost)}
                  </div>
                  <div className="text-sm text-gray-600">
                    {language === 'hi' ? 'कुल लागत' : 'Total Cost'}
                  </div>
                </div>

                <div className="text-center p-3 bg-white rounded-lg border">
                  <TrendingUp className={`w-8 h-8 mx-auto mb-2 ${analysis.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`} />
                  <div className={`text-2xl font-bold ${analysis.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {formatCurrency(analysis.netProfit)}
                  </div>
                  <div className="text-sm text-gray-600">
                    {language === 'hi' ? 'शुद्ध लाभ' : 'Net Profit'}
                  </div>
                </div>

                <div className="text-center p-3 bg-white rounded-lg border">
                  <BarChart3 className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                  <div className="text-2xl font-bold text-purple-600">
                    {analysis.roiPercentage.toFixed(1)}%
                  </div>
                  <div className="text-sm text-gray-600">
                    {language === 'hi' ? 'ROI' : 'ROI'}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Analysis */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Cost Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingDown className="w-5 h-5 text-red-600" />
                  {language === 'hi' ? 'लागत विश्लेषण' : 'Cost Analysis'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span>{language === 'hi' ? 'प्रति एकड़ लागत:' : 'Cost per Acre:'}</span>
                  <span className="font-medium">{formatCurrency(analysis.totalCost / analysis.area)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'hi' ? 'प्रति किलो लागत:' : 'Cost per Kg:'}</span>
                  <span className="font-medium">{formatCurrency(analysis.costPerKg)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'hi' ? 'कुल क्षेत्र:' : 'Total Area:'}</span>
                  <span className="font-medium">{analysis.area} acres</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'hi' ? 'फसल अवधि:' : 'Season Length:'}</span>
                  <span className="font-medium">{analysis.seasonLength} days</span>
                </div>
              </CardContent>
            </Card>

            {/* Revenue Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  {language === 'hi' ? 'आय विश्लेषण' : 'Revenue Analysis'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span>{language === 'hi' ? 'कुल उत्पादन:' : 'Total Yield:'}</span>
                  <span className="font-medium">{analysis.totalYield.toLocaleString()} kg</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'hi' ? 'बिक्री मूल्य:' : 'Selling Price:'}</span>
                  <span className="font-medium">{formatCurrency(analysis.revenuePerKg)}/kg</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'hi' ? 'प्रति किलो लाभ:' : 'Profit per Kg:'}</span>
                  <span className={`font-medium ${analysis.profitPerKg >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {formatCurrency(analysis.profitPerKg)}/kg
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'hi' ? 'लाभ मार्जिन:' : 'Profit Margin:'}</span>
                  <span className={`font-medium ${analysis.profitMargin >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {analysis.profitMargin.toFixed(1)}%
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-yellow-600" />
                {language === 'hi' ? 'सुझाव' : 'Recommendations'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {/* Break-even Analysis */}
                <Alert>
                  <Info className="w-4 h-4" />
                  <AlertDescription>
                    <strong>{language === 'hi' ? 'ब्रेक-इवन मूल्य:' : 'Break-even Price:'}</strong> {formatCurrency(analysis.breakEvenPrice)}/kg
                    <br />
                    <span className="text-sm text-gray-600">
                      {language === 'hi' 
                        ? 'इस मूल्य पर आपको न तो लाभ होगा न ही हानि।'
                        : 'You need this price to cover your costs.'}
                    </span>
                  </AlertDescription>
                </Alert>

                {/* Profitability Status */}
                <Alert className={analysis.netProfit >= 0 ? 'border-green-200' : 'border-red-200'}>
                  <TrendingUp className="w-4 h-4" />
                  <AlertDescription>
                    <strong>{language === 'hi' ? 'लाभप्रदता:' : 'Profitability:'}</strong>
                    <br />
                    <span className={`font-medium ${analysis.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {analysis.netProfit >= 0 
                        ? (language === 'hi' ? '✓ लाभदायक फसल' : '✓ Profitable Crop')
                        : (language === 'hi' ? '✗ हानिप्रद फसल' : '✗ Loss-making Crop')}
                    </span>
                  </AlertDescription>
                </Alert>

                {/* Tips */}
                <Alert className="border-blue-200">
                  <Lightbulb className="w-4 h-4" />
                  <AlertDescription>
                    <strong>{language === 'hi' ? 'सुझाव:' : 'Tips:'}</strong>
                    <br />
                    <span className="text-sm">
                      {analysis.roiPercentage > 20 
                        ? (language === 'hi' ? '• अच्छा निवेश विकल्प' : '• Great investment option')
                        : analysis.roiPercentage > 10 
                        ? (language === 'hi' ? '• मध्यम जोखिम-लाभ' : '• Moderate risk-reward')
                        : (language === 'hi' ? '• विकल्प पर विचार करें' : '• Consider alternatives')}
                    </span>
                  </AlertDescription>
                </Alert>
              </div>

              {/* Additional Tips */}
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium mb-2 text-blue-800">
                  {language === 'hi' ? 'लाभ बढ़ाने के उपाय:' : 'Ways to increase profit:'}
                </h4>
                <ul className="text-sm space-y-1 text-blue-700">
                  <li>• {language === 'hi' ? 'उत्पादकता बढ़ाने के लिए बेहतर बीज का उपयोग करें' : 'Use better seeds to increase productivity'}</li>
                  <li>• {language === 'hi' ? 'जैविक खाद से मिट्टी की गुणवत्ता सुधारें' : 'Improve soil quality with organic fertilizers'}</li>
                  <li>• {language === 'hi' ? 'सही समय पर बेचने के लिए बाजार की जानकारी रखें' : 'Stay informed about market prices for optimal selling time'}</li>
                  <li>• {language === 'hi' ? 'सिंचाई और कीट नियंत्रण में सुधार करें' : 'Improve irrigation and pest control methods'}</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}