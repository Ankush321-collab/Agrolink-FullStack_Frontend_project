import { Link } from 'react-router-dom';
import { Product } from '@/types';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/stores/useCartStore';
import { Leaf, MapPin } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-lg border bg-white shadow-sm transition-all hover:shadow-md">
      <Link to={`/products/${product.id}`} className="relative aspect-square overflow-hidden">
        <img
          src={product.images[0] || '/placeholder-product.jpg'}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {product.organic && (
          <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800">
            <Leaf className="h-3 w-3" />
            Organic
          </span>
        )}
      </Link>
      
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-gray-900 line-clamp-1">
              <Link to={`/products/${product.id}`}>{product.name}</Link>
            </h3>
            <p className="mt-1 flex items-center text-xs text-gray-500">
              <MapPin className="mr-1 h-3 w-3" />
              {product.farmer.location}
            </p>
          </div>
          <span className="font-bold text-primary-600">
            ${product.price}/{product.unit}
          </span>
        </div>
        
        <div className="mt-4 flex items-center gap-2">
          <Button 
            className="flex-1" 
            size="sm"
            onClick={() => addItem(product)}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </article>
  );
}
