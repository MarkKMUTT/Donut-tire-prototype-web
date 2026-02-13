
import React from 'react';
import { Tire } from '../types';

interface TireListProps {
  tires: Tire[];
  onAddToCart: (tire: Tire) => void;
  onTryOn: (tire: Tire) => void;
  equippedTireId: string | null;
}

const TireList: React.FC<TireListProps> = ({ tires, onAddToCart, onTryOn, equippedTireId }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {tires.map((tire) => (
        <div 
          key={tire.id} 
          className={`group bg-white rounded-[2rem] overflow-hidden border-2 transition-all duration-500 ${
            equippedTireId === tire.id 
              ? 'border-orange-500 shadow-2xl shadow-orange-500/20 scale-[1.03]' 
              : 'border-slate-100 hover:border-blue-200 hover:shadow-2xl hover:-translate-y-2'
          }`}
        >
          <div className="relative h-72 bg-blue-50 overflow-hidden">
             <img 
              src={tire.image} 
              alt={tire.model} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
             
             <div className="absolute top-5 left-5 bg-white px-4 py-1.5 rounded-full text-[10px] font-black text-blue-900 shadow-lg uppercase tracking-widest">
                {tire.brand}
             </div>
             {tire.rating > 4.8 && (
                <div className="absolute top-5 right-5 bg-orange-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black shadow-lg uppercase tracking-widest animate-pulse">
                    Hot Deal
                </div>
             )}
          </div>
          
          <div className="p-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-black text-blue-950 tracking-tight">{tire.model}</h3>
              <div className="flex items-center gap-1.5 bg-orange-50 text-orange-600 px-3 py-1 rounded-full font-black">
                 <i className="fas fa-star text-xs"></i>
                 <span className="text-sm">{tire.rating}</span>
              </div>
            </div>
            
            <p className="text-sm text-blue-900/60 leading-relaxed mb-8 h-12 line-clamp-2 font-medium">
              {tire.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-slate-50 p-3 rounded-2xl flex items-center gap-3">
                    <i className="fas fa-ruler-horizontal text-orange-500"></i>
                    <span className="text-xs font-bold text-blue-900">{tire.specs.rim}" Rim</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl flex items-center gap-3">
                    <i className="fas fa-sun text-orange-500"></i>
                    <span className="text-xs font-bold text-blue-900">{tire.specs.season}</span>
                </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-6">
              <div>
                <span className="text-3xl font-black text-blue-950">฿{tire.price.toLocaleString()}</span>
                <span className="text-[10px] text-blue-400 font-bold block uppercase tracking-tighter mt-1">ราคาต่อเส้น</span>
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={() => onTryOn(tire)}
                  className={`w-12 h-12 rounded-2xl transition-all flex items-center justify-center ${
                    equippedTireId === tire.id 
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' 
                    : 'bg-blue-50 text-blue-900 hover:bg-blue-100'
                  }`}
                >
                  <i className="fas fa-eye"></i>
                </button>
                <button 
                  onClick={() => onAddToCart(tire)}
                  className="bg-blue-900 text-white px-8 h-12 rounded-2xl font-black text-sm hover:bg-orange-500 transition-all shadow-xl shadow-blue-900/20 active:scale-95 flex items-center gap-2"
                >
                  <i className="fas fa-shopping-cart"></i>
                  ซื้อ
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TireList;
