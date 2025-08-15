import { Search, ShoppingBag, Bell, MessageCircle, Home as HomeIcon, Users, Store, Heart, User } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-white text-gray-800 font-sans">
      <div className="container mx-auto max-w-md">
        <header className="flex justify-between items-center p-4">
          <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 w-full mr-4">
            <Search className="text-gray-500" size={20} />
            <input type="text" placeholder="Search" className="bg-transparent ml-2 focus:outline-none w-full" />
          </div>
          <div className="flex items-center space-x-3">
            <ShoppingBag className="text-gray-600" />
            <div className="relative">
              <Bell className="text-gray-600" />
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
            </div>
            <div className="relative">
              <MessageCircle className="text-gray-600" />
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
            </div>
          </div>
        </header>
        
        <main className="p-4">
          {/* Konten utama akan ditambahkan di sini */}
        </main>
        
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t max-w-md mx-auto">
          <div className="flex justify-around py-2">
            <a href="#" className="flex flex-col items-center text-pink-500">
              <HomeIcon size={24} />
              <span className="text-xs mt-1">Home</span>
            </a>
            <a href="#" className="flex flex-col items-center text-gray-500">
              <Users size={24} />
              <span className="text-xs mt-1">Vendors</span>
            </a>
            <a href="#" className="flex flex-col items-center text-gray-500">
              <Store size={24} />
              <span className="text-xs mt-1">Store</span>
            </a>
            <a href="#" className="flex flex-col items-center text-gray-500">
              <Heart size={24} />
              <span className="text-xs mt-1">Inspirations</span>
            </a>
            <a href="#" className="flex flex-col items-center text-gray-500">
              <User size={24} />
              <span className="text-xs mt-1">Profile</span>
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}
