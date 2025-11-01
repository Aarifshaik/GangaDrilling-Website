'use client';

import { Metadata } from 'next';
import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

const contactInfo = [
  {
    icon: <Phone className="w-6 h-6" />,
    title: 'Phone Numbers',
    details: ['+234 75 577 788', '+234 78 458 899'],
    action: 'tel:+23475577788'
  },
  {
    icon: <Mail className="w-6 h-6" />,
    title: 'Email Address',
    details: ['gangadrillingkano@gmail.com'],
    action: 'mailto:gangadrillingkano@gmail.com'
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: 'Location',
    details: ['Kano, Kano', 'Serving all of Kano'],
    action: null
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: 'Business Hours',
    details: ['Monday - Friday: 7:00 AM - 5:00 PM', 'Saturday: 8:00 AM - 2:00 PM', 'Emergency services available 24/7'],
    action: null
  }
];

export default function Contact() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Get in touch with Ganga Drilling Kano for reliable water solutions. We're here to help with all your drilling and water management needs.
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Get In Touch</h2>
              <p className="text-lg text-gray-600 mb-8">
                Need water solutions you can trust? Contact Ganga Drilling Kano today for a free quotation. Our experienced team is ready to discuss your project requirements and provide professional consultation.
              </p>
              
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      {item.icon}
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                      {item.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-gray-600">
                          {item.action && detailIndex === 0 ? (
                            <a href={item.action} className="hover:text-blue-600 transition-colors duration-200">
                              {detail}
                            </a>
                          ) : (
                            detail
                          )}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Contact Buttons */}
              <div className="mt-8 space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Quick Contact</h3>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="https://wa.me/26775577788?text=Hello Ganga Drilling, I'm interested in your drilling services. Could you please provide more information and a quotation for my project?"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors duration-200"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    WhatsApp Us
                  </a>
                  <a
                    href="tel:+23475577788"
                    className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Call Now
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-gray-50 rounded-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Request a Quote</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Location</h2>
            <p className="text-lg text-gray-600">Based in Kano, serving all of Kano</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="aspect-w-16 aspect-h-9 h-96">
              <iframe
                // src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119066.54234729253!2d25.856067499999995!3d-24.6282095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ebac4b20ab6c5ef%3A0x7f8f9bfeb7f6c4e3!2sKano%2C%20Kano!5e0!3m2!1sen!2sus!4v1623456789012!5m2!1sen"
                // src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d43743.83457377878!2d8.467993035599733!3d11.988528756272164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x11ae7f620df4f8b3%3A0x96883b3d41078230!2sGANGA%20DRILLING%20LTD!5e1!3m2!1sen!2sin!4v1758538364741!5m2!1sen!2sin"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d43743.83457377878!2d8.467993035599733!3d11.988528756272164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x11ae7f620df4f8b3%3A0x96883b3d41078230!2sGANGA%20DRILLING%20LTD!5e0!3m2!1sen!2sin!4v1758538364741!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ganga Drilling Kano Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Services */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-red-800 mb-4">Emergency Services Available</h2>
            <p className="text-lg text-red-700 mb-6">
              We provide 24/7 emergency drilling and pump repair services for urgent situations. Don't let water emergencies disrupt your operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+23475577788"
                className="inline-flex items-center justify-center px-8 py-4 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors duration-200"
              >
                <Phone className="w-5 h-5 mr-2" />
                Emergency Hotline: +234 75 577 788
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}