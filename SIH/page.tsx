'use client'

import { useState, useEffect } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useTheme } from 'next-themes'
import { useLanguage } from '@/hooks/useLanguage'
import {
  MessageCircle,
  Camera,
  CloudRain,
  TrendingUp,
  Leaf,
  Calculator,
  MessageSquare,
  Sun,
  Moon,
  Globe,
  Wifi,
  WifiOff,
  Settings,
  Menu,
  X,
  Bell,
  User
} from 'lucide-react'

// Import all the main components
import ChatBot from './ChatBot'
import PestDetection from './PestDetection'
import WeatherDashboard from './WeatherDashboard'
import MarketPrices from './MarketPrices'
import SoilGuide from './SoilGuide'
import CostBenefitAnalysis from './CostBenefitAnalysis'
import AdvisoryFeedback from './AdvisoryFeedback'

interface ServiceWorkerRegistration {
  update: () => Promise<void>
  unregister: () => Promise<boolean>
}

export default function KrishiMitraApp() {
  const [activeTab, setActiveTab] = useState<string>('chat')
  const [isOnline, setIsOnline] = useState<boolean>(true)
  const [isInstallPromptShown, setIsInstallPromptShown] = useState<boolean>(false)
  const [deferredPrompt, setDeferredPrompt] = useState<Event | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false)
  const { theme, setTheme } = useTheme()
  const { language, changeLanguage, t, supportedLanguages } = useLanguage()

  // Register service worker and handle PWA functionality
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((registration: ServiceWorkerRegistration) => {
          console.log('SW registered: ', registration)
          
          // Listen for updates
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing
            if (newWorker) {
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed') {
                  if (navigator.serviceWorker.controller) {
                    console.log('New content available, please refresh.')
                  }
                }
              })
            }
          })
        })
        .catch((registrationError: Error) => {
          console.log('SW registration failed: ', registrationError)
        })
    }

    // Handle online/offline status
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    setIsOnline(navigator.onLine)

    // Handle PWA install prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setIsInstallPromptShown(true)
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    }
  }, [])

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      (deferredPrompt as any).prompt()
      const { outcome } = await (deferredPrompt as any).userChoice
      console.log(`User response to the install prompt: ${outcome}`)
      setDeferredPrompt(null)
      setIsInstallPromptShown(false)
    }
  }

  const languageNames: Record<string, string> = {
    en: 'English',
    hi: 'हिंदी',
    ta: 'தமிழ்',
    te: 'తెలుగు',
    bn: 'বাংলা',
    gu: 'ગુજરાતી',
    mr: 'मराठी',
    pa: 'ਪੰਜਾਬੀ'
  }

  const tabItems = [
    {
      id: 'chat',
      label: t('aiAdvisor'),
      icon: MessageCircle,
      description: t('askAnything')
    },
    {
      id: 'pest',
      label: t('pestDetection'),
      icon: Camera,
      description: t('uploadPhoto')
    },
    {
      id: 'weather',
      label: t('weatherAlerts'),
      icon: CloudRain,
      description: t('realTimeData')
    },
    {
      id: 'market',
      label: t('marketPrices'),
      icon: TrendingUp,
      description: t('liveRates')
    },
    {
      id: 'soil',
      label: t('soilFertilizer'),
      icon: Leaf,
      description: t('getRecommendations')
    },
    {
      id: 'cost',
      label: t('costBenefit'),
      icon: Calculator,
      description: t('analyzeCostBenefitRatios')
    },
    {
      id: 'feedback',
      label: t('advisoryFeedback'),
      icon: MessageSquare,
      description: t('provideFeedback')
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-4 sm:pt-8">
      {/* Header */}
      <header className="container-padding mb-6 sm:mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-green-500">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {t('appName')}
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 hidden sm:block">
                {t('welcomeMessage')}
              </p>
            </div>
          </div>

          {/* Desktop Controls */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Badge variant={isOnline ? 'default' : 'destructive'} className="text-xs">
                {isOnline ? (
                  <>
                    <Wifi className="w-3 h-3 mr-1" />
                    {t('online')}
                  </>
                ) : (
                  <>
                    <WifiOff className="w-3 h-3 mr-1" />
                    {t('offline')}
                  </>
                )}
              </Badge>
            </div>

            <Select value={language} onValueChange={changeLanguage}>
              <SelectTrigger className="w-[140px]">
                <Globe className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {supportedLanguages.map((lang) => (
                  <SelectItem key={lang} value={lang}>
                    {languageNames[lang] || lang}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex items-center space-x-2">
              <Sun className="w-4 h-4" />
              <Switch
                checked={theme === 'dark'}
                onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
              />
              <Moon className="w-4 h-4" />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <Card className="mt-4 md:hidden animate-fade-in">
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{t('selectLanguage')}</span>
                <Select value={language} onValueChange={changeLanguage}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {supportedLanguages.map((lang) => (
                      <SelectItem key={lang} value={lang}>
                        {languageNames[lang] || lang}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">
                  {theme === 'dark' ? t('lightMode') : t('darkMode')}
                </span>
                <div className="flex items-center space-x-2">
                  <Sun className="w-4 h-4" />
                  <Switch
                    checked={theme === 'dark'}
                    onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                  />
                  <Moon className="w-4 h-4" />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{t('online')}</span>
                <Badge variant={isOnline ? 'default' : 'destructive'} className="text-xs">
                  {isOnline ? (
                    <>
                      <Wifi className="w-3 h-3 mr-1" />
                      {t('online')}
                    </>
                  ) : (
                    <>
                      <WifiOff className="w-3 h-3 mr-1" />
                      {t('offline')}
                    </>
                  )}
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {/* PWA Install Prompt */}
        {isInstallPromptShown && (
          <Card className="mt-4 border-green-200 bg-green-50 dark:bg-green-900/20 animate-fade-in">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Bell className="w-5 h-5 text-green-600" />
                  <p className="text-sm font-medium text-green-800 dark:text-green-200">
                    Install KrishiMitra for a better experience
                  </p>
                </div>
                <div className="space-x-2">
                  <Button size="sm" onClick={handleInstallClick} className="bg-green-600 hover:bg-green-700">
                    Install
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setIsInstallPromptShown(false)}
                  >
                    Later
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </header>

      {/* Main Content */}
      <main className="container-padding">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          {/* Tab Navigation - Horizontal scroll on mobile */}
          <TabsList className="grid grid-cols-3 lg:grid-cols-7 gap-2 h-auto p-2 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm mb-6 sm:mb-8 overflow-x-auto">
            {tabItems.map((item) => {
              const IconComponent = item.icon
              return (
                <TabsTrigger
                  key={item.id}
                  value={item.id}
                  className="flex flex-col items-center space-y-1 p-3 min-w-[100px] data-[state=active]:bg-green-100 data-[state=active]:text-green-700 dark:data-[state=active]:bg-green-900/30 dark:data-[state=active]:text-green-300"
                >
                  <IconComponent className="w-5 h-5" />
                  <span className="text-xs font-medium text-center leading-tight">
                    {item.label}
                  </span>
                </TabsTrigger>
              )
            })}
          </TabsList>

          {/* Tab Content */}
          <div className="animate-fade-in">
            <TabsContent value="chat" className="mt-0">
              <ChatBot />
            </TabsContent>

            <TabsContent value="pest" className="mt-0">
              <PestDetection />
            </TabsContent>

            <TabsContent value="weather" className="mt-0">
              <WeatherDashboard />
            </TabsContent>

            <TabsContent value="market" className="mt-0">
              <MarketPrices />
            </TabsContent>

            <TabsContent value="soil" className="mt-0">
              <SoilGuide />
            </TabsContent>

            <TabsContent value="cost" className="mt-0">
              <CostBenefitAnalysis />
            </TabsContent>

            <TabsContent value="feedback" className="mt-0">
              <AdvisoryFeedback />
            </TabsContent>
          </div>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="container-padding py-6 mt-12 border-t border-gray-200 dark:border-gray-700">
        <div className="text-center text-sm text-gray-600 dark:text-gray-400">
          <p>&copy; 2024 KrishiMitra. Empowering farmers with AI technology.</p>
          <p className="mt-1">Built with ❤️ for Indian agriculture</p>
        </div>
      </footer>
    </div>
  )
}