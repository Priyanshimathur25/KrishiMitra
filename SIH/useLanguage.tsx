'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Language = 'en' | 'hi' | 'ta' | 'te' | 'bn' | 'gu' | 'mr' | 'pa'

interface Translations {
  [key: string]: {
    en: string
    hi: string
    ta: string
    te: string
    bn: string
    gu: string
    mr: string
    pa: string
  }
}

const translations: Translations = {
  // App Title and Navigation
  appTitle: {
    en: 'KrishiMitra',
    hi: 'कृषिमित्र',
    ta: 'விவசாய மித்திரன்',
    te: 'కృషిమిత్ర',
    bn: 'কৃষিমিত্র',
    gu: 'કૃષિમિત્ર',
    mr: 'कृषीमित्र',
    pa: 'ਕ੍ਰਿਸ਼ਿਮਿਤ੍ਰ'
  },
  appSubtitle: {
    en: 'AI-powered farming guidance for better yields',
    hi: 'बेहतर उत्पादन के लिए AI-संचालित कृषि मार्गदर्शन',
    ta: 'சிறந்த மகசூலுக்காக AI-ஆல் இயக்கப்படும் விவசாய வழிகாட்டுதல்',
    te: 'మెరుగైన దిగుబడి కోసం AI-శక్తితో కూడిన వ్యవసాయ మార్గదర్శకత్వం',
    bn: 'ভাল ফলনের জন্য AI-চালিত কৃষি নির্দেশনা',
    gu: 'વધુ સારા ઉત્પાદન માટે AI-સંચાલિત ખેતી માર્ગદર્શન',
    mr: 'चांगल्या उत्पादनासाठी AI-चालित शेती मार्गदर्शन',
    pa: 'ਬਿਹਤਰ ਫਸਲ ਲਈ AI-ਸੰਚਾਲਿਤ ਖੇਤੀ ਮਾਰਗਦਰਸ਼ਨ'
  },
  dashboard: {
    en: 'Dashboard',
    hi: 'डैशबोर्ड',
    ta: 'டாஷ்போர்டு',
    te: 'డాష్‌బోర్డ్',
    bn: 'ড্যাশবোর্ড',
    gu: 'ડેશબોર્ડ',
    mr: 'डॅशबोर्ड',
    pa: 'ਡੈਸ਼ਬੋਰਡ'
  },
  advisor: {
    en: 'Advisor',
    hi: 'सलाहकार',
    ta: 'ஆலோசகர்',
    te: 'సలహాదారు',
    bn: 'পরামর্শদাতা',
    gu: 'સલાહકાર',
    mr: 'सल्लागार',
    pa: 'ਸਲਾਹਕਾਰ'
  },
  weather: {
    en: 'Weather',
    hi: 'मौसम',
    ta: 'வானிலை',
    te: 'వాతావరణం',
    bn: 'আবহাওয়া',
    gu: 'હવામાન',
    mr: 'हवामान',
    pa: 'ਮੌਸਮ'
  },
  soil: {
    en: 'Soil',
    hi: 'मिट्टी',
    ta: 'மண்',
    te: 'మట్టి',
    bn: 'মাটি',
    gu: 'માટી',
    mr: 'माती',
    pa: 'ਮਿੱਟੀ'
  },
  pest: {
    en: 'Pest',
    hi: 'कीट',
    ta: 'பூச்சி',
    te: 'కీటకం',
    bn: 'পোকামাকড়',
    gu: 'જીવાત',
    mr: 'किडे',
    pa: 'ਕੀੜੇ'
  },
  market: {
    en: 'Market',
    hi: 'बाज़ार',
    ta: 'சந்தை',
    te: 'మార్కెట్',
    bn: 'বাজার',
    gu: 'બજાર',
    mr: 'बाजार',
    pa: 'ਬਾਜ਼ਾਰ'
  },
  feedback: {
    en: 'Feedback',
    hi: 'फीडबैक',
    ta: 'கருத்து',
    te: 'అభిప్రాయం',
    bn: 'মতামত',
    gu: 'પ્રતિસાદ',
    mr: 'फीडबॅक',
    pa: 'ਫੀਡਬੈਕ'
  },

  // Voice and Language Controls
  voiceOn: {
    en: 'Voice On',
    hi: 'आवाज चालू',
    ta: 'குரல் இயக்கத்தில்',
    te: 'వాయిస్ ఆన్',
    bn: 'ভয়েস চালু',
    gu: 'અવાજ ચાલુ',
    mr: 'आवाज चालू',
    pa: 'ਆਵਾਜ਼ ਚਾਲੂ'
  },
  voiceOff: {
    en: 'Voice Off',
    hi: 'आवाज बंद',
    ta: 'குரல் அணைக்கப்பட்டது',
    te: 'వాయిస్ ఆఫ్',
    bn: 'ভয়েস বন্ধ',
    gu: 'અવાજ બંધ',
    mr: 'आवाज बंद',
    pa: 'ਆਵਾਜ਼ ਬੰਦ'
  },
  testVoice: {
    en: 'Test Voice',
    hi: 'आवाज का परीक्षण करें',
    ta: 'குரல் சோதனை',
    te: 'వాయిస్ టెస్ట్',
    bn: 'ভয়েস পরীক্ষা',
    gu: 'અવાજ પરીક્ષણ',
    mr: 'आवाज चाचणी',
    pa: 'ਆਵਾਜ਼ ਟੈਸਟ'
  },
  welcomeMessage: {
    en: 'Welcome to KrishiMitra. How can I help you today?',
    hi: 'कृषिमित्र में आपका स्वागत है। आज मैं आपकी कैसे सहायता कर सकता हूं?',
    ta: 'விவசாய மித்திரனுக்கு வரவேற்கிறோம். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?',
    te: 'కృషిమిత్రకు స్వాగతం. నేను ఈరోజు మీకు ఎలా సహాయం చేయగలను?',
    bn: 'কৃষিমিত্রে আপনাদের স্বাগতম। আজ আমি আপনাদের কীভাবে সাহায্য করতে পারি?',
    gu: 'કૃષિમિત્રમાં આપનું સ્વાગત છે. આજે હું તમારી કેવી રીતે મદદ કરી શકું?',
    mr: 'कृषीमित्रात आपले स्वागत आहे. आज मी तुमची कशी मदत करू शकतो?',
    pa: 'ਕ੍ਰਿਸ਼ਿਮਿਤ੍ਰ ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ। ਅੱਜ ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਸਹਾਇਤਾ ਕਰ ਸਕਦਾ ਹਾਂ?'
  },

  // Common actions
  submit: {
    en: 'Submit',
    hi: 'सबमिट करें',
    ta: 'சமர்ப்பிக்கவும்',
    te: 'సమర్పించు',
    bn: 'জমা দিন',
    gu: 'સબમિટ કરો',
    mr: 'सबमिट करा',
    pa: 'ਜਮ੍ਹਾਂ ਕਰੋ'
  },
  loading: {
    en: 'Loading...',
    hi: 'लोड हो रहा है...',
    ta: 'ஏற்றுகிறது...',
    te: 'లోడ్ అవుతోంది...',
    bn: 'লোড হচ্ছে...',
    gu: 'લોડ થઈ રહ્યું છે...',
    mr: 'लोड होत आहे...',
    pa: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...'
  },

  // Crops - Extended list
  wheat: {
    en: 'Wheat',
    hi: 'गेहूं',
    ta: 'கோதுமை',
    te: 'గోధుమలు',
    bn: 'গম',
    gu: 'ઘઉં',
    mr: 'गहू',
    pa: 'ਕਣਕ'
  },
  rice: {
    en: 'Rice',
    hi: 'चावल',
    ta: 'அரிசி',
    te: 'వరి',
    bn: 'ধান',
    gu: 'ચોખા',
    mr: 'भात',
    pa: 'ਚਾਵਲ'
  },
  cotton: {
    en: 'Cotton',
    hi: 'कपास',
    ta: 'பருத்தி',
    te: 'పత్తి',
    bn: 'তুলা',
    gu: 'કપાસ',
    mr: 'कापूस',
    pa: 'ਕਪਾਹ'
  },
  sugarcane: {
    en: 'Sugarcane',
    hi: 'गन्ना',
    ta: 'கரும்பு',
    te: 'చెరకు',
    bn: 'আখ',
    gu: 'શેરડી',
    mr: 'ऊस',
    pa: 'ਗੰਨਾ'
  },
  maize: {
    en: 'Maize',
    hi: 'मक्का',
    ta: 'சோளம்',
    te: 'మొక్కజొన్న',
    bn: 'ভুট্টা',
    gu: 'મકાઈ',
    mr: 'मका',
    pa: 'ਮੱਕੀ'
  },
  soybean: {
    en: 'Soybean',
    hi: 'सोयाबीन',
    ta: 'சோயாபீன்',
    te: 'సోయాబీన్',
    bn: 'সয়াবিন',
    gu: 'સોયાબીન',
    mr: 'सोयाबीन',
    pa: 'ਸੋਇਆਬੀਨ'
  },
  groundnut: {
    en: 'Groundnut',
    hi: 'मूंगफली',
    ta: 'நிலக்கடலை',
    te: 'వేరుశనగ',
    bn: 'চিনাবাদাম',
    gu: 'મગફળી',
    mr: 'भुईमूग',
    pa: 'ਮੂੰਗਫਲੀ'
  },
  mustard: {
    en: 'Mustard',
    hi: 'सरसों',
    ta: 'கடுகு',
    te: 'ఆవాలు',
    bn: 'সরিষা',
    gu: 'રાઈ',
    mr: 'मोहरी',
    pa: 'ਸਰੋਂ'
  },
  sunflower: {
    en: 'Sunflower',
    hi: 'सूरजमुखी',
    ta: 'சூரியகாந்தி',
    te: 'పొద్దుతిరుగుడు',
    bn: 'সূর্যমুখী',
    gu: 'સૂર્યમુખી',
    mr: 'सूर्यफूल',
    pa: 'ਸੂਰਜਮੁਖੀ'
  },
  chickpea: {
    en: 'Chickpea',
    hi: 'चना',
    ta: 'கொண்டைக்கடலை',
    te: 'శనగలు',
    bn: 'ছোলা',
    gu: 'ચણા',
    mr: 'हरभरा',
    pa: 'ਚਣਾ'
  },
  pigeon_pea: {
    en: 'Pigeon Pea',
    hi: 'अरहर',
    ta: 'துவரை',
    te: 'కందులు',
    bn: 'অড়হর',
    gu: 'તુવેર',
    mr: 'तूर',
    pa: 'ਅਰਹਰ'
  },
  lentil: {
    en: 'Lentil',
    hi: 'मसूर',
    ta: 'மசூர்',
    te: 'మసూర్',
    bn: 'মসূর',
    gu: 'મસૂર',
    mr: 'मसूर',
    pa: 'ਮਸੂਰ'
  },
  barley: {
    en: 'Barley',
    hi: 'जौ',
    ta: 'வாற்கோதுமை',
    te: 'యవలు',
    bn: 'যব',
    gu: 'જવ',
    mr: 'जव',
    pa: 'ਜੌਂ'
  },
  millet: {
    en: 'Millet',
    hi: 'बाजरा',
    ta: 'கம்பு',
    te: 'సజ్జలు',
    bn: 'বাজরা',
    gu: 'બાજરી',
    mr: 'बाजरी',
    pa: 'ਬਾਜਰਾ'
  },
  sorghum: {
    en: 'Sorghum',
    hi: 'ज्वार',
    ta: 'சோளம்',
    te: 'జొన్న',
    bn: 'জোয়ার',
    gu: 'જુવાર',
    mr: 'ज्वारी',
    pa: 'ਜੁਆਰ'
  },
  onion: {
    en: 'Onion',
    hi: 'प्याज',
    ta: 'வெங்காயம்',
    te: 'ఉల్లిపాయ',
    bn: 'পেঁয়াজ',
    gu: 'ડુંગળી',
    mr: 'कांदा',
    pa: 'ਪਿਆਜ਼'
  },
  potato: {
    en: 'Potato',
    hi: 'आलू',
    ta: 'உருளைக்கிழங்கு',
    te: 'బంగాళాదుంప',
    bn: 'আলু',
    gu: 'બટાકા',
    mr: 'बटाटा',
    pa: 'ਆਲੂ'
  },
  tomato: {
    en: 'Tomato',
    hi: 'टमाटर',
    ta: 'தக்காளி',
    te: 'టమాటో',
    bn: 'টমেটো',
    gu: 'ટમેટા',
    mr: 'टोमेटो',
    pa: 'ਟਮਾਟਰ'
  },
  chilli: {
    en: 'Chilli',
    hi: 'मिर्च',
    ta: 'மிளகாய்',
    te: 'మిర్చి',
    bn: 'লঙ্কা',
    gu: 'મરચું',
    mr: 'मिरची',
    pa: 'ਮਿਰਚ'
  },
  turmeric: {
    en: 'Turmeric',
    hi: 'हल्दी',
    ta: 'மஞ்சள்',
    te: 'పసుపు',
    bn: 'হলুদ',
    gu: 'હળદર',
    mr: 'हळद',
    pa: 'ਹਲਦੀ'
  },

  // Cost benefit analysis
  costBenefit: {
    en: 'Cost-Benefit Analysis',
    hi: 'लागत-लाभ विश्लेषण',
    ta: 'செலவு-நன்மை பகுப்பாய்வு',
    te: 'వ్యయ-లాభ విశ్లేషణ',
    bn: 'খরচ-সুবিধা বিশ্লেষণ',
    gu: 'ખર્ચ-લાભ વિશ્લેષણ',
    mr: 'खर्च-फायदा विश्लेषण',
    pa: 'ਲਾਗਤ-ਲਾਭ ਵਿਸ਼ਲੇਸ਼ਣ'
  },
  profitCalculator: {
    en: 'Profit Calculator',
    hi: 'लाभ कैलकुलेटर',
    ta: 'லாப கணக்கீடு',
    te: 'లాభ కాలిక్యులేటర్',
    bn: 'লাভ ক্যালকুলেটর',
    gu: 'નફો કેલ્ક્યુલેટર',
    mr: 'नफा कॅल्क्युलेटर',
    pa: 'ਲਾਭ ਕੈਲਕੁਲੇਟਰ'
  },

  // Feedback
  advisoryFeedback: {
    en: 'Advisory Feedback',
    hi: 'सलाहकार फीडबैक',
    ta: 'ஆலோசனை கருத்து',
    te: 'సలహా అభిప్రాయం',
    bn: 'পরামর্শ মতামত',
    gu: 'સલાહકાર પ્રતિસાદ',
    mr: 'सल्लागार फीडबॅक',
    pa: 'ਸਲਾਹਕਾਰ ਫੀਡਬੈਕ'
  },
  submitFeedback: {
    en: 'Submit Feedback',
    hi: 'फीडबैक सबमिट करें',
    ta: 'கருத்தை சமர்ப்பிக்கவும்',
    te: 'అభిప్రాయం సమర్పించండి',
    bn: 'মতামত জমা দিন',
    gu: 'પ્રતિસાદ સબમિટ કરો',
    mr: 'फीडबॅक सबमिट करा',
    pa: 'ਫੀਡਬੈਕ ਜਮ੍ਹਾਂ ਕਰੋ'
  },

  // Home page features
  aiAdvisor: {
    en: 'AI Advisor',
    hi: 'AI सलाहकार',
    ta: 'AI ஆலோசகர்',
    te: 'AI సలహాదారు',
    bn: 'AI পরামর্শদাতা',
    gu: 'AI સલાહકાર',
    mr: 'AI सल्लागार',
    pa: 'AI ਸਲਾਹਕਾਰ'
  },
  weatherAlerts: {
    en: 'Weather Alerts',
    hi: 'मौसम अलर्ट',
    ta: 'வானிலை எச்சரிக்கைகள்',
    te: 'వాతావరణ హెచ్చరికలు',
    bn: 'আবহাওয়া সতর্কতা',
    gu: 'હવામાન ચેતવણીઓ',
    mr: 'हवामान इशारे',
    pa: 'ਮੌਸਮੀ ਚੇਤਾਵਨੀਆਂ'
  },
  pestDetection: {
    en: 'Pest Detection',
    hi: 'कीट पहचान',
    ta: 'பூச்சி கண்டறிதல்',
    te: 'కీటక గుర్తింపు',
    bn: 'পোকামাকড় সনাক্তকরণ',
    gu: 'જીવાત શોધ',
    mr: 'किडे ओळख',
    pa: 'ਕੀੜੇ ਪਛਾਣ'
  },
  marketPrices: {
    en: 'Market Prices',
    hi: 'बाज़ार भाव',
    ta: 'சந்தை விலைகள்',
    te: 'మార్కెట్ ధరలు',
    bn: 'বাজার দাম',
    gu: 'બજાર ભાવ',
    mr: 'बाजार भाव',
    pa: 'ਬਾਜ਼ਾਰ ਦੇ ਭਾਅ'
  },
  soilFertilizer: {
    en: 'Soil Analysis',
    hi: 'मिट्टी विश्लेषण',
    ta: 'மண் பகுப்பாய்வு',
    te: 'మట్టి విశ్లేషణ',
    bn: 'মাটি বিশ্লেষণ',
    gu: 'માટી વિશ્લેષણ',
    mr: 'माती विश्लेषण',
    pa: 'ਮਿੱਟੀ ਵਿਸ਼ਲੇਸ਼ਣ'
  },
  voiceSupport: {
    en: 'Voice Support',
    hi: 'आवाज सहायता',
    ta: 'குரல் ஆதரவு',
    te: 'వాయిస్ మద్దతు',
    bn: 'ভয়েস সহায়তা',
    gu: 'અવાજ સહાય',
    mr: 'आवाज सहाय्य',
    pa: 'ਆਵਾਜ਼ ਸਹਾਇਤਾ'
  },
  
  // Action buttons
  askAnything: {
    en: 'Ask Anything',
    hi: 'कुछ भी पूछें',
    ta: 'எதையும் கேளுங்கள்',
    te: 'ఏదైనా అడగండి',
    bn: 'যা খুশি জিজ্ঞেস করুন',
    gu: 'કંઈ પણ પૂછો',
    mr: 'काहीही विचारा',
    pa: 'ਕੁਝ ਵੀ ਪੁੱਛੋ'
  },
  realTimeData: {
    en: 'Analyze Weather',
    hi: 'मौसम विश्लेषण',
    ta: 'வானிலை பகுப்பாய்வு',
    te: 'వాతావరణ విశ్లేషణ',
    bn: 'আবহাওয়া বিশ্লেষণ',
    gu: 'હવામાન વિશ્લેષણ',
    mr: 'हवामान विश्लेषण',
    pa: 'ਮੌਸਮ ਵਿਸ਼ਲੇਸ਼ਣ'
  },
  uploadPhoto: {
    en: 'Upload Photo',
    hi: 'फोटो अपलोड करें',
    ta: 'புகைப்படம் பதிவேற்றவும்',
    te: 'ఫోటో అప్‌లోడ్ చేయండి',
    bn: 'ছবি আপলোড করুন',
    gu: 'ફોટો અપલોડ કરો',
    mr: 'फोटो अपलोड करा',
    pa: 'ਫੋਟੋ ਅਪਲੋਡ ਕਰੋ'
  },
  liveRates: {
    en: 'Live Rates',
    hi: 'लाइव रेट',
    ta: 'நேரலை விலைகள்',
    te: 'లైవ్ రేట్లు',
    bn: 'লাইভ রেট',
    gu: 'લાઇવ રેટ',
    mr: 'लाइव्ह रेट',
    pa: 'ਲਾਈਵ ਰੇਟ'
  },
  getRecommendations: {
    en: 'Get Recommendations',
    hi: 'सिफारिशें प्राप्त करें',
    ta: 'பரிந்துரைகளைப் பெறுங்கள்',
    te: 'సిఫార్సులను పొందండి',
    bn: 'সুপারিশ পান',
    gu: 'ભલામણો મેળવો',
    mr: 'शिफारशी मिळवा',
    pa: 'ਸਿਫ਼ਾਰਿਸ਼ਾਂ ਪ੍ਰਾਪਤ ਕਰੋ'
  },
  
  // Welcome message
  welcomeFarmer: {
    en: 'Welcome My Farmer Friend!',
    hi: 'स्वागत है मेरे किसान मित्र!',
    ta: 'என் விவசாயி நண்பரே வரவேற்கிறோம்!',
    te: 'నా రైతు మిత్రుడా స్వాగతం!',
    bn: 'আমার কৃষক বন্ধু স্বাগতম!',
    gu: 'મારા ખેડૂત મિત્ર સ્વાગત છે!',
    mr: 'माझ्या शेतकरी मित्रा स्वागत आहे!',
    pa: 'ਮੇਰੇ ਕਿਸਾਨ ਮਿੱਤਰ ਸੁਆਗਤ ਹੈ!'
  },
  
  // Feature descriptions
  aiAdvisorDesc: {
    en: 'Get expert farming advice powered by AI technology',
    hi: 'AI तकनीक द्वारा संचालित विशेषज्ञ कृषि सलाह प्राप्त करें',
    ta: 'AI தொழில்நுட்பத்தால் இயக்கப்படும் நிபுணர் விவசாய ஆலோசனைகளைப் பெறுங்கள்',
    te: 'AI సాంకేతికతతో నడిచే నిపుణుల వ్యవసాయ సలహాలను పొందండి',
    bn: 'AI প্রযুক্তি দ্বারা চালিত বিশেষজ্ঞ কৃষি পরামর্শ পান',
    gu: 'AI ટેકનોલોજી દ્વારા સંચાલિત નિપુણ ખેતીની સલાહ મેળવો',
    mr: 'AI तंत्रज्ञानाने चालवलेला तज्ञ शेती सल्ला मिळवा',
    pa: 'AI ਤਕਨਾਲੋਜੀ ਨਾਲ ਸੰਚਾਲਿਤ ਮਾਹਰ ਖੇਤੀ ਸਲਾਹ ਪ੍ਰਾਪਤ ਕਰੋ'
  },
  weatherAlertsDesc: {
    en: 'Stay updated with real-time weather forecasts and alerts',
    hi: 'रीयल-टाइम मौसम पूर्वानुमान और अलर्ट के साथ अपडेट रहें',
    ta: 'நேரலை வானிலை முன்னறிவிப்புகள் மற்றும் எச்சரிக்கைகளுடன் புதுப்பித்த நிலையில் இருங்கள்',
    te: 'రియల్ టైమ్ వాతావరణ అంచనాలు మరియు హెచ్చరికలతో అప్‌డేట్‌గా ఉండండి',
    bn: 'রিয়েল-টাইম আবহাওয়া পূর্বাভাস এবং সতর্কতা সহ আপডেট থাকুন',
    gu: 'રિયલ-ટાઇમ હવામાન આગાહી અને ચેતવણીઓ સાથે અપડેટ રહો',
    mr: 'रियल-टाइम हवामान अंदाज आणि इशाऱ्यांसह अपडेट राहा',
    pa: 'ਰੀਅਲ-ਟਾਈਮ ਮੌਸਮ ਪੂਰਵ-ਅਨੁਮਾਨ ਅਤੇ ਚੇਤਾਵਨੀਆਂ ਨਾਲ ਅਪਡੇਟ ਰਹੋ'
  },
  pestDetectionDesc: {
    en: 'Upload photos to identify pests and get treatment recommendations',
    hi: 'कीटों की पहचान करने और उपचार की सिफारिशें पाने के लिए फोटो अपलोड करें',
    ta: 'பூச்சிகளை அடையாளம் காணவும் சிகிச்சை பரிந்துரைகளைப் பெறவும் புகைப்படங்களைப் பதிவேற்றவும்',
    te: 'కీటకాలను గుర్తించడానికి మరియు చికిత్సా సిఫార్సులను పొందడానికి ఫోటోలను అప్‌లోడ్ చేయండి',
    bn: 'পোকামাকড় শনাক্ত করতে এবং চিকিত্সার সুপারিশ পেতে ছবি আপলোড করুন',
    gu: 'જીવાતોને ઓળખવા અને સારવારની ભલામણો મેળવવા ફોટા અપલોડ કરો',
    mr: 'किडे ओळखण्यासाठी आणि उपचाराच्या शिफारशी मिळवण्यासाठी फोटो अपलोड करा',
    pa: 'ਕੀੜਿਆਂ ਦੀ ਪਛਾਣ ਕਰਨ ਅਤੇ ਇਲਾਜ ਦੀਆਂ ਸਿਫ਼ਾਰਿਸ਼ਾਂ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਫੋਟੋ ਅਪਲੋਡ ਕਰੋ'
  },
  marketPricesDesc: {
    en: 'Check live market prices and trends for your crops',
    hi: 'अपनी फसलों के लिए लाइव बाजार भाव और रुझान देखें',
    ta: 'உங்கள் பயிர்களுக்கான நேரலை சந்தை விலைகள் மற்றும் போக்குகளை சரிபார்க்கவும்',
    te: 'మీ పంటల కోసం లైవ్ మార్కెట్ ధరలు మరియు ధోరణులను తనిఖీ చేయండి',
    bn: 'আপনার ফসলের জন্য লাইভ বাজারের দাম এবং প্রবণতা দেখুন',
    gu: 'તમારા પાકો માટે લાઇવ માર્કેટ ભાવ અને વલણો તપાસો',
    mr: 'तुमच्या पिकांसाठी लाइव्ह बाजार भाव आणि ट्रेंड तपासा',
    pa: 'ਆਪਣੀਆਂ ਫਸਲਾਂ ਲਈ ਲਾਈਵ ਮਾਰਕਿਟ ਦੀਆਂ ਕੀਮਤਾਂ ਅਤੇ ਰੁਝਾਨਾਂ ਦੇਖੋ'
  },
  soilFertilizerDesc: {
    en: 'Get personalized soil analysis and fertilizer recommendations',
    hi: 'व्यक्तिगत मिट्टी विश्लेषण और उर्वरक सिफारिশें प्राप्त करें',
    ta: 'தனிப்பயனாக்கப்பட்ட மண் பகுப்பாய்வு மற்றும் உர பரிந்துரைகளைப் பெறுங்கள்',
    te: 'వ్యక్తిగత మట్టి విశ్లేషణ మరియు ఎరువుల సిఫార్సులను పొందండి',
    bn: 'ব্যক্তিগত মাটি বিশ্লেষণ এবং সার সুপারিশ পান',
    gu: 'વ્યક્તિગત માટી વિશ્લેષણ અને ખાતરની ભલામણો મેળવો',
    mr: 'वैयक्तिक माती विश्लेषण आणि खत शिफारशी मिळवा',
    pa: 'ਵਿਅਕਤੀਗਤ ਮਿੱਟੀ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਖਾਦ ਸਿਫ਼ਾਰਿਸ਼ਾਂ ਪ੍ਰਾਪਤ ਕਰੋ'
  },
  voiceSupportDesc: {
    en: 'Use voice commands for hands-free interaction',
    hi: 'हाथों मुक्त बातचीत के लिए आवाज कमांड का उपयोग करें',
    ta: 'கையில்லா தொடர்புக்கு குரல் கட்டளைகளைப் பயன்படுத்துங்கள்',
    te: 'చేతుల రహిత పరస్పర చర్య కోసం వాయిస్ కమాండ్‌లను ఉపయోగించండి',
    bn: 'হ্যান্ডস-ফ্রি ইন্টারঅ্যাকশনের জন্য ভয়েস কমান্ড ব্যবহার করুন',
    gu: 'હેન્ડ્સ-ફ્રી પરસ્પર ક્રિયા માટે વૉઇસ કમાન્ડનો ઉપયોગ કરો',
    mr: 'हाताशिवाय संवादासाठी व्हॉइस कमांड वापरा',
    pa: 'ਹੱਥਾਂ-ਮੁਕਤ ਸੰਵਾਦ ਲਈ ਆਵਾਜ਼ ਕਮਾਂਡਾਂ ਦੀ ਵਰਤੋਂ ਕਰੋ'
  },
  
  // Additional common terms
  soilType: {
    en: 'Soil Type',
    hi: 'मिट्टी का प्रकार',
    ta: 'மண் வகை',
    te: 'మట్టి రకం',
    bn: 'মাটির ধরন',
    gu: 'માટીનો પ્રકાર',
    mr: 'मातीचा प्रकार',
    pa: 'ਮਿੱਟੀ ਦੀ ਕਿਸਮ'
  },
  selectSoilType: {
    en: 'Select Soil Type',
    hi: 'मिट्टी का प्रकार चुनें',
    ta: 'மண் வகையைத் தேர்ந்தெடுக்கவும்',
    te: 'మట్టి రకాన్ని ఎంచుకోండి',
    bn: 'মাটির ধরন নির্বাচন করুন',
    gu: 'માટીનો પ્રકાર પસંદ કરો',
    mr: 'मातीचा प्रकार निवडा',
    pa: 'ਮਿੱਟੀ ਦੀ ਕਿਸਮ ਚੁਣੋ'
  },
  cropSelection: {
    en: 'Crop Selection',
    hi: 'फसल चयन',
    ta: 'பயிர் தேர்வு',
    te: 'పంట ఎంపిక',
    bn: 'ফসল নির্বাচন',
    gu: 'પાક પસંદગી',
    mr: 'पिक निवड',
    pa: 'ਫਸਲ ਚਣ'
  },
  selectCrop: {
    en: 'Select Crop',
    hi: 'फसल चुनें',
    ta: 'பயிரைத் தேர்ந்தெடுக்கவும்',
    te: 'పంటను ఎంచుకోండి',
    bn: 'ফসল নির্বাচন করুন',
    gu: 'પાક પસંદ કરો',
    mr: 'पिक निवडा',
    pa: 'ਫਸਲ ਚੁਣੋ'
  },
  clay: {
    en: 'Clay',
    hi: 'चिकनी',
    ta: 'களிமண்',
    te: 'బంకమట్టి',
    bn: 'কাদামাটি',
    gu: 'માટી',
    mr: 'चिकणमाती',
    pa: 'ਮਿੱਟੀ'
  },
  sandy: {
    en: 'Sandy',
    hi: 'बलुई',
    ta: 'மணல்',
    te: 'ఇసుకతో కూడిన',
    bn: 'বালুকাময়',
    gu: 'રેતીવાળી',
    mr: 'वालुकामय',
    pa: 'ਰੇਤੀਲੀ'
  },
  loamy: {
    en: 'Loamy',
    hi: 'दोमट',
    ta: 'களிமண் கலந்த',
    te: 'కంకరమిట్టి',
    bn: 'দোআঁশ',
    gu: 'દોરસ',
    mr: 'चिकणमाती मिश्रित',
    pa: 'ਚਿਕਣੀ ਮਿਸ਼ਰਿਤ'
  },
  soilMoisture: {
    en: 'Soil Moisture',
    hi: 'मिट्टी की नमी',
    ta: 'மண் ஈரப்பதம்',
    te: 'మట్టిలోని తేమ',
    bn: 'মাটির আর্দ্রতা',
    gu: 'માટીનો ભેજ',
    mr: 'मातीतील ओलावा',
    pa: 'ਮਿੱਟੀ ਦੀ ਨਮੀ'
  },
  
  // Status messages
  todayWeather: {
    en: "Today's Weather",
    hi: 'आज का मौसम',
    ta: 'இன்றைய வானிலை',
    te: 'నేటి వాతావరణం',
    bn: 'আজকের আবহাওয়া',
    gu: 'આજનું હવામાન',
    mr: 'आजचे हवामान',
    pa: 'ਅੱਜ ਦਾ ਮੌਸਮ'
  },
  wheatPrice: {
    en: 'Wheat Price',
    hi: 'गेहूं का भाव',
    ta: 'கோதுமை விலை',
    te: 'గోధుమ ధర',
    bn: 'গমের দাম',
    gu: 'ઘઉંનો ભાવ',
    mr: 'गहूचा भाव',
    pa: 'ਕਣਕ ਦਾ ਭਾਅ'
  },
  alerts: {
    en: 'Alerts',
    hi: 'अलर्ट',
    ta: 'எச்சரிக்கைகள்',
    te: 'హెచ్చరికలు',
    bn: 'সতর্কতা',
    gu: 'ચેતવણીઓ',
    mr: 'इशारे',
    pa: 'ਚੇਤਾਵਨੀਆਂ'
  },
  
  // Footer
  footerText: {
    en: 'KrishiMitra - Your trusted farming companion powered by AI',
    hi: 'कृषिमित्र - AI द्वारा संचालित आपका विश्वसनीय कृषि साथी',
    ta: 'விவசாய மித்திரன் - AI ஆல் இயக்கப்படும் உங்கள் நம்பகமான விவசாய துணை',
    te: 'కృషిమిత్ర - AI చే శక్తిమంతం చేయబడిన మీ నమ్మకమైన వ్యవసాయ సహచరుడు',
    bn: 'কৃষিমিত্র - AI দ্বারা চালিত আপনার বিশ্বস্ত কৃষি সহচর',
    gu: 'કૃષિમિત્ર - AI દ્વારા સંચાલિત તમારો વિશ્વસનીય ખેતી સાથી',
    mr: 'कृषीमित्र - AI द्वारा चालवलेला तुमचा विश्वासार्ह शेती सहकारी',
    pa: 'ਕ੍ਰਿਸ਼ਿਮਿਤ੍ਰ - AI ਨਾਲ ਸੰਚਾਲਿਤ ਤੁਹਾਡਾ ਭਰੋਸੇਮੰਦ ਖੇਤੀ ਸਾਥੀ'
  },
  supportedLanguages: {
    en: 'Supported Languages',
    hi: 'समर्थित भाषाएं',
    ta: 'ஆதரிக்கப்படும் மொழிகள்',
    te: 'మద్దతిచ్చే భాషలు',
    bn: 'সমর্থিত ভাষা',
    gu: 'સપોર્ટેડ ભાષાઓ',
    mr: 'समर्थित भाषा',
    pa: 'ਸਮਰਥਿਤ ਭਾਸ਼ਾਵਾਂ'
  },
  voiceEnabled: {
    en: 'Voice Enabled',
    hi: 'आवाज सक्षम',
    ta: 'குரல் இயக்கத்தில்',
    te: 'వాయిస్ ఎనేబుల్ చేయబడింది',
    bn: 'ভয়েস সক্রিয়',
    gu: 'અવાજ સક્રિય',
    mr: 'आवाज सक्रिय',
    pa: 'ਆਵਾਜ਼ ਸਮਰੱਥ'
  },
  yes: {
    en: 'Yes',
    hi: 'हाँ',
    ta: 'ஆம்',
    te: 'అవును',
    bn: 'হাঁ',
    gu: 'હા',
    mr: 'होय',
    pa: 'ਹਾਂ'
  },
  no: {
    en: 'No',
    hi: 'नहीं',
    ta: 'இல்லை',
    te: 'లేదు',
    bn: 'না',
    gu: 'ના',
    mr: 'नाही',
    pa: 'ਨਹੀਂ'
  },
  
  // Offline status
  offlineMode: {
    en: 'Offline Mode',
    hi: 'ऑफलाइन मोड',
    ta: 'ஆஃப்லைன் முறை',
    te: 'ఆఫ్‌లైన్ మోడ్',
    bn: 'অফলাইন মোড',
    gu: 'ઓફલાઇન મોડ',
    mr: 'ऑफलाइन मोड',
    pa: 'ਆਫਲਾਈਨ ਮੋਡ'
  },
  syncing: {
    en: 'Syncing...',
    hi: 'सिंक हो रहा है...',
    ta: 'ஒத்திசைக்கப்படுகிறது...',
    te: 'సింక్ అవుతోంది...',
    bn: 'সিঙ্ক হচ্ছে...',
    gu: 'સિંક થઈ રહ્યું છે...',
    mr: 'सिंक होत आहे...',
    pa: 'ਸਿੰਕ ਹੋ ਰਿਹਾ ਹੈ...'
  }
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  isOnline: boolean
  isDarkMode: boolean
  toggleDarkMode: () => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')
  const [isOnline, setIsOnline] = useState(true)
  const [isDarkMode, setIsDarkMode] = useState(false)

  // Monitor online status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  // Load dark mode preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('krishimitra-theme')
    if (savedTheme === 'dark') {
      setIsDarkMode(true)
      document.documentElement.classList.add('dark')
    }
  }, [])

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode
    setIsDarkMode(newDarkMode)
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('krishimitra-theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('krishimitra-theme', 'light')
    }
  }

  const t = (key: string): string => {
    const translation = translations[key]
    if (!translation) {
      console.warn(`Missing translation for key: ${key}`)
      return key
    }
    return translation[language] || translation.en
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isOnline, isDarkMode, toggleDarkMode }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}