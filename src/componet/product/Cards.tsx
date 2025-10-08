
interface Product {
  name: string;
  img: string;
  rating: number;
  reviews: number;
  price: number;
}

interface CardsProps {
  product: Product;
}

const Cards: React.FC<CardsProps> = ({ product }) => {
  return (
   
      <div className="bg-white shadow-sm  flex flex-col items-center justify-between h-[320px]">
        <div className="bg-[#f2f3f7] h-[70%] w-[100%] flex items-center justify-center ">
        <img
          src={product.img}
          alt={product.name}
          className=" w-24 h-[130px] w-[140px] mb-3 object-cover border-4 border-[#f2f3f7] "
          style={{ backgroundColor: "#f2f3f7" }}
        />
        </div>
        <div className="text-base font-semibold text-gray-800 text-center mb-1">
         {product.name}
        </div>
        <div className="flex items-center gap-1 mb-1">
          <span className="text-yellow-500 text-sm">★</span>
          <span className="text-sm text-gray-600">{product.rating}</span>
          <span className="text-xs text-gray-400">({product.reviews})</span>
        </div>
        <div className="text-blue-600 font-bold text-lg">
          {product.price} AED
        </div>
      </div>
    
  );
};

export default Cards;
