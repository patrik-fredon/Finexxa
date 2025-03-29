import { Container } from '@/components/ui/container';
import { motion } from 'framer-motion';
import Image from 'next/image';
import React from 'react';

const About = () => {
  // Animation variants for fade-in effect
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  // Animation variants for staggered children
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <Container>
        <div className="text-center mb-12">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4 text-foreground"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            About Finexxa Cleaning
          </motion.h2>
          <motion.p
            className="text-muted-foreground max-w-2xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            Professional cleaning services tailored to your needs
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="relative h-[400px] rounded-lg overflow-hidden"
          >
            <Image
              src="https://placehold.co/800x600/e2e8f0/64748b?text=Cleaning+Team"
              alt="Finexxa Cleaning Team at Work"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-6"
          >
            <motion.div variants={fadeInUp}>
              <h3 className="text-2xl font-semibold mb-2 text-foreground">Our Background</h3>
              <p className="text-muted-foreground">
                Founded in 2010, Finexxa Cleaning has been providing exceptional cleaning services to homes and businesses across the region. With over a decade of experience, we've built a reputation for reliability, thoroughness, and professionalism.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <h3 className="text-2xl font-semibold mb-2 text-foreground">Our Mission</h3>
              <p className="text-muted-foreground">
                At Finexxa, our mission is to create cleaner, healthier environments for our clients while providing outstanding customer service. We believe that a clean space contributes to well-being, productivity, and peace of mind.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <h3 className="text-2xl font-semibold mb-2 text-foreground">Our Values</h3>
              <ul className="list-disc pl-5 text-muted-foreground">
                <li>Excellence in every detail</li>
                <li>Eco-friendly cleaning solutions</li>
                <li>Respect for our clients and their spaces</li>
                <li>Reliability and punctuality</li>
                <li>Continuous improvement and innovation</li>
              </ul>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <p className="text-muted-foreground mt-4">
                We take pride in our team of dedicated professionals who are thoroughly trained, background-checked, and committed to delivering the highest standards of cleanliness and customer satisfaction.
              </p>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="mt-16 p-6 bg-muted rounded-lg text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <h3 className="text-2xl font-semibold mb-4 text-foreground">Why Choose Finexxa?</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="p-4">
              <h4 className="font-medium text-lg mb-2 text-foreground">Experienced Team</h4>
              <p className="text-muted-foreground">Our cleaners have years of experience and specialized training.</p>
            </div>
            <div className="p-4">
              <h4 className="font-medium text-lg mb-2 text-foreground">Eco-Friendly Products</h4>
              <p className="text-muted-foreground">We use environmentally responsible cleaning products.</p>
            </div>
            <div className="p-4">
              <h4 className="font-medium text-lg mb-2 text-foreground">Satisfaction Guaranteed</h4>
              <p className="text-muted-foreground">We're not happy until you're completely satisfied with our work.</p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default About;
