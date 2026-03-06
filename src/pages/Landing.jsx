
import HeroSection from "../components/Landing/HeroSection";
import FeaturesSection from "../components/Landing/FeaturesSection";
import PricingSection from "../components/Landing/PricingSection";
import Testimonials from "../components/Landing/Testimonials";
import CTASection from "../components/Landing/CTASection";
import Footer from "../components/Landing/Footer";



const Landing =()=>{
    return(
        <div className="landing-page bg-gradient-to-b from-gray-50 to-gray-100">

        {/* Hero Section*/}
        <HeroSection />
        

        {/* Features Section*/}
        <FeaturesSection />

        {/* Pricing Section*/}
        <PricingSection />

        {/* Testimonials Section*/}
        <Testimonials />

        {/* CTA Section*/}
        <CTASection />

        {/* Footer Section*/}
        <Footer />

        </div>
        
    )
}

export default Landing;