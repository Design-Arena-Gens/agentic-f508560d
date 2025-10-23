import { useState } from 'react'
import { Star, Smile, Frown, Meh } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'

interface Review {
  id: string
  platform: 'google' | 'makemytrip' | 'booking' | 'tripadvisor'
  guestName: string
  rating: number
  snippet: string
  fullText: string
  sentiment: 'positive' | 'negative' | 'neutral'
  date: string
  aiAnalysis: {
    sentiment: string
    keyPoints: string[]
    suggestedResponse: string
  }
}

const mockReviews: Review[] = [
  {
    id: '1',
    platform: 'google',
    guestName: 'Priya S.',
    rating: 4,
    snippet: 'Great location and friendly staff. The room was clean and comfortable.',
    fullText: 'Great location and friendly staff. The room was clean and comfortable. The breakfast spread was excellent with both Indian and continental options. Only minor issue was the WiFi speed could be better. Overall, a pleasant stay and would recommend to others visiting Mumbai.',
    sentiment: 'positive',
    date: '2 days ago',
    aiAnalysis: {
      sentiment: 'Positive (85% confidence)',
      keyPoints: ['Excellent location', 'Friendly staff', 'Clean rooms', 'Good breakfast variety', 'WiFi needs improvement'],
      suggestedResponse: 'Thank you for your wonderful review! We are delighted to hear you enjoyed our location, staff, and breakfast options. We apologize for the WiFi issues and are working on upgrading our internet infrastructure. We look forward to welcoming you back!'
    }
  },
  {
    id: '2',
    platform: 'makemytrip',
    guestName: 'Rajesh K.',
    rating: 2,
    snippet: 'Disappointed with the service. Room was not ready on time.',
    fullText: 'Disappointed with the service. Room was not ready on time despite confirming the booking. Had to wait for 2 hours in the lobby. The room itself was okay but not worth the price. AC was making noise throughout the night. Front desk staff seemed overwhelmed and not very helpful.',
    sentiment: 'negative',
    date: '1 week ago',
    aiAnalysis: {
      sentiment: 'Negative (92% confidence)',
      keyPoints: ['Late check-in (2 hour delay)', 'Poor value for money', 'Noisy AC', 'Unhelpful staff', 'Front desk understaffed'],
      suggestedResponse: 'We sincerely apologize for the inconvenience during your stay. The delayed check-in and AC issues are not acceptable. We would like to make this right - please contact our manager directly so we can discuss compensation and ensure this does not happen again.'
    }
  },
  {
    id: '3',
    platform: 'booking',
    guestName: 'Sarah M.',
    rating: 5,
    snippet: 'Absolutely loved our stay! The rooftop restaurant has amazing views.',
    fullText: 'Absolutely loved our stay! The rooftop restaurant has amazing views of the city skyline. Staff went above and beyond to make our anniversary special with room decorations and a complimentary cake. The spa services were top-notch. Highly recommend for couples looking for a romantic getaway.',
    sentiment: 'positive',
    date: '3 days ago',
    aiAnalysis: {
      sentiment: 'Positive (98% confidence)',
      keyPoints: ['Excellent rooftop restaurant', 'Outstanding staff service', 'Special occasion handled well', 'Quality spa services', 'Romantic atmosphere'],
      suggestedResponse: 'Thank you so much for this wonderful review! We are thrilled we could make your anniversary memorable. Our team takes great pride in creating special moments for our guests. We hope to welcome you both back for your next celebration!'
    }
  },
  {
    id: '4',
    platform: 'tripadvisor',
    guestName: 'Amit P.',
    rating: 3,
    snippet: 'Average experience. Nothing special but nothing terrible either.',
    fullText: 'Average experience. Nothing special but nothing terrible either. The hotel is conveniently located near the airport which was the main reason we chose it. Rooms are basic but clean. Breakfast was limited. Staff was polite but not particularly attentive. Good for a quick overnight stay but would look for other options for a longer visit.',
    sentiment: 'neutral',
    date: '5 days ago',
    aiAnalysis: {
      sentiment: 'Neutral (78% confidence)',
      keyPoints: ['Convenient airport location', 'Basic but clean rooms', 'Limited breakfast options', 'Polite but not attentive staff', 'Suitable for short stays only'],
      suggestedResponse: 'Thank you for your feedback. We appreciate your comments about our convenient location and cleanliness. We are working on expanding our breakfast menu and enhancing our service standards. We hope to exceed your expectations on your next visit.'
    }
  },
  {
    id: '5',
    platform: 'google',
    guestName: 'Meera D.',
    rating: 5,
    snippet: 'Exceptional hospitality! The concierge helped us plan our entire trip.',
    fullText: 'Exceptional hospitality! The concierge helped us plan our entire trip and gave us great recommendations for local attractions and restaurants. The rooms are spacious and well-maintained. Loved the traditional Indian decor throughout the hotel. The pool area is beautiful and well-kept. Will definitely return on our next visit to Delhi.',
    sentiment: 'positive',
    date: '1 day ago',
    aiAnalysis: {
      sentiment: 'Positive (96% confidence)',
      keyPoints: ['Excellent concierge service', 'Helpful local recommendations', 'Spacious rooms', 'Beautiful traditional decor', 'Well-maintained pool'],
      suggestedResponse: 'Thank you for your glowing review! We are so happy our concierge team could enhance your Delhi experience. Our traditional decor is something we take great pride in. We look forward to hosting you again soon!'
    }
  },
  {
    id: '6',
    platform: 'booking',
    guestName: 'John D.',
    rating: 1,
    snippet: 'Terrible experience. Found cockroaches in the bathroom.',
    fullText: 'Terrible experience. Found cockroaches in the bathroom on the first night. When we complained, they moved us to another room but the damage was done. The new room had a musty smell. Food at the restaurant was overpriced and mediocre. Would not recommend and will not return.',
    sentiment: 'negative',
    date: '4 days ago',
    aiAnalysis: {
      sentiment: 'Negative (99% confidence)',
      keyPoints: ['Severe hygiene issue (cockroaches)', 'Inadequate problem resolution', 'Musty smell in rooms', 'Overpriced food', 'Poor food quality'],
      suggestedResponse: 'We are extremely sorry for this unacceptable experience. This is not the standard we maintain. We have immediately escalated this to our housekeeping and pest control teams. Please contact our General Manager directly - we would like to offer a full refund and complimentary future stay to make amends.'
    }
  },
  {
    id: '7',
    platform: 'makemytrip',
    guestName: 'Kavita R.',
    rating: 4,
    snippet: 'Good value for money. Clean rooms and helpful staff.',
    fullText: 'Good value for money. Clean rooms and helpful staff. The location is perfect for business travelers with easy access to the business district. Conference facilities were well-equipped. Only suggestion would be to improve the gym equipment. Overall, a solid choice for business stays.',
    sentiment: 'positive',
    date: '6 days ago',
    aiAnalysis: {
      sentiment: 'Positive (88% confidence)',
      keyPoints: ['Good value proposition', 'Clean accommodations', 'Helpful staff', 'Excellent business location', 'Gym needs upgrade'],
      suggestedResponse: 'Thank you for choosing us for your business stay! We appreciate your feedback about our location and facilities. We are planning to upgrade our gym equipment soon. We look forward to serving you on your next business trip!'
    }
  },
  {
    id: '8',
    platform: 'tripadvisor',
    guestName: 'Ananya B.',
    rating: 5,
    snippet: 'Perfect family vacation! Kids loved the pool and play area.',
    fullText: 'Perfect family vacation! Kids loved the pool and play area. The family suite was spacious with plenty of room for everyone. Staff was very accommodating with our requests for extra bedding and baby cot. The kids menu at the restaurant was great. Security was tight which made us feel safe. Highly recommend for families!',
    sentiment: 'positive',
    date: '1 week ago',
    aiAnalysis: {
      sentiment: 'Positive (94% confidence)',
      keyPoints: ['Excellent for families', 'Great pool and play area', 'Spacious family suites', 'Accommodating staff', 'Good security'],
      suggestedResponse: 'We are delighted your family had such a wonderful time! Our team loves hosting families and ensuring children have a memorable experience. Thank you for noting our security measures. We hope to see your family again soon!'
    }
  }
]

const platformColors = {
  google: 'bg-blue-100 text-blue-800',
  makemytrip: 'bg-red-100 text-red-800',
  booking: 'bg-blue-100 text-blue-800',
  tripadvisor: 'bg-green-100 text-green-800'
}

const platformNames = {
  google: 'Google',
  makemytrip: 'MakeMyTrip',
  booking: 'Booking.com',
  tripadvisor: 'TripAdvisor'
}

function App() {
  const [selectedReview, setSelectedReview] = useState<Review | null>(mockReviews[0])

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ))
  }

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return <Smile className="w-4 h-4 text-green-600" />
      case 'negative':
        return <Frown className="w-4 h-4 text-red-600" />
      default:
        return <Meh className="w-4 h-4 text-gray-600" />
    }
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-100 text-green-800'
      case 'negative':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900">Ritam Reviews Dashboard</h1>
        <p className="text-sm text-gray-600 mt-1">Unified review management for hotel managers</p>
      </header>

      <div className="flex h-[calc(100vh-88px)]">
        <div className="w-2/5 border-r border-gray-200 bg-white">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Reviews</h2>
            <p className="text-sm text-gray-600 mt-1">{mockReviews.length} total reviews</p>
          </div>
          
          <ScrollArea className="h-[calc(100vh-176px)]">
            <div className="p-4 space-y-3">
              {mockReviews.map((review) => (
                <Card
                  key={review.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedReview?.id === review.id ? 'ring-2 ring-blue-500 shadow-md' : ''
                  }`}
                  onClick={() => setSelectedReview(review)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-900">{review.guestName}</span>
                        {getSentimentIcon(review.sentiment)}
                      </div>
                      <Badge className={platformColors[review.platform]} variant="secondary">
                        {platformNames[review.platform]}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-1 mb-2">
                      {renderStars(review.rating)}
                      <span className="text-sm text-gray-600 ml-2">{review.date}</span>
                    </div>
                    
                    <p className="text-sm text-gray-700 line-clamp-2">{review.snippet}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </div>

        <div className="flex-1 bg-white">
          {selectedReview ? (
            <ScrollArea className="h-full">
              <div className="p-6">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{selectedReview.guestName}</h2>
                      <p className="text-sm text-gray-600 mt-1">{selectedReview.date}</p>
                    </div>
                    <Badge className={platformColors[selectedReview.platform]} variant="secondary">
                      {platformNames[selectedReview.platform]}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-4">
                    {renderStars(selectedReview.rating)}
                    <span className="text-lg font-semibold text-gray-900 ml-2">
                      {selectedReview.rating}.0
                    </span>
                    <Badge className={getSentimentColor(selectedReview.sentiment)} variant="secondary">
                      {selectedReview.sentiment.charAt(0).toUpperCase() + selectedReview.sentiment.slice(1)}
                    </Badge>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Review</h3>
                  <p className="text-gray-700 leading-relaxed">{selectedReview.fullText}</p>
                </div>

                <Separator className="my-6" />

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">AI Sentiment Analysis</h3>
                  <Card className="bg-blue-50 border-blue-200">
                    <CardContent className="p-4">
                      <div className="mb-4">
                        <span className="text-sm font-medium text-gray-700">Sentiment Score:</span>
                        <p className="text-lg font-semibold text-blue-900 mt-1">
                          {selectedReview.aiAnalysis.sentiment}
                        </p>
                      </div>
                      
                      <div className="mb-4">
                        <span className="text-sm font-medium text-gray-700">Key Points:</span>
                        <ul className="mt-2 space-y-1">
                          {selectedReview.aiAnalysis.keyPoints.map((point, index) => (
                            <li key={index} className="text-sm text-gray-700 flex items-start">
                              <span className="text-blue-600 mr-2">•</span>
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Separator className="my-6" />

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">AI Suggested Response</h3>
                  <Card className="bg-green-50 border-green-200">
                    <CardContent className="p-4">
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {selectedReview.aiAnalysis.suggestedResponse}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </ScrollArea>
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-gray-500">Select a review to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
