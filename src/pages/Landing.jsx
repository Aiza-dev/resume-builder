import React from 'react';

const Landing = ({ onCreate }) => {
  return (
    <div className="text-center py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-pink-purple bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-600">
          Sprinkle Magic On Your Resume
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-10">
          Create a polished, modern resume with our easy-to-use builder. 
          Choose templates, export to PDF, and get hired faster.
        </p>
        <button 
          onClick={onCreate}
          className="btn-gradient hover:opacity-95 text-white text-lg px-8 py-4 rounded shadow-lg transition transform hover:-translate-y-1"
        >
          Create Resume <i className="fa-solid fa-pen-nib ml-2"></i>
        </button>
      </div>
    </div>
  );
};

export default Landing;