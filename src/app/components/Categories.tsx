import { Microscope, Cpu, Cog, Calculator } from 'lucide-react';

const categories = [
  {
    icon: Microscope,
    title: 'Science',
    description: 'Explore chemistry sets, microscopes, and biology kits',
    color: 'from-green-400 to-emerald-500',
    bgColor: 'bg-green-50'
  },
  {
    icon: Cpu,
    title: 'Technology',
    description: 'Coding robots, electronics, and circuit kits',
    color: 'from-blue-400 to-cyan-500',
    bgColor: 'bg-blue-50'
  },
  {
    icon: Cog,
    title: 'Engineering',
    description: 'Building blocks, construction sets, and mechanics',
    color: 'from-orange-400 to-red-500',
    bgColor: 'bg-orange-50'
  },
  {
    icon: Calculator,
    title: 'Math',
    description: 'Puzzles, games, and counting tools for math mastery',
    color: 'from-purple-400 to-pink-500',
    bgColor: 'bg-purple-50'
  }
];

export function Categories() {
  return (
    <section id="categories" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4">Explore STEM Categories</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Each category is designed to develop critical thinking, problem-solving, and creativity
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="group cursor-pointer"
              >
                <div className={`${category.bgColor} p-8 rounded-2xl hover:shadow-lg transition-all duration-300 h-full`}>
                  <div className={`w-14 h-14 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="mb-2">{category.title}</h3>
                  <p className="text-muted-foreground text-sm">{category.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
