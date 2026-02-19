'use client';

import React from 'react';

const PricingPreview = () => (
  <section className="py-20 text-white" style={{ backgroundColor: '#003456' }}>
    <div className="max-w-6xl mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
        <h2 className="text-3xl font-bold">Ticket Fares</h2>
        <button className="font-bold pb-1" style={{ color: '#f1c257', borderBottom: '2px solid #f1c257' }}>
          View Full Fare Chart
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {['Kushaq Zone', 'Kylaq Deck', 'Kodiaq Lounge'].map((zone, i) => (
          <div 
            key={i} 
            className="p-8 rounded-2xl backdrop-blur-md border transition hover:opacity-90"
            style={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.1)', 
              borderColor: 'rgba(255, 255, 255, 0.1)' 
            }}
          >
            <h4 className="text-xl font-bold mb-2">{zone}</h4>
            <p className="text-white/60 text-sm mb-6 font-light">Experience luxury and comfort on the sea.</p>
            <div className="text-3xl font-black" style={{ color: '#f1c257' }}>₹{400 + (i * 200)} onwards</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PricingPreview;
