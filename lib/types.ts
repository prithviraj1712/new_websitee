export interface Terminal {
  name: string;
  address: string;
  city: string;
  phone?: string;
  directions: string;
  maps_link: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
  image: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  avatar?: string;
}

export interface BookingData {
  tripType: 'one-way' | 'round-trip';
  from: string;
  to: string;
  departureDate: string;
  returnDate?: string;
  passengers: {
    adults: number;
    children: number;
    pets: number;
  };
  vehicles: {
    cars: number;
    bikes: number;
    cycles: number;
    buses: number;
  };
}
