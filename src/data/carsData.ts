export interface Car {
  id: number;
  name: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  image: string;
  description: string;
  specifications: {
    engine: string;
    horsepower: number;
    torque: number;
    acceleration: string;
    topSpeed: number;
    fuelEconomy: string;
    transmission: string;
    driveType: string;
  };
  features: string[];
}

export const carsData: Car[] = [
  {
    id: 1,
    name: "BMW M5",
    brand: "BMW",
    model: "M5",
    year: 2024,
    price: 104900,
    image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=500&h=400&fit=crop",
    description: "The ultimate driving machine with powerful performance and luxury comfort.",
    specifications: {
      engine: "4.4L Twin-Turbo V8",
      horsepower: 625,
      torque: 553,
      acceleration: "3.0s (0-60 mph)",
      topSpeed: 190,
      fuelEconomy: "15 city / 23 highway",
      transmission: "8-Speed Automatic",
      driveType: "All-Wheel Drive"
    },
    features: [
      "Adaptive M Suspension",
      "Carbon Ceramic Brakes",
      "Premium Leather Interior",
      "Panoramic Sunroof",
      "Advanced Driver Assistance Systems",
      "Harman Kardon Sound System"
    ]
  },
  {
    id: 2,
    name: "Mercedes-AMG C63",
    brand: "Mercedes-Benz",
    model: "C63 AMG",
    year: 2024,
    price: 76950,
    image: "https://images.unsplash.com/photo-1623869675781-80aa08061d59?w=500&h=400&fit=crop",
    description: "High-performance luxury sedan with cutting-edge technology and elegance.",
    specifications: {
      engine: "2.0L Twin-Turbo Inline-4",
      horsepower: 402,
      torque: 369,
      acceleration: "4.0s (0-60 mph)",
      topSpeed: 180,
      fuelEconomy: "25 city / 33 highway",
      transmission: "9-Speed Automatic",
      driveType: "Rear-Wheel Drive"
    },
    features: [
      "AIRMATIC Suspension",
      "Racing Stripes",
      "Premium Leather Seats",
      "Panoramic Roof",
      "360-Degree Camera",
      "Burmester Premium Sound"
    ]
  },
  {
    id: 3,
    name: "Audi RS6 Avant",
    brand: "Audi",
    model: "RS6 Avant",
    year: 2024,
    price: 114300,
    image: "https://images.unsplash.com/photo-1606611013016-969c19d4a42f?w=500&h=400&fit=crop",
    description: "Sportiest station wagon with exceptional performance and spacious interior.",
    specifications: {
      engine: "4.0L Twin-Turbo V8",
      horsepower: 592,
      torque: 553,
      acceleration: "3.6s (0-60 mph)",
      topSpeed: 190,
      fuelEconomy: "12 city / 17 highway",
      transmission: "8-Speed Automatic",
      driveType: "Quattro All-Wheel Drive"
    },
    features: [
      "Adaptive Air Suspension",
      "Carbon Interior Trim",
      "Matrix LED Headlights",
      "Four-Zone Climate Control",
      "Bang & Olufsen Premium Sound",
      "Power Lifting Gate"
    ]
  },
  {
    id: 4,
    name: "Porsche 911 Carrera",
    brand: "Porsche",
    model: "911 Carrera",
    year: 2024,
    price: 99200,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500&h=400&fit=crop",
    description: "Iconic sports car combining legendary performance with everyday comfort.",
    specifications: {
      engine: "3.0L Twin-Turbo Flat-6",
      horsepower: 443,
      torque: 390,
      acceleration: "3.5s (0-60 mph)",
      topSpeed: 182,
      fuelEconomy: "19 city / 27 highway",
      transmission: "8-Speed PDK Automatic",
      driveType: "Rear-Wheel Drive"
    },
    features: [
      "Adaptive Suspension",
      "Sport Exhaust System",
      "Porsche Active Suspension Management",
      "Premium Interior Leather",
      "Bose Sound System",
      "Heated/Cooled Seats"
    ]
  },
  {
    id: 5,
    name: "Lamborghini Huracán",
    brand: "Lamborghini",
    model: "Huracán",
    year: 2024,
    price: 208000,
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=500&h=400&fit=crop",
    description: "Extreme performance supercar with breathtaking design and raw power.",
    specifications: {
      engine: "5.2L Naturally Aspirated V10",
      horsepower: 631,
      torque: 443,
      acceleration: "2.9s (0-60 mph)",
      topSpeed: 217,
      fuelEconomy: "10 city / 14 highway",
      transmission: "7-Speed Dual Clutch",
      driveType: "All-Wheel Drive"
    },
    features: [
      "Carbon Fiber Body Panels",
      "Adaptive Aerodynamics",
      "Premium Alcantara Interior",
      "Advanced Driver Assistance",
      "Lamborghini Infotainment System",
      "Performance Suspension"
    ]
  },
  {
    id: 6,
    name: "Tesla Model S Plaid",
    brand: "Tesla",
    model: "Model S Plaid",
    year: 2024,
    price: 89990,
    image: "https://images.unsplash.com/photo-1560958089-b8a63019ae95?w=500&h=400&fit=crop",
    description: "Next-generation electric sedan with cutting-edge technology and zero emissions.",
    specifications: {
      engine: "Tri Motor (Three Independent Motors)",
      horsepower: 1020,
      torque: 1093,
      acceleration: "1.99s (0-60 mph)",
      topSpeed: 200,
      fuelEconomy: "120 MPGe combined",
      transmission: "Single Speed Transmission",
      driveType: "All-Wheel Drive"
    },
    features: [
      "17-Inch Vertical Touchscreen",
      "Autopilot with FSD Capability",
      "Premium Audio System",
      "Panoramic Glass Roof",
      "Premium Leather Seating",
      "Wireless Phone Charging"
    ]
  }
];
