import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import Button from '../UI/Button';

const Contact = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = (data: any) => {
        console.log(data);
        // Handle form submission
        alert("Thanks for booking! We'll be in touch shortly.");
    };

    return (
        <section id="contact" className="py-24 relative">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Ready to <span className="text-gradient">Transform</span> Your Property?
                        </h2>
                        <p className="text-gray-400 mb-12 text-lg">
                            Book your service today and experience the AquaPrime difference.
                            Get a free quote in minutes.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Phone className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Call Us 24/7</p>
                                    <p className="text-xl font-bold text-white">+1 (555) 123-4567</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Mail className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Email Us</p>
                                    <p className="text-xl font-bold text-white">hello@aquaprime.com</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                                    <MapPin className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Service Area</p>
                                    <p className="text-xl font-bold text-white">Greater Metro Area</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Booking Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-panel p-8 md:p-10"
                    >
                        <h3 className="text-2xl font-bold mb-6">Get a Free Quote</h3>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                                    <input
                                        {...register("firstName", { required: true })}
                                        className="w-full bg-background/50 border border-glass-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                                        placeholder="John"
                                    />
                                    {errors.firstName && <span className="text-red-500 text-xs">Required</span>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                                    <input
                                        {...register("lastName", { required: true })}
                                        className="w-full bg-background/50 border border-glass-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                                        placeholder="Doe"
                                    />
                                    {errors.lastName && <span className="text-red-500 text-xs">Required</span>}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                                <input
                                    {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                                    className="w-full bg-background/50 border border-glass-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                                    placeholder="john@example.com"
                                />
                                {errors.email && <span className="text-red-500 text-xs">Valid email required</span>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Service Needed</label>
                                <select
                                    {...register("service", { required: true })}
                                    className="w-full bg-background/50 border border-glass-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                                >
                                    <option value="">Select a service...</option>
                                    <option value="residential">Residential Washing</option>
                                    <option value="commercial">Commercial Cleaning</option>
                                    <option value="driveway">Driveway & Patio</option>
                                    <option value="roof">Roof Cleaning</option>
                                </select>
                                {errors.service && <span className="text-red-500 text-xs">Required</span>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Message (Optional)</label>
                                <textarea
                                    {...register("message")}
                                    rows={4}
                                    className="w-full bg-background/50 border border-glass-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none"
                                    placeholder="Tell us about your project..."
                                />
                            </div>

                            <Button type="submit" className="w-full">
                                Send Request <Send className="w-4 h-4" />
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
