interface Property {
  id: number;
  title: string;
  description: string;
  price: number;
}

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <div>
      <h2>{property.title}</h2>
      <p>{property.description}</p>
      <p>Price: ${property.price}</p>
      <a href={`/property/${property.id}`}>View Details</a>
    </div>
  );
}
