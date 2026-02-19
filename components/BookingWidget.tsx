'use client';

import { useState } from 'react';
import { ChevronDown, Calendar, Users, Minus, Plus, Truck } from 'lucide-react';

type TripType = 'one-way' | 'round-trip';

interface PassengerCounts {
  adults: number;
  children: number;
  pets: number;
}

interface VehicleCounts {
  cars: number;
  bikes: number;
  cycles: number;
  buses: number;
}

export default function BookingWidget() {
  const [tripType, setTripType] = useState<TripType>('one-way');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState<PassengerCounts>({
    adults: 0,
    children: 0,
    pets: 0,
  });
  const [vehicles, setVehicles] = useState<VehicleCounts>({
    cars: 0,
    bikes: 0,
    cycles: 0,
    buses: 0,
  });
  const [showPassengers, setShowPassengers] = useState(false);
  const [showVehicles, setShowVehicles] = useState(false);

  const terminals = [
    { value: 'mumbai', label: 'Mumbai Terminal' },
    { value: 'mandwa', label: 'Mandwa Terminal' },
  ];

  const handleFromChange = (value: string) => {
    setFrom(value);
    // Auto-set "to" to the opposite terminal
    if (value === 'mumbai') {
      setTo('mandwa');
    } else if (value === 'mandwa') {
      setTo('mumbai');
    }
  };

  const updatePassenger = (key: keyof PassengerCounts, delta: number) => {
    setPassengers((prev) => ({
      ...prev,
      [key]: Math.max(0, prev[key] + delta),
    }));
  };

  const updateVehicle = (key: keyof VehicleCounts, delta: number) => {
    setVehicles((prev) => ({
      ...prev,
      [key]: Math.max(0, prev[key] + delta),
    }));
  };

  const handleSearch = () => {
    if (!from || !to || !departureDate) {
      alert('Please fill in all required fields');
      return;
    }
    if (tripType === 'round-trip' && !returnDate) {
      alert('Please select return date');
      return;
    }
    // In a real app, this would navigate to search results
    console.log('Search booking:', {
      tripType,
      from,
      to,
      departureDate,
      returnDate: tripType === 'round-trip' ? returnDate : undefined,
      passengers,
      vehicles,
    });
    alert('Booking search initiated! (Demo only)');
  };

  const passengerTotal = passengers.adults + passengers.children + passengers.pets;
  const vehicleTotal = vehicles.cars + vehicles.bikes + vehicles.cycles + vehicles.buses;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-6xl mx-auto">
      {/* Trip Type Toggle */}
      <div className="flex gap-4 mb-6">
        <label className="flex items-center cursor-pointer">
          <input
            type="radio"
            name="tripType"
            value="one-way"
            checked={tripType === 'one-way'}
            onChange={() => setTripType('one-way')}
            className="mr-2"
          />
          <span className="text-sm font-medium">One Way</span>
        </label>
        <label className="flex items-center cursor-pointer">
          <input
            type="radio"
            name="tripType"
            value="round-trip"
            checked={tripType === 'round-trip'}
            onChange={() => setTripType('round-trip')}
            className="mr-2"
          />
          <span className="text-sm font-medium">Round Trip</span>
        </label>
      </div>

      {/* Main Form Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
        {/* From */}
        <div className="sm:col-span-1 lg:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
          <div className="relative">
            <select
              value={from}
              onChange={(e) => handleFromChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md appearance-none bg-white pr-8"
            >
              <option value="">Select From</option>
              {terminals.map((terminal) => (
                <option key={terminal.value} value={terminal.value}>
                  {terminal.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none h-4 w-4" />
          </div>
        </div>

        {/* To */}
        <div className="sm:col-span-1 lg:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
          <div className="relative">
            <select
              value={to}
              disabled
              className="w-full px-3 py-2 border border-gray-300 rounded-md appearance-none bg-gray-50 pr-8 cursor-not-allowed"
            >
              <option value="">Select To</option>
              {terminals.map((terminal) => (
                <option key={terminal.value} value={terminal.value}>
                  {terminal.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none h-4 w-4" />
          </div>
        </div>

        {/* Departure Date */}
        <div className="sm:col-span-1 lg:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">Departure</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="date"
              value={departureDate}
              onChange={(e) => setDepartureDate(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
        </div>

        {/* Return Date (only for round trip) */}
        {tripType === 'round-trip' && (
          <div className="sm:col-span-1 lg:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Return</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
          </div>
        )}

        {/* Passengers */}
        <div className="sm:col-span-1 lg:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">Passengers</label>
          <button
            onClick={() => setShowPassengers(!showPassengers)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <Users size={16} />
              {passengerTotal}
            </span>
            <ChevronDown size={16} className={`transform transition-transform ${showPassengers ? 'rotate-180' : ''}`} />
          </button>
          {showPassengers && (
            <div className="absolute bg-white border border-gray-300 rounded-md mt-1 p-4 w-64 z-10 shadow-lg">
              <div className="space-y-3">
                {[
                  { key: 'adults' as const, label: '👤 Adults' },
                  { key: 'children' as const, label: '👧 Children' },
                  { key: 'pets' as const, label: '🐾 Pets' },
                ].map(({ key, label }) => (
                  <div key={key} className="flex items-center justify-between">
                    <span className="text-sm">{label}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updatePassenger(key, -1)}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-6 text-center">{passengers[key]}</span>
                      <button
                        onClick={() => updatePassenger(key, 1)}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Vehicles */}
        <div className="sm:col-span-1 lg:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">Vehicles</label>
          <button
            onClick={() => setShowVehicles(!showVehicles)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <Truck size={16} />
              {vehicleTotal}
            </span>
            <ChevronDown size={16} className={`transform transition-transform ${showVehicles ? 'rotate-180' : ''}`} />
          </button>
          {showVehicles && (
            <div className="absolute bg-white border border-gray-300 rounded-md mt-1 p-4 w-64 z-10 shadow-lg">
              <div className="space-y-3">
                {[
                  { key: 'cars' as const, label: '🚗 Cars' },
                  { key: 'bikes' as const, label: '🏍️ Bikes' },
                  { key: 'cycles' as const, label: '🚴 Cycles' },
                  { key: 'buses' as const, label: '🚌 Buses' },
                ].map(({ key, label }) => (
                  <div key={key} className="flex items-center justify-between">
                    <span className="text-sm">{label}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateVehicle(key, -1)}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-6 text-center">{vehicles[key]}</span>
                      <button
                        onClick={() => updateVehicle(key, 1)}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Search Button */}
      <div className="flex justify-center">
        <button
          onClick={handleSearch}
          className="px-12 py-3 text-white rounded-md font-semibold transition-colors"
          style={{backgroundColor: '#003456'}}
        >
          Search
        </button>
      </div>
    </div>
  );
}
