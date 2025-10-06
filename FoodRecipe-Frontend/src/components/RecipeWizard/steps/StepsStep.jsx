import React, { useContext } from 'react';
import { ThemeContext } from '../../../ThemeContext';

const StepsStep = ({ steps, onChange, errors }) => {
  const { theme } = useContext(ThemeContext);
  
  // Add a new empty step
  const handleAddStep = () => {
    onChange([...steps, '']);
  };
  
  // Remove a step at specific index
  const handleRemoveStep = (index) => {
    const newSteps = [...steps];
    newSteps.splice(index, 1);
    onChange(newSteps);
  };
  
  // Update a specific step
  const handleStepChange = (index, value) => {
    const newSteps = [...steps];
    newSteps[index] = value;
    onChange(newSteps);
  };
  
  // Move a step up in the order
  const handleMoveUp = (index) => {
    if (index === 0) return;
    const newSteps = [...steps];
    [newSteps[index - 1], newSteps[index]] = [newSteps[index], newSteps[index - 1]];
    onChange(newSteps);
  };
  
  // Move a step down in the order
  const handleMoveDown = (index) => {
    if (index === steps.length - 1) return;
    const newSteps = [...steps];
    [newSteps[index], newSteps[index + 1]] = [newSteps[index + 1], newSteps[index]];
    onChange(newSteps);
  };
  
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-text">Cooking Procedure</h2>
      <p className="text-secondary">Break down your recipe into clear, numbered steps.</p>
      
      {errors.steps && (
        <p className="text-sm text-red-500 mt-1">{errors.steps}</p>
      )}
      
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={index} className="p-4 border border-border rounded-lg bg-card">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-medium text-text">Step #{index + 1}</h3>
              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={() => handleMoveUp(index)}
                  disabled={index === 0}
                  className={`${
                    index === 0 ? 'text-gray-400 cursor-not-allowed' : 'text-secondary hover:text-text'
                  } transition-colors`}
                  title="Move Up"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => handleMoveDown(index)}
                  disabled={index === steps.length - 1}
                  className={`${
                    index === steps.length - 1 ? 'text-gray-400 cursor-not-allowed' : 'text-secondary hover:text-text'
                  } transition-colors`}
                  title="Move Down"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
                {steps.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveStep(index)}
                    className="text-red-500 hover:text-red-700 transition-colors"
                    title="Remove Step"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
            
            <div>
              <textarea
                value={step}
                onChange={(e) => handleStepChange(index, e.target.value)}
                placeholder={`Describe step ${index + 1} in detail. For example: "Heat olive oil in a large pan over medium heat."`}
                rows={3}
                className={`w-full px-3 py-2 rounded-lg border ${
                  errors.stepItems?.[index] ? 'border-red-500' : 'border-border'
                } bg-card text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none`}
              />
              {errors.stepItems?.[index] && (
                <p className="text-sm text-red-500 mt-1">{errors.stepItems[index]}</p>
              )}
            </div>
          </div>
        ))}
        
        <button
          type="button"
          onClick={handleAddStep}
          className="w-full py-2 border-2 border-dashed border-border rounded-lg text-secondary hover:bg-background transition-colors flex items-center justify-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Add Another Step
        </button>
      </div>
      
      <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 mt-6">
        <h3 className="text-lg font-medium text-text">Tips:</h3>
        <ul className="list-disc list-inside text-secondary space-y-1 mt-2">
          <li>Be clear and specific with each step</li>
          <li>Include cooking temperatures and times</li>
          <li>Mention visual cues (e.g., "until golden brown")</li>
          <li>Use the reordering buttons to arrange steps in the correct sequence</li>
        </ul>
      </div>
    </div>
  );
};

export default StepsStep;