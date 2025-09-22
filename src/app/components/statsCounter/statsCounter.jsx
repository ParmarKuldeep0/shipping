'use client';
import { FaFileAlt, FaGlobe, FaUsers, FaBox, FaRoute, FaShip, FaHeadset } from 'react-icons/fa';
import CountUp from 'react-countup';

export default function StatsSection({ service }) {
  // Define stats for each service
  const serviceStats = {
    "custom-clearance": [
      { icon: <FaFileAlt className="text-xl" />, count: 10000, label: 'Shipments Cleared', color: 'bg-blue-100 text-blue-600' },
      { icon: <FaGlobe className="text-xl" />, count: 50, label: 'Countries Served', color: 'bg-green-100 text-green-600' },
      { icon: <FaUsers className="text-xl" />, count: 5000, label: 'Satisfied Clients', color: 'bg-purple-100 text-purple-600' },
    ],
    "warehousing": [
      { icon: <FaBox className="text-xl" />, count: 20000, label: 'Packages Stored', color: 'bg-blue-100 text-blue-600' },
      { icon: <FaGlobe className="text-xl" />, count: 40, label: 'Countries Served', color: 'bg-green-100 text-green-600' },
      { icon: <FaUsers className="text-xl" />, count: 7000, label: 'Happy Clients', color: 'bg-purple-100 text-purple-600' },
    ],
    "transportation": [
      { icon: <FaRoute className="text-xl" />, count: 15000, label: 'Shipments Transported', color: 'bg-blue-100 text-blue-600' },
      { icon: <FaGlobe className="text-xl" />, count: 60, label: 'Countries Served', color: 'bg-green-100 text-green-600' },
      { icon: <FaUsers className="text-xl" />, count: 6000, label: 'Satisfied Clients', color: 'bg-purple-100 text-purple-600' },
    ],
    "chartering": [
      { icon: <FaShip className="text-xl" />, count: 500, label: 'Ships Chartered', color: 'bg-blue-100 text-blue-600' },
      { icon: <FaGlobe className="text-xl" />, count: 30, label: 'Countries Served', color: 'bg-green-100 text-green-600' },
      { icon: <FaUsers className="text-xl" />, count: 3000, label: 'Satisfied Clients', color: 'bg-purple-100 text-purple-600' },
    ],
    "freight-forwarding": [
      { icon: <FaHeadset className="text-xl" />, count: 20000, label: 'Cargo Delivered', color: 'bg-blue-100 text-blue-600' },
      { icon: <FaGlobe className="text-xl" />, count: 80, label: 'Countries Served', color: 'bg-green-100 text-green-600' },
      { icon: <FaUsers className="text-xl" />, count: 10000, label: 'Happy Clients', color: 'bg-purple-100 text-purple-600' },
    ],
  };

  const stats = serviceStats[service] || [];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      {stats.map((stat, idx) => (
        <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center">
            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center mr-4`}>
              {stat.icon}
            </div>
            <div>
              <h3 className="text-2xl font-bold">
                <CountUp start={0} end={stat.count} duration={2} separator="," />
                {stat.count >= 1000 ? '+' : ''}
              </h3>
              <p className="text-gray-500">{stat.label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
