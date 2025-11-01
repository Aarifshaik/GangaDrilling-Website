import { Metadata } from 'next';
import Image from 'next/image';
import { MapPin, Calendar, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Projects - Ganga Drilling Kano | Successful Water Solutions Portfolio',
  description: 'Explore our portfolio of successful drilling and water solution projects across Kano - residential, agricultural, and industrial installations.',
};

const projects = [
  {
    title: 'Residential Borehole Installation - Kano',
    location: 'Kano, Kano',
    date: '2024',
    category: 'Residential',
    description: 'Complete borehole drilling and solar pump installation for residential complex providing clean water access for 50+ families.',
    image: 'https://images.pexels.com/photos/9045976/pexels-photo-9045976.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['DTH Drilling - 80m depth', 'Solar submersible pump', 'Storage tank installation', '24/7 water supply']
  },
  {
    title: 'Agricultural Irrigation System - Maun',
    location: 'Maun, Kano',
    date: '2024',
    category: 'Agricultural',
    description: 'Large-scale irrigation system installation for commercial farming operation including multiple boreholes and automated watering.',
    image: 'https://images.pexels.com/photos/9310644/pexels-photo-9310644.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['3 production boreholes', 'Automated irrigation system', 'Water storage facilities', 'Drip irrigation network']
  },
  {
    title: 'Mining Dewatering Project - Francistown',
    location: 'Francistown, Kano',
    date: '2023',
    category: 'Mining',
    description: 'Comprehensive dewatering solution for mining operation including multiple extraction wells and water management systems.',
    image: 'https://images.pexels.com/photos/1108701/pexels-photo-1108701.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['RC drilling technique', 'High-capacity pumping', 'Water treatment system', 'Environmental compliance']
  },
  {
    title: 'Community Water Supply - Kasane',
    location: 'Kasane, Kano',
    date: '2023',
    category: 'Community',
    description: 'Community water supply project providing clean water access to rural community through sustainable solar-powered system.',
    image: 'https://images.pexels.com/photos/5691616/pexels-photo-5691616.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Community consultation', 'Sustainable design', 'Hand pump backup', 'Maintenance training']
  },
  {
    title: 'Industrial Water Supply - Lobatse',
    location: 'Lobatse, Kano',
    date: '2023',
    category: 'Industrial',
    description: 'High-capacity water supply system for industrial facility including backup systems and water quality monitoring.',
    image: 'https://images.pexels.com/photos/162568/pexels-photo-162568.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['High-yield borehole', 'Industrial-grade pumps', 'Quality monitoring', 'Backup power systems']
  },
  {
    title: 'Exploration Drilling - Central Kalahari',
    location: 'Central Kalahari, Kano',
    date: '2022',
    category: 'Exploration',
    description: 'Geological exploration project using specialized core drilling techniques in challenging desert conditions.',
    image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Core drilling expertise', 'Geological analysis', 'Remote location access', 'Environmental protection']
  }
];

const categoryColors = {
  'Residential': 'bg-blue-100 text-blue-800',
  'Agricultural': 'bg-green-100 text-green-800',
  'Mining': 'bg-yellow-100 text-yellow-800',
  'Community': 'bg-purple-100 text-purple-800',
  'Industrial': 'bg-orange-100 text-orange-800',
  'Exploration': 'bg-red-100 text-red-800'
};

export default function Projects() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Projects</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Explore our portfolio of successful drilling and water solution projects across Kano, showcasing our expertise in diverse applications
          </p>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">2000+</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">50,000+</div>
              <div className="text-gray-600">Meters Drilled</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">95%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">24/7</div>
              <div className="text-gray-600">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Featured Projects</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From residential boreholes to large-scale mining operations, see how we've delivered reliable water solutions across Kano
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
                <div className="relative h-48">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${categoryColors[project.category as keyof typeof categoryColors]}`}>
                      {project.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {project.title}
                  </h3>
                  
                  <div className="flex items-center text-gray-500 text-sm mb-2">
                    <MapPin className="w-4 h-4 mr-1" />
                    {project.location}
                  </div>
                  
                  <div className="flex items-center text-gray-500 text-sm mb-4">
                    <Calendar className="w-4 h-4 mr-1" />
                    {project.date}
                  </div>
                  
                  <p className="text-gray-600 mb-4 text-sm">
                    {project.description}
                  </p>
                  
                  <div className="space-y-1">
                    <h4 className="font-semibold text-gray-900 text-sm">Key Features:</h4>
                    <ul className="text-sm text-gray-600">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Types */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Project Categories</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We specialize in diverse project types across multiple sectors
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Residential Projects</h3>
              <p className="text-gray-600 mb-4">
                Private homes, residential complexes, and community developments requiring reliable water supply systems.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Home water supply</li>
                <li>• Residential complexes</li>
                <li>• Estate developments</li>
                <li>• Rural homesteads</li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Agricultural Projects</h3>
              <p className="text-gray-600 mb-4">
                Farming operations, livestock watering, and irrigation systems to support agricultural productivity.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Crop irrigation</li>
                <li>• Livestock watering</li>
                <li>• Farm water supply</li>
                <li>• Greenhouse systems</li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Industrial & Mining</h3>
              <p className="text-gray-600 mb-4">
                Large-scale operations requiring high-capacity water solutions and specialized drilling services.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Mining dewatering</li>
                <li>• Industrial water supply</li>
                <li>• Exploration drilling</li>
                <li>• Construction support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join our growing list of satisfied clients across Kano. Contact us today to discuss your water solution needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Start Your Project
            </a>
            <a 
              href="https://wa.me/26775577788?text=Hello Ganga Drilling, I'm interested in your drilling services. Could you please provide more information about your project portfolio and services?"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}