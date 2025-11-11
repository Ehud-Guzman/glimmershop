import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Star, 
  Shield, 
  Truck, 
  Heart, 
  Users, 
  Award,
  Globe,
  ArrowRight,
  CheckCircle,
  TrendingUp
} from 'lucide-react'
import Button from '../components/common/Button'

const About = () => {
  const stats = [
    { icon: <Users className="w-6 h-6" />, value: '50K+', label: 'Happy Customers' },
    { icon: <Globe className="w-6 h-6" />, value: '100+', label: 'Countries Served' },
    { icon: <Award className="w-6 h-6" />, value: '5★', label: 'Average Rating' },
    { icon: <TrendingUp className="w-6 h-6" />, value: '98%', label: 'Satisfaction Rate' }
  ]

  const values = [
    {
      icon: <Star className="w-8 h-8" />,
      title: 'Quality First',
      description: 'Every product is carefully curated and tested to meet our premium standards.'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Trust & Transparency',
      description: 'We believe in honest pricing, clear policies, and building lasting relationships.'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Customer Love',
      description: 'Your satisfaction is our success. We go above and beyond for every customer.'
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: 'Fast & Reliable',
      description: 'Quick shipping and reliable service you can count on every single time.'
    }
  ]

  const team = [
    {
      name: 'Sarah Chen',
      role: 'Founder & CEO',
      image: '/assets/team/sarah.jpg',
      bio: 'Former retail executive with 15+ years in e-commerce'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Head of Product',
      image: '/assets/team/marcus.jpg',
      bio: 'Product visionary with passion for sustainable fashion'
    },
    {
      name: 'Emily Watson',
      role: 'Customer Experience',
      image: '/assets/team/emily.jpg',
      bio: 'Dedicated to creating exceptional shopping journeys'
    },
    {
      name: 'David Kim',
      role: 'Tech Lead',
      image: '/assets/team/david.jpg',
      bio: 'Building the future of seamless online shopping'
    }
  ]

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-500 to-primary-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative container-custom section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Redefining
                <span className="text-accent-500 block">Premium Shopping</span>
              </h1>
              <p className="text-xl text-primary-100 mb-8 leading-relaxed">
                At GlimmerShop, we're not just selling products—we're crafting experiences. 
                Our journey began with a simple vision: to bring exceptional quality and 
                unparalleled service to every customer.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/products">
                  <Button variant="accent" size="large">
                    Explore Products
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Button variant="secondary" className="bg-white/20 hover:bg-white/30 text-white">
                  Our Story
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 transform rotate-2">
                <img 
                  src="/assets/man-using-laptop-table_1048944-12920090.jpg" 
                  alt="Premium Shopping Experience"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -left-4 bg-accent-500 text-white p-4 rounded-2xl shadow-large"
              >
                <Star className="w-6 h-6 fill-current" />
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -right-4 bg-white text-primary-600 p-4 rounded-2xl shadow-large"
              >
                <Award className="w-6 h-6" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-neutral-50 dark:bg-neutral-800">
        <div className="container-custom">
          <motion.div
            variants={staggerChildren}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center p-6 bg-white dark:bg-neutral-900 rounded-2xl shadow-soft hover:shadow-large transition-all duration-300"
              >
                <div className="text-primary-500 mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-neutral-600 dark:text-neutral-400 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-6">
                Our Mission & Vision
              </h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-6 leading-relaxed">
                We believe that everyone deserves access to exceptional products without compromise. 
                Our mission is to bridge the gap between quality and accessibility, bringing 
                carefully curated premium items to your doorstep.
              </p>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8 leading-relaxed">
                Our vision is to become the most trusted destination for discerning shoppers 
                worldwide, setting new standards in e-commerce excellence and customer satisfaction.
              </p>
              
              <div className="space-y-4">
                {[
                  '100% Authentic Products',
                  'Fast & Free Shipping',
                  '24/7 Customer Support',
                  'Easy Returns & Exchanges'
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-neutral-700 dark:text-neutral-300">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-3xl p-8">
                <img 
                  src="/assets/about-mission.jpg" 
                  alt="Our Mission"
                  className="w-full h-auto rounded-2xl shadow-soft"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-neutral-50 dark:bg-neutral-800">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
              These principles guide everything we do, from product selection to customer service
            </p>
          </motion.div>

          <motion.div
            variants={staggerChildren}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white dark:bg-neutral-900 rounded-2xl p-8 text-center shadow-soft hover:shadow-large transition-all duration-300 group"
              >
                <div className="text-primary-500 mb-6 flex justify-center transform group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
              The passionate people behind GlimmerShop's success story
            </p>
          </motion.div>

          <motion.div
            variants={staggerChildren}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {team.map((member, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center group"
              >
                <div className="relative mb-6 overflow-hidden rounded-2xl">
                  <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary-400 to-accent-400 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="absolute inset-0 bg-primary-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-primary-600 dark:text-primary-400 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Experience Premium Shopping?
            </h2>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              Join thousands of satisfied customers who have made GlimmerShop their preferred destination for quality products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products">
                <Button variant="accent" size="large">
                  Start Shopping
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="secondary" className="bg-white/20 hover:bg-white/30 text-white">
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About