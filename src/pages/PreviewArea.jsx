import React from 'react';
import html2pdf from 'html2pdf.js';
import { Template1, Template2, Template3 } from './Templates';

const PreviewArea = ({ resumeData, selectedTemplate, setTemplate, onBack, onSave }) => {
  
  const handleExport = () => {
    const element = document.getElementById('resume-print-target');
    const opt = {
      margin: 0,
      filename: 'my-resume.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  const TemplateComponent = 
    selectedTemplate === 'classic' ? Template1 :
    selectedTemplate === 'modern' ? Template2 : Template3;

  return (
    <div className="p-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Sidebar Controls */}
      <div className="space-y-6 order-2 lg:order-1">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow h-fit">
            <h3 className="font-bold text-lg mb-4">Select Template</h3>
            <div className="space-y-3">
                {['classic', 'modern', 'minimal'].map(t => (
                  <button 
                  key={t}
                  onClick={() => setTemplate(t)}
                  className={`block w-full text-left p-3 border rounded capitalize transition ${selectedTemplate === t ? 'border-pink-purple-from bg-pink-purple-from/10 dark:bg-pink-purple-from/20' : 'hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                  >
                  {t} Design
                  </button>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <button onClick={onBack} className="px-4 py-2 border rounded hover:bg-gray-100 dark:hover:bg-gray-700"><i className="fa-solid fa-arrow-left"></i> Back to Edit</button>
            <button onClick={onSave} className="btn-gradient text-white px-4 py-2 rounded hover:opacity-95"><i className="fa-solid fa-floppy-disk"></i> Save Resume</button>
            <button onClick={handleExport} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"><i className="fa-solid fa-file-pdf"></i> Export PDF</button>
        </div>
      </div>

      {/* Preview Window */}
      <div className="lg:col-span-2 overflow-auto bg-gray-200 p-4 lg:p-10 rounded flex justify-center order-1 lg:order-2 h-[800px]">
        <div id="resume-print-target" className="scale-[0.6] md:scale-[0.8] origin-top transition-transform duration-200">
            <TemplateComponent data={resumeData} />
        </div>
      </div>
    </div>
  );
};

export default PreviewArea;