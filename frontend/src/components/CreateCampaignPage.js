import React, { useState, useRef } from 'react';
import QuickStartTemplates from './QuickStartTemplates';
import CampaignForm from './CampaignForm';

const CreateCampaignPage = () => {
  const [formTemplate, setFormTemplate] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const formRef = useRef(null);
  const handleTemplateClick = (template) => {
    setFormTemplate(template);
    setShowForm(true);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setTimeout(() => {
        if (formRef.current) {
          formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 200);
    }, 1200);
  };
  const handleFormCreated = () => {
    setShowForm(false);
    setFormTemplate(null);
  };
  return (
    <div className="w-full max-w-6xl mx-auto pt-0">
  <h2 className="text-3xl font-extrabold text-gray-900 mb-12 text-left tracking-tight drop-shadow-lg mt-0">Create New Campaign</h2>
      <QuickStartTemplates onTemplateClick={handleTemplateClick} cardClassName="bg-gradient-to-br from-white via-blue-50 to-blue-200 border-2 border-blue-200 rounded-3xl shadow-2xl hover:shadow-3xl scale-100 hover:scale-105 transition-all" />
      {showSuccess && (
        <div className="w-full flex justify-center mb-4">
          <div className="px-6 py-3 rounded-xl bg-green-100 text-green-800 font-semibold shadow text-lg animate-fadeIn">You are going to create a new campaign!</div>
        </div>
      )}
      {showForm && (
        <div className="mt-4 mb-8" ref={formRef}>
          <CampaignForm onCreated={handleFormCreated} template={formTemplate} />
        </div>
      )}
    </div>
  );
};

export default CreateCampaignPage;
