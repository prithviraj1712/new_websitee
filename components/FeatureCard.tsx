import Image from 'next/image';
import { Calendar, Car, Sofa, UtensilsCrossed, PawPrint } from 'lucide-react';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  image: string;
}

const iconMap = {
  calendar: Calendar,
  car: Car,
  sofa: Sofa,
  utensils: UtensilsCrossed,
  paw: PawPrint,
};

export default function FeatureCard({ icon, title, description, image }: FeatureCardProps) {
  const IconComponent = iconMap[icon as keyof typeof iconMap] || Calendar;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
