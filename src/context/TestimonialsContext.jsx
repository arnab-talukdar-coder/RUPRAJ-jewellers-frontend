import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import apiClient from '../api/apiClient';

const INITIAL_REVIEWS = [
  {
    id: '1',
    name: 'Priya Sharma',
    city: 'Delhi',
    rating: 5,
    text: 'Absolutely stunning ring! The craftsmanship is exceptional and it arrived beautifully packaged. My husband loved the surprise. Will definitely shop again!',
    product: 'Diamond Solitaire Ring',
    avatar: 'P',
    verified: true,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Meera Pillai',
    city: 'Bengaluru',
    rating: 5,
    text: 'The gold chain I ordered is exactly as shown — perfect weight and shine. The BIS hallmark gives me full confidence in the quality. Highly recommend!',
    product: '22K Gold Chain',
    avatar: 'M',
    verified: true,
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Anita Desai',
    city: 'Mumbai',
    rating: 5,
    text: 'Ordered for my daughter\'s wedding. The bangles were flawless and delivery was on time. The free gift wrap was a beautiful touch. 5 stars!',
    product: 'Gold Bangles Set',
    avatar: 'A',
    verified: true,
    createdAt: new Date().toISOString()
  },
  {
    id: '4',
    name: 'Rekha Iyer',
    city: 'Chennai',
    rating: 5,
    text: 'I was nervous buying jewellery online but Rupraj Jewellers made it so easy. The return policy gave me confidence and the earrings are gorgeous!',
    product: 'Diamond Drop Earrings',
    avatar: 'R',
    verified: true,
    createdAt: new Date().toISOString()
  },
  {
    id: '5',
    name: 'Sunita Gupta',
    city: 'Hyderabad',
    rating: 5,
    text: 'The exchange process was seamless. I upgraded my old gold to this beautiful new pendant and paid just the difference. Amazing service!',
    product: 'Gold Pendant',
    avatar: 'S',
    verified: true,
    createdAt: new Date().toISOString()
  },
  {
    id: '6',
    name: 'Kavitha Nair',
    city: 'Kochi',
    rating: 5,
    text: 'Bought a matching set for my anniversary — necklace and earrings. The quality is top-notch and my wife was thrilled. Excellent packaging too!',
    product: 'Gold Necklace Set',
    avatar: 'K',
    verified: true,
    createdAt: new Date().toISOString()
  },
];

const STORAGE_KEY = 'rj_testimonials_data';

const TestimonialsContext = createContext(null);

export const TestimonialsProvider = ({ children }) => {
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (err) {
      console.error('Failed to parse reviews from localStorage:', err);
    }
    return INITIAL_REVIEWS;
  });

  const [loading, setLoading] = useState(false);

  // Save helper
  const saveReviews = (newList) => {
    setReviews(newList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
      window.dispatchEvent(new Event('rj_testimonials_changed'));
    } catch (err) {
      console.error('Failed to save reviews to localStorage:', err);
    }
  };

  // Sync state if changed in another window/tab
  useEffect(() => {
    const handleStorageChange = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          setReviews(JSON.parse(saved));
        }
      } catch (err) {
        console.error(err);
      }
    };
    window.addEventListener('rj_testimonials_changed', handleStorageChange);
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('rj_testimonials_changed', handleStorageChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Try API sync if backend endpoint exists
  const fetchReviewsFromApi = useCallback(async () => {
    try {
      setLoading(true);
      const res = await apiClient.get('/testimonials');
      if (res?.data && Array.isArray(res.data) && res.data.length > 0) {
        saveReviews(res.data);
      }
    } catch (err) {
      // Silently fall back to localStorage
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviewsFromApi();
  }, [fetchReviewsFromApi]);

  const addReview = async (reviewData) => {
    const avatar = reviewData.avatar || (reviewData.name ? reviewData.name.charAt(0).toUpperCase() : 'U');
    const newReview = {
      id: Date.now().toString(),
      name: reviewData.name,
      city: reviewData.city || 'India',
      rating: Number(reviewData.rating) || 5,
      text: reviewData.text,
      product: reviewData.product || 'Rupraj Jewellery',
      avatar,
      verified: reviewData.verified !== undefined ? Boolean(reviewData.verified) : true,
      createdAt: new Date().toISOString()
    };

    // Attempt API save first if possible
    try {
      await apiClient.post('/testimonials', newReview);
    } catch (err) {
      // Fallback local
    }

    const updated = [newReview, ...reviews];
    saveReviews(updated);
    return newReview;
  };

  const updateReview = async (id, reviewData) => {
    const avatar = reviewData.avatar || (reviewData.name ? reviewData.name.charAt(0).toUpperCase() : 'U');
    const updatedList = reviews.map(item => {
      if (String(item.id) === String(id)) {
        return {
          ...item,
          ...reviewData,
          avatar,
          rating: Number(reviewData.rating) || item.rating,
          verified: reviewData.verified !== undefined ? Boolean(reviewData.verified) : item.verified
        };
      }
      return item;
    });

    try {
      await apiClient.put(`/testimonials/${id}`, reviewData);
    } catch (err) {
      // Fallback local
    }

    saveReviews(updatedList);
  };

  const deleteReview = async (id) => {
    const updatedList = reviews.filter(item => String(item.id) !== String(id));

    try {
      await apiClient.delete(`/testimonials/${id}`);
    } catch (err) {
      // Fallback local
    }

    saveReviews(updatedList);
  };

  const resetToDefaults = () => {
    saveReviews(INITIAL_REVIEWS);
  };

  return (
    <TestimonialsContext.Provider value={{
      reviews,
      loading,
      addReview,
      updateReview,
      deleteReview,
      resetToDefaults,
      refreshReviews: fetchReviewsFromApi
    }}>
      {children}
    </TestimonialsContext.Provider>
  );
};

export const useTestimonials = () => {
  const ctx = useContext(TestimonialsContext);
  if (!ctx) throw new Error('useTestimonials must be used inside TestimonialsProvider');
  return ctx;
};
