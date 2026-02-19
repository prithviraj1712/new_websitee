'use client';

import React, { useState } from 'react';

const BookingWidget = () => {
  const [from, setFrom] = useState('Mumbai (Ferry Wharf)');
  const [to, setTo] = useState('Mandwa (Alibaug)');
  const [departureDate, setDepartureDate] = useState('');
  const [travelers] = useState('1 Adult, 0 Vehicles');

  return (
    <div className="relative pt-32 pb-20 bg-gray-50 flex flex-col items-center">
      <div className="w-full max-w-6xl px-4">
        <div className="bg-white p-8 rounded-2xl shadow-2xl grid grid-cols-1 lg:grid-cols-5 gap-6 items-end">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase">From</label>
            <select 
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full border-b-2 border-gray-100 py-2 font-medium outline-none cursor-pointer"
              style={{ borderBottomColor: '#f1c257' }}
            >
              <option>Mumbai (Ferry Wharf)</option>
              <option>Mandwa (Alibaug)</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase">To</label>
            <select 
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full border-b-2 border-gray-100 py-2 font-medium outline-none cursor-pointer"
              style={{ borderBottomColor: '#f1c257' }}
            >
              <option>Mandwa (Alibaug)</option>
              <option>Mumbai (Ferry Wharf)</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase">Departure Date</label>
            <input 
              type="date" 
              value={departureDate}
              onChange={(e) => setDepartureDate(e.target.value)}
              className="w-full border-b-2 border-gray-100 py-2 font-medium outline-none"
              style={{ borderBottomColor: '#f1c257' }}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase">Travelers</label>
            <div className="py-2 font-medium text-gray-700">{travelers}</div>
          </div>
          <button className="h-14 rounded-xl font-black text-sm uppercase hover:opacity-90 transition shadow-md text-gray-900" style={{ backgroundColor: '#f1c257' }}>
            Search Flights
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingWidget;
