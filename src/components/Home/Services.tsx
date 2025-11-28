import { motion } from 'framer-motion';
import { Home, Car, Warehouse, Sparkles, Shield, Zap } from 'lucide-react';

const services = [
    {
        icon: Home,
        title: 'Residential Washing',
        description: 'Complete exterior cleaning for your home, including siding, roofs, and gutters.',
    },
    {
        icon: Car,
        title: 'Driveway & Patio',
        description: 'Remove oil stains, moss, and grime from your concrete and paver surfaces.',
    },
    {
        icon: Warehouse,
        title: 'Commercial Cleaning',
        description: 'Keep your business looking professional with our storefront and building washing.',
    },
    {
        icon: Sparkles,
        title: 'Soft Washing',
        description: 'Gentle cleaning for delicate surfaces like stucco and roofs to prevent damage.',
    },
    {
        icon: Shield,
        title: 'Surface Protection',
        description: 'Seal and protect your surfaces after cleaning to ensure long-lasting results.',
    },
    {
        icon: Zap,
        title: 'Graffiti Removal',
        description: 'Quick and effective removal of graffiti to restore your property\'s appearance.',
    },
];

const Services = () => {
    return (
        <section id="services" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-4"
                    >
                        Our <span className="text-gradient">Premium Services</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 max-w-2xl mx-auto"
                    >
                        We offer a comprehensive range of power washing services tailored to meet your specific needs.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="glass-panel p-8 group hover:bg-glass/20 transition-all duration-300"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                                <service.icon className="w-8 h-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
