import { Metadata } from 'next';
import { Star, Quote, MapPin, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Testimonials - Ganga Drilling Kano | Client Reviews & Success Stories',
  description: 'Read what our satisfied clients say about Ganga Drilling Kano\'s professional water solutions and drilling services across Kano.',
};

const testimonials = [
  {
    name: 'David Mogale',
    location: 'Kano',
    project: 'Residential Borehole',
    date: '2024',
    rating: 5,
    testimonial: 'Exceptional service from start to finish. Ganga Drilling completed our residential borehole project professionally and on time. The solar pump installation has provided our family with reliable water supply. Their team was knowledgeable and respectful throughout the process.',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
  },
  {
    name: 'Mary Seretse',
    location: 'Maun',
    project: 'Agricultural Irrigation',
    date: '2023',
    rating: 5,
    testimonial: 'Outstanding work on our farm irrigation system. The automated setup has transformed our agricultural productivity. Ganga Drilling\'s expertise in both drilling and irrigation technology is impressive. We\'ve seen a 40% increase in crop yield since installation.',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
  },
  {
    name: 'John Kgathi',
    location: 'Francistown',
    project: 'Industrial Water Supply',
    date: '2023',
    rating: 5,
    testimonial: 'Reliable and professional service for our manufacturing facility. The high-capacity borehole system has met all our industrial water needs. Their maintenance support is excellent, and they always respond quickly to any service calls.',
    avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
  },
  {
    name: 'Grace Tshwane',
    location: 'Kasane',
    project: 'Community Water Project',
    date: '2023',
    rating: 5,
    testimonial: 'Ganga Drilling helped our community access clean water through their professional borehole drilling service. They worked closely with us to understand our needs and provided a sustainable solution that serves over 200 families. Truly grateful for their community-focused approach.',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
  },
  {
    name: 'Peter Mabote',
    location: 'Lobatse',
    project: 'Mining Dewatering',
    date: '2022',
    rating: 5,
    testimonial: 'Professional mining support services that kept our operations running smoothly. Their dewatering solutions and technical expertise helped us maintain productivity while ensuring safety compliance. The team understands the unique challenges of mining operations.',
    avatar: 'https://images.pexels.com/photos/556047/pexels-photo-556047.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
  },
  {
    name: 'Sarah Moloi',
    location: 'Ghanzi',
    project: 'Solar Pump Installation',
    date: '2024',
    rating: 5,
    testimonial: 'The solar pump system has been a game-changer for our remote farm. Ganga Drilling provided excellent consultation on the most suitable system for our location. The installation was seamless, and the system has been running flawlessly for months.',
    avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
  }
];

const stats = [
  { number: '2000+', label: 'Satisfied Clients' },
  { number: '98%', label: 'Success Rate' },
  { number: '4.9/5', label: 'Average Rating' },
  { number: '20+', label: 'Years of Service' }
];

export default function Testimonials() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Client Testimonials</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Hear from our satisfied clients across Kano about their experience with our professional drilling and water solutions
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">What Our Clients Say</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real feedback from real clients who have experienced our professional water solutions and drilling services
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden mr-4">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin className="w-3 h-3 mr-1" />
                      {testimonial.location}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                  <span className="ml-2 text-sm text-gray-600">
                    {testimonial.rating}.0
                  </span>
                </div>
                
                <div className="relative mb-4">
                  <Quote className="w-8 h-8 text-blue-100 absolute -top-2 -left-1" />
                  <p className="text-gray-600 italic pl-6 leading-relaxed">
                    "{testimonial.testimonial}"
                  </p>
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="font-medium">{testimonial.project}</span>
                  <div className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {testimonial.date}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Satisfaction */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Client Satisfaction</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our commitment to excellence is reflected in the consistent positive feedback from our clients
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality Excellence</h3>
              <p className="text-gray-600">
                Consistently high-quality drilling and installation services that exceed client expectations across all project types.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Quote className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Professional Service</h3>
              <p className="text-gray-600">
                Professional communication, timely project completion, and respectful interaction with clients and communities.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Local Expertise</h3>
              <p className="text-gray-600">
                Deep understanding of Kano's unique geological and environmental conditions, delivering targeted solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Experience Professional Service?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join our growing list of satisfied clients across Kano. Contact us today to discuss your water solution needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Get Your Quote
            </a>
            <a
              href="https://wa.me/26775577788?text=Hello Ganga Drilling, I saw the positive testimonials from your clients. I'm interested in your drilling services and would like to discuss my project requirements."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Leave a Review */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Share Your Experience
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Have you worked with us? We'd love to hear about your experience and how we helped solve your water needs.
          </p>
          <a
            href="mailto:gangadrillingKano@gmail.com?subject=Client Testimonial Submission&body=Dear Ganga Drilling Team,%0D%0A%0D%0AI would like to share my experience working with your team. Here is my testimonial:%0D%0A%0D%0A[Please share your experience here]%0D%0A%0D%0AProject Type: [e.g., Residential Borehole, Agricultural System, etc.]%0D%0ALocation: %0D%0AName: %0D%0ADate of Service: %0D%0A%0D%0AThank you for the excellent service!"
            className="inline-flex items-center justify-center px-6 py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors duration-200"
          >
            Submit Your Review
          </a>
        </div>
      </section>
    </>
  );
}