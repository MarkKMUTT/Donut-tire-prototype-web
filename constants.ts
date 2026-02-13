
import { Tire, CarModel } from './types';

export const TIRES: Tire[] = [
  {
    id: 't1',
    brand: 'Michelin',
    model: 'Pilot Sport 4S',
    price: 6500,
    image: 'https://images.unsplash.com/photo-1578496480157-7896434460f3?auto=format&fit=crop&q=80&w=400',
    description: 'ยางสปอร์ตสมรรถนะสูง ให้การยึดเกาะที่ยอดเยี่ยมทั้งถนนแห้งและเปียก',
    specs: { width: 225, ratio: 45, rim: 18, season: 'Summer' },
    rating: 4.9
  },
  {
    id: 't2',
    brand: 'Bridgestone',
    model: 'Potenza Sport',
    price: 5200,
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=400',
    description: 'ยางเรือธงจาก Bridgestone ออกแบบมาเพื่อการขับขี่ที่แม่นยำและการเข้าโค้งที่รวดเร็ว',
    specs: { width: 245, ratio: 40, rim: 19, season: 'Summer' },
    rating: 4.7
  },
  {
    id: 't3',
    brand: 'Continental',
    model: 'ExtremeContact DWS',
    price: 4800,
    image: 'https://images.unsplash.com/photo-1594731884353-8588501e4694?auto=format&fit=crop&q=80&w=400',
    description: 'ยาง All-season ที่ตอบโจทย์การใช้งานทุกสภาวะถนน พร้อมอายุการใช้งานที่ยาวนาน',
    specs: { width: 215, ratio: 50, rim: 17, season: 'All-Season' },
    rating: 4.8
  },
  {
    id: 't4',
    brand: 'Pirelli',
    model: 'P Zero PZ4',
    price: 7200,
    image: 'https://images.unsplash.com/photo-1549494495-950882e71866?auto=format&fit=crop&q=80&w=400',
    description: 'ที่สุดของยางรถซูเปอร์คาร์ มาตรฐาน OEM จากค่ายรถยุโรปชั้นนำ',
    specs: { width: 255, ratio: 35, rim: 20, season: 'Summer' },
    rating: 4.9
  },
  {
    id: 't5',
    brand: 'Goodyear',
    model: 'Eagle F1 SuperSport',
    price: 4300,
    image: 'https://images.unsplash.com/photo-1621946081223-107779d77e48?auto=format&fit=crop&q=80&w=400',
    description: 'แรงบันดาลใจจากสนามแข่ง สู่ยางถนนที่ให้สมรรถนะการเบรกสั้นมั่นใจ',
    specs: { width: 235, ratio: 45, rim: 18, season: 'Summer' },
    rating: 4.6
  },
  {
    id: 't6',
    brand: 'Michelin',
    model: 'Primacy 4 ST',
    price: 4100,
    image: 'https://images.unsplash.com/photo-1578496480157-7896434460f3?auto=format&fit=crop&q=80&w=400',
    description: 'ยางที่เน้นความนุ่มเงียบและการรีดน้ำที่ดีเยี่ยม เหมาะสำหรับรถครอบครัว',
    specs: { width: 215, ratio: 55, rim: 17, season: 'Summer' },
    rating: 4.8
  }
];

export const CAR_MODELS: CarModel[] = [
  {
    id: 'car1',
    name: 'Luxury Sports Sedan',
    type: 'Sedan',
    image: 'https://pngimg.com/uploads/mercedes/mercedes_PNG80135.png',
    frontWheelPos: { x: '21%', y: '61%', size: '18.5%' },
    rearWheelPos: { x: '72%', y: '61%', size: '18.5%' }
  },
  {
    id: 'car2',
    name: 'Modern SUV',
    type: 'SUV',
    image: 'https://pngimg.com/uploads/bmw/bmw_PNG1669.png',
    frontWheelPos: { x: '18%', y: '62%', size: '20.5%' },
    rearWheelPos: { x: '74%', y: '62%', size: '20.5%' }
  },
  {
    id: 'car3',
    name: 'Sport Coupe',
    type: 'Sports',
    image: 'https://pngimg.com/uploads/porsche/porsche_PNG10618.png',
    frontWheelPos: { x: '18.5%', y: '64%', size: '18%' },
    rearWheelPos: { x: '71.5%', y: '64%', size: '19%' }
  }
];
