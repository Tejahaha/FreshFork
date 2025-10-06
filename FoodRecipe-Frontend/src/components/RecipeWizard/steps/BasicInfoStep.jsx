import React, { useContext } from 'react';
import { ThemeContext } from '../../../ThemeContext';

const BasicInfoStep = ({ formData, onChange, errors }) => {
  const { theme } = useContext(ThemeContext);
  
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-text">Basic Recipe Information</h2>
      <p className="text-secondary">Start by providing the basic details of your recipe.</p>
      
      <div className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-text mb-1">
            Recipe Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="title"
            value={formData.title}
            onChange={(e) => onChange('title', e.target.value)}
            placeholder="Spaghetti Aglio e Olio – a quick, garlicky pasta recipe"
            className={`w-full px-4 py-2 rounded-lg border ${
              errors.title ? 'border-red-500' : 'border-border'
            } bg-card text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent`}
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-500">{errors.title}</p>
          )}
        </div>
        
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-text mb-1">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="description"
            value={formData.description}
            onChange={(e) => onChange('description', e.target.value)}
            placeholder="A brief description of your recipe. What makes it special? What's the origin? Any tips?"
            rows={4}
            className={`w-full px-4 py-2 rounded-lg border ${
              errors.description ? 'border-red-500' : 'border-border'
            } bg-card text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none`}
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-500">{errors.description}</p>
          )}
        </div>
      </div>
      
      <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 mt-6">
        <h3 className="text-lg font-medium text-text">Tips:</h3>
        <ul className="list-disc list-inside text-secondary space-y-1 mt-2">
          <li>Be descriptive but concise with your title</li>
          <li>Include key ingredients or cooking methods in the title</li>
          <li>In the description, mention flavor profile, texture, or serving suggestions</li>
        </ul>
      </div>
    </div>
  );
};

export default BasicInfoStep;