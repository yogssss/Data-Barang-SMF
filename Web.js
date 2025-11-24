import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Search, ChevronLeft, ChevronRight, Instagram, Twitter, Facebook, ArrowRight } from 'lucide-react';

// --- DATA PRODUK (MOCK DATA) ---
const products = [
  {
    id: 1,
    name: "Coach Jacket Erigo Black",
    category: "Outerwear",
    price: 450000,
    image: "https://placehold.co/400x400/1a1a1a/white?text=Coach+Jacket",
    description: "Coach Jacket dengan material taslan berkualitas tinggi. Tahan angin dan cocok untuk gaya casual streetwear.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 2,
    name: "Oversize T-Shirt White",
    category: "T-Shirt",
    price: 150000,
    image: "https://placehold.co/400x400/f3f3f3/black?text=Oversize+Tee",
    description: "Kaos oversize berbahan katun combed 24s yang nyaman dan menyerap keringat.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 3,
    name: "Chino Pants Cream",
    category: "Pants",
    price: 350000,
    image: "https://placehold.co/400x400/eaddcf/black?text=Chino+Pants",
    description: "Celana chino slim fit dengan bahan stretch yang nyaman digunakan seharian.",
    sizes: ["28", "30", "32", "34"]
  },
  {
    id: 4,
    name: "Hoodie Pullover Navy",
    category: "Outerwear",
    price: 399000,
    image: "https://placehold.co/400x400/1e293b/white?text=Hoodie+Navy",
    description: "Hoodie fleece tebal dengan saku depan dan tali serut yang adjustable.",
    sizes: ["M", "L", "XL"]
  },
  {
    id: 5,
    name: "Denim Jacket Vintage",
    category: "Outerwear",
    price: 499000,
    image: "https://placehold.co/400x400/3b82f6/white?text=Denim+Jacket",
    description: "Jaket denim gaya klasik dengan sentuhan modern.",
    sizes: ["M", "L", "XL"]
  },
  {
    id: 6,
    name: "Cargo Pants Black",
    category: "Pants",
    price: 375000,
    image: "https://placehold.co/400x400/000000/white?text=Cargo+Pants",
    description: "Celana cargo dengan banyak saku, fungsional dan stylish.",
    sizes: ["28", "30", "32", "34"]
  },
    {
    id: 7,
    name: "Flannel Shirt Red",
    category: "Shirt",
    price: 250000,
    image: "https://placehold.co/400x400/991b1b/white?text=Flannel",
    description: "Kemeja flanel kotak-kotak merah, bahan halus dan hangat.",
    sizes: ["M", "L", "XL"]
  },
  {
    id: 8,
    name: "Graphic Tee Urban",
    category: "T-Shirt",
    price: 145000,
    image: "https://placehold.co/400x400/262626/white?text=Graphic+Tee",
    description: "Kaos dengan sablon grafis urban yang tahan lama.",
    sizes: ["S", "M", "L", "XL"]
  }
];

// Data untuk Hero Slider (Highlights Utama)
const heroSlides = [
    {
        id: 1,
        image: "https://placehold.co/1920x800/111/fff?text=NEW+COLLECTION+2025",
        title: "URBAN EXPLORER",
        subtitle: "Temukan gaya street style terbaru untuk petualanganmu."
    },
    {
        id: 2,
        image: "https://placehold.co/1920x800/333/fff?text=BEST+SELLER+ITEMS",
        title: "BEST SELLER",
        subtitle: "Koleksi paling dicari minggu ini. Jangan sampai kehabisan."
    },
    {
        id: 3,
        image: "https://placehold.co/1920x800/555/fff?text=LIMITED+EDITION",
        title: "LIMITED DROPS",
        subtitle: "Kolaborasi eksklusif dengan seniman lokal."
    }
];

// --- HELPER FUNCTIONS ---
const formatRupiah = (number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(number);
};

// --- COMPONENTS ---

// 1. Navigation Bar
const Navbar = ({ cartCount, onViewChange, onCartClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          <div className="flex items-center md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-900 hover:text-gray-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => onViewChange('home')}>
            <h1 className="text-2xl font-bold tracking-tighter uppercase border-2 border-black p-1">ERIGO<span className="bg-black text-white px-1 ml-1">STORE</span></h1>
          </div>

          <div className="hidden md:flex space-x-8">
            <button onClick={() => onViewChange('home')} className="text-gray-900 hover:text-gray-500 font-medium uppercase text-sm tracking-wide">Home</button>
            <button onClick={() => onViewChange('shop')} className="text-gray-900 hover:text-gray-500 font-medium uppercase text-sm tracking-wide">Shop</button>
            <button className="text-gray-900 hover:text-gray-500 font-medium uppercase text-sm tracking-wide">Collection</button>
            <button className="text-gray-900 hover:text-gray-500 font-medium uppercase text-sm tracking-wide">About</button>
          </div>

          <div className="flex items-center space-x-4">
            <button className="text-gray-900 hover:text-gray-600"><Search size={20} /></button>
            <button className="relative text-gray-900 hover:text-gray-600" onClick={onCartClick}>
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <button onClick={() => { onViewChange('home'); setIsOpen(false); }} className="block w-full text-left px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50">HOME</button>
            <button onClick={() => { onViewChange('shop'); setIsOpen(false); }} className="block w-full text-left px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50">SHOP</button>
            <button className="block w-full text-left px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50">COLLECTION</button>
          </div>
        </div>
      )}
    </nav>
  );
};

// 2. Hero Slider (Highlights Bergerak Kesamping)
const HeroSlider = ({ onShopNow }) => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
    };

    // Auto slide every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative bg-gray-900 h-[500px] md:h-[600px] overflow-hidden group">
            {/* Slides Container */}
            <div 
                className="w-full h-full flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
                {heroSlides.map((slide) => (
                    <div key={slide.id} className="min-w-full h-full relative">
                        <img 
                            src={slide.image} 
                            alt={slide.title} 
                            className="w-full h-full object-cover opacity-60" 
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                             <div className="text-center px-4 max-w-4xl">
                                <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-4 animate-fade-in-up">
                                    {slide.title}
                                </h2>
                                <p className="mt-4 text-xl text-gray-200 mb-8 animate-fade-in-up delay-100">
                                    {slide.subtitle}
                                </p>
                                <button 
                                    onClick={onShopNow}
                                    className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium text-black bg-white hover:bg-gray-200 md:text-lg transition-colors duration-300 uppercase tracking-widest animate-fade-in-up delay-200"
                                >
                                    Shop Now
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Left Arrow */}
            <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
            >
                <ChevronLeft size={32} />
            </button>

            {/* Right Arrow */}
            <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
            >
                <ChevronRight size={32} />
            </button>

            {/* Dots Indicator */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
                {heroSlides.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={`w-3 h-3 rounded-full transition-colors ${
                            currentSlide === idx ? 'bg-white' : 'bg-gray-500 hover:bg-gray-400'
                        }`}
                    />
                ))}
            </div>
        </div>
    );
};

// 3. About Section (Latar Belakang Usaha - Posisi di bawah Highlights)
const AboutSection = () => (
    <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:text-center">
                <h2 className="text-base text-black font-semibold tracking-wide uppercase">Tentang Kami</h2>
                <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                    ERIGO STORE STORY
                </p>
                <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
                    Berdiri sejak tahun 2011, Erigo memulai perjalanannya dengan semangat untuk mengangkat industri fashion lokal ke kancah global.
                    Kami fokus pada kualitas material dan desain yang timeless, terinspirasi oleh budaya street style dari seluruh dunia.
                </p>
            </div>
            
            <div className="mt-10">
                <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
                    <div className="relative text-center">
                        <dt>
                            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-black text-white mx-auto">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <p className="mt-5 text-lg leading-6 font-medium text-gray-900">Kualitas Premium</p>
                        </dt>
                        <dd className="mt-2 text-base text-gray-500">
                            Menggunakan bahan terbaik yang nyaman dipakai di iklim tropis maupun dingin.
                        </dd>
                    </div>

                    <div className="relative text-center">
                        <dt>
                            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-black text-white mx-auto">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <p className="mt-5 text-lg leading-6 font-medium text-gray-900">Visi Global</p>
                        </dt>
                        <dd className="mt-2 text-base text-gray-500">
                            Membawa nama Indonesia ke New York Fashion Week dan panggung dunia lainnya.
                        </dd>
                    </div>

                    <div className="relative text-center">
                        <dt>
                            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-black text-white mx-auto">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <p className="mt-5 text-lg leading-6 font-medium text-gray-900">Komunitas</p>
                        </dt>
                        <dd className="mt-2 text-base text-gray-500">
                            Tumbuh bersama komunitas kreatif dan mendukung talenta lokal.
                        </dd>
                    </div>
                </dl>
            </div>
        </div>
    </div>
);

// 4. Category Filter (Span untuk dikategorikan)
// Desain diubah menjadi kotak/persegi agar lebih "street style"
const CategoryFilter = ({ categories, activeCategory, onSelectCategory }) => (
    <div className="flex flex-wrap justify-center gap-3 mb-8 mt-4">
        {categories.map((category) => (
            <button
                key={category}
                onClick={() => onSelectCategory(category)}
                className={`px-6 py-2 text-sm font-bold uppercase tracking-wider border-2 transition-all duration-200 ${
                    activeCategory === category
                        ? 'bg-black text-white border-black shadow-md'
                        : 'bg-white text-gray-500 border-gray-200 hover:border-black hover:text-black'
                }`}
            >
                {category}
            </button>
        ))}
    </div>
);

// 5. Product Card
const ProductCard = ({ product, onClick }) => (
  <div className="group cursor-pointer flex-shrink-0 w-full sm:w-auto" onClick={() => onClick(product)}>
    <div className="w-full aspect-w-1 aspect-h-1 bg-gray-200 overflow-hidden relative">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-full object-center object-cover group-hover:opacity-75 transition-opacity duration-300"
      />
       {/* Badge/Span Kategori pada Produk */}
       <div className="absolute top-2 left-2">
          <span className="bg-black text-white text-[10px] px-2 py-1 uppercase font-bold tracking-wider">
            {product.category}
          </span>
       </div>
    </div>
    <div className="mt-4 flex justify-between">
      <div>
        <h3 className="text-sm text-gray-700 font-medium uppercase tracking-wide truncate max-w-[150px]">
          <span aria-hidden="true" className="absolute inset-0" />
          {product.name}
        </h3>
        <p className="mt-1 text-xs text-gray-500">{product.category}</p>
      </div>
      <p className="text-sm font-bold text-gray-900">{formatRupiah(product.price)}</p>
    </div>
  </div>
);

// 6. Product Detail View
const ProductDetail = ({ product, onBack, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState(null);

  return (
    <div className="bg-white min-h-screen pt-6 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={onBack} className="text-gray-500 hover:text-black mb-6 flex items-center">
             &larr; Kembali ke Shop
        </button>
        
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 lg:items-start">
          <div className="flex flex-col-reverse">
            <div className="w-full aspect-w-1 aspect-h-1">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-center object-cover sm:rounded-lg"
              />
            </div>
          </div>

          <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 uppercase">{product.name}</h1>
            
            <div className="mt-3">
              <h2 className="sr-only">Product information</h2>
              <p className="text-3xl text-gray-900 font-bold">{formatRupiah(product.price)}</p>
            </div>

            <div className="mt-6">
              <h3 className="sr-only">Description</h3>
              <p className="text-base text-gray-700">{product.description}</p>
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-gray-900">Size</h3>
                <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-500">Size guide</a>
              </div>

              <div className="grid grid-cols-4 gap-4 sm:grid-cols-8 lg:grid-cols-4 mt-4">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`group relative border rounded-md py-3 px-4 flex items-center justify-center text-sm font-medium uppercase hover:bg-gray-50 focus:outline-none sm:flex-1 ${selectedSize === size ? 'bg-black text-white border-black' : 'bg-white text-gray-900 border-gray-200'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                if(!selectedSize) return alert("Silakan pilih ukuran terlebih dahulu!");
                onAddToCart(product, selectedSize);
              }}
              className="mt-10 w-full bg-black border border-transparent py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 uppercase tracking-widest"
            >
              Add to Cart
            </button>
            
            <div className="mt-6 border-t border-gray-200 pt-6 text-sm text-gray-500">
                <p>Gratis ongkir untuk pembelian di atas Rp 500.000</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 7. Cart Sidebar
const CartSidebar = ({ isOpen, onClose, cartItems, onRemoveItem }) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="fixed inset-0 overflow-hidden z-[60]">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={onClose} />
        <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
          <div className="w-screen max-w-md">
            <div className="h-full flex flex-col bg-white shadow-xl overflow-y-scroll">
              <div className="flex-1 py-6 overflow-y-auto px-4 sm:px-6">
                <div className="flex items-start justify-between">
                  <h2 className="text-lg font-medium text-gray-900">Shopping cart</h2>
                  <div className="ml-3 h-7 flex items-center">
                    <button onClick={onClose} className="-m-2 p-2 text-gray-400 hover:text-gray-500">
                      <X size={24} />
                    </button>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="flow-root">
                    {cartItems.length === 0 ? (
                        <p className="text-center text-gray-500 mt-10">Keranjang belanja kosong.</p>
                    ) : (
                        <ul className="-my-6 divide-y divide-gray-200">
                        {cartItems.map((item, index) => (
                            <li key={index} className="py-6 flex">
                            <div className="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-md overflow-hidden">
                                <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-center object-cover"
                                />
                            </div>
                            <div className="ml-4 flex-1 flex flex-col">
                                <div>
                                <div className="flex justify-between text-base font-medium text-gray-900">
                                    <h3>{item.name}</h3>
                                    <p className="ml-4">{formatRupiah(item.price)}</p>
                                </div>
                                <p className="mt-1 text-sm text-gray-500">Size: {item.selectedSize}</p>
                                </div>
                                <div className="flex-1 flex items-end justify-between text-sm">
                                <p className="text-gray-500">Qty 1</p>
                                <div className="flex">
                                    <button type="button" onClick={() => onRemoveItem(index)} className="font-medium text-red-600 hover:text-red-500">
                                    Remove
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
              </div>

              {cartItems.length > 0 && (
                <div className="border-t border-gray-200 py-6 px-4 sm:px-6">
                    <div className="flex justify-between text-base font-medium text-gray-900">
                    <p>Subtotal</p>
                    <p>{formatRupiah(subtotal)}</p>
                    </div>
                    <p className="mt-0.5 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
                    <div className="mt-6">
                    <button className="w-full flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-black hover:bg-gray-800">
                        Checkout
                    </button>
                    </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 8. Footer
const Footer = () => (
  <footer className="bg-black text-white">
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Shop</h3>
        <ul className="mt-4 space-y-4">
          <li><a href="#" className="text-base text-gray-300 hover:text-white">New Arrivals</a></li>
          <li><a href="#" className="text-base text-gray-300 hover:text-white">Best Sellers</a></li>
        </ul>
      </div>
      <div>
        <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Support</h3>
        <ul className="mt-4 space-y-4">
          <li><a href="#" className="text-base text-gray-300 hover:text-white">FAQ</a></li>
          <li><a href="#" className="text-base text-gray-300 hover:text-white">Contact Us</a></li>
        </ul>
      </div>
       <div>
        <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Socials</h3>
        <div className="mt-4 flex space-x-6">
           <Instagram className="text-gray-400 hover:text-white cursor-pointer" />
           <Twitter className="text-gray-400 hover:text-white cursor-pointer" />
           <Facebook className="text-gray-400 hover:text-white cursor-pointer" />
        </div>
      </div>
      <div>
        <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Newsletter</h3>
        <p className="mt-4 text-base text-gray-300">
          Subscribe for latest updates.
        </p>
        <form className="mt-4 sm:flex sm:max-w-md">
           <input type="email" required className="appearance-none min-w-0 w-full bg-white border border-transparent rounded-md py-2 px-4 text-black" placeholder="Enter your email" />
           <div className="mt-3 rounded-md sm:mt-0 sm:ml-3 sm:flex-shrink-0">
             <button type="submit" className="w-full bg-gray-700 border border-transparent rounded-md py-2 px-4 flex items-center justify-center text-base font-medium text-white hover:bg-gray-600">Subscribe</button>
           </div>
        </form>
      </div>
    </div>
    <div className="bg-gray-900 py-4 text-center">
        <p className="text-gray-400 text-sm">&copy; 2025 Erigo Clone Project. All rights reserved.</p>
    </div>
  </footer>
);

// --- MAIN APP COMPONENT ---
const App = () => {
  const [view, setView] = useState('home'); 
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...new Set(products.map(p => p.category))];

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setView('product-detail');
    window.scrollTo(0, 0);
  };

  const handleAddToCart = (product, size) => {
    const newItem = { ...product, selectedSize: size };
    setCart([...cart, newItem]);
    setIsCartOpen(true); 
  };

  const handleRemoveFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <Navbar 
        cartCount={cart.length} 
        onViewChange={(v) => { setView(v); setActiveCategory("All"); }} 
        onCartClick={() => setIsCartOpen(true)}
      />

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cart} 
        onRemoveItem={handleRemoveFromCart}
      />

      {view === 'home' && (
        <main>
          {/* 1. HERO SLIDER (Highlights Produk / Banner - Bergerak Kesamping) */}
          <HeroSlider onShopNow={() => setView('shop')} />
          
          {/* 2. ABOUT SECTION (Latar Belakang Usaha - Tepat di bawah Highlights) */}
          <AboutSection />

          {/* 3. FEATURED PRODUCTS (Span Kategori & List Produk) */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 mb-6 uppercase text-center">New Arrivals</h2>
            
            {/* Category Filter Span */}
            <CategoryFilter 
                categories={categories} 
                activeCategory={activeCategory} 
                onSelectCategory={setActiveCategory} 
            />

            {/* List Produk (Bergerak kesamping/scrollable pada mobile) */}
            <div className="flex overflow-x-auto pb-4 gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-x-8 sm:overflow-visible">
              {filteredProducts.slice(0, 4).map((product) => (
                <div key={product.id} className="min-w-[250px] sm:min-w-0">
                    <ProductCard product={product} onClick={handleProductClick} />
                </div>
              ))}
            </div>
            
            <div className="mt-10 text-center">
                <button onClick={() => setView('shop')} className="inline-block border border-black px-8 py-3 text-sm font-medium uppercase tracking-widest hover:bg-black hover:text-white transition-colors">
                    View All Products
                </button>
            </div>
          </div>
        </main>
      )}

      {view === 'shop' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 mb-6 border-b pb-4 uppercase">Shop All</h2>
          
           {/* Category Filter Span */}
           <CategoryFilter 
                categories={categories} 
                activeCategory={activeCategory} 
                onSelectCategory={setActiveCategory} 
            />

          <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 gap-x-6 lg:grid-cols-4 xl:gap-x-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onClick={handleProductClick} />
            ))}
          </div>
        </main>
      )}

      {view === 'product-detail' && selectedProduct && (
        <ProductDetail 
            product={selectedProduct} 
            onBack={() => setView('shop')}
            onAddToCart={handleAddToCart}
        />
      )}

      <Footer />
    </div>
  );
};

export default App;