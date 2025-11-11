// routes/categories.js
import express from 'express';
import { Monitor, Cpu, Server, HardDrive, Zap, Camera, TrendingUp, Headphones } from 'lucide-react'; // optional if you need icons

const router = express.Router();

// Hardcoded ICT categories
const ictCategories = [
  {
    id: 'laptops',
    name: 'Laptops & Notebooks',
    description: 'High-performance laptops for work and gaming',
    image: '/assets/categories/laptops.jpg',
    icon: 'Monitor',
    featured: true,
    subcategories: ['Gaming Laptops', 'Business Laptops', 'Ultrabooks', 'Workstations']
  },
  {
    id: 'desktops',
    name: 'Desktop Computers',
    description: 'Powerful desktop PCs and workstations',
    image: '/assets/categories/desktops.jpg',
    icon: 'Cpu',
    featured: true,
    subcategories: ['Gaming PCs', 'Workstations', 'All-in-One', 'Mini PCs']
  },
  {
    id: 'components',
    name: 'PC Components',
    description: 'CPU, GPU, Motherboards, and more',
    image: '/assets/categories/components.jpg',
    icon: 'Server',
    featured: true,
    subcategories: ['Processors', 'Graphics Cards', 'Motherboards', 'Power Supplies']
  },
  {
    id: 'storage',
    name: 'Storage Solutions',
    description: 'SSD, HDD, NVMe drives',
    image: '/assets/categories/storage.jpg',
    icon: 'HardDrive',
    featured: false,
    subcategories: ['SSD', 'HDD', 'NVMe', 'External Storage']
  },
  {
    id: 'memory',
    name: 'Memory & RAM',
    description: 'DDR4, DDR5 RAM modules',
    image: '/assets/categories/memory.jpg',
    icon: 'Zap',
    featured: false,
    subcategories: ['DDR4', 'DDR5', 'Server Memory', 'Laptop Memory']
  },
  {
    id: 'cctv',
    name: 'CCTV & Security',
    description: 'Surveillance cameras and systems',
    image: '/assets/categories/cctv.jpg',
    icon: 'Camera',
    featured: true,
    subcategories: ['IP Cameras', 'DVR Systems', 'Access Control', 'Security Kits']
  },
  {
    id: 'networking',
    name: 'Networking',
    description: 'Routers, Switches, Access Points',
    image: '/assets/categories/networking.jpg',
    icon: 'TrendingUp',
    featured: false,
    subcategories: ['Routers', 'Switches', 'Access Points', 'Network Storage']
  },
  {
    id: 'accessories',
    name: 'Accessories',
    description: 'Keyboards, Mice, Monitors, and more',
    image: '/assets/categories/accessories.jpg',
    icon: 'Headphones',
    featured: false,
    subcategories: ['Keyboards', 'Mice', 'Monitors', 'Headsets']
  }

  
];

// GET /api/categories
router.get('/', (req, res) => {
  res.status(200).json({ categories: ictCategories });
});

export default router;
