import { Droplets, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-background-dark border-t border-glass-border pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <a href="#" className="flex items-center gap-2 mb-6">
                            <Droplets className="w-8 h-8 text-primary" />
                            <span className="text-2xl font-bold text-white">
                                Aqua<span className="text-primary">Prime</span>
                            </span>
                        </a>
                        <p className="text-gray-400 mb-6">
                            Premium power washing services for residential and commercial properties.
                            Restoring beauty, one surface at a time.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-glass flex items-center justify-center hover:bg-primary hover:text-background transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-glass flex items-center justify-center hover:bg-primary hover:text-background transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-glass flex items-center justify-center hover:bg-primary hover:text-background transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-glass flex items-center justify-center hover:bg-primary hover:text-background transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><a href="#services" className="text-gray-400 hover:text-primary transition-colors">Services</a></li>
                            <li><a href="#gallery" className="text-gray-400 hover:text-primary transition-colors">Gallery</a></li>
                            <li><a href="#pricing" className="text-gray-400 hover:text-primary transition-colors">Pricing</a></li>
                            <li><a href="#reviews" className="text-gray-400 hover:text-primary transition-colors">Reviews</a></li>
                            <li><a href="#contact" className="text-gray-400 hover:text-primary transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Services</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">House Washing</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Roof Cleaning</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Driveway Cleaning</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Commercial Services</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Gutter Cleaning</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Newsletter</h4>
                        <p className="text-gray-400 mb-4">Subscribe to get special offers and maintenance tips.</p>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="flex-1 bg-glass border border-glass-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
                            />
                            <button className="bg-primary text-background px-4 py-2 rounded-lg font-bold hover:bg-primary-dark transition-colors">
                                Go
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-glass-border pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} AquaPrime. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
