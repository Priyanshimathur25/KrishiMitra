'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { useLanguage } from '@/hooks/useLanguage'
import {
  MessageSquare,
  Send,
  CheckCircle,
  Star,
  ThumbsUp,
  ThumbsDown,
  AlertCircle,
  Lightbulb,
  Bug,
  Plus,
  TrendingUp,
  Users,
  Award,
  Heart,
  Smile
} from 'lucide-react'

interface FeedbackItem {
  id: string
  category: string
  rating: number
  title: string
  message: string
  date: string
  status: 'pending' | 'reviewed' | 'implemented'
  helpful: number
}

export default function AdvisoryFeedback() {
  const [feedbackForm, setFeedbackForm] = useState({
    category: '',
    rating: 0,
    title: '',
    message: '',
    email: ''
  })
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false)
  const [showFeedbackList, setShowFeedbackList] = useState<boolean>(false)
  const { t } = useLanguage()

  // Mock feedback data
  const mockFeedbacks: FeedbackItem[] = [
    {
      id: '1',
      category: 'AI Advisor',
      rating: 5,
      title: 'Very helpful AI responses',
      message: 'The AI advisor provided excellent suggestions for my wheat crop disease problem.',
      date: '2024-01-10',
      status: 'reviewed',
      helpful: 23
    },
    {
      id: '2',
      category: 'Weather Dashboard',
      rating: 4,
      title: 'Weather predictions are accurate',
      message: 'The weather forecast helped me plan my irrigation schedule perfectly.',
      date: '2024-01-08',
      status: 'implemented',
      helpful: 18
    },
    {
      id: '3',
      category: 'Market Prices',
      rating: 4,
      title: 'Need more market coverage',
      message: 'Please add more local markets from my region for better price comparison.',
      date: '2024-01-05',
      status: 'pending',
      helpful: 15
    },
    {
      id: '4',
      category: 'Pest Detection',
      rating: 5,
      title: 'Amazing pest identification',
      message: 'The AI correctly identified aphids in my tomato plants with treatment suggestions.',
      date: '2024-01-03',
      status: 'reviewed',
      helpful: 31
    }
  ]

  const feedbackCategories = [
    { value: 'ai-advisor', label: t('aiAdvisor'), icon: MessageSquare },
    { value: 'pest-detection', label: t('pestDetection'), icon: Bug },
    { value: 'weather', label: t('weatherAlerts'), icon: AlertCircle },
    { value: 'market-prices', label: t('marketPrices'), icon: TrendingUp },
    { value: 'soil-guide', label: t('soilFertilizer'), icon: Lightbulb },
    { value: 'cost-benefit', label: t('costBenefit'), icon: Plus },
    { value: 'general', label: 'General', icon: MessageSquare }
  ]

  const handleInputChange = (field: string, value: string | number) => {
    setFeedbackForm(prev => ({ ...prev, [field]: value }))
  }

  const handleRatingClick = (rating: number) => {
    setFeedbackForm(prev => ({ ...prev, rating }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!feedbackForm.category || !feedbackForm.message.trim()) {
      return
    }

    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      console.log('Feedback submitted:', feedbackForm)
      setIsSubmitted(true)
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false)
        setFeedbackForm({
          category: '',
          rating: 0,
          title: '',
          message: '',
          email: ''
        })
      }, 3000)
      
    } catch (error) {
      console.error('Error submitting feedback:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'implemented':
        return <Badge className="bg-green-500">Implemented</Badge>
      case 'reviewed':
        return <Badge className="bg-blue-500">Under Review</Badge>
      case 'pending':
        return <Badge variant="secondary">Pending</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const renderStars = (rating: number, interactive: boolean = false) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-5 h-5 ${
              star <= rating
                ? 'text-yellow-500 fill-yellow-500'
                : 'text-gray-300'
            } ${interactive ? 'cursor-pointer hover:text-yellow-400' : ''}`}
            onClick={interactive ? () => handleRatingClick(star) : undefined}
          />
        ))}
      </div>
    )
  }

  if (isSubmitted) {
    return (
      <div className="space-y-6">
        <Card className="border-green-200 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 animate-fade-in">
          <CardContent className="p-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-800 dark:text-green-200 mb-2">
              {t('thankYou')}!
            </h2>
            <p className="text-green-700 dark:text-green-300 mb-4">
              Your feedback has been successfully submitted. We appreciate your input to help improve KrishiMitra.
            </p>
            <div className="flex items-center justify-center space-x-4 text-sm text-green-600">
              <div className="flex items-center space-x-1">
                <Heart className="w-4 h-4" />
                <span>Thanks for caring</span>
              </div>
              <div className="flex items-center space-x-1">
                <Smile className="w-4 h-4" />
                <span>We're listening</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-indigo-200 bg-gradient-to-r from-indigo-50 to-indigo-100 dark:from-indigo-900/20 dark:to-indigo-800/20">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MessageSquare className="w-6 h-6 text-indigo-600" />
            <span>{t('advisoryFeedback')}</span>
          </CardTitle>
          <CardDescription>
            Share your experience and help us improve KrishiMitra. Your feedback drives our continuous improvement.
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Feedback Stats */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Community Impact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span className="text-sm">Total Users</span>
                </div>
                <span className="font-bold">10,248</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <MessageSquare className="w-5 h-5 text-green-600" />
                  <span className="text-sm">Feedback Received</span>
                </div>
                <span className="font-bold">1,452</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-yellow-600" />
                  <span className="text-sm">Features Added</span>
                </div>
                <span className="font-bold">28</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                  <span className="text-sm">Average Rating</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="font-bold">4.6</span>
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Button
            variant="outline"
            onClick={() => setShowFeedbackList(!showFeedbackList)}
            className="w-full"
          >
            {showFeedbackList ? 'Hide' : 'View'} Community Feedback
          </Button>
        </div>

        {/* Feedback Form */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Send className="w-5 h-5" />
              <span>{t('provideFeedback')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Category Selection */}
              <div>
                <Label htmlFor="category">{t('feedbackCategory')} *</Label>
                <Select value={feedbackForm.category} onValueChange={(value) => handleInputChange('category', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {feedbackCategories.map((category) => {
                      const IconComponent = category.icon
                      return (
                        <SelectItem key={category.value} value={category.value}>
                          <div className="flex items-center space-x-2">
                            <IconComponent className="w-4 h-4" />
                            <span>{category.label}</span>
                          </div>
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </Select>
              </div>

              {/* Rating */}
              <div>
                <Label>Overall Rating</Label>
                <div className="flex items-center space-x-2 mt-2">
                  {renderStars(feedbackForm.rating, true)}
                  <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
                    {feedbackForm.rating > 0 ? `${feedbackForm.rating} out of 5` : 'Click to rate'}
                  </span>
                </div>
              </div>

              {/* Title */}
              <div>
                <Label htmlFor="title">Title (Optional)</Label>
                <Input
                  id="title"
                  value={feedbackForm.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="Brief title for your feedback"
                />
              </div>

              {/* Message */}
              <div>
                <Label htmlFor="message">{t('feedbackMessage')} *</Label>
                <Textarea
                  id="message"
                  value={feedbackForm.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  placeholder="Please share your detailed feedback, suggestions, or issues you've encountered..."
                  rows={5}
                />
              </div>

              {/* Email */}
              <div>
                <Label htmlFor="email">Email (Optional)</Label>
                <Input
                  id="email"
                  type="email"
                  value={feedbackForm.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="your@email.com (for follow-up if needed)"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting || !feedbackForm.category || !feedbackForm.message.trim()}
                className="w-full"
                size="lg"
              >
                {isSubmitting ? (
                  <>
                    <div className="loading-spinner mr-2" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    {t('submitFeedback')}
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Community Feedback List */}
      {showFeedbackList && (
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle>Recent Community Feedback</CardTitle>
            <CardDescription>
              See what other farmers are saying about KrishiMitra
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockFeedbacks.map((feedback) => (
                <Card key={feedback.id} className="border-l-4 border-l-blue-500">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <Badge variant="outline">{feedback.category}</Badge>
                        {getStatusBadge(feedback.status)}
                        <span className="text-xs text-gray-500">{feedback.date}</span>
                      </div>
                      {renderStars(feedback.rating)}
                    </div>
                    
                    {feedback.title && (
                      <h4 className="font-medium mb-2">{feedback.title}</h4>
                    )}
                    
                    <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                      {feedback.message}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-4">
                        <button className="flex items-center space-x-1 hover:text-green-600">
                          <ThumbsUp className="w-3 h-3" />
                          <span>Helpful ({feedback.helpful})</span>
                        </button>
                        <button className="flex items-center space-x-1 hover:text-red-600">
                          <ThumbsDown className="w-3 h-3" />
                          <span>Not helpful</span>
                        </button>
                      </div>
                      <span>#{feedback.id}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Call to Action */}
      <Card className="border-yellow-200 bg-yellow-50 dark:bg-yellow-900/20">
        <CardContent className="p-6">
          <div className="flex items-start space-x-4">
            <Lightbulb className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-medium text-yellow-800 dark:text-yellow-200 mb-2">
                Help Us Improve
              </h3>
              <p className="text-sm text-yellow-700 dark:text-yellow-300">
                Your feedback is invaluable in making KrishiMitra better for all farmers. Whether it's a bug report, 
                feature request, or general suggestion, we're listening and continuously improving based on your input.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}