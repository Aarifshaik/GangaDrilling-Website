import { Metadata } from 'next';
import { Mail, MapPin, Clock, DollarSign, GraduationCap, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Careers - Ganga Drilling Kano | Join Our Professional Team',
  description: 'Join the Ganga Drilling Kano team. Explore career opportunities in drilling, water solutions, and technical services across Kano.',
};

const jobListings = [
  {
    title: 'Drilling Technician',
    location: 'Kano, Kano',
    type: 'Full-time',
    salary: 'Competitive',
    requirements: [
      'Certificate in Drilling Technology or related field',
      '2+ years experience in water borehole drilling',
      'Knowledge of DTH, Mud-Rotary, or RC drilling techniques',
      'Valid Kano driving license',
      'Safety certification preferred'
    ],
    responsibilities: [
      'Operate drilling equipment safely and efficiently',
      'Conduct site assessments and geological evaluations',
      'Maintain drilling logs and documentation',
      'Ensure compliance with safety protocols',
      'Collaborate with project teams and clients'
    ]
  },
  {
    title: 'Pump Installation Specialist',
    location: 'Various locations across Kano',
    type: 'Full-time',
    salary: 'P8,000 - P15,000',
    requirements: [
      'Electrical or Mechanical Engineering background',
      'Experience with submersible and solar pump systems',
      'Understanding of water system design',
      'Ability to work in remote locations',
      'Strong problem-solving skills'
    ],
    responsibilities: [
      'Install and configure various pump systems',
      'Perform maintenance and repair services',
      'Provide technical support to clients',
      'Conduct system testing and quality assurance',
      'Train clients on system operation'
    ]
  },
  {
    title: 'Project Manager',
    location: 'Kano, Kano',
    type: 'Full-time',
    salary: 'P20,000 - P30,000',
    requirements: [
      'Bachelor\'s degree in Engineering or Project Management',
      '5+ years experience in construction or drilling projects',
      'Strong leadership and communication skills',
      'Knowledge of Kano regulatory requirements',
      'Project management certification preferred'
    ],
    responsibilities: [
      'Plan and oversee drilling projects from start to finish',
      'Coordinate with clients, suppliers, and field teams',
      'Manage project budgets and timelines',
      'Ensure quality standards and safety compliance',
      'Prepare project reports and documentation'
    ]
  },
  {
    title: 'Field Service Engineer',
    location: 'Regional travel required',
    type: 'Full-time',
    salary: 'Competitive',
    requirements: [
      'Engineering degree (Mechanical, Civil, or related)',
      'Experience with drilling equipment and pumps',
      'Excellent troubleshooting abilities',
      'Willingness to travel extensively',
      'Valid passport for regional travel'
    ],
    responsibilities: [
      'Provide technical support for drilling operations',
      'Conduct equipment maintenance and repairs',
      'Support business development activities',
      'Train field staff on new technologies',
      'Maintain customer relationships'
    ]
  }
];

const benefits = [
  {
    icon: <DollarSign className="w-6 h-6" />,
    title: 'Competitive Compensation',
    description: 'Market-competitive salaries with performance-based bonuses and annual reviews'
  },
  {
    icon: <GraduationCap className="w-6 h-6" />,
    title: 'Professional Development',
    description: 'Ongoing training opportunities, certifications, and skill development programs'
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Team Environment',
    description: 'Collaborative work culture with experienced professionals and mentorship opportunities'
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: 'Work-Life Balance',
    description: 'Flexible scheduling, paid time off, and family-friendly policies'
  }
];

export default function Careers() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Join Our Team</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Build your career with Ganga Drilling Kano and be part of a team that's shaping the future of water solutions across Kano
          </p>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Why Work With Us?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join a growing company that values expertise, innovation, and professional development
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Openings */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Current Openings</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore opportunities to join our professional team and advance your career in the water solutions industry
            </p>
          </div>
          
          <div className="space-y-8">
            {jobListings.map((job, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 text-gray-600">
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {job.location}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {job.type}
                        </div>
                        <div className="flex items-center">
                          <DollarSign className="w-4 h-4 mr-1" />
                          {job.salary}
                        </div>
                      </div>
                    </div>
                    <a
                      href={`mailto:gangadrillingKano@gmail.com?subject=Application for ${job.title} Position&body=Dear Ganga Drilling Team,%0D%0A%0D%0AI am interested in applying for the ${job.title} position. Please find my CV attached.%0D%0A%0D%0ABest regards`}
                      className="mt-4 lg:mt-0 inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Apply Now
                    </a>
                  </div>
                  
                  <div className="grid lg:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">Requirements</h4>
                      <ul className="space-y-2">
                        {job.requirements.map((requirement, reqIndex) => (
                          <li key={reqIndex} className="flex items-start">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-600">{requirement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Responsibilities</h4>
                      <ul className="space-y-2">
                        {job.responsibilities.map((responsibility, respIndex) => (
                          <li key={respIndex} className="flex items-start">
                            <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-600">{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Application Process</h2>
            <p className="text-lg text-gray-600">
              Ready to join our team? Follow these simple steps to apply for a position with us
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Submit Application</h3>
              <p className="text-gray-600">
                Click "Apply Now" on your desired position and send your CV and cover letter to our email address.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Initial Review</h3>
              <p className="text-gray-600">
                Our HR team will review your application and contact qualified candidates within 5-7 business days.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Interview Process</h3>
              <p className="text-gray-600">
                Selected candidates will participate in interviews and skills assessments before final selection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact for Careers */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Don't See the Right Position?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            We're always looking for talented individuals to join our team. Send us your CV and let us know how you can contribute to our mission.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:gangadrillingKano@gmail.com?subject=General Career Inquiry&body=Dear Ganga Drilling Team,%0D%0A%0D%0AI am interested in potential career opportunities with your company. Please find my CV attached and let me know if there are any suitable positions available.%0D%0A%0D%0ABest regards"
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              <Mail className="w-5 h-5 mr-2" />
              Send Your CV
            </a>
            <a
              href="https://wa.me/26775577788?text=Hello Ganga Drilling, I'm interested in career opportunities with your company. Could you please provide information about current or upcoming positions?"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200"
            >
              WhatsApp Inquiry
            </a>
          </div>
        </div>
      </section>
    </>
  );
}