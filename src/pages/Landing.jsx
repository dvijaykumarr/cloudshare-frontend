
import HeroSection from "../components/Landing/HeroSection";
import FeaturesSection from "../components/Landing/FeaturesSection";
import PricingSection from "../components/Landing/PricingSection";
import Testimonials from "../components/Landing/Testimonials";
import CTASection from "../components/Landing/CTASection";
import Footer from "../components/Landing/Footer";
import { features, pricingPlans } from "../data";



const Landing =()=>{
    return(
        <div className="landing-page ">

        {/* Hero Section*/}
        <HeroSection />
        

        {/* Features Section*/}
        <FeaturesSection features={features} />

        {/* Pricing Section*/}
        <PricingSection pricingPlans={pricingPlans}/>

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