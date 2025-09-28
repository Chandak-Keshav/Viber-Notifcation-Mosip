import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import TemplateSelector from './components/TemplateSelector';
import MessageForm from './components/MessageForm';
import MessageList from './components/MessageList';
import Dashboard from './components/Dashboard';
import CsvUpload from './components/CsvUpload';

const App = () => {
    const [messages, setMessages] = useState([]);
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const [templateVariables, setTemplateVariables] = useState({});
    const [processedMessage, setProcessedMessage] = useState('');
    const [activeTab, setActiveTab] = useState('compose');

    const handleNewMessage = (message) => {
        setMessages((prevMessages) => [...prevMessages, message]);
    };

    const handleTemplateSelect = (template) => {
        setSelectedTemplate(template);
        setTemplateVariables({});
        setProcessedMessage('');
    };

    const handleVariableChange = (variable, value) => {
        setTemplateVariables(prev => ({
            ...prev,
            [variable]: value
        }));
    };

    const handleProcessTemplate = async () => {
        if (!selectedTemplate) return;
        
        try {
            const response = await fetch('http://localhost:8080/api/messages/templates/process', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    templateId: selectedTemplate.id,
                    variables: templateVariables
                })
            });
            
            if (response.ok) {
                const processed = await response.text();
                setProcessedMessage(processed);
            } else {
                const error = await response.text();
                alert('Error processing template: ' + error);
            }
        } catch (error) {
            console.error('Error processing template:', error);
            alert('Error processing template');
        }
    };

    return (
        <div className="app">
            <Header />
            <div className="main-container">
                <div className="sidebar">
                    <nav className="nav-tabs">
                        <button 
                            className={`nav-tab ${activeTab === 'compose' ? 'active' : ''}`}
                            onClick={() => setActiveTab('compose')}
                        >
                            📝 Compose
                        </button>
                        <button 
                            className={`nav-tab ${activeTab === 'templates' ? 'active' : ''}`}
                            onClick={() => setActiveTab('templates')}
                        >
                            📋 Templates
                        </button>
                        <button 
                            className={`nav-tab ${activeTab === 'csv' ? 'active' : ''}`}
                            onClick={() => setActiveTab('csv')}
                        >
                            📊 CSV Upload
                        </button>
                        <button 
                            className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
                            onClick={() => setActiveTab('dashboard')}
                        >
                            📈 Dashboard
                        </button>
                    </nav>
                </div>
                
                <div className="content">
                    {activeTab === 'compose' && (
                        <div className="compose-section">
                            <h2>Compose Message</h2>
                            <MessageForm 
                                onMessageScheduled={handleNewMessage}
                                selectedTemplate={selectedTemplate}
                                processedMessage={processedMessage}
                                setProcessedMessage={setProcessedMessage}
                            />
                        </div>
                    )}
                    
                    {activeTab === 'templates' && (
                        <div className="templates-section">
                            <h2>Message Templates</h2>
                            <TemplateSelector 
                                onTemplateSelect={handleTemplateSelect}
                                selectedTemplate={selectedTemplate}
                                templateVariables={templateVariables}
                                onVariableChange={handleVariableChange}
                                onProcessTemplate={handleProcessTemplate}
                                processedMessage={processedMessage}
                            />
                        </div>
                    )}
                    
                    {activeTab === 'csv' && (
                        <div className="csv-section">
                            <h2>Bulk Message Upload</h2>
                            <CsvUpload onCsvUploaded={() => {
                                // Refresh messages or show success
                                console.log('CSV uploaded successfully');
                            }} />
                        </div>
                    )}
                    
                    {activeTab === 'dashboard' && (
                        <Dashboard messages={messages} />
                    )}
                </div>
            </div>
        </div>
    );
};

export default App;