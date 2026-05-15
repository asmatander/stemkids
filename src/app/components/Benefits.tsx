import { Award, Truck, Shield, HeartHandshake } from 'lucide-react';

const benefits = [
  {
    icon: Award,
    title: 'Expert Approved',
    description: 'All toys are approved by educators and child development experts'
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'Free delivery on orders over $50 anywhere in the country'
  },
  {
    icon: Shield,
    title: 'Safe & Quality',
    description: 'Non-toxic materials and safety tested for peace of mind'
  },
  {
    icon: HeartHandshake,
    title: '30-Day Returns',
    description: 'Not satisfied? Return within 30 days for a full refund'
  }
];

export function Benefits() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div key={benefit.title} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
                  <Icon className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
