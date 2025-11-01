import { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Droplets, Settings, Truck, Zap } from 'lucide-react';
import ServiceCard from '@/components/ServiceCard';

export const metadata: Metadata = {
  title: 'Home - Ganga Drilling Kano | Professional Water & Drilling Solutions',
  description: 'Leading provider of drilling and water solutions in Kanolized in borehole drilling, pump installation, irrigation systems, and mining support services.',
};

const services = [
  {
    icon: <Droplets className="w-8 h-8" />,
    title: 'Borehole & Drilling',
    description: 'DTH, Mud-Rotary, Odex, and RC drilling techniques for reliable water access across all geological conditions.'
  },
  {
    icon: <Settings className="w-8 h-8" />,
    title: 'Pump Solutions',
    description: 'Complete pump installation and maintenance services including hand pumps, electric, and solar-powered systems.'
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Irrigation Systems',
    description: 'Modern water storage and irrigation solutions to boost agricultural productivity and ensure efficient water use.'
  },
  {
    icon: <Truck className="w-8 h-8" />,
    title: 'Mining Support',
    description: 'Comprehensive mining services including core drilling, blast holes, de-watering, and exploration support.'
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-800 via-blue-700 to-blue-900 text-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Ganga Drilling Kano
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
              Reliable Drilling & Water Solutions in Kano
            </p>
            <p className="text-lg text-blue-50 mb-10 max-w-2xl leading-relaxed">
              Professional drilling services, pump installations, and water management solutions for households, farms, industries, and mining operations across Kano
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors duration-200"
              >
                Get a Quote
                <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
              <Link 
                href="/services"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-800 transition-colors duration-200"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Your Trusted Water Solutions Partner
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Based in Kano, we combine modern drilling technology with years of field expertise to deliver dependable water solutions. From rural communities to industrial operations, we ensure reliable access to clean water across Kano.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="w-17 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">20+</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Years Experience</h3>
              <p className="text-gray-600">Proven track record in Kano's challenging environments</p>
            </div>
            
            <div className="p-6">
              <div className="w-17 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2000+</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Projects Completed</h3>
              <p className="text-gray-600">Successful drilling and water solutions delivered</p>
            </div>
            
            <div className="p-6">
              <div className="w-17 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">24/7</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Support Available</h3>
              <p className="text-gray-600">Round-the-clock assistance for emergency services</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlights */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Core Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive drilling and water solutions tailored to meet diverse needs across residential, agricultural, and industrial sectors.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link 
              href="/services"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              View All Services
              <ChevronRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Why Choose Ganga Drilling?
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Multiple Drilling Technologies</h3>
              <p className="text-gray-600">Expertise in DTH, Mud-Rotary, Odex, and RC drilling methods for any geological condition.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Safety-Focused Operations</h3>
              <p className="text-gray-600">Strict adherence to safety protocols ensuring protection for our team and your property.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Sustainable Solutions</h3>
              <p className="text-gray-600">Solar-powered pumps and efficient water management systems supporting environmental sustainability.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Comprehensive Support</h3>
              <p className="text-gray-600">From initial consultation to ongoing maintenance, we provide complete project lifecycle support.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Local Expertise</h3>
              <p className="text-gray-600">Deep understanding of Kano's geology, regulations, and unique environmental challenges.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Proven Track Record</h3>
              <p className="text-gray-600">Hundreds of successful projects across residential, agricultural, and mining sectors.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}