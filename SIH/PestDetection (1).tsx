'use client'

import { useState, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useLanguage } from '@/hooks/useLanguage'
import {
  Camera,
  Upload,
  Image as ImageIcon,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Loader2,
  X,
  Zap,
  Shield,
  Microscope
} from 'lucide-react'

interface PestDetectionResult {
  pestName: string
  confidence: number
  severity: 'low' | 'medium' | 'high'
  symptoms: string[]
  treatment: string[]
  prevention: string[]
  immediateActions: string[]
}

export default function PestDetection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false)
  const [detectionResult, setDetectionResult] = useState<PestDetectionResult | null>(null)
  const [dragOver, setDragOver] = useState<boolean>(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { t } = useLanguage()

  // Common pests data
  const commonPests = [
    {
      name: t('aphids'),
      symptoms: t('aphidsSymptoms'),
      treatment: t('aphidsTreatment'),
      severity: 'medium' as const
    },
    {
      name: t('whitefly'),
      symptoms: t('whiteflySymptoms'),
      treatment: t('whiteflyTreatment'),
      severity: 'medium' as const
    },
    {
      name: t('caterpillars'),
      symptoms: t('caterpillarsSymptoms'),
      treatment: t('caterpillarsTreatment'),
      severity: 'high' as const
    },
    {
      name: t('fungalDiseases'),
      symptoms: t('fungalDiseasesSymptoms'),
      treatment: t('fungalDiseasesTreatment'),
      severity: 'high' as const
    },
    {
      name: t('thrips'),
      symptoms: t('thripsSymptoms'),
      treatment: t('thripsTreatment'),
      severity: 'medium' as const
    },
    {
      name: t('spiderMites'),
      symptoms: t('spiderMitesSymptoms'),
      treatment: t('spiderMitesTreatment'),
      severity: 'low' as const
    }
  ]

  const handleImageSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string)
        setDetectionResult(null)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleImageSelect(file)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) {
      handleImageSelect(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = () => {
    setDragOver(false)
  }

  const takePhoto = () => {
    if (fileInputRef.current) {
      fileInputRef.current.setAttribute('capture', 'environment')
      fileInputRef.current.click()
    }
  }

  const analyzeImage = async () => {
    if (!selectedImage) return

    setIsAnalyzing(true)
    
    try {
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Mock result - in real app, this would call an AI service
      const mockResult: PestDetectionResult = {
        pestName: commonPests[Math.floor(Math.random() * commonPests.length)].name,
        confidence: Math.floor(Math.random() * 30) + 70,
        severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)] as 'low' | 'medium' | 'high',
        symptoms: [
          'Yellowing of leaves',
          'Small holes in leaves',
          'Sticky residue on plant surface',
          'Wilting during hot weather'
        ],
        treatment: [
          'Apply neem oil spray every 3-4 days',
          'Use insecticidal soap solution',
          'Remove affected leaves and dispose properly',
          'Maintain proper plant spacing for air circulation'
        ],
        prevention: [
          'Regular inspection of plants',
          'Proper irrigation management',
          'Use companion planting techniques',
          'Maintain garden hygiene'
        ],
        immediateActions: [
          'Isolate affected plants immediately',
          'Remove heavily infested leaves',
          'Apply organic pesticide if available',
          'Increase monitoring frequency'
        ]
      }
      
      setDetectionResult(mockResult)
    } catch (error) {
      console.error('Error analyzing image:', error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const clearSelection = () => {
    setSelectedImage(null)
    setDetectionResult(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'high':
        return <Badge variant="destructive" className="flex items-center space-x-1">
          <AlertTriangle className="w-3 h-3" />
          <span>{t('immediateAction')}</span>
        </Badge>
      case 'medium':
        return <Badge variant="secondary" className="flex items-center space-x-1 bg-orange-100 text-orange-800">
          <Clock className="w-3 h-3" />
          <span>{t('treatSoon')}</span>
        </Badge>
      case 'low':
        return <Badge variant="outline" className="flex items-center space-x-1">
          <Eye className="w-3 h-3" />
          <span>{t('monitorClosely')}</span>
        </Badge>
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Camera className="w-6 h-6 text-blue-600" />
            <span>{t('pestDetection')}</span>
          </CardTitle>
          <CardDescription>
            Upload a photo of your crop to identify pests and diseases using AI technology.
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Image Upload Section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{t('uploadPhoto')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {!selectedImage ? (
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  dragOver 
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
              >
                <ImageIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <p className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('dragDropText')}
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  {t('supportedFormats')}
                </p>
                
                <div className="space-y-3">
                  <Button 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    {t('chooseFile')}
                  </Button>
                  
                  <Button 
                    variant="outline"
                    onClick={takePhoto}
                    className="w-full"
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    {t('takePhoto')}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <img
                    src={selectedImage}
                    alt="Selected crop"
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2"
                    onClick={clearSelection}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                
                <Button
                  onClick={analyzeImage}
                  disabled={isAnalyzing}
                  className="w-full"
                  size="lg"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      {t('analyzing')}
                    </>
                  ) : (
                    <>
                      <Microscope className="w-4 h-4 mr-2" />
                      {t('analyzeImage')}
                    </>
                  )}
                </Button>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileInput}
            />
          </CardContent>
        </Card>

        {/* Results Section */}
        {detectionResult && (
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>{t('detectionResult')}</span>
                </span>
                {getSeverityBadge(detectionResult.severity)}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Detection Info */}
              <div className="space-y-3">
                <div>
                  <h3 className="font-medium text-lg">{t('identified')}: {detectionResult.pestName}</h3>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">{t('confidence')}:</span>
                    <Progress value={detectionResult.confidence} className="flex-1 max-w-32" />
                    <span className="text-sm font-medium">{detectionResult.confidence}%</span>
                  </div>
                </div>
              </div>

              {/* Symptoms */}
              <div>
                <h4 className="font-medium flex items-center space-x-2 mb-3">
                  <Eye className="w-4 h-4 text-orange-600" />
                  <span>{t('symptoms')}</span>
                </h4>
                <ul className="space-y-1">
                  {detectionResult.symptoms.map((symptom, index) => (
                    <li key={index} className="text-sm text-gray-700 dark:text-gray-300 flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Treatment */}
              <div>
                <h4 className="font-medium flex items-center space-x-2 mb-3">
                  <Zap className="w-4 h-4 text-green-600" />
                  <span>{t('treatment')}</span>
                </h4>
                <ul className="space-y-1">
                  {detectionResult.treatment.map((treatment, index) => (
                    <li key={index} className="text-sm text-gray-700 dark:text-gray-300 flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span>{treatment}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Prevention */}
              <div>
                <h4 className="font-medium flex items-center space-x-2 mb-3">
                  <Shield className="w-4 h-4 text-blue-600" />
                  <span>{t('prevention')}</span>
                </h4>
                <ul className="space-y-1">
                  {detectionResult.prevention.map((prevention, index) => (
                    <li key={index} className="text-sm text-gray-700 dark:text-gray-300 flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span>{prevention}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Important Note */}
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>{t('importantNote')}:</strong> {t('aiBasedSuggestion')}
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        )}

        {/* Common Pests Info */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{t('commonPests')}</CardTitle>
            <CardDescription>
              Quick reference guide for common pests and diseases in crops
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {commonPests.map((pest, index) => (
                <Card key={index} className="border-l-4 border-l-gray-300">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium">{pest.name}</h4>
                      {getSeverityBadge(pest.severity)}
                    </div>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium text-gray-600 dark:text-gray-400">{t('symptoms')}: </span>
                        <span className="text-gray-700 dark:text-gray-300">{pest.symptoms}</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600 dark:text-gray-400">{t('treatment')}: </span>
                        <span className="text-gray-700 dark:text-gray-300">{pest.treatment}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}