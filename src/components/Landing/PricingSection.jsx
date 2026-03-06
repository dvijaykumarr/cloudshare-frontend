import {Check} from "lucide-react";

const PricingSection = ({pricingPlans, openSignUp}) => {
    return (
        <div className="py-10 bg-gray-50">
            <div className="max-w-6xl mx-auto px-8 sm:px-12 lg:px-16">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Simple, Transparent Pricing
                    </h2>
                    <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500">
                        Choose the plan that's right for you
                    </p>
                </div>

                <div className="mt-10 space-y-12 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-6">
                    {pricingPlans.map((plan, index) => (
                        <div key={index} className={`flex flex-col rounded-lg shadow-lg overflow-hidden ${plan.highlighted ? 'border-2 border-purple-500 transform scale-105' : 'border border-gray-200'}`}>
                            <div className={`px-5 py-5 bg-white ${plan.highlighted ? 'bg-gradient-to-br from-purple-50 to-white' : ''}`}>
                                <div className="flex justify-between items-center">
                                    <h3 className="text-xl font-medium text-gray-900">
                                        {plan.name}
                                    </h3>
                                    {plan.highlighted && (
                                        <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                                            Popular
                                        </span>
                                    )}
                                </div>
                                <p className="mt-2 text-sm text-gray-500">
                                    {plan.description}
                                </p>
                                <p className="mt-4">
                                    <span className="text-3xl font-extrabold text-gray-900">
                                        ₹{plan.price}
                                    </span>
                                </p>
                            </div>
                            <div className="flex-1 flex flex-col justify-between px-5 pt-4 pb-5 bg-gray-50 space-y-4">
                                <ul className="space-y-2">
                                    {plan.features.map((feature, featureIndex) => (
                                        <li key={featureIndex} className="flex items-start">
                                            <div className="flex-shrink-0">
                                                <Check className="h-4 w-4 text-purple-500"/>
                                            </div>
                                            <p className="ml-3 text-sm text-gray-700">{feature}</p>
                                        </li>
                                    ))}
                                </ul>
                                <div className="rounded-md shadow">
                                    <button
                                        onClick={() => openSignUp()}
                                        className={`w-full flex items-center justify-center px-5 py-2 border border-transparent text-sm font-medium rounded-md ${plan.highlighted ? 'text-white bg-purple-500 hover:bg-purple-600' : 'text-purple-600 bg-white hover:bg-gray-50 border-purple-500'} transition-colors duration-200`}>
                                        {plan.cta}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default PricingSection;