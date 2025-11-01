import React from 'react';
import { Metadata } from 'next';
import { 
  Droplets, 
  Settings, 
  Zap, 
  Truck, 
  Wrench, 
  Mountain, 
  Battery, 
  Gauge,
  Hammer,
  FlameKindling
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services - Ganga Drilling Kano | Complete Water & Drilling Solutions',
  description: 'Comprehensive drilling and water services: borehole drilling, pump installation, irrigation systems, mining support, and equipment maintenance across Kano.',
};

const services = [
  {
    icon: <Droplets className="w-12 h-12 text-blue-600" />,
    title: 'Borehole & Drilling Services',
    description: 'We provide a wide range of drilling techniques tailored to Kano\'s diverse geology:',
    features: [
      'Down-The-Hole (DTH) Drilling for deep and precise boreholes',
      'Mud-Rotary Drilling for softer soil and clay-rich areas',
      'Odex Drilling for challenging ground conditions',
      'Reverse Circulation (RC) Drilling for exploration and mining projects'
    ],
    additionalInfo: 'Our drilling services ensure reliable water supply and support agricultural, domestic, and industrial needs.'
  },
  {
    icon: <Settings className="w-12 h-12 text-emerald-600" />,
    title: 'Pump Installation & Maintenance',
    description: 'We supply, install, and maintain a variety of water pumps to suit every requirement:',
    features: [
      'Hand Pumps for affordable, manual access to water',
      'Electric Submersible Pumps for reliable household and industrial water supply',
      'Solar Submersible Pumps for sustainable, off-grid water access',
      'Comprehensive pump servicing and repair programs'
    ],
    additionalInfo: 'Our technicians provide full installation, servicing, and repairs to keep your systems running efficiently.'
  },
  {
    icon: <Zap className="w-12 h-12 text-blue-600" />,
    title: 'Water Storage & Irrigation Solutions',
    description: 'To complement drilling services, we offer:',
    features: [
      'Storage Tank Supply & Installation for safe and reliable water storage',
      'Manual Irrigation Systems for traditional agricultural methods',
      'Automated Irrigation Systems for precision agriculture',
      'Drip irrigation setup and maintenance'
    ],
    additionalInfo: 'We provide turnkey solutions to ensure consistent and sustainable water use for maximum agricultural productivity.'
  },
  {
    icon: <Mountain className="w-12 h-12 text-emerald-600" />,
    title: 'Mining & Exploration Support',
    description: 'Our specialized mining services include:',
    features: [
      'Core Drilling for mineral exploration and geological surveys',
      'Blast Hole Drilling for safe and efficient mining operations',
      'De-watering Solutions to keep mining sites operational',
      'Pile Hole Drilling for foundations and infrastructure development'
    ],
    additionalInfo: 'We bring precision and reliability to support Kano\'s growing mining sector with professional geological expertise.'
  },
  {
    icon: <Wrench className="w-12 h-12 text-blue-600" />,
    title: 'Drilling Rig Services & Maintenance',
    description: 'We ensure drilling equipment and rigs remain in excellent working condition:',
    features: [
      'Preventive maintenance programs to avoid costly breakdowns',
      'Emergency repair services for minimal downtime',
      'Equipment inspection and safety certifications',
      'Parts supply and replacement services'
    ],
    additionalInfo: 'This reduces downtime, enhances safety, and guarantees consistent project delivery across all operations.'
  }
];

const additionalServices = [
  {
    icon: <Battery className="w-8 h-8" />,
    title: 'Solar Power Integration',
    description: 'Sustainable energy solutions for water pumping systems'
  },
  {
    icon: <Gauge className="w-8 h-8" />,
    title: 'Water Quality Testing',
    description: 'Comprehensive water analysis and quality assurance'
  },
  {
    icon: <Hammer className="w-8 h-8" />,
    title: 'Borehole Rehabilitation',
    description: 'Restoration and improvement of existing boreholes'
  },
  {
    icon: <FlameKindling className="w-8 h-8" />,
    title: 'Emergency Services',
    description: '24/7 emergency drilling and pump repair services'
  }
];

export default function Services() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Comprehensive drilling and water solutions tailored to meet the diverse needs of Kano's residential, agricultural, and industrial sectors
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Core Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional drilling and water management solutions backed by years of experience and cutting-edge technology
            </p>
          </div>
          
          <div className="space-y-16">
            {services.map((service, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="flex items-center mb-6">
                    {service.icon}
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 ml-4">{service.title}</h3>
                  </div>
                  
                  <p className="text-lg text-gray-600 mb-6">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <p className="text-gray-700 font-medium">
                    {service.additionalInfo}
                  </p>
                </div>
                
                <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''} bg-gray-50 rounded-lg p-8`}>
                  <div className="text-center">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                      {React.cloneElement(service.icon, { className: "w-12 h-12" })}
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-4">Professional Excellence</h4>
                    <p className="text-gray-600">
                      Our experienced team uses state-of-the-art equipment and follows industry best practices to deliver reliable results for every project.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Additional Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Specialized services to complement our core offerings and provide complete water solutions
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalServices.map((service, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                <div className="flex items-center justify-center w-16 h-16 bg-blue-50 rounded-lg mb-4">
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Why Choose Our Services?</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Droplets className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Expertise in Multiple Technologies</h3>
              <p className="text-gray-600">
                Mastery of DTH, Mud-Rotary, Odex, and RC drilling techniques ensures we can handle any geological condition across Kano.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Settings className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Reliable & Efficient Operations</h3>
              <p className="text-gray-600">
                Strict adherence to safety protocols and quality standards ensures consistent project delivery with minimal environmental impact.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Tailored Solutions</h3>
              <p className="text-gray-600">
                Customized approaches for domestic, agricultural, industrial, and mining clients, with sustainable options like solar-powered systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Need Water Solutions You Can Trust?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Contact Ganga Drilling Kano today for a free consultation and quotation tailored to your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Request Quote
            </a>
            <a 
              href="tel:+23475577788"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200"
            >
              Call Now: +234 75 577 788
            </a>
          </div>
        </div>
      </section>
    </>
  );
}