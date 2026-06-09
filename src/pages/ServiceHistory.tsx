import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../components/AuthContext';
import { Star } from 'lucide-react';

interface ServiceRequest {
  id: string;
  service_type: string;
  description: string;
  address: string;
  city: string;
  preferred_date: string;
  preferred_time: string;
  status: string;
  created_at: string;
}

interface Feedback {
  rating: number;
  comment: string;
}

const ServiceHistory = () => {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedbackData, setFeedbackData] = useState<{ [key: string]: Feedback }>({});
  const [submittingFeedback, setSubmittingFeedback] = useState<string | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchRequests();
  }, [user]);

  const fetchRequests = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('service_requests')
        .select('*, feedback(*)')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setRequests(data || []);

      // Initialize feedback data from existing feedback
      const feedbackMap: { [key: string]: Feedback } = {};
      data?.forEach(request => {
        if (request.feedback?.[0]) {
          feedbackMap[request.id] = {
            rating: request.feedback[0].rating,
            comment: request.feedback[0].comment
          };
        } else {
          feedbackMap[request.id] = {
            rating: 5,
            comment: ''
          };
        }
      });
      setFeedbackData(feedbackMap);
    } catch (error) {
      console.error('Error fetching service requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFeedbackSubmit = async (requestId: string) => {
    if (!user) return;

    setSubmittingFeedback(requestId);
    try {
      const feedback = feedbackData[requestId];
      const { error } = await supabase
        .from('feedback')
        .insert([{
          service_request_id: requestId,
          rating: feedback.rating,
          comment: feedback.comment
        }]);

      if (error) throw error;
      await fetchRequests(); // Refresh the list
    } catch (error) {
      console.error('Error submitting feedback:', error);
    } finally {
      setSubmittingFeedback(null);
    }
  };

  const handleRatingChange = (requestId: string, rating: number) => {
    setFeedbackData(prev => ({
      ...prev,
      [requestId]: { ...prev[requestId], rating }
    }));
  };

  const handleCommentChange = (requestId: string, comment: string) => {
    setFeedbackData(prev => ({
      ...prev,
      [requestId]: { ...prev[requestId], comment }
    }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'accepted':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const renderStars = (requestId: string) => {
    const rating = feedbackData[requestId]?.rating || 5;
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => handleRatingChange(requestId, star)}
            className={`focus:outline-none ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
          >
            <Star className="h-6 w-6 fill-current" />
          </button>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">Service History</h1>

      {requests.length === 0 ? (
        <div className="text-center text-gray-600">
          No service requests found. Start by requesting a service!
        </div>
      ) : (
        <div className="grid gap-6">
          {requests.map((request) => (
            <div key={request.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold">{request.service_type}</h3>
                  <p className="text-gray-600">{request.description}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(request.status)}`}>
                  {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Address:</p>
                  <p>{request.address}, {request.city}</p>
                </div>
                <div>
                  <p className="text-gray-600">Scheduled for:</p>
                  <p>{new Date(request.preferred_date).toLocaleDateString()} at {request.preferred_time}</p>
                </div>
              </div>

              {request.status === 'completed' && !request.feedback?.[0] && (
                <div className="mt-4 border-t pt-4">
                  <h4 className="font-semibold mb-2">Leave Feedback</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                      {renderStars(request.id)}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
                      <textarea
                        value={feedbackData[request.id]?.comment || ''}
                        onChange={(e) => handleCommentChange(request.id, e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                        rows={3}
                        placeholder="Share your experience..."
                      />
                    </div>
                    <button
                      onClick={() => handleFeedbackSubmit(request.id)}
                      disabled={submittingFeedback === request.id}
                      className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                    >
                      {submittingFeedback === request.id ? 'Submitting...' : 'Submit Feedback'}
                    </button>
                  </div>
                </div>
              )}

              {request.feedback?.[0] && (
                <div className="mt-4 border-t pt-4">
                  <h4 className="font-semibold mb-2">Your Feedback</h4>
                  <div className="flex items-center mb-2">
                    {[...Array(request.feedback[0].rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600">{request.feedback[0].comment}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ServiceHistory;