import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Sprout, Truck, Shield } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 px-6 py-24 text-center text-white sm:px-12">
        <div className="relative mx-auto max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Fresh from Farm to Table
          </h1>
          <p className="mt-6 text-lg leading-8 text-primary-100">
            Connect directly with local farmers and get fresh, organic produce delivered to your doorstep.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button size="lg" asChild>
              <Link to="/products">
                Browse Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="grid gap-8 sm:grid-cols-3" aria-label="Features">
        <FeatureCard icon={Sprout} title="Fresh Produce" description="Direct from local farms within 24 hours of harvest" />
        <FeatureCard icon={Truck} title="Fast Delivery" description="Same-day delivery for orders placed before noon" />
        <FeatureCard icon={Shield} title="Verified Farmers" description="All farmers are verified and follow organic standards" />
      </section>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }: { icon: React.ElementType; title: string; description: string }) {
  return (
    <div className="flex flex-col items-center text-center p-6 rounded-lg border bg-white hover:shadow-md transition-shadow">
      <div className="rounded-full bg-primary-100 p-3 mb-4">
        <Icon className="h-6 w-6 text-primary-600" />
      </div>
      <h3 className="font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{description}</p>
    </div>
  );
}
