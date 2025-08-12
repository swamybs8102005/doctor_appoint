import React from 'react';
import { assets } from '../assets/assets';

const Contact = () => {
  return (
    <div className="w-full flex flex-col items-center px-4 md:px-16 py-10">
      <p className="text-3xl font-medium text-gray-800 mb-10 text-center">
        CONTACT <span className="text-gray-500">US</span>
      </p>

      <div className="flex flex-col md:flex-row items-center justify-center gap-10 w-full max-w-6xl">
        <img
          src={assets.contact_image}
          alt="Contact"
          className="w-full md:w-1/2 object-cover rounded-md"
        />

        <div className="flex flex-col gap-6 md:w-1/2 text-gray-700">
          <div>
            <h2 className="font-semibold text-lg mb-1 text-black">OUR OFFICE</h2>
            <p>00000 Willms Station</p>
            <p>Suite 000, Washington, USA</p>
            <p className="mt-2">Tel: (000) 000-0000</p>
            <p>Email: swamybs@gmail.com</p>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-1 text-black">CAREERS AT PRESCRIPTO</h2>
            <p>Learn more about our teams and job openings.</p>
            <button className="cursor-pointer mt-4 px-6 py-2 border border-black hover:bg-black hover:text-white transition duration-200">
              Explore Jobs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
