import React from 'react';

// --- TEMPLATE 1: Classic (Sidebar Layout) ---
const Template1 = ({ data }) => (
  <div className="w-[210mm] min-h-[297mm] bg-white text-black flex box-border font-sans">
    <div className="w-1/3 bg-gray-100 p-8 flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold uppercase leading-tight">{data.personal.name}</h1>
        <p className="text-pink-purple font-medium">{data.personal.title}</p>
      </div>
      <div>
        <h3 className="font-bold border-b-2 border-gray-400 mb-2 uppercase text-sm">Contact</h3>
        <p className="text-sm mb-1">{data.personal.email}</p>
        <p className="text-sm mb-1">{data.personal.phone}</p>
        <p className="text-sm">{data.personal.address}</p>
      </div>
      <div>
        <h3 className="font-bold border-b-2 border-gray-400 mb-2 uppercase text-sm">Education</h3>
        {data.education.map((edu, i) => (
          <div key={i} className="mb-3">
            <p className="font-bold text-sm">{edu.degree}</p>
            <p className="text-xs italic">{edu.school}</p>
            <p className="text-xs">{edu.year}</p>
          </div>
        ))}
      </div>
      <div>
        <h3 className="font-bold border-b-2 border-gray-400 mb-2 uppercase text-sm">Skills</h3>
        <ul className="list-disc list-inside text-sm">
          {data.skills.map((s, i) => <li key={i}>{s}</li>)}
        </ul>
      </div>
    </div>
    <div className="w-2/3 p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-3 uppercase" style={{borderBottomWidth: '2px', borderBottomColor: 'rgba(124,58,237,0.8)'}}>Profile</h3>
        <p className="text-sm mb-2"><strong>Father's Name:</strong> {data.personal.fatherName}</p>
        <p className="text-sm"><strong>Languages:</strong> {data.personal.languages}</p>
      </div>
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-3 uppercase" style={{borderBottomWidth: '2px', borderBottomColor: 'rgba(124,58,237,0.8)'}}>Training & Certificates</h3>
        <p className="text-sm whitespace-pre-line">{data.personal.training}</p>
      </div>
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-3 uppercase" style={{borderBottomWidth: '2px', borderBottomColor: 'rgba(124,58,237,0.8)'}}>References</h3>
        <p className="text-sm whitespace-pre-line">{data.personal.references}</p>
      </div>
    </div>
  </div>
);

// --- TEMPLATE 2: Modern (Clean Header) ---
const Template2 = ({ data }) => (
  <div className="w-[210mm] min-h-[297mm] bg-white text-black p-10 font-sans">
    <div className="text-center border-b-2 border-gray-800 pb-6 mb-6">
      <h1 className="text-4xl font-bold uppercase tracking-widest">{data.personal.name}</h1>
      <p className="text-lg text-gray-600 mt-1">{data.personal.title}</p>
      <div className="flex justify-center gap-4 mt-4 text-sm">
        <span>{data.personal.email}</span> | <span>{data.personal.phone}</span> | <span>{data.personal.address}</span>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-8">
      <div>
        <h3 className="text-lg font-bold uppercase bg-gray-200 px-2 py-1 mb-4">Education</h3>
        {data.education.map((edu, i) => (
          <div key={i} className="mb-4">
            <div className="flex justify-between font-bold"><span>{edu.school}</span><span>{edu.year}</span></div>
            <p>{edu.degree}</p>
          </div>
        ))}
      </div>
      <div>
         <h3 className="text-lg font-bold uppercase bg-gray-200 px-2 py-1 mb-4">Personal Details</h3>
         <p className="mb-2"><strong>Father's Name:</strong> {data.personal.fatherName}</p>
         <p className="mb-2"><strong>Languages:</strong> {data.personal.languages}</p>
         <h3 className="text-lg font-bold uppercase bg-gray-200 px-2 py-1 mt-6 mb-4">Skills</h3>
         <div className="flex flex-wrap gap-2">
            {data.skills.map((s, i) => <span key={i} className="bg-black text-white text-xs px-2 py-1 rounded-full">{s}</span>)}
         </div>
      </div>
    </div>
    <div className="mt-8">
        <h3 className="text-lg font-bold uppercase bg-gray-200 px-2 py-1 mb-4">Training & Certificates</h3>
        <p className="text-sm whitespace-pre-line">{data.personal.training}</p>
    </div>
    <div className="mt-8">
        <h3 className="text-lg font-bold uppercase bg-gray-200 px-2 py-1 mb-4">References</h3>
        <p className="text-sm whitespace-pre-line">{data.personal.references}</p>
    </div>
  </div>
);

// --- TEMPLATE 3: Minimal ---
const Template3 = ({ data }) => (
  <div className="w-[210mm] min-h-[297mm] bg-white text-black p-12 font-serif">
    <div className="text-center mb-8">
        <h1 className="text-3xl font-light text-gray-900">{data.personal.name}</h1>
        <p className="text-sm uppercase tracking-wide text-gray-500 mt-1">{data.personal.title}</p>
    </div>
    <div className="flex flex-wrap justify-center gap-4 text-xs mb-8 border-t border-b py-2">
        <span>{data.personal.phone}</span> | <span>{data.personal.email}</span> | <span>{data.personal.address}</span>
    </div>
    <div className="space-y-6 text-sm leading-relaxed">
        <section>
            <h4 className="font-bold text-gray-400 uppercase text-xs mb-2">About Me</h4>
            <p>Son of <strong>{data.personal.fatherName}</strong>. Proficient in {data.personal.languages}.</p>
        </section>
        <section>
            <h4 className="font-bold text-gray-400 uppercase text-xs mb-2">Education</h4>
            {data.education.map((edu, i) => (
                <div key={i} className="mb-2"><span className="font-bold">{edu.degree}</span> - {edu.school} ({edu.year})</div>
            ))}
        </section>
        <section>
            <h4 className="font-bold text-gray-400 uppercase text-xs mb-2">Skills & Training</h4>
            <p><strong>Skills:</strong> {data.skills.join(", ")}</p>
            <p className="mt-2 whitespace-pre-line">{data.personal.training}</p>
        </section>
    </div>
  </div>
);

export { Template1, Template2, Template3 };