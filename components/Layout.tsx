
import React from 'react';
import { CartItem } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  cartCount: number;
  onOpenCart: () => void;
  currentView: string;
  setView: (view: string) => void;
}

const DonutLogo = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="#f97316" strokeWidth="4"/>
    <circle cx="12" cy="12" r="3" stroke="#f97316" strokeWidth="2"/>
    <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM12 4V7M12 17V20M4 12H7M17 12H20" stroke="#f97316" strokeWidth="1" strokeLinecap="round"/>
  </svg>
);

const Layout: React.FC<LayoutProps> = ({ children, cartCount, onOpenCart, currentView, setView }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div 
              className="flex items-center gap-2 cursor-pointer" 
              onClick={() => setView('home')}
            >
              <DonutLogo />
              <span className="text-2xl font-black text-blue-900 tracking-tighter">
                Donut<span className="text-orange-500">tire</span>
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-10 text-sm font-bold text-blue-900/70">
              <button 
                onClick={() => setView('home')}
                className={`hover:text-orange-500 transition-colors ${currentView === 'home' ? 'text-orange-500' : ''}`}
              >
                หน้าหลัก
              </button>
              <button 
                onClick={() => setView('products')}
                className={`hover:text-orange-500 transition-colors ${currentView === 'products' ? 'text-orange-500' : ''}`}
              >
                ยางทั้งหมด
              </button>
              <a href="#" className="hover:text-orange-500 transition-colors">โปรโมชั่น</a>
              <a href="#" className="hover:text-orange-500 transition-colors">บริการของเรา</a>
            </div>

            <div className="flex items-center gap-5">
              <button 
                onClick={onOpenCart}
                className="relative p-2.5 bg-blue-50 text-blue-900 rounded-full hover:bg-orange-500 hover:text-white transition-all"
              >
                <i className="fas fa-shopping-basket text-xl"></i>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full border-2 border-white">
                    {cartCount}
                  </span>
                )}
              </button>
              <button className="md:hidden p-2 text-blue-900">
                <i className="fas fa-bars text-2xl"></i>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-blue-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <DonutLogo />
                <span className="text-2xl font-black text-white tracking-tighter">
                  Donut<span className="text-orange-500">tire</span>
                </span>
              </div>
              <p className="text-blue-200 text-sm leading-relaxed">
                ร้านยางออนไลน์ที่เน้นคุณภาพและการบริการที่เป็นเลิศ พร้อมเทคโนโลยี Virtual Fitting ที่แม่นยำที่สุด
              </p>
            </div>
            <div>
              <h4 className="font-bold text-orange-500 mb-6">สินค้าและบริการ</h4>
              <ul className="space-y-4 text-sm text-blue-200">
                <li><a href="#" className="hover:text-white">ยางรถเก๋ง</a></li>
                <li><a href="#" className="hover:text-white">ยางรถ SUV / 4x4</a></li>
                <li><a href="#" className="hover:text-white">บริการตั้งศูนย์ถ่วงล้อ</a></li>
                <li><a href="#" className="hover:text-white">ปะยางแบบสตรีม</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-orange-500 mb-6">ช่วยเหลือ</h4>
              <ul className="space-y-4 text-sm text-blue-200">
                <li><a href="#" className="hover:text-white">คำถามที่พบบ่อย</a></li>
                <li><a href="#" className="hover:text-white">นโยบายการรับประกัน</a></li>
                <li><a href="#" className="hover:text-white">การคืนเงิน</a></li>
                <li><a href="#" className="hover:text-white">ติดต่อเรา</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-orange-500 mb-6">รับข่าวสารพิเศษ</h4>
              <div className="flex gap-2">
                <input type="email" placeholder="อีเมลของคุณ" className="bg-blue-900/50 border border-blue-800 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-orange-500" />
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-bold">ส่ง</button>
              </div>
            </div>
          </div>
          <div className="pt-12 border-t border-blue-900/50 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs text-blue-400">
              &copy; 2024 Donut tire Co., Ltd. All rights reserved.
            </p>
            <div className="flex gap-6 text-xl">
              <a href="#" className="text-blue-400 hover:text-orange-500"><i className="fab fa-facebook"></i></a>
              <a href="#" className="text-blue-400 hover:text-orange-500"><i className="fab fa-line"></i></a>
              <a href="#" className="text-blue-400 hover:text-orange-500"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
