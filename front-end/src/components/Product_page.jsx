import React from 'react';
import { assets } from '../assets/assets.js';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';

const Product_page = () => {
  // Sample price history data
  const priceData = [
    { date: 'Jul 01', price: 59990 },
    { date: 'Jul 10', price: 57990 },
    { date: 'Jul 20', price: 54990 },
    { date: 'Jul 30', price: 56990 },
    { date: 'Aug 02', price: 57990 },
    {date:'Aug 15',price:90000}
  ];

  return (
    <div className="min-h-screen flex flex-col items-center bg-black py-10 px-4">
      <div className="bg-slate-950 w-full max-w-2xl flex flex-col items-center rounded-lg p-6 shadow-lg">
        <img 
          className="w-60 h-60 object-contain mb-4" 
          src={assets.laptop} 
          alt="Product" 
        />
        
        <p className="text-gray-400 text-sm">02 Aug 2025</p>
        <p className="text-white text-xl font-semibold text-center mt-2">
          Product Title Example
        </p>

        <div className="flex flex-col w-full mt-4">
          <div className="flex justify-between items-center bg-slate-800 px-4 py-3 rounded-lg">
            <p className="font-medium text-2xl text-white">₹57,990</p>
            <p className="bg-green-500 text-white px-2 py-1 rounded text-sm">
              10% Off
            </p>
          </div>

          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 mt-3 rounded-lg transition">
            Buy @ Flipkart.com
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center mt-6 w-full">
          <div className="bg-slate-800 p-3 rounded-lg text-white">
            <p className="text-gray-400 text-sm">Highest</p>
            <p className="text-lg font-semibold">₹59,990</p>
          </div>
          <div className="bg-slate-800 p-3 rounded-lg text-white">
            <p className="text-gray-400 text-sm">Lowest</p>
            <p className="text-lg font-semibold">₹54,990</p>
          </div>
          <div className="bg-slate-800 p-3 rounded-lg text-white">
            <p className="text-gray-400 text-sm">Average</p>
            <p className="text-lg font-semibold">₹56,990</p>
          </div>
        </div>
      </div>

      <div className="bg-slate-950 mt-8 w-full max-w-4xl p-6 rounded-lg shadow-lg">
        <h2 className="text-white text-lg font-semibold mb-4 text-center">Price History Chart</h2>
        
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={priceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" domain={['dataMin - 2000', 'dataMax']} />
            <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none' }} />
            <Line type="monotone" dataKey="price" stroke="#F87171" strokeWidth={2} dot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Product_page;
