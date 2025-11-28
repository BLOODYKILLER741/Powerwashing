import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Button from '../UI/Button';

const plans = [
    {
        name: 'Essential',
        price: '199',
        description: 'Perfect for small homes and driveways.',
        features: [
            'Exterior House Wash',
            'Driveway Cleaning',
            'Sidewalk Cleaning',
            'Eco-friendly Solutions',
        ],
    },
    {
        name: 'Premium',
        price: '349',
        popular: true,
        description: 'Our most popular package for complete care.',
        features: [
            'Everything in Essential',
            'Roof Cleaning',
            'Gutter Cleaning',
            'Patio & Deck Wash',
            'Surface Protection',
        ],
    },
    {
        name: 'Ultimate',
        price: '599',
        description: 'The absolute best for your property.',
        features: [
            'Everything in Premium',
            'Window Cleaning',
            'Fence Restoration',
            'Pool Deck Cleaning',
            '2-Year Warranty',
            'Priority Scheduling',
        ],
    },
];

const Pricing = () => {
    return (
        <section id="pricing" className="py-24 relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Transparent <span className="text-gradient">Pricing</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Choose the perfect package for your home. No hidden fees.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`glass-panel p-8 relative flex flex-col ${plan.popular ? 'border-primary shadow-[0_0_30px_rgba(0,242,255,0.15)] scale-105 z-10' : ''}`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-background font-bold px-4 py-1 rounded-full text-sm">
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                            <p className="text-gray-400 mb-6 text-sm">{plan.description}</p>

                            <div className="mb-8">
                                <span className="text-4xl font-bold">$</span>
                                <span className="text-5xl font-bold text-white">{plan.price}</span>
                                <span className="text-gray-400">/start</span>
                            </div>

                            <ul className="space-y-4 mb-8 flex-grow">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-300">
                                        <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                                            <Check className="w-3 h-3 text-primary" />
                                        </div>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <Button variant={plan.popular ? 'primary' : 'outline'} className="w-full">
                                Choose {plan.name}
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
