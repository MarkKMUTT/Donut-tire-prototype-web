
import React, { useState, useEffect } from 'react';
import { Tire, CartItem, CarModel } from './types';
import { TIRES, CAR_MODELS } from './constants';
import Layout from './components/Layout';
import Visualizer from './components/Visualizer';
import TireList from './components/TireList';
import { getTireAdvice } from './services/geminiService';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [equippedTire, setEquippedTire] = useState<Tire | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [aiAdvice, setAiAdvice] = useState<string>('');
  const [isLoadingAdvice, setIsLoadingAdvice] = useState(false);
  const [currentView, setCurrentView] = useState('home');
  const [filterBrand, setFilterBrand] = useState<string | null>(null);

  useEffect(() => {
    const savedCart = localStorage.getItem('donut_cart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem('donut_cart', JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (tire: Tire) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === tire.id);
      if (existing) {
        return prev.map(item => item.id === tire.id ? { ...item, quantity: item.quantity + 4 } : item);
      }
      return [...prev, { ...tire, quantity: 4 }];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const fetchAdvice = async () => {
      setIsLoadingAdvice(true);
      const advice = await getTireAdvice(CAR_MODELS[0], TIRES);
      setAiAdvice(advice);
      setIsLoadingAdvice(false);
  };

  useEffect(() => {
    fetchAdvice();
  }, []);

  const totalCartPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const filteredTires = filterBrand ? TIRES.filter(t => t.brand === filterBrand) : TIRES;

  const renderHome = () => (
    <>
      {/* Hero Section */}
      <section className="bg-blue-900 text-white pt-20 pb-52 relative overflow-hidden">
         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
         <div className="max-w-7xl mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-8 border border-orange-500/30">
                    <i className="fas fa-bolt"></i>
                    Online Exclusive Store
                </div>
                <h1 className="text-6xl md:text-8xl font-black leading-tight mb-8 tracking-tighter">
                    Donut<span className="text-orange-500">tire</span><br/>
                    <span className="text-blue-200">ยางดี ลองได้จริง</span>
                </h1>
                <p className="text-xl text-blue-100/70 mb-12 leading-relaxed font-medium">
                    ร้านยางออนไลน์ที่ทันสมัยที่สุด สัมผัสประสบการณ์การเลือกยางที่แม่นยำด้วย AI และระบบลองยางเสมือนจริงแบบเรียลไทม์
                </p>
                <div className="flex flex-wrap gap-5">
                    <button 
                      onClick={() => setCurrentView('products')}
                      className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-2xl shadow-orange-500/40 active:scale-95"
                    >
                        ช้อปยางทันที
                    </button>
                    <button className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-xl px-10 py-5 rounded-2xl font-black text-lg transition-all border border-white/20">
                        ดูสาขาติดตั้ง
                    </button>
                </div>
            </div>
            <div className="hidden lg:block relative">
                <img src="https://pngimg.com/uploads/porsche/porsche_PNG10618.png" className="w-full drop-shadow-[0_50px_50px_rgba(0,0,0,0.5)] animate-float" alt="hero car" />
                <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-[3rem] shadow-2xl border-4 border-orange-500 rotate-12">
                   <div className="flex flex-col items-center">
                      <span className="text-blue-900 font-black text-4xl">50%</span>
                      <span className="text-orange-500 font-bold text-sm uppercase">Off Today</span>
                   </div>
                </div>
            </div>
         </div>
         <div className="absolute bottom-0 left-0 right-0 h-40 bg-slate-50" style={{ clipPath: 'polygon(0 80%, 100% 20%, 100% 100%, 0 100%)' }}></div>
      </section>

      {/* Visualizer Section */}
      <section className="max-w-7xl mx-auto px-4 -mt-32 relative z-20 mb-32">
         <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            <div>
                <h2 className="text-4xl font-black text-blue-950 tracking-tight">Virtual Fitting Room</h2>
                <p className="text-blue-900/40 font-bold mt-2 uppercase tracking-widest text-xs">ลองยางเสมือนจริงให้มั่นใจก่อนสั่งซื้อ</p>
            </div>
            <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-2xl shadow-xl border border-blue-50">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
                <span className="text-xs font-black text-blue-900 uppercase">AI Diagnostic Active</span>
            </div>
         </div>
         <Visualizer 
            cars={CAR_MODELS} 
            equippedTire={equippedTire} 
            onTireSelect={setEquippedTire} 
          />
      </section>

      {/* AI Expert Advice */}
      <section className="max-w-7xl mx-auto px-4 mb-32">
        <div className="bg-blue-900 rounded-[3.5rem] p-10 md:p-20 text-white shadow-[0_50px_100px_-20px_rgba(30,58,138,0.3)] relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-orange-500 rounded-full blur-[120px] opacity-20"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                <div className="bg-orange-500 w-24 h-24 rounded-[2rem] flex items-center justify-center shadow-2xl rotate-12 shrink-0">
                    <i className="fas fa-robot text-4xl"></i>
                </div>
                <div>
                    <h3 className="text-3xl font-black mb-6 flex items-center gap-4 tracking-tight">
                        คำแนะนำจากผู้เชี่ยวชาญ Donut AI
                        {isLoadingAdvice && <div className="w-5 h-5 border-3 border-orange-500 border-t-transparent rounded-full animate-spin"></div>}
                    </h3>
                    <p className="text-2xl text-blue-100/90 leading-relaxed font-semibold italic max-w-4xl">
                        "{aiAdvice || 'Donut AI กำลังวิเคราะห์ยางที่ดีที่สุดสำหรับคุณในวันนี้...'}"
                    </p>
                    <button onClick={fetchAdvice} className="mt-8 text-orange-500 font-black text-sm uppercase tracking-widest hover:text-white transition-colors">
                        รับคำแนะนำใหม่อีกครั้ง <i className="fas fa-sync-alt ml-2"></i>
                    </button>
                </div>
            </div>
        </div>
      </section>

      {/* Quick Catalog Section */}
      <section className="max-w-7xl mx-auto px-4 mb-32" id="products">
         <div className="flex flex-col md:flex-row items-end justify-between gap-10 mb-16">
            <div className="max-w-xl">
               <span className="text-orange-500 font-black tracking-[0.2em] text-xs uppercase mb-4 block">Recommended for you</span>
               <h2 className="text-5xl font-black text-blue-950 tracking-tighter">ยางยอดนิยมประจำสัปดาห์</h2>
            </div>
            <div className="flex gap-4">
               {['All', 'Michelin', 'Bridgestone', 'Pirelli'].map(brand => (
                 <button 
                  key={brand}
                  onClick={() => setFilterBrand(brand === 'All' ? null : brand)}
                  className={`px-8 py-3 rounded-2xl text-sm font-black transition-all ${
                    (filterBrand === brand || (brand === 'All' && !filterBrand))
                    ? 'bg-orange-500 text-white shadow-xl shadow-orange-500/30' 
                    : 'bg-white border border-slate-200 text-blue-900 hover:border-blue-300 shadow-sm'
                  }`}
                 >
                   {brand}
                 </button>
               ))}
            </div>
         </div>
         <TireList 
            tires={filteredTires} 
            onAddToCart={handleAddToCart} 
            onTryOn={setEquippedTire}
            equippedTireId={equippedTire?.id || null}
          />
      </section>
    </>
  );

  const renderProducts = () => (
    <section className="max-w-7xl mx-auto px-4 py-24">
       <div className="mb-16">
          <h2 className="text-5xl font-black text-blue-950 mb-4 tracking-tighter text-center">คลังยาง Donut tire</h2>
          <p className="text-blue-900/40 text-center font-bold uppercase tracking-widest">สินค้าคุณภาพ มีให้เลือกทุกรุ่น พร้อมติดตั้งทันที</p>
       </div>
       <TireList 
            tires={TIRES} 
            onAddToCart={handleAddToCart} 
            onTryOn={setEquippedTire}
            equippedTireId={equippedTire?.id || null}
       />
    </section>
  );

  return (
    <Layout 
      cartCount={cart.reduce((s, i) => s + i.quantity, 0)} 
      onOpenCart={() => setIsCartOpen(true)}
      currentView={currentView}
      setView={setCurrentView}
    >
      {currentView === 'home' ? renderHome() : renderProducts()}

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] overflow-hidden">
          <div className="absolute inset-0 bg-blue-950/60 backdrop-blur-md transition-opacity" onClick={() => setIsCartOpen(false)}></div>
          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <div className="relative w-screen max-w-md">
              <div className="h-full flex flex-col bg-white shadow-2xl rounded-l-[3rem] overflow-hidden">
                <div className="flex-1 py-10 overflow-y-auto px-8">
                  <div className="flex items-center justify-between mb-10">
                    <h2 className="text-3xl font-black text-blue-950 tracking-tight">ตะกร้าของคุณ</h2>
                    <button onClick={() => setIsCartOpen(false)} className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 hover:text-orange-500 transition-colors">
                      <i className="fas fa-times text-xl"></i>
                    </button>
                  </div>

                  <div className="space-y-8">
                    {cart.length === 0 ? (
                      <div className="text-center py-24">
                         <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <i className="fas fa-shopping-basket text-blue-200 text-3xl"></i>
                         </div>
                         <p className="text-blue-900/40 font-bold uppercase tracking-widest text-sm">ยังไม่มีสินค้าในตะกร้า</p>
                         <button onClick={() => {setIsCartOpen(false); setCurrentView('products');}} className="mt-8 text-orange-500 font-black text-sm uppercase underline">ไปเลือกซื้อยาง</button>
                      </div>
                    ) : (
                      <ul className="space-y-6">
                        {cart.map((item) => (
                          <li key={item.id} className="group p-6 bg-slate-50 rounded-[2rem] border border-transparent hover:border-blue-100 transition-all">
                            <div className="flex gap-6">
                                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-white shadow-sm shrink-0">
                                  <img src={item.image} alt={item.model} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h4 className="font-black text-blue-950 text-lg leading-tight">{item.model}</h4>
                                            <p className="text-xs font-bold text-orange-500 uppercase mt-1 tracking-wider">{item.brand}</p>
                                        </div>
                                        <p className="font-black text-blue-900">฿{(item.price * item.quantity).toLocaleString()}</p>
                                    </div>
                                    <div className="flex items-center justify-between mt-6">
                                        <div className="flex items-center gap-3 bg-white px-3 py-1.5 rounded-xl border border-slate-100">
                                            <span className="text-[10px] font-black text-blue-400 uppercase tracking-tighter">Qty:</span>
                                            <span className="text-sm font-black text-blue-900">{item.quantity} เส้น</span>
                                        </div>
                                        <button 
                                          onClick={() => handleRemoveFromCart(item.id)}
                                          className="text-[10px] font-black text-slate-300 hover:text-red-500 uppercase tracking-widest transition-colors"
                                        >
                                          ลบรายการ
                                        </button>
                                    </div>
                                </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {cart.length > 0 && (
                  <div className="p-8 bg-white border-t border-slate-100">
                    <div className="space-y-4 mb-8">
                        <div className="flex justify-between text-sm">
                            <span className="font-bold text-blue-900/40">ส่วนลด</span>
                            <span className="font-black text-green-500">-฿0</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-xl font-black text-blue-950">รวมทั้งหมด</span>
                            <span className="text-3xl font-black text-orange-500 tracking-tighter">฿{totalCartPrice.toLocaleString()}</span>
                        </div>
                    </div>
                    <button className="w-full bg-blue-900 hover:bg-orange-500 text-white px-8 py-5 rounded-2xl font-black text-lg shadow-2xl shadow-blue-900/20 transition-all flex items-center justify-center gap-3 active:scale-95">
                      <i className="fas fa-credit-card"></i>
                      ชำระเงินทันที
                    </button>
                    <p className="text-center text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em] mt-6">Secure Checkout via Donut Pay</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
