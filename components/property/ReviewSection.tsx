import { useEffect, useState } from "react";
import axios from "axios";

interface Review {
  id: number;
  content: string;
}

export default function ReviewSection({ propertyId }: { propertyId: string }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`/api/properties/${propertyId}/reviews`)
      .then(res => setReviews(res.data))
      .finally(() => setLoading(false));
  }, [propertyId]);

  if (loading) return <p>Loading reviews...</p>;

  return (
    <div>
      <h3>Reviews</h3>
      {reviews.map(review => (
        <p key={review.id}>{review.content}</p>
      ))}
    </div>
  );
}
