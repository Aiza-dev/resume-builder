import React from 'react';

const Input = ({ label, value, onChange, type="text", placeholder }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium mb-1">{label}</label>
    <input 
      type={type} 
      className="w-full p-2 border rounded bg-white dark:bg-gray-800 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none"
      value={value} 
      onChange={onChange} 
      placeholder={placeholder}
    />
  </div>
);

const BuilderForm = ({ data, onChange, onNext }) => {
  // Helper to update nested personal info
  const updatePersonal = (field, value) => {
    onChange({ 
      ...data, 
      personal: { ...data.personal, [field]: value } 
    });
  };

  // Helper to add a new empty entry
  const addEntry = (section, template) => {
    onChange({ ...data, [section]: [...data[section], template] });
  };

  // Helper to remove an entry
  const removeEntry = (section, index) => {
    const newSection = data[section].filter((_, i) => i !== index);
    onChange({ ...data, [section]: newSection });
  };

  // Helper to update entry fields
  const updateEntry = (section, index, field, value) => {
    const newSection = [...data[section]];
    newSection[index][field] = value;
    onChange({ ...data, [section]: newSection });
  };

  return (
    <div className="max-w-4xl mx-auto p-4 bg-white dark:bg-gray-800 shadow rounded-lg">
      <h2 className="text-2xl font-bold mb-6 border-b pb-2">Step 1: Enter Details</h2>
      
      {/* Personal Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <Input label="Full Name" value={data.personal.name} onChange={e => updatePersonal('name', e.target.value)} />
        <Input label="Father's Name" value={data.personal.fatherName} onChange={e => updatePersonal('fatherName', e.target.value)} />
        <Input label="Email" type="email" value={data.personal.email} onChange={e => updatePersonal('email', e.target.value)} />
        <Input label="Phone Number" value={data.personal.phone} onChange={e => updatePersonal('phone', e.target.value)} />
        <Input label="Address" value={data.personal.address} onChange={e => updatePersonal('address', e.target.value)} />
        <Input label="Professional Title" value={data.personal.title} onChange={e => updatePersonal('title', e.target.value)} />
      </div>

      {/* Education */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Education</h3>
          <button onClick={() => addEntry('education', { degree: '', school: '', year: '' })} className="text-pink-500 hover:text-pink-600 font-semibold text-sm">+ Add</button>
        </div>
        {data.education.map((edu, idx) => (
          <div key={idx} className="p-4 border rounded mb-3 relative dark:border-gray-600">
            <button onClick={() => removeEntry('education', idx)} className="absolute top-2 right-2 text-red-500"><i className="fa-solid fa-trash"></i></button>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <Input label="Degree" value={edu.degree} onChange={e => updateEntry('education', idx, 'degree', e.target.value)} />
              <Input label="School" value={edu.school} onChange={e => updateEntry('education', idx, 'school', e.target.value)} />
              <Input label="Year" value={edu.year} onChange={e => updateEntry('education', idx, 'year', e.target.value)} />
            </div>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4">Skills</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
           {data.skills.map((skill, idx) => (
             <div key={idx} className="flex gap-2">
               <input 
                 className="w-full p-2 border rounded dark:bg-gray-700"
                 value={skill} onChange={e => updateEntry('skills', idx, null, e.target.value)} 
                 placeholder="Skill"
               />
               {data.skills.length > 1 && (
                 <button onClick={() => removeEntry('skills', idx)} className="text-red-500 px-2">X</button>
               )}
             </div>
           ))}
        </div>
        <button onClick={() => addEntry('skills', '')} className="text-sm text-pink-500 hover:text-pink-600 font-semibold mt-2">+ Add Skill</button>
      </div>

      {/* Text Areas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div>
          <label className="block text-sm font-medium mb-1">Languages</label>
          <textarea 
            className="w-full p-2 border rounded bg-white dark:bg-gray-800 dark:border-gray-600 h-24"
            value={data.personal.languages} onChange={e => updatePersonal('languages', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Training & Certificates</label>
          <textarea 
            className="w-full p-2 border rounded bg-white dark:bg-gray-800 dark:border-gray-600 h-24"
            value={data.personal.training} onChange={e => updatePersonal('training', e.target.value)}
          />
        </div>
      </div>

      <div className="mb-8">
         <label className="block text-sm font-medium mb-1">References</label>
         <textarea 
            className="w-full p-2 border rounded bg-white dark:bg-gray-800 dark:border-gray-600 h-24"
            value={data.personal.references} onChange={e => updatePersonal('references', e.target.value)}
         />
      </div>

      <div className="flex justify-end">
        <button onClick={onNext} className="btn-gradient text-white px-6 py-2 rounded hover:opacity-95">
          Next: Select Template <i className="fa-solid fa-arrow-right ml-2"></i>
        </button>
      </div>
    </div>
  );
};

export default BuilderForm;