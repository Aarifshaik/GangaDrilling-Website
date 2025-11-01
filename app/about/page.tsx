import { Metadata } from 'next';
import Image from 'next/image';
import { Shield, Target, Award, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us - Ganga Drilling Kano | Professional Water Solutions Company',
  description: 'Learn about Ganga Drilling Kano - our mission, values, experience, and commitment to providing reliable water solutions across Kano since 2010.',
};

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Ganga Drilling</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Your trusted partner for professional drilling and water solutions across Kano
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Delivering Reliable Water Solutions Since 2010
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Ganga Drilling Kano (Pty) Ltd is a trusted provider of drilling and water solutions across Kano. Based in Kano, we specialize in borehole drilling, pump installation, irrigation systems, and mining support services.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                With a focus on quality, safety, and efficiency, we deliver reliable solutions for households, farms, industries, and mining operations. Our team combines modern drilling technology with years of field expertise, ensuring dependable results even in the most challenging environments.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We are committed to sustainability and innovation, offering solar-powered pumping solutions and efficient water management systems to support both rural and urban communities.
              </p>
            </div>
            <div className="relative h-96 lg:h-full min-h-[400px]">
              <Image
                src="https://images.pexels.com/photos/9045976/pexels-photo-9045976.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Drilling equipment in action"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide reliable, sustainable, and innovative drilling and water solutions that improve lives and support development across Kano, while maintaining the highest standards of safety and environmental responsibility.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the leading provider of drilling and water solutions in Kano, recognized for our technical expertise, customer service excellence, and contribution to sustainable water access for all communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Core Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide every project and interaction with our clients
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Safety First</h3>
              <p className="text-gray-600">Uncompromising commitment to safety protocols protecting our team and clients</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality Excellence</h3>
              <p className="text-gray-600">Delivering superior results through meticulous attention to detail and best practices</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Client Focus</h3>
              <p className="text-gray-600">Building lasting relationships through responsive service and reliable solutions</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Sustainability</h3>
              <p className="text-gray-600">Promoting eco-friendly solutions and responsible resource management</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Expertise */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Experience & Expertise</h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 lg:h-96">
              <Image
                src="https://images.pexels.com/photos/5691616/pexels-photo-5691616.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professional drilling team at work"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Proven Track Record</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Geological Expertise</h4>
                    <p className="text-gray-600">Extensive knowledge of Kano's diverse geological formations and groundwater patterns</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Technical Proficiency</h4>
                    <p className="text-gray-600">Mastery of multiple drilling techniques and state-of-the-art equipment operation</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Project Management</h4>
                    <p className="text-gray-600">Efficient project execution from planning to completion with minimal disruption</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Regulatory Compliance</h4>
                    <p className="text-gray-600">Full compliance with Kano drilling regulations and environmental standards</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety & Compliance */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Safety & Compliance</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our commitment to safety and regulatory compliance ensures project success and community protection
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Safety Protocols</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Comprehensive risk assessments</li>
                <li>• Personal protective equipment standards</li>
                <li>• Equipment maintenance schedules</li>
                <li>• Emergency response procedures</li>
                <li>• Regular safety training programs</li>
              </ul>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Environmental Care</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Minimal environmental impact drilling</li>
                <li>• Proper waste disposal methods</li>
                <li>• Site restoration procedures</li>
                <li>• Water quality protection measures</li>
                <li>• Sustainable drilling practices</li>
              </ul>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Industry Standards</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Licensed drilling operations</li>
                <li>• Certified equipment and tools</li>
                <li>• Quality assurance procedures</li>
                <li>• Insurance and bonding coverage</li>
                <li>• Continuous professional development</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}