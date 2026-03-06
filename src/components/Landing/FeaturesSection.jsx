import { Wallet } from 'lucide-react'
import { ArrowUpCircle, Shield, Share2, CreditCard, FileText, Clock } from 'lucide-react'

const FeaturesSection = ({ features }) => {

    const renderIcon = (iconName, iconColor) => {

        const iconProps = { size: 25, className: iconColor };

        switch (iconName) {
            case 'ArrowUpCirlce':
                return <ArrowUpCircle {...iconProps} />;
            case 'Shield':
                return <Shield {...iconProps} />;
            case 'Share2':
                return <Share2 {...iconProps} />;
            case 'CreditCard':
                return <CreditCard {...iconProps} />;
            case 'FileText':
                return <FileText {...iconProps} />;
            case 'Clock':
                return <Clock {...iconProps} />;
            default:
                return <FileText {...iconProps} />;
        }

    }




    return (
        <div className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-8 sm:px-18 lg:px-22">

                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Everything you need for the file sharing
                    </h2>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                        CloudShare provides all the tools you need to manage your digital content
                    </p>
                </div>

                <div className="mt-16">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature, index) => (
                            <div key={index} className="rounded-xl border border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-300 bg-white p-5">
                                <div style={{ backgroundColor: '#f5f3ff' }} className="inline-flex items-center justify-center p-2 rounded-lg mb-3 mx-4">
                                    {renderIcon(feature.iconName, feature.iconColor)}
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 tracking-tight">
                                    {feature.title}
                                </h3>
                                <p className="mt-2 text-base text-gray-500">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default FeaturesSection;