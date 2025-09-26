'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Moon, Sun, Phone, MapPin, Leaf, ChefHat, Star } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const menuItems = [
    {
      name: 'Samouli',
      description: 'stuffed in bread',
      price: 35,
      protein: 14,
      carbs: 30,
      fat: 8,
      image: '/samouli-doner.jpg'
    },
    {
      name: 'Labnani',
      description: 'stuffed in roti',
      price: 50,
      protein: 18,
      carbs: 35,
      fat: 11,
      image: '/labnani-doner.jpg'
    },
    {
      name: 'Khaboos',
      description: 'stuffed in naan',
      price: 60,
      protein: 20,
      carbs: 38,
      fat: 12,
      image: '/khaboos-doner.jpg'
    },
    {
      name: 'Open Shawarma',
      description: 'traditional open style',
      price: 160,
      protein: 28,
      carbs: 42,
      fat: 16,
      image: '/open-shawarma.jpg'
    }
  ];

  const features = [
    {
      icon: <Leaf className="w-8 h-8 text-emerald-600" />,
      title: 'Fresh Ingredients',
      description: 'Only the finest, locally-sourced ingredients'
    },
    {
      icon: <ChefHat className="w-8 h-8 text-amber-600" />,
      title: 'Authentic Middle Eastern Recipes',
      description: 'Traditional recipes passed down through generations'
    },
    {
      icon: <Star className="w-8 h-8 text-rose-600" />,
      title: 'Exceptional Quality',
      description: 'Uncompromising quality in every dish we serve'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-rose-50 dark:from-stone-900 dark:to-stone-800">
      {/* Theme Toggle */}
      <div className="fixed top-4 right-4 z-50">
        <Button
          variant="outline"
          size="icon"
          onClick={toggleTheme}
          className="bg-white/80 dark:bg-stone-800/80 backdrop-blur-sm border-amber-200 dark:border-stone-700"
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </Button>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/15 to-rose-600/15 dark:from-amber-900/20 dark:to-rose-900/20"></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="mb-6">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden shadow-2xl">
              <Image 
                src="/turkish-doner-logo.png" 
                alt="Turkish Doner Logo" 
                width={96} 
                height={96}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-stone-900 dark:text-stone-100 mb-6 leading-tight">
            Turkish Doner
          </h1>
          <p className="text-xl md:text-2xl text-stone-700 dark:text-stone-300 mb-8 font-light">
            Authentic Middle Eastern Recipes, Fresh Ingredients
          </p>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-20 px-4 bg-white/50 dark:bg-stone-800/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 dark:text-stone-100 mb-4">
              Our Menu
            </h2>
            <p className="text-xl text-stone-600 dark:text-stone-400">
              Authentic Turkish delicacies crafted with perfection
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {menuItems.map((item, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-amber-200 dark:border-stone-700 overflow-hidden bg-white dark:bg-stone-800"
              >
                <div className="aspect-square relative overflow-hidden">
                  <Image 
                    src={item.image} 
                    alt={item.name} 
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-amber-100/90 dark:bg-amber-900/90 text-amber-700 dark:text-amber-300">
                      {item.description}
                    </Badge>
                  </div>
                </div>
                
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-2xl font-bold text-stone-900 dark:text-stone-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      {item.name}
                    </CardTitle>
                    <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                      ₹{item.price}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-stone-600 dark:text-stone-400">Protein</span>
                      <Badge variant="outline" className="border-emerald-200 text-emerald-700 dark:border-emerald-800 dark:text-emerald-400">
                        {item.protein}g
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-stone-600 dark:text-stone-400">Carbs</span>
                      <Badge variant="outline" className="border-sky-200 text-sky-700 dark:border-sky-800 dark:text-sky-400">
                        {item.carbs}g
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-stone-600 dark:text-stone-400">Fat</span>
                      <Badge variant="outline" className="border-amber-200 text-amber-700 dark:border-amber-800 dark:text-amber-400">
                        {item.fat}g
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white dark:bg-stone-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 dark:text-stone-100 mb-4">
              Why Choose Us
            </h2>
            <p className="text-xl text-stone-600 dark:text-stone-400">
              We take pride in delivering exceptional quality and service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center p-8 border-amber-200 dark:border-stone-700 hover:shadow-lg transition-shadow duration-300 bg-white dark:bg-stone-800">
                <div className="flex justify-center mb-6">
                  {feature.icon}
                </div>
                <CardTitle className="text-2xl font-bold text-stone-900 dark:text-stone-100 mb-4">
                  {feature.title}
                </CardTitle>
                <CardDescription className="text-lg text-stone-600 dark:text-stone-400">
                  {feature.description}
                </CardDescription>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-100 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <h4 className="text-2xl font-bold mb-4 text-amber-400">Turkish Doner</h4>
              <p className="text-stone-300 mb-4">
                Authentic Middle Eastern flavors served with passion and tradition.
              </p>
              <div className="flex items-center gap-4 text-stone-300">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+91 90336 66205</span>
                </div>
              </div>
            </div>
            
            <div>
              <h5 className="text-lg font-semibold mb-4 text-amber-400">Find Us</h5>
              <div className="text-stone-300 space-y-1">
                <button 
                  onClick={() => window.open('https://maps.google.com', '_blank')}
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Find us on Google Maps
                </button>
              </div>
            </div>
          </div>
          
          <Separator className="bg-stone-700 mb-8" />
          
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-stone-300">
                Digital Menu crafted with precision by{' '}
                <a 
                  href="https://www.lazlle.studio/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:text-amber-300 font-semibold transition-colors"
                >
                  Lazlle & Co
                </a>
              </p>
              <p className="text-stone-400 text-sm mt-1">
                Professional QR Code Menu Solutions for Restaurants
              </p>
            </div>
            
            <div className="text-stone-400 text-sm">
              © 2025 Turkish Doner. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}