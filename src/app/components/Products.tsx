import { Star, ShoppingCart } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Alphabet Learning Puzzle',
    category: 'Math',
    price: 29.99,
    rating: 4.8,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1759678444821-565ff103465c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxlZHVjYXRpb25hbCUyMHRveXMlMjBjaGlsZHJlbiUyMGxlYXJuaW5nfGVufDF8fHx8MTc3NTM5MTQ1MHww&ixlib=rb-4.1.0&q=80&w=1080',
    tag: 'Best Seller'
  },
  {
    id: 2,
    name: 'Shape Sorter Building Blocks',
    category: 'Engineering',
    price: 39.99,
    rating: 4.9,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1774464593838-85b320eb7453?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxlZHVjYXRpb25hbCUyMHRveXMlMjBjaGlsZHJlbiUyMGxlYXJuaW5nfGVufDF8fHx8MTc3NTM5MTQ1MHww&ixlib=rb-4.1.0&q=80&w=1080',
    tag: 'New'
  },
  {
    id: 3,
    name: 'Construction Play Set',
    category: 'Engineering',
    price: 49.99,
    rating: 4.7,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1631032024590-140cc8dd4b32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxlZHVjYXRpb25hbCUyMHRveXMlMjBjaGlsZHJlbiUyMGxlYXJuaW5nfGVufDF8fHx8MTc3NTM5MTQ1MHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 4,
    name: 'Colorful Letter Blocks',
    category: 'Math',
    price: 24.99,
    rating: 4.6,
    reviews: 203,
    image: 'https://images.unsplash.com/photo-1759678444893-9c1762e022fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb25hbCUyMHRveXMlMjBjaGlsZHJlbiUyMGxlYXJuaW5nfGVufDF8fHx8MTc3NTM5MTQ1MHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 5,
    name: 'Educational Activity Set',
    category: 'Science',
    price: 59.99,
    rating: 5.0,
    reviews: 67,
    image: 'https://images.unsplash.com/photo-1761682753542-421c80ae8be2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxlZHVjYXRpb25hbCUyMHRveXMlMjBjaGlsZHJlbiUyMGxlYXJuaW5nfGVufDF8fHx8MTc3NTM5MTQ1MHww&ixlib=rb-4.1.0&q=80&w=1080',
    tag: 'Popular'
  },
  {
    id: 6,
    name: 'Mechanical Engineering Kit',
    category: 'Technology',
    price: 44.99,
    rating: 4.8,
    reviews: 91,
    image: 'https://images.unsplash.com/photo-1622403718261-bd0e7dd01216?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxlZHVjYXRpb25hbCUyMHRveXMlMjBjaGlsZHJlbiUyMGxlYXJuaW5nfGVufDF8fHx8MTc3NTM5MTQ1MHww&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function Products() {
  return (
    <section id="products" className="py-20 bg-accent/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4">Featured Products</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hand-picked educational toys that inspire creativity and learning
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="relative overflow-hidden">
                {product.tag && (
                  <div className="absolute top-4 left-4 bg-purple-500 text-white px-3 py-1 rounded-full text-sm z-10">
                    {product.tag}
                  </div>
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6">
                <div className="text-sm text-purple-600 mb-2">{product.category}</div>
                <h3 className="mb-3">{product.name}</h3>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{product.rating}</span>
                  </div>
                  <span className="text-muted-foreground text-sm">({product.reviews} reviews)</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-2xl">${product.price}</div>
                  <button className="bg-primary text-primary-foreground p-3 rounded-lg hover:opacity-90 transition-opacity">
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="border border-border px-8 py-3 rounded-lg hover:bg-accent transition-colors">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
