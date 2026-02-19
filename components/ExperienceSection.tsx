'use client';

import React from 'react';

const ExperienceSection = () => {
  const features = [
    { title: "Vehicle Deck", desc: "Space for 120+ cars & buses", icon: "🚗" },
    { title: "Lounge Area", desc: "Spacious indoor AC seating", icon: "🛋️" },
    { title: "Cafeteria", desc: "Fresh snacks and refreshments", icon: "☕" },
    { title: "Pet Zone", desc: "Dedicated area for furry friends", icon: "🐾" }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-extrabold mb-4" style={{ color: '#003456' }}>Travel Year-round</h2>
        <p className="text-gray-500 max-w-2xl mx-auto mb-16">Maharashtra's 1st Ro-Pax Ferry operational even during monsoons.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div 
              key={i} 
              className="group p-8 rounded-3xl border transition-all duration-300 hover:bg-opacity-30"
              style={{ borderColor: '#f1c257', backgroundColor: 'transparent' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#003456';
                e.currentTarget.style.backgroundColor = '#f1c257';
                e.currentTarget.style.backgroundOpacity = '0.1';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#f1c257';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <div className="text-4xl mb-6 grayscale group-hover:grayscale-0 transition">{f.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
