import { Rocket, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section className="bg-gradient-to-br from-purple-50 to-pink-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm">Award-Winning Educational Toys</span>
            </div>

            <h1 className="text-5xl mb-6">
              Ignite Curiosity with STEM Learning
            </h1>

            <p className="text-muted-foreground text-lg mb-8">
              Discover hands-on toys that make science, technology, engineering, and math fun for kids of all ages. Build skills while building confidence.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:opacity-90 transition-opacity">
                Shop Now
              </button>
              <button className="border border-border px-6 py-3 rounded-lg hover:bg-accent transition-colors">
                Learn More
              </button>
            </div>

            <div className="flex gap-8 mt-12">
              <div>
                <div className="text-3xl mb-1">500+</div>
                <div className="text-muted-foreground text-sm">Products</div>
              </div>
              <div>
                <div className="text-3xl mb-1">50K+</div>
                <div className="text-muted-foreground text-sm">Happy Families</div>
              </div>
              <div>
                <div className="text-3xl mb-1">4.9★</div>
                <div className="text-muted-foreground text-sm">Rating</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-pink-200 rounded-full blur-3xl opacity-50"></div>
            <img
              src="https://images.unsplash.com/photo-1758598737955-7c8a9556706a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxlZHVjYXRpb25hbCUyMHRveXMlMjBjaGlsZHJlbiUyMGxlYXJuaW5nfGVufDF8fHx8MTc3NTM5MTQ1MHww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Children building with educational blocks"
              className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover"
            />
            <div className="absolute top-8 right-8 bg-white p-4 rounded-xl shadow-lg">
              <Rocket className="w-8 h-8 text-purple-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
