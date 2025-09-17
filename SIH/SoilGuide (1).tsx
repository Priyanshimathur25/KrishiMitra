'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { useLanguage } from '@/hooks/useLanguage'
import {
  Leaf,
  Beaker,
  Droplets,
  Sprout,
  AlertTriangle,
  CheckCircle,
  ThermometerSun,
  Mountain,
  Waves,
  TreePine,
  FlaskConical,
  Zap
} from 'lucide-react'

interface SoilData {
  type: string
  characteristics: {
    pH: string
    fertility: number
    waterRetention: number
    drainage: string
    nutrients: {
      nitrogen: number
      phosphorus: number
      potassium: number
    }
  }
  suitableCrops: string[]
  fertilizers: {
    chemical: string[]
    organic: string[]
  }
  recommendations: string[]
  cautions: string[]
}

export default function SoilGuide() {
  const [selectedSoilType, setSelectedSoilType] = useState<string>('')
  const [selectedCrop, setSelectedCrop] = useState<string>('')
  const [soilData, setSoilData] = useState<SoilData | null>(null)
  const { t } = useLanguage()

  // Soil types data
  const soilTypes = [
    { value: 'clay', label: t('clay'), icon: Mountain },
    { value: 'sandy', label: t('sandy'), icon: Waves },
    { value: 'loamy', label: t('loamy'), icon: Leaf },
    { value: 'black_soil', label: t('black_soil'), icon: Mountain },
    { value: 'red_soil', label: t('red_soil'), icon: Mountain },
    { value: 'alluvial_soil', label: t('alluvial_soil'), icon: Waves },
    { value: 'laterite_soil', label: t('laterite_soil'), icon: Mountain },
    { value: 'saline_soil', label: t('saline_soil'), icon: Waves },
    { value: 'alkaline_soil', label: t('alkaline_soil'), icon: FlaskConical },
    { value: 'acidic_soil', label: t('acidic_soil'), icon: FlaskConical },
    { value: 'organic_soil', label: t('organic_soil'), icon: TreePine },
    { value: 'rocky_soil', label: t('rocky_soil'), icon: Mountain }
  ]

  // Crops data
  const crops = [
    t('wheat'), t('rice'), t('cotton'), t('sugarcane'), t('maize'),
    t('soybean'), t('groundnut'), t('mustard'), t('sunflower'), t('chickpea'),
    t('pigeon_pea'), t('lentil'), t('barley'), t('millet'), t('sorghum'),
    t('onion'), t('potato'), t('tomato'), t('chilli'), t('turmeric')
  ]

  // Mock soil data
  const soilDatabase: Record<string, SoilData> = {
    clay: {
      type: t('clay'),
      characteristics: {
        pH: '6.5-7.5',
        fertility: 85,
        waterRetention: 90,
        drainage: 'Poor',
        nutrients: {
          nitrogen: 75,
          phosphorus: 60,
          potassium: 80
        }
      },
      suitableCrops: [t('rice'), t('wheat'), t('cotton'), t('sugarcane')],
      fertilizers: {
        chemical: ['NPK 10-26-26', 'Urea', 'DAP', 'Potash'],
        organic: ['Farmyard Manure', 'Compost', 'Green Manure', 'Vermicompost']
      },
      recommendations: [
        'Improve drainage by adding sand or organic matter',
        'Apply lime to reduce acidity if needed',
        'Use deep tillage to break compaction',
        'Plant cover crops to improve structure'
      ],
      cautions: [
        'Avoid working wet clay soil',
        'Watch for waterlogging issues',
        'May crack during dry periods',
        'Requires careful water management'
      ]
    },
    sandy: {
      type: t('sandy'),
      characteristics: {
        pH: '6.0-7.0',
        fertility: 45,
        waterRetention: 30,
        drainage: 'Excellent',
        nutrients: {
          nitrogen: 30,
          phosphorus: 40,
          potassium: 35
        }
      },
      suitableCrops: [t('groundnut'), t('millet'), t('watermelon'), t('carrot')],
      fertilizers: {
        chemical: ['NPK 12-32-16', 'Calcium Ammonium Nitrate', 'Sulphate of Potash'],
        organic: ['Compost', 'Biochar', 'Bone Meal', 'Fish Emulsion']
      },
      recommendations: [
        'Add organic matter to improve water retention',
        'Use mulching to reduce water evaporation',
        'Apply fertilizers in small, frequent doses',
        'Consider drip irrigation systems'
      ],
      cautions: [
        'Quick nutrient leaching',
        'Requires frequent watering',
        'Low natural fertility',
        'May need windbreak protection'
      ]
    },
    loamy: {
      type: t('loamy'),
      characteristics: {
        pH: '6.0-7.0',
        fertility: 95,
        waterRetention: 70,
        drainage: 'Good',
        nutrients: {
          nitrogen: 85,
          phosphorus: 80,
          potassium: 90
        }
      },
      suitableCrops: [t('wheat'), t('maize'), t('soybean'), t('tomato'), t('potato')],
      fertilizers: {
        chemical: ['NPK 19-19-19', 'Urea', 'Single Super Phosphate'],
        organic: ['Well-rotted Manure', 'Compost', 'Green Manure']
      },
      recommendations: [
        'Maintain organic matter levels',
        'Practice crop rotation',
        'Use balanced fertilization',
        'Implement conservation tillage'
      ],
      cautions: [
        'Monitor for nutrient imbalances',
        'Prevent soil compaction',
        'Maintain proper pH levels',
        'Watch for pest buildup'
      ]
    },
    black_soil: {
      type: t('black_soil'),
      characteristics: {
        pH: '7.2-8.5',
        fertility: 90,
        waterRetention: 95,
        drainage: 'Poor to Moderate',
        nutrients: {
          nitrogen: 70,
          phosphorus: 50,
          potassium: 85
        }
      },
      suitableCrops: [t('cotton'), t('sugarcane'), t('wheat'), t('sorghum')],
      fertilizers: {
        chemical: ['DAP', 'Potash', 'Zinc Sulphate', 'Gypsum'],
        organic: ['Farmyard Manure', 'Press Mud', 'Biofertilizers']
      },
      recommendations: [
        'Add gypsum to improve soil structure',
        'Use deep ploughing before monsoon',
        'Apply zinc and iron supplements',
        'Create proper drainage channels'
      ],
      cautions: [
        'High clay content causes cracking',
        'May have micronutrient deficiencies',
        'Difficult to work when wet',
        'Alkaline nature may affect some crops'
      ]
    }
  }

  const handleAnalyzeSoil = () => {
    if (selectedSoilType && soilDatabase[selectedSoilType]) {
      setSoilData(soilDatabase[selectedSoilType])
    }
  }

  const getNutrientColor = (level: number) => {
    if (level >= 70) return 'bg-green-500'
    if (level >= 40) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const getNutrientLabel = (level: number) => {
    if (level >= 70) return 'High'
    if (level >= 40) return 'Medium'
    return 'Low'
  }

  const getSuitabilityForCrop = (crop: string) => {
    if (!soilData) return null
    return soilData.suitableCrops.some(suitable => 
      suitable.toLowerCase().includes(crop.toLowerCase()) ||
      crop.toLowerCase().includes(suitable.toLowerCase())
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-green-200 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Leaf className="w-6 h-6 text-green-600" />
            <span>{t('soilFertilizer')}</span>
          </CardTitle>
          <CardDescription>
            Analyze your soil type and get personalized fertilizer recommendations for better crop yields.
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Soil Selection */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">{t('soilType')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select value={selectedSoilType} onValueChange={setSelectedSoilType}>
              <SelectTrigger>
                <SelectValue placeholder={t('selectSoilType')} />
              </SelectTrigger>
              <SelectContent>
                {soilTypes.map((soil) => {
                  const IconComponent = soil.icon
                  return (
                    <SelectItem key={soil.value} value={soil.value}>
                      <div className="flex items-center space-x-2">
                        <IconComponent className="w-4 h-4" />
                        <span>{soil.label}</span>
                      </div>
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>

            <div className="border-t pt-4">
              <h4 className="font-medium mb-3">{t('cropSelection')} ({t('optional')})</h4>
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

            <Button
              onClick={handleAnalyzeSoil}
              disabled={!selectedSoilType}
              className="w-full"
              size="lg"
            >
              <Beaker className="w-4 h-4 mr-2" />
              Analyze Soil
            </Button>
          </CardContent>
        </Card>

        {/* Soil Analysis Results */}
        {soilData && (
          <Card className="lg:col-span-2 animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>{t('soilInformation')}</span>
                </span>
                <Badge variant="outline">{soilData.type}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Soil Characteristics */}
              <div>
                <h4 className="font-medium flex items-center space-x-2 mb-4">
                  <FlaskConical className="w-4 h-4 text-blue-600" />
                  <span>{t('characteristics')}</span>
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">{t('fertility')}</span>
                        <span className="text-sm">{soilData.characteristics.fertility}%</span>
                      </div>
                      <Progress value={soilData.characteristics.fertility} className="h-2" />
                    </div>
                    
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">{t('waterRetention')}</span>
                        <span className="text-sm">{soilData.characteristics.waterRetention}%</span>
                      </div>
                      <Progress value={soilData.characteristics.waterRetention} className="h-2" />
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">pH Level:</span>
                      <span className="text-sm">{soilData.characteristics.pH}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Drainage:</span>
                      <span className="text-sm">{soilData.characteristics.drainage}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Nutrient Levels */}
              <div>
                <h4 className="font-medium flex items-center space-x-2 mb-4">
                  <Zap className="w-4 h-4 text-orange-600" />
                  <span>Nutrient Analysis</span>
                </h4>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{t('nitrogen')}</span>
                      <Badge variant="outline" className="text-xs">
                        {getNutrientLabel(soilData.characteristics.nutrients.nitrogen)}
                      </Badge>
                    </div>
                    <Progress 
                      value={soilData.characteristics.nutrients.nitrogen} 
                      className={`h-2 ${getNutrientColor(soilData.characteristics.nutrients.nitrogen)}`}
                    />
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{t('phosphorus')}</span>
                      <Badge variant="outline" className="text-xs">
                        {getNutrientLabel(soilData.characteristics.nutrients.phosphorus)}
                      </Badge>
                    </div>
                    <Progress 
                      value={soilData.characteristics.nutrients.phosphorus} 
                      className="h-2"
                    />
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{t('potassium')}</span>
                      <Badge variant="outline" className="text-xs">
                        {getNutrientLabel(soilData.characteristics.nutrients.potassium)}
                      </Badge>
                    </div>
                    <Progress 
                      value={soilData.characteristics.nutrients.potassium} 
                      className="h-2"
                    />
                  </div>
                </div>
              </div>

              {/* Suitable Crops */}
              <div>
                <h4 className="font-medium flex items-center space-x-2 mb-3">
                  <Sprout className="w-4 h-4 text-green-600" />
                  <span>{t('suitableCrops')}</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {soilData.suitableCrops.map((crop, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary" 
                      className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                    >
                      {crop}
                    </Badge>
                  ))}
                </div>

                {/* Crop Suitability Check */}
                {selectedCrop && (
                  <div className="mt-4 p-3 rounded-lg border">
                    <div className="flex items-center space-x-2">
                      {getSuitabilityForCrop(selectedCrop) ? (
                        <>
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span className="font-medium text-green-700 dark:text-green-300">
                            {selectedCrop} is suitable for {soilData.type} soil
                          </span>
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="w-5 h-5 text-orange-600" />
                          <span className="font-medium text-orange-700 dark:text-orange-300">
                            {selectedCrop} may not be ideal for {soilData.type} soil
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Fertilizer Recommendations */}
      {soilData && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FlaskConical className="w-5 h-5 text-red-600" />
                <span>{t('chemicalFertilizers')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {soilData.fertilizers.chemical.map((fertilizer, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-sm">{fertilizer}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TreePine className="w-5 h-5 text-green-600" />
                <span>{t('organicFertilizers')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {soilData.fertilizers.organic.map((fertilizer, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-sm">{fertilizer}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Recommendations and Cautions */}
      {soilData && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>{t('recommendations')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {soilData.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-sm">{rec}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <span>{t('cautions')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {soilData.cautions.map((caution, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-sm">{caution}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Soil Types Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Soil Types Overview</CardTitle>
          <CardDescription>
            Quick reference guide for different soil types and their characteristics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {soilTypes.slice(0, 6).map((soil) => {
              const IconComponent = soil.icon
              return (
                <Card 
                  key={soil.value} 
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedSoilType === soil.value ? 'ring-2 ring-green-500' : ''
                  }`}
                  onClick={() => setSelectedSoilType(soil.value)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <IconComponent className="w-8 h-8 text-green-600" />
                      <div>
                        <h4 className="font-medium">{soil.label}</h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          Click to analyze
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}