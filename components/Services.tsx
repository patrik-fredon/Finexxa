import { motion } from 'framer-motion';
import {
  Building2,
  Calendar,
  CheckCircle,
  Droplets,
  Home,
  Sparkles,
  SprayCan,
  Trash2
} from 'lucide-react';
import React from 'react';

// Animation variants for container
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};

// Animation variants for individual cards
const cardVariants = {
  hidden: {
    y: 20,
    opacity: 0
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 10
    }
  },
  hover: {
    scale: 1.05,
    boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.1)",
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 15
    }
  }
};

// Service card component props type
interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ElementType;
}

// Service card component
const ServiceCard = ({ title, description, icon: Icon }: ServiceCardProps) => {
  return (
    <motion.div
      className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex flex-col items-center text-center"
      variants={cardVariants}
      whileHover="hover"
    >
      <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full mb-4">
        <Icon className="w-8 h-8 text-blue-600 dark:text-blue-300" />
      </div>
      <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-gray-100">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300">{description}</p>
    </motion.div>
  );
};

// Services data
const services = [
  {
    id: 1,
    title: "Residential Cleaning",
    description: "Comprehensive cleaning services for homes of all sizes, tailored to your specific needs.",
    icon: Home
  },
  {
    id: 2,
    title: "Commercial Cleaning",
    description: "Professional cleaning solutions for offices, retail spaces, and commercial properties.",
    icon: Building2
  },
  {
    id: 3,
    title: "Deep Cleaning",
    description: "Thorough cleaning that reaches every corner, eliminating dirt, dust, and allergens.",
    icon: Sparkles
  },
  {
    id: 4,
    title: "Sanitization Services",
    description: "Disinfection and sanitization to eliminate germs and create a healthier environment.",
    icon: SprayCan
  },
  {
    id: 5,
    title: "Waste Management",
    description: "Responsible disposal and recycling services to keep your space clean and eco-friendly.",
    icon: Trash2
  },
  {
    id: 6,
    title: "Window Cleaning",
    description: "Crystal clear windows that enhance natural light and improve your property's appearance.",
    icon: Droplets
  },
  {
    id: 7,
    title: "Regular Maintenance",
    description: "Scheduled cleaning services to maintain a consistently clean and organized space.",
    icon: Calendar
  },
  {
    id: 8,
    title: "Move-in/Move-out Cleaning",
    description: "Specialized cleaning services for when you're moving in or out of a property.",
    icon: CheckCircle
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Our Cleaning Services
          </motion.h2>
          <motion.p
            className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            We offer a wide range of professional cleaning services to meet all your needs.
            Our experienced team delivers exceptional results every time.
          </motion.p>
        </div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <a
            href="#contact"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full inline-block transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Get a Free Quote
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
