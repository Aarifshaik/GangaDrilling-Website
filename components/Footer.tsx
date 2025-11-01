import Link from 'next/link';
import { Droplets, MapPin, Phone, Mail, Clock } from 'lucide-react';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Projects', href: '/projects' },
  { name: 'Contact', href: '/contact' },
];

const services = [
  { name: 'Borehole Drilling', href: '/services#borehole' },
  { name: 'Pump Installation', href: '/services#pumps' },
  { name: 'Irrigation Systems', href: '/services#irrigation' },
  { name: 'Mining Support', href: '/services#mining' },
  { name: 'Equipment Maintenance', href: '/services#maintenance' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl">Ganga Drilling Kano</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Trusted provider of drilling and water solutions across Kano. We combine modern technology with years of expertise to deliver reliable water access for households, farms, industries, and mining operations.
            </p>
            
            {/* Contact Information */}
            <div className="space-y-3">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-3 text-blue-400 flex-shrink-0" />
                <span className="text-gray-300">Kofar Kabuga, Kano 700282, Kano, Nigeria</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-3 text-blue-400 flex-shrink-0" />
                <div className="text-gray-300">
                  <a href="tel:+23475577788" className="hover:text-blue-400 transition-colors">
                    +234 75 577 788
                  </a>
                  {' / '}
                  <a href="tel:+23478458899" className="hover:text-blue-400 transition-colors">
                    +234 78 458 899
                  </a>
                </div>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-3 text-blue-400 flex-shrink-0" />
                <a 
                  href="mailto:gangadrillingkano@gmail.com"
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  gangadrillingkano@gmail.com
                </a>
              </div>
              <div className="flex items-start">
                <Clock className="w-4 h-4 mr-3 text-blue-400 flex-shrink-0 mt-0.5" />
                <div className="text-gray-300 text-sm">
                  <div>Mon - Fri: 7:00 AM - 5:00 PM</div>
                  <div>Sat: 8:00 AM - 2:00 PM</div>
                  <div>Emergency services: 24/7</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link 
                    href={service.href}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} Ganga Drilling Kano (Pty) Ltd. All rights reserved.
            </p>
            <div className="mt-4 md:mt-0 flex space-x-6">
              <Link 
                href="/contact"
                className="text-gray-400 hover:text-blue-400 text-sm transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link 
                href="/contact"
                className="text-gray-400 hover:text-blue-400 text-sm transition-colors duration-200"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}