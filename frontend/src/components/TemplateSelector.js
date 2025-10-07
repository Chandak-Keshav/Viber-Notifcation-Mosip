import React, { useState, useEffect } from 'react';

const TemplateSelector = ({ 
    onTemplateSelect, 
    selectedTemplate, 
    templateVariables, 
    onVariableChange, 
    onProcessTemplate, 
    processedMessage 
}) => {
    const [templates, setTemplates] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTemplates();
    }, []);

    const fetchTemplates = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/messages/templates');
            if (response.ok) {
                const data = await response.json();
                setTemplates(data);
            }
        } catch (error) {
            console.error('Error fetching templates:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/messages/templates/categories');
            if (response.ok) {
                const data = await response.json();
                setCategories(data);
            }
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const filteredTemplates = selectedCategory === 'all' 
        ? templates 
        : templates.filter(template => template.category === selectedCategory);

    const handleTemplateClick = (template) => {
        onTemplateSelect(template);
    };

    const handleProcessClick = () => {
        onProcessTemplate();
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="template-selector">
            {/* Category Filter */}
            <div className="category-filter">
                <h3>📂 Categories</h3>
                <div className="category-buttons">
                    <button 
                        className={`category-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                        onClick={() => setSelectedCategory('all')}
                    >
                        All Templates
                    </button>
                    {categories.map(category => (
                        <button 
                            key={category}
                            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(category)}
                        >
                            {category.charAt(0).toUpperCase() + category.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {/* Template Grid */}
            <div className="template-grid">
                {filteredTemplates.map(template => (
                    <div 
                        key={template.id}
                        className={`template-card ${selectedTemplate?.id === template.id ? 'selected' : ''}`}
                        onClick={() => handleTemplateClick(template)}
                    >
                        <div className="template-header">
                            <div>
                                <div className="template-name">{template.name}</div>
                                <div className="template-category">{template.category}</div>
                            </div>
                        </div>
                        <div className="template-description">{template.description}</div>
                        <div className="template-preview">{template.content}</div>
                    </div>
                ))}
            </div>

            {/* Variable Inputs */}
            {selectedTemplate && (
                <div className="variables-section">
                    <h3>🔧 Fill in the Variables</h3>
                    <p>Complete the template by filling in the required variables:</p>
                    
                    {selectedTemplate.variables.map(variable => (
                        <div key={variable} className="variable-input">
                            <label htmlFor={variable}>
                                {variable.charAt(0).toUpperCase() + variable.slice(1).replace(/_/g, ' ')}
                            </label>
                            <input
                                type="text"
                                id={variable}
                                value={templateVariables[variable] || ''}
                                onChange={(e) => onVariableChange(variable, e.target.value)}
                                placeholder={`Enter ${variable.replace(/_/g, ' ')}`}
                            />
                        </div>
                    ))}
                    
                    <button 
                        className="btn btn-primary"
                        onClick={handleProcessClick}
                        disabled={!selectedTemplate.variables.every(variable => templateVariables[variable])}
                    >
                        ✨ Process Template
                    </button>
                </div>
            )}

            {/* Message Preview */}
            {processedMessage && (
                <div className="message-preview">
                    <h4>📝 Preview Message</h4>
                    <div className="preview-content">{processedMessage}</div>
                </div>
            )}
        </div>
    );
};

export default TemplateSelector;
