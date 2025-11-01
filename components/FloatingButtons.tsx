'use client';

import { MessageCircle, Phone } from 'lucide-react';

export default function FloatingButtons() {
  const whatsappMessage = encodeURIComponent(
    'Hello Ganga Drilling Kano, I\'m interested in your drilling and water solutions. Could you please provide more information about your services?'
  );

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/26775577788?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
        aria-label="WhatsApp Ganga Drilling Kano"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      {/* Call Button */}
      <a
        href="tel:+23475577788"
        className="w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
        aria-label="Call Ganga Drilling Kano"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
}