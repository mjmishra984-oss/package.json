'use client';

import React, { useState, useMemo } from 'react';
import {
  ShoppingBag,
  Heart,
  Phone,
  MessageCircle,
  Search,
  X,
  Plus,
  Minus,
  Check,
  ShieldCheck,
  Truck,
  Award,
  Sparkles,
  Menu,
  Ruler,
  Upload,
  Star,
  ArrowRight,
  MapPin,
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  category:
    | 'Chelsea Shoes'
    | 'Casual Shoes'
    | 'Kolhapuri Chappals'
    | 'Ladies Sandals'
    | 'Leather Belts'
    | 'Leather Wallets';
  gender: 'Gents' | 'Ladies' | 'Unisex';
  price: number;
  originalPrice: number;
  leatherType: string;
  colors: { name: string; hex: string }[];
  sizes: string[];
  image: string;
  badge?: string;
  rating: number;
  reviews: number;
  description: string;
}

interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

const WHATSAPP_NUMBER = '918104735370';
const DISPLAY_PHONE = '+91 81047 35370';

const PyoraAntiqueLogo = ({
  size = 44,
  light = false,
}: {
  size?: number;
  light?: boolean;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="shrink-0"
  >
    <circle
      cx="50"
      cy="50"
      r="46"
      stroke="#C59B5F"
      strokeWidth="2.5"
      strokeDasharray="4 2"
    />
    <circle cx="50" cy="50" r="40" stroke="#C59B5F" strokeWidth="1.5" />
    <path
      d="M50 14 L54 22 L62 22 L56 27 L58 35 L50 30 L42 35 L44 27 L38 22 L46 22 Z"
      fill="#C59B5F"
      opacity="0.85"
    />
    <text
      x="50"
      y="62"
      textAnchor="middle"
      fill={light ? '#FAF6F0' : '#C59B5F'}
      fontSize="28"
      fontFamily="Georgia, serif"
      fontWeight="bold"
      letterSpacing="2"
    >
      P
    </text>
    <path
      d="M30 72 Q50 82 70 72"
      stroke="#C59B5F"
      strokeWidth="1.8"
      fill="none"
    />
    <text
      x="50"
      y="85"
      textAnchor="middle"
      fill="#C59B5F"
      fontSize="8"
      fontFamily="Georgia, serif"
      letterSpacing="3"
    >
      EST. PURE
    </text>
  </svg>
);

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'pyora-01',
    name: 'PYORA Imperial Hand-Burnished Chelsea Boots',
    category: 'Chelsea Shoes',
    gender: 'Gents',
    price: 3899,
    originalPrice: 5499,
    leatherType: '100% Full-Grain Argentinian Cowhide',
    colors: [
      { name: 'Espresso Brown', hex: '#3B2314' },
      { name: 'Vintage Tan', hex: '#9E5B2B' },
      { name: 'Obsidian Black', hex: '#18181B' },
    ],
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    image:
      'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=900&q=80',
    badge: 'Bestseller',
    rating: 4.9,
    reviews: 142,
    description:
      'Goodyear-welted pure leather Chelsea boots embossed with the antique PYORA crest on the heel counter. Built with breathable sheep-leather lining and anti-slip stacked leather sole.',
  },
  {
    id: 'pyora-02',
    name: 'PYORA Aurelia Ladies Block-Heel Chelsea Boots',
    category: 'Chelsea Shoes',
    gender: 'Ladies',
    price: 3499,
    originalPrice: 4899,
    leatherType: '100% Soft Nappa Calf Leather',
    colors: [
      { name: 'Cognac Tan', hex: '#A45A2A' },
      { name: 'Dark Chocolate', hex: '#2D1A12' },
    ],
    sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'],
    image:
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80',
    badge: 'Ladies Choice',
    rating: 4.8,
    reviews: 96,
    description:
      'Sleek ankle-hugging silhouette crafted from supple Nappa leather with antique brass PYORA emblem and cushioned memory-foam footbed for all-day elegance.',
  },
  {
    id: 'pyora-03',
    name: 'PYORA Heritage Hand-Stitched Casual Loafers',
    category: 'Casual Shoes',
    gender: 'Gents',
    price: 2799,
    originalPrice: 3999,
    leatherType: '100% Oil-Pulled Crust Leather',
    colors: [
      { name: 'Saddle Tan', hex: '#8B4513' },
      { name: 'Chestnut', hex: '#5C2C16' },
      { name: 'Jet Black', hex: '#1C1917' },
    ],
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
    image:
      'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=80',
    badge: 'Pure Leather',
    rating: 4.8,
    reviews: 118,
    description:
      'Ultra-flexible hand-stitched moccasin casual shoes featuring embossed PYORA antique seal on the tongue and orthopedic leather insole.',
  },
  {
    id: 'pyora-04',
    name: 'PYORA Velvet-Soft Ladies Leather Casual Slip-Ons',
    category: 'Casual Shoes',
    gender: 'Ladies',
    price: 2499,
    originalPrice: 3599,
    leatherType: '100% Drum-Dyed Sheep Nappa',
    colors: [
      { name: 'Camel Beige', hex: '#C19A6B' },
      { name: 'Russet Brown', hex: '#7B3F00' },
    ],
    sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'],
    image:
      'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=900&q=80',
    rating: 4.7,
    reviews: 74,
    description:
      'Featherlight everyday leather casuals with gold-foil PYORA monogram and supple cushioned sole designed for effortless comfort.',
  },
  {
    id: 'pyora-05',
    name: 'PYORA Royal Handcrafted Kolhapuri Men Chappal',
    category: 'Kolhapuri Chappals',
    gender: 'Gents',
    price: 1899,
    originalPrice: 2699,
    leatherType: '100% Vegetable-Tanned Buffalo Hide',
    colors: [
      { name: 'Natural Tan', hex: '#B5651D' },
      { name: 'Antique Mahogany', hex: '#4A1C11' },
    ],
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    image:
      'https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=80',
    badge: 'Artisan Made',
    rating: 4.9,
    reviews: 210,
    description:
      'Authentic braided Kolhapuri chappals hand-stitched with leather cords (no nails or glue) and hot-stamped with the antique PYORA heritage emblem.',
  },
  {
    id: 'pyora-06',
    name: 'PYORA Zari-Braid Ladies Kolhapuri Chappals',
    category: 'Kolhapuri Chappals',
    gender: 'Ladies',
    price: 1699,
    originalPrice: 2499,
    leatherType: '100% Pure Vegetable-Tanned Leather',
    colors: [
      { name: 'Antique Gold Tan', hex: '#C59B5F' },
      { name: 'Rosewood Brown', hex: '#65352A' },
    ],
    sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'],
    image:
      'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=900&q=80',
    badge: 'Festive Hit',
    rating: 4.9,
    reviews: 165,
    description:
      'Delicate hand-woven toe-ring Kolhapuri chappals for women with padded pure leather footbed and signature PYORA antique stamp.',
  },
  {
    id: 'pyora-07',

    
