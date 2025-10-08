import Cards from "./Cards";
function List() {
  const data = [
    {
      name: "Color-blocked Puffer Jacket",
      img: "/tobias-tullius-Fg15LdqpWrs-unsplash.jpg",
      rating: 4.5,
      reviews: 100,
      price: 300,
    },
    {
      name: "Unisex Printed Quilted Puffer Jacket",
      img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=200&q=80",
      rating: 4.2,
      reviews: 1200,
      price: 200,
    },
     {
      name: "Color-blocked Puffer Jacket",
      img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=200&q=80",
      rating: 4.5,
      reviews: 100,
      price: 300,
    },
     {
      name: "Color-blocked Puffer Jacket",
      img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=200&q=80",
      rating: 4.5,
      reviews: 100,
      price: 300,
    },
     {
      name: "Color-blocked Puffer Jacket",
      img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=200&q=80",
      rating: 4.5,
      reviews: 100,
      price: 300,
    },
     {
      name: "Color-blocked Puffer Jacket",
      img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=200&q=80",
      rating: 4.5,
      reviews: 100,
      price: 300,
    },
     {
      name: "Color-blocked Puffer Jacket",
      img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=200&q=80",
      rating: 4.5,
      reviews: 100,
      price: 300,
    },
    
    // Add more products as needed
  ];

  return (
    <div className="grid grid-cols-5 gap-6 py-6 bg-transparent justify-center p-4">
      {data.map((item, index) => (
        <Cards key={index} product={item} />
      ))}
    </div>
  );
}

export default List;