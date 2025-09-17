'use client'

import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { useLanguage } from '@/hooks/useLanguage'
import {
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  MessageCircle,
  Bot,
  User,
  Loader2,
  RefreshCw,
  Copy,
  Check
} from 'lucide-react'

interface Message {
  id: string
  type: 'user' | 'ai'
  content: string
  timestamp: Date
  isAudioEnabled?: boolean
}

export default function ChatBot() {
  const [messages, setMessages] = useState<Message[]>([])
  const [currentMessage, setCurrentMessage] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isListening, setIsListening] = useState<boolean>(false)
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true)
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const recognitionRef = useRef<any>(null)
  const { t, language } = useLanguage()

  // Sample questions based on language
  const sampleQuestions = {
    en: [
      "What's the best time to plant tomatoes?",
      "How to control aphids on my crops?",
      "What fertilizer should I use for rice?",
      "Signs of plant diseases to watch for?",
      "Best irrigation practices for wheat?",
      "How to improve soil health naturally?"
    ],
    hi: [
      "टमाटर लगाने का सबसे अच्छा समय क्या है?",
      "मेरी फसलों पर माहू को कैसे नियंत्रित करूं?",
      "धान के लिए कौन सा उर्वरक इस्तेमाल करूं?",
      "पौधों की बीमारियों के संकेत क्या हैं?",
      "गेहूं के लिए सबसे अच्छी सिंचाई पद्धति?",
      "मिट्टी की सेहत कैसे बेहतर बनाएं?"
    ]
  }

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      const recognition = new SpeechRecognition()
      
      recognition.continuous = false
      recognition.interimResults = false
      recognition.lang = language === 'hi' ? 'hi-IN' : 'en-US'
      
      recognition.onstart = () => {
        setIsListening(true)
      }
      
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        setCurrentMessage(transcript)
        setIsListening(false)
      }
      
      recognition.onerror = () => {
        setIsListening(false)
      }
      
      recognition.onend = () => {
        setIsListening(false)
      }
      
      recognitionRef.current = recognition
    }
  }, [language])

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Add welcome message on first load
  useEffect(() => {
    if (messages.length === 0) {
      const welcomeMessage: Message = {
        id: 'welcome-' + Date.now(),
        type: 'ai',
        content: `${t('welcomeMessage')} I'm your AI agricultural assistant. Ask me anything about farming, crops, pests, weather, or soil management. How can I help you today?`,
        timestamp: new Date()
      }
      setMessages([welcomeMessage])
    }
  }, [t, messages.length])

  const handleSendMessage = async () => {
    if (!currentMessage.trim() || isLoading) return

    const userMessage: Message = {
      id: 'user-' + Date.now(),
      type: 'user',
      content: currentMessage,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setCurrentMessage('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/proxy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          protocol: 'https',
          origin: 'api.perplexity.ai',
          path: '/chat/completions',
          method: 'POST',
          headers: {
            'Authorization': 'Bearer pplx-your-api-key-here',
            'Content-Type': 'application/json',
          },
          body: {
            model: 'llama-3.1-sonar-small-128k-online',
            messages: [
              {
                role: 'system',
                content: `You are KrishiMitra, an expert agricultural AI assistant specializing in Indian farming. Respond in ${language === 'hi' ? 'Hindi' : 'English'}. Focus on practical, actionable advice for small and marginal farmers. Keep responses concise but informative. Include specific recommendations for crops, fertilizers, pest control, and farming techniques suitable for Indian conditions.`
              },
              {
                role: 'user',
                content: currentMessage
              }
            ],
            max_tokens: 1000,
            temperature: 0.7,
            top_p: 0.9,
            stream: false
          }
        })
      })

      if (!response.ok) {
        throw new Error('Failed to get AI response')
      }

      const data = await response.json()
      const aiResponseContent = data.choices?.[0]?.message?.content || 'I apologize, but I encountered an issue processing your request. Please try again or ask a different question.'

      const aiMessage: Message = {
        id: 'ai-' + Date.now(),
        type: 'ai',
        content: aiResponseContent,
        timestamp: new Date(),
        isAudioEnabled: audioEnabled
      }

      setMessages(prev => [...prev, aiMessage])

      // Speak the response if audio is enabled
      if (audioEnabled && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(aiResponseContent)
        utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US'
        utterance.rate = 0.9
        speechSynthesis.speak(utterance)
      }

    } catch (error) {
      console.error('Error sending message:', error)
      
      const errorMessage: Message = {
        id: 'error-' + Date.now(),
        type: 'ai',
        content: 'I apologize, but I\'m having trouble connecting right now. Please check your internet connection and try again. In the meantime, you can explore other features of the app.',
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('Voice recognition is not supported in your browser.')
      return
    }

    if (isListening) {
      recognitionRef.current.stop()
    } else {
      recognitionRef.current.start()
    }
  }

  const handleSampleQuestion = (question: string) => {
    setCurrentMessage(question)
  }

  const copyToClipboard = async (content: string, messageId: string) => {
    try {
      await navigator.clipboard.writeText(content)
      setCopiedMessageId(messageId)
      setTimeout(() => setCopiedMessageId(null), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  const clearChat = () => {
    setMessages([])
    setCurrentMessage('')
  }

  const currentSampleQuestions = (sampleQuestions as any)[language] || sampleQuestions.en

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-green-200 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bot className="w-6 h-6 text-green-600" />
            <span>{t('aiAdvisor')}</span>
          </CardTitle>
          <CardDescription>
            Get expert agricultural advice powered by AI. Ask questions in {language === 'hi' ? 'Hindi or English' : 'English'}.
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Sample Questions */}
      {messages.length <= 1 && (
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="text-lg">{t('sampleQuestions')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentSampleQuestions.map((question: string, index: number) => (
                <Button
                  key={index}
                  variant="outline"
                  className="justify-start h-auto p-3 text-left whitespace-normal"
                  onClick={() => handleSampleQuestion(question)}
                >
                  <MessageCircle className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{question}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Chat Messages */}
      <Card className="h-[500px] flex flex-col">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Chat</CardTitle>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setAudioEnabled(!audioEnabled)}
                title={audioEnabled ? t('voiceMode') : t('textMode')}
              >
                {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </Button>
              <Button variant="ghost" size="sm" onClick={clearChat}>
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.type === 'user'
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100'
                  }`}
                >
                  <div className="flex items-start space-x-2">
                    <div className="flex-shrink-0 mt-1">
                      {message.type === 'user' ? (
                        <User className="w-4 h-4" />
                      ) : (
                        <Bot className="w-4 h-4" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs opacity-70">
                          {message.timestamp.toLocaleTimeString()}
                        </span>
                        {message.type === 'ai' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(message.content, message.id)}
                            className="p-1 h-auto"
                          >
                            {copiedMessageId === message.id ? (
                              <Check className="w-3 h-3" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 max-w-[80%]">
                  <div className="flex items-center space-x-2">
                    <Bot className="w-4 h-4" />
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {t('analyzing')}
                    </span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t pt-4">
            <div className="flex items-end space-x-2">
              <div className="flex-1">
                <Textarea
                  value={currentMessage}
                  onChange={(e) => setCurrentMessage(e.target.value)}
                  placeholder={`${t('askAnything')}...`}
                  className="min-h-[40px] max-h-[120px] resize-none"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      handleSendMessage()
                    }
                  }}
                />
              </div>
              
              <div className="flex flex-col space-y-2">
                {recognitionRef.current && (
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleVoiceInput}
                    disabled={isLoading}
                    className={isListening ? 'bg-red-100 border-red-300' : ''}
                  >
                    {isListening ? (
                      <MicOff className="w-4 h-4 text-red-600" />
                    ) : (
                      <Mic className="w-4 h-4" />
                    )}
                  </Button>
                )}
                
                <Button
                  onClick={handleSendMessage}
                  disabled={!currentMessage.trim() || isLoading}
                  size="icon"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Voice Mode Info */}
      {audioEnabled && (
        <Card className="border-blue-200 bg-blue-50 dark:bg-blue-900/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Volume2 className="w-5 h-5 text-blue-600" />
              <p className="text-sm text-blue-800 dark:text-blue-200">
                {t('voiceMode')} is enabled. AI responses will be spoken aloud.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}