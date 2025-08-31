interface Property {
  id: number;
  title: string;
  description: string;
  price: number;
}

export default function PropertyDetail({ property }: { property: Property }) {
  return (
    <div>
      <h1>{property.title}</h1>
      <p>{property.description}</p>
      <p>Price: ${property.price}</p>
    </div>
  );
}
