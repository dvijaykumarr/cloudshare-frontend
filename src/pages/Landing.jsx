import HeroSection from "../components/Landing/HeroSection";
import FeaturesSection from "../components/Landing/FeaturesSection";
import PricingSection from "../components/Landing/PricingSection";
import Testimonials from "../components/Landing/Testimonials";
import CTASection from "../components/Landing/CTASection";
import Footer from "../components/Landing/Footer";
import { features, pricingPlans, testimonials } from "../data";
import { useClerk, useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Landing = () => {
    const { openSignIn, openSignUp } = useClerk();
    const { isSignedIn, isLoaded } = useUser();
    const navigate = useNavigate();

    useEffect(() => {
        if (isLoaded && isSignedIn) {
            navigate("/dashboard");
        }
    }, [isSignedIn, isLoaded, navigate]);

    return (
        <div className="landing-page">
            <HeroSection openSignIn={openSignIn} openSignUp={openSignUp}/>
            <FeaturesSection features={features} />
            <PricingSection pricingPlans={pricingPlans} openSignUp={openSignUp}/>
            <Testimonials testimonials={testimonials}/>
            <CTASection openSignUp={openSignUp} />
            <Footer />
        </div>
    )
}

export default Landing;