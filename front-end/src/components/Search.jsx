import React from 'react';
import { useNavigate } from 'react-router-dom';

const Search = () => {
    const navigate=useNavigate();
  return (
    <div className="min-h-screen bg-black flex flex-col items-center px-4 py-10">
      <p className="text-3xl text-center font-bold text-white">
        Price History - Price Tracker
      </p>

      <div className="mt-10 bg-slate-950 w-full max-w-2xl flex flex-col items-center justify-center rounded-lg p-6">
        <h1 className="text-white text-2xl font-medium text-center">
          Search Price History
        </h1>

        <div className="mt-5 w-full flex flex-col sm:flex-row items-center gap-3">
          <input
            className="flex-1 outline-none text-white border border-gray-500 py-2 px-4 rounded-lg bg-transparent w-full"
            type="text"
            placeholder="Enter the product link or name"
          />
          <button onClick={()=>navigate('/product')} className="bg-red-500 px-6 py-2 rounded-lg text-white text-lg cursor-pointer hover:bg-red-600 transition">
            Search
          </button>
        </div>

        <p className="text-white mt-6 text-center text-sm leading-6">
          Want to search a historical price chart of products or the lowest ever price? 
          Search for the name of the product or paste the product's link in the search 
          box and hit enter. You will see the product's historical milestone prices, 
          charts, and all current offers with Price History.
        </p>

        <div className="flex flex-wrap gap-3 justify-center text-white mt-6 text-sm">
          {[
            'Amazon Price Tracker',
            'Flipkart Price Tracker',
            'Latest Deals',
            'Amazon Deal Finder',
            'Price Drop',
            'Amazon Price Drop',
            'Flipkart Price Drop',
            'Price History Extension',
            'Price History App',
            'Price History Telegram',
            'Price History Whatsapp',
          ].map((item, i) => (
            <span
              key={i}
              className="px-3 py-1 border border-gray-700 rounded-full hover:bg-gray-800 cursor-pointer transition"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Search;
