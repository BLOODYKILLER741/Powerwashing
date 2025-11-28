import Navbar from '../components/Layout/Navbar';
import Hero from '../components/Home/Hero';
import Services from '../components/Home/Services';
import BeforeAfter from '../components/Home/BeforeAfter';
import Gallery from '../components/Home/Gallery';
import Pricing from '../components/Home/Pricing';
import Testimonials from '../components/Home/Testimonials';
import Contact from '../components/Home/Contact';
import Footer from '../components/Layout/Footer';
import { useScroll } from '../hooks/useScroll';

const Home = () => {
    useScroll();

    return (
        <div className="bg-background min-h-screen text-white selection:bg-primary selection:text-background">
            <Navbar />
            <main>
                <Hero />
                <Services />
                <BeforeAfter />
                <Gallery />
                <Pricing />
                <Testimonials />
                <Contact />
            </main>
            <Footer />
        </div>
    );
};

export default Home;
