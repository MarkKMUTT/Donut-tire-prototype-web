
export interface Tire {
  id: string;
  brand: string;
  model: string;
  price: number;
  image: string;
  description: string;
  specs: {
    width: number;
    ratio: number;
    rim: number;
    season: 'Summer' | 'Winter' | 'All-Season';
  };
  rating: number;
}

export interface CarModel {
  id: string;
  name: string;
  type: 'Sedan' | 'SUV' | 'Sports' | 'Truck';
  image: string;
  frontWheelPos: { x: string; y: string; size: string };
  rearWheelPos: { x: string; y: string; size: string };
}

export interface CartItem extends Tire {
  quantity: number;
}

export interface AppState {
  cart: CartItem[];
  selectedCar: CarModel | null;
  equippedTire: Tire | null;
}
