import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { assets } from '../assets/assets';

const Myappointments = () => {
  const { doctors } = useContext(AppContext);

  return (
    <div className="p-4">
      <p className="text-2xl font-semibold mb-6">My Appointments</p>

      <div className="flex flex-col gap-6">
        {doctors.slice(0, 4).map((item, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row gap-4 p-4 border border-gray-300 rounded-lg shadow-md"
          >
            <div>
              <img
                className="w-52 h-40 object-cover bg-blue-100 rounded-lg"
                src={item.image}
                alt={item.name}
              />
            </div>

            <div className="flex-1">
              <p className="text-xl font-medium">{item.name}</p>
              <p className="text-sm text-gray-600">{item.speciality}</p>
              <p className="text-sm">{item.address?.line1}</p>
              <p className="text-sm">{item.address?.line2}</p>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-4 gap-3">
                <p className="text-sm font-medium">
                  Date & Time: <span className="text-gray-700">7 Sep 2025 | 06:30 PM</span>
                </p>

                <div className="flex gap-3">
                  <button className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-100">
                    Pay Online
                  </button>
                  <button className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-100">
                    Cancel Appointment
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Myappointments;
