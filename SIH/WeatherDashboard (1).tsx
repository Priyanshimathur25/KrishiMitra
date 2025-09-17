'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useLanguage } from '@/hooks/useLanguage'
import {
  Cloud,
  CloudRain,
  Sun,
  CloudSnow,
  Wind,
  Droplets,
  Thermometer,
  Eye,
  MapPin,
  RefreshCw,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Calendar,
  Clock
} from 'lucide-react'

interface WeatherData {
  location: string
  current: {
    temperature: number
    humidity: number
    windSpeed: number
    visibility: number
    condition: string
    feelsLike: number
    pressure: number
    uvIndex: number
  }
  forecast: Array<{
    date: string
    high: number
    low: number
    condition: string
    precipitation: number
    humidity: number
  }>
  alerts: Array<{
    type: 'warning' | 'advisory' | 'watch'
    title: string
    description: string
    severity: 'low' | 'medium' | 'high'
  }>
  farming: {
    soilMoisture: string
    irrigationAdvice: string
    plantingConditions: string
    harvestingAdvice: string
  }
}

export default function WeatherDashboard() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
  const [location, setLocation] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const { t } = useLanguage()

  // Mock weather data
  const mockWeatherData: WeatherData = {
    location: 'Delhi, India',
    current: {
      temperature: 28,
      humidity: 65,
      windSpeed: 12,
      visibility: 8,
      condition: 'Partly Cloudy',
      feelsLike: 31,
      pressure: 1013,
      uvIndex: 6
    },
    forecast: [
      { date: '2024-01-15', high: 30, low: 18, condition: 'Sunny', precipitation: 0, humidity: 60 },
      { date: '2024-01-16', high: 32, low: 20, condition: 'Partly Cloudy', precipitation: 10, humidity: 65 },
      { date: '2024-01-17', high: 29, low: 17, condition: 'Rainy', precipitation: 80, humidity: 85 },
      { date: '2024-01-18', high: 26, low: 15, condition: 'Cloudy', precipitation: 20, humidity: 75 },
      { date: '2024-01-19', high: 28, low: 16, condition: 'Sunny', precipitation: 0, humidity: 55 }
    ],
    alerts: [
      {
        type: 'advisory',
        title: 'High Temperature Advisory',
        description: 'Temperatures may reach 35°C. Ensure adequate irrigation for crops.',
        severity: 'medium'
      },
      {
        type: 'warning',
        title: 'Heavy Rain Expected',
        description: 'Heavy rainfall expected in the next 48 hours. Prepare drainage systems.',
        severity: 'high'
      }
    ],
    farming: {
      soilMoisture: 'Adequate moisture levels. Monitor daily.',
      irrigationAdvice: 'Light irrigation recommended in the evening.',
      plantingConditions: 'Good conditions for planting leafy vegetables.',
      harvestingAdvice: 'Ideal conditions for harvesting grains. Ensure dry storage.'
    }
  }

  useEffect(() => {
    // Load weather data on component mount
    fetchWeatherData()
  }, [])

  const fetchWeatherData = async (searchLocation?: string) => {
    setIsLoading(true)
    
    try {
      // In a real app, this would call a weather API
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const data = { ...mockWeatherData }
      if (searchLocation) {
        data.location = searchLocation
      }
      
      setWeatherData(data)
      setLastUpdated(new Date())
    } catch (error) {
      console.error('Error fetching weather data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLocationSearch = () => {
    if (location.trim()) {
      fetchWeatherData(location)
    }
  }

  const getCurrentLocationWeather = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // In a real app, you'd use the coordinates to get weather data
          fetchWeatherData('Current Location')
        },
        (error) => {
          console.error('Error getting location:', error)
          alert('Unable to get your location. Please enter manually.')
        }
      )
    } else {
      alert('Geolocation is not supported by this browser.')
    }
  }

  const getWeatherIcon = (condition: string) => {
    const lowerCondition = condition.toLowerCase()
    if (lowerCondition.includes('sunny') || lowerCondition.includes('clear')) {
      return <Sun className="w-8 h-8 text-yellow-500" />
    } else if (lowerCondition.includes('rain') || lowerCondition.includes('shower')) {
      return <CloudRain className="w-8 h-8 text-blue-500" />
    } else if (lowerCondition.includes('cloud')) {
      return <Cloud className="w-8 h-8 text-gray-500" />
    } else if (lowerCondition.includes('snow')) {
      return <CloudSnow className="w-8 h-8 text-blue-300" />
    }
    return <Sun className="w-8 h-8 text-yellow-500" />
  }

  const getAlertBadge = (severity: string) => {
    switch (severity) {
      case 'high':
        return <Badge variant="destructive">High Alert</Badge>
      case 'medium':
        return <Badge variant="secondary" className="bg-orange-100 text-orange-800">Advisory</Badge>
      case 'low':
        return <Badge variant="outline">Watch</Badge>
      default:
        return <Badge variant="outline">Info</Badge>
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-sky-200 bg-gradient-to-r from-sky-50 to-sky-100 dark:from-sky-900/20 dark:to-sky-800/20">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CloudRain className="w-6 h-6 text-sky-600" />
            <span>{t('weatherAlerts')}</span>
          </CardTitle>
          <CardDescription>
            Get real-time weather data and agricultural insights for better farming decisions.
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Location Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center space-x-2">
            <div className="flex-1">
              <Input
                placeholder="Enter city name (e.g., Delhi, Mumbai)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLocationSearch()}
              />
            </div>
            <Button onClick={handleLocationSearch} disabled={isLoading}>
              <MapPin className="w-4 h-4 mr-2" />
              Search
            </Button>
            <Button variant="outline" onClick={getCurrentLocationWeather} disabled={isLoading}>
              <MapPin className="w-4 h-4 mr-2" />
              Current Location
            </Button>
            <Button variant="outline" onClick={() => fetchWeatherData()} disabled={isLoading}>
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </CardContent>
      </Card>

      {weatherData && (
        <>
          {/* Weather Alerts */}
          {weatherData.alerts.length > 0 && (
            <div className="space-y-3">
              {weatherData.alerts.map((alert, index) => (
                <Alert key={index} className={`${
                  alert.severity === 'high' ? 'border-red-200 bg-red-50 dark:bg-red-900/20' :
                  alert.severity === 'medium' ? 'border-orange-200 bg-orange-50 dark:bg-orange-900/20' :
                  'border-yellow-200 bg-yellow-50 dark:bg-yellow-900/20'
                }`}>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium mb-1">{alert.title}</h4>
                        <p className="text-sm">{alert.description}</p>
                      </div>
                      {getAlertBadge(alert.severity)}
                    </div>
                  </AlertDescription>
                </Alert>
              ))}
            </div>
          )}

          {/* Current Weather */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5" />
                    <span>{weatherData.location}</span>
                  </CardTitle>
                  {lastUpdated && (
                    <CardDescription className="flex items-center space-x-1 mt-1">
                      <Clock className="w-4 h-4" />
                      <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
                    </CardDescription>
                  )}
                </div>
                {getWeatherIcon(weatherData.current.condition)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center space-x-2">
                  <Thermometer className="w-5 h-5 text-red-500" />
                  <div>
                    <p className="text-2xl font-bold">{weatherData.current.temperature}°C</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Feels like {weatherData.current.feelsLike}°C</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Droplets className="w-5 h-5 text-blue-500" />
                  <div>
                    <p className="text-lg font-semibold">{weatherData.current.humidity}%</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Humidity</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Wind className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-lg font-semibold">{weatherData.current.windSpeed} km/h</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Wind Speed</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Eye className="w-5 h-5 text-purple-500" />
                  <div>
                    <p className="text-lg font-semibold">{weatherData.current.visibility} km</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Visibility</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="font-medium text-center">{weatherData.current.condition}</p>
                <div className="flex items-center justify-center space-x-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                  <span>Pressure: {weatherData.current.pressure} hPa</span>
                  <span>UV Index: {weatherData.current.uvIndex}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 5-Day Forecast */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>5-Day Forecast</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {weatherData.forecast.map((day, index) => (
                  <Card key={index} className="text-center p-4">
                    <p className="font-medium text-sm mb-2">{formatDate(day.date)}</p>
                    <div className="flex justify-center mb-2">
                      {getWeatherIcon(day.condition)}
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{day.condition}</p>
                    <div className="space-y-1">
                      <div className="flex items-center justify-center space-x-2">
                        <TrendingUp className="w-3 h-3 text-red-500" />
                        <span className="text-sm font-semibold">{day.high}°</span>
                      </div>
                      <div className="flex items-center justify-center space-x-2">
                        <TrendingDown className="w-3 h-3 text-blue-500" />
                        <span className="text-sm">{day.low}°</span>
                      </div>
                      <div className="flex items-center justify-center space-x-1">
                        <Droplets className="w-3 h-3 text-blue-400" />
                        <span className="text-xs">{day.precipitation}%</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Farming Insights */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Thermometer className="w-5 h-5 text-green-600" />
                <span>Agricultural Insights</span>
              </CardTitle>
              <CardDescription>
                Weather-based farming recommendations and advice
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border-l-4 border-l-blue-500">
                  <CardContent className="p-4">
                    <h4 className="font-medium flex items-center space-x-2 mb-2">
                      <Droplets className="w-4 h-4 text-blue-500" />
                      <span>Soil Moisture</span>
                    </h4>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {weatherData.farming.soilMoisture}
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-green-500">
                  <CardContent className="p-4">
                    <h4 className="font-medium flex items-center space-x-2 mb-2">
                      <Droplets className="w-4 h-4 text-green-500" />
                      <span>Irrigation Advice</span>
                    </h4>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {weatherData.farming.irrigationAdvice}
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-yellow-500">
                  <CardContent className="p-4">
                    <h4 className="font-medium flex items-center space-x-2 mb-2">
                      <Sun className="w-4 h-4 text-yellow-500" />
                      <span>Planting Conditions</span>
                    </h4>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {weatherData.farming.plantingConditions}
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-orange-500">
                  <CardContent className="p-4">
                    <h4 className="font-medium flex items-center space-x-2 mb-2">
                      <Calendar className="w-4 h-4 text-orange-500" />
                      <span>Harvesting Advice</span>
                    </h4>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {weatherData.farming.harvestingAdvice}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {isLoading && (
        <Card>
          <CardContent className="p-8 text-center">
            <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-sky-600" />
            <p className="text-lg font-medium">{t('loading')} weather data...</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Fetching real-time weather information and agricultural insights
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}