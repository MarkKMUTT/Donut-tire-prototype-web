
import React, { useState, useEffect } from 'react';
import { Tire, CarModel } from '../types';
import { getTireCompatibility } from '../services/geminiService';

interface VisualizerProps {
  cars: CarModel[];
  equippedTire: Tire | null;
  onTireSelect: (tire: Tire) => void;
}

const Visualizer: React.FC<VisualizerProps> = ({ cars, equippedTire, onTireSelect }) => {
  const [selectedCar, setSelectedCar] = useState<CarModel>(cars[0]);
  const [aiAnalysis, setAiAnalysis] = useState<{score: number, justification: string} | null>(null);
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);

  useEffect(() => {
    if (equippedTire && selectedCar) {
      const analyze = async () => {
        setIsLoadingAnalysis(true);
        const result = await getTireCompatibility(selectedCar, equippedTire);
        setAiAnalysis(result);
        setIsLoadingAnalysis(false);
      };
      analyze();
    } else {
        setAiAnalysis(null);
    }
  }, [equippedTire, selectedCar]);

  return (
    <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 mb-12">
      <div className="grid grid-cols-1 lg:grid-cols-4">
        {/* Sidebar Selection */}
        <div className="bg-blue-50/50 p-8 border-r border-slate-100 lg:col-span-1">
          <h3 className="text-xl font-black text-blue-950 mb-8 flex items-center gap-3">
            <div className="w-1.5 h-6 bg-orange-500 rounded-full"></div>
            เลือกรุ่นรถ
          </h3>
          <div className="space-y-4">
            {cars.map((car) => (
              <button
                key={car.id}
                onClick={() => setSelectedCar(car)}
                className={`w-full p-4 rounded-2xl transition-all text-left flex items-center gap-4 border-2 ${
                  selectedCar.id === car.id 
                    ? 'bg-white shadow-xl border-orange-500 scale-[1.02]' 
                    : 'bg-white border-transparent hover:border-blue-200'
                }`}
              >
                <div className="w-14 h-14 bg-blue-50 rounded-xl overflow-hidden flex items-center justify-center p-2">
                   <img src={car.image} alt={car.name} className="w-full object-contain" />
                </div>
                <div>
                  <p className="text-sm font-bold text-blue-900 leading-tight">{car.name}</p>
                  <p className="text-xs text-blue-400 mt-1 uppercase tracking-wider">{car.type}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-12 p-5 bg-orange-500 text-white rounded-[2rem] shadow-lg shadow-orange-500/20">
             <h4 className="text-sm font-black uppercase mb-2">Virtual Fitting</h4>
             <p className="text-xs text-orange-50 leading-relaxed">
                คลิกเลือกยางที่รายการสินค้าด้านล่าง เพื่อจำลองการติดตั้งบนรถคันโปรดของคุณ
             </p>
          </div>
        </div>

        {/* Main Display Area */}
        <div className="lg:col-span-3 p-10 flex flex-col items-center justify-center relative overflow-hidden bg-white">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
          
          {/* AI Score Badge */}
          {aiAnalysis && (
            <div className="absolute top-10 right-10 z-10">
                <div className="bg-white/95 backdrop-blur shadow-2xl rounded-3xl p-6 border border-orange-100 max-w-xs ring-4 ring-orange-500/5">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">AI Expert Check</span>
                        <span className="text-2xl font-black text-orange-500">{aiAnalysis.score}/10</span>
                    </div>
                    <p className="text-xs text-blue-900 leading-relaxed italic font-medium">"{aiAnalysis.justification}"</p>
                </div>
            </div>
          )}

          {isLoadingAnalysis && (
            <div className="absolute top-10 right-10 z-10 bg-white/90 shadow-xl rounded-2xl p-4 border border-blue-100">
                <div className="flex items-center gap-3">
                    <div className="w-5 h-5 border-3 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-xs font-bold text-blue-900">AI กำลังวิเคราะห์...</span>
                </div>
            </div>
          )}

          {/* Car Image and Sockets */}
          <div className="relative w-full max-w-4xl py-20">
            <img 
              src={selectedCar.image} 
              alt={selectedCar.name} 
              className="w-full h-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.15)] select-none pointer-events-none"
            />
            
            {/* Front Wheel Socket */}
            <div 
              style={{ 
                left: selectedCar.frontWheelPos.x, 
                top: selectedCar.frontWheelPos.y, 
                width: selectedCar.frontWheelPos.size,
                aspectRatio: '1/1' 
              }}
              className={`absolute rounded-full transition-all flex items-center justify-center overflow-hidden ${
                !equippedTire ? 'border-4 border-dashed border-orange-500/40 bg-orange-500/10' : 'ring-4 ring-orange-500 shadow-2xl'
              }`}
            >
              {equippedTire ? (
                <img 
                  src={equippedTire.image} 
                  className="w-full h-full object-cover scale-110 tire-spin"
                  alt="equipped"
                />
              ) : (
                <i className="fas fa-plus text-orange-500 opacity-50 text-xl"></i>
              )}
            </div>

            {/* Rear Wheel Socket */}
            <div 
              style={{ 
                left: selectedCar.rearWheelPos.x, 
                top: selectedCar.rearWheelPos.y, 
                width: selectedCar.rearWheelPos.size,
                aspectRatio: '1/1' 
              }}
              className={`absolute rounded-full transition-all flex items-center justify-center overflow-hidden ${
                !equippedTire ? 'border-4 border-dashed border-orange-500/40 bg-orange-500/10' : 'ring-4 ring-orange-500 shadow-2xl'
              }`}
            >
              {equippedTire ? (
                <img 
                  src={equippedTire.image} 
                  className="w-full h-full object-cover scale-110 tire-spin"
                  alt="equipped"
                />
              ) : (
                <i className="fas fa-plus text-orange-500 opacity-50 text-xl"></i>
              )}
            </div>
          </div>

          <div className="mt-4 text-center">
            {equippedTire ? (
               <div className="flex flex-col items-center gap-2">
                   <span className="bg-orange-500 text-white px-8 py-3 rounded-full text-sm font-black shadow-xl shadow-orange-500/30 uppercase tracking-widest">
                      Installed: {equippedTire.brand} {equippedTire.model}
                   </span>
                   <button onClick={() => onTireSelect(null as any)} className="text-xs text-blue-400 font-bold hover:text-orange-500 mt-2">ถอดออก</button>
               </div>
            ) : (
               <div className="flex items-center gap-3 text-slate-300">
                  <i className="fas fa-info-circle"></i>
                  <p className="text-sm font-bold uppercase tracking-widest">Select a tire from the catalog below</p>
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Visualizer;
