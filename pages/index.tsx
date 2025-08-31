import { useEffect, useState } from "react";
import axios from "axios";
import PropertyCard from "../components/property/PropertyCard";

interface Property {
  id: number;
  title: string;
  description: string;
  price: number;
}

export default function HomePage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios.get("/api/properties")
      .then(res => setProperties(res.data))
      .catch(err => setError("Failed to load properties"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Available Properties</h1>
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}
