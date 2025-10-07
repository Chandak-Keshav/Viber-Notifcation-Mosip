import React, { useState } from 'react';

const CsvUpload = ({ onCsvUploaded }) => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState('');

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile && selectedFile.type === 'text/csv') {
            setFile(selectedFile);
            setMessage('');
        } else {
            setMessage('Please select a valid CSV file');
        }
    };

    const handleUpload = async () => {
        if (!file) {
            setMessage('Please select a CSV file first');
            return;
        }

        setUploading(true);
        setMessage('');

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch('http://localhost:8080/api/messages/csv/upload', {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                const result = await response.text();
                setMessage(`✅ ${result}`);
                onCsvUploaded && onCsvUploaded();
            } else {
                const error = await response.text();
                setMessage(`❌ Error: ${error}`);
            }
        } catch (error) {
            setMessage(`❌ Error uploading CSV: ${error.message}`);
        } finally {
            setUploading(false);
        }
    };

    const downloadTemplate = () => {
        const csvContent = "phone_number,telegram_user_id,message,scheduled_time,platforms\n" +
            "919876543210,123456789,Hello from CSV!,2024-12-31 10:00:00,telegram,whatsapp,viber\n" +
            "919876543211,987654321,Another message,2024-12-31 11:00:00,telegram,whatsapp,viber";
        
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'message_template.csv';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    };

    return (
        <div className="csv-upload-container">
            <h3>📊 Bulk Message Upload</h3>
            <p>Upload a CSV file to schedule multiple messages at once.</p>
            
            <div className="csv-format-info">
                <h4>📋 CSV Format:</h4>
                <p>Your CSV should have the following columns:</p>
                <ul>
                    <li><strong>phone_number</strong> - Phone number for WhatsApp and Viber</li>
                    <li><strong>telegram_user_id</strong> - Telegram user ID for Telegram</li>
                    <li><strong>message</strong> - The message content</li>
                    <li><strong>scheduled_time</strong> - Format: YYYY-MM-DD HH:MM:SS</li>
                    <li><strong>platforms</strong> - Comma-separated: telegram,whatsapp,viber</li>
                </ul>
            </div>

            <div className="csv-actions">
                <button 
                    className="btn btn-secondary"
                    onClick={downloadTemplate}
                >
                    📥 Download Template
                </button>
            </div>

            <div className="file-upload-section">
                <div className="file-input-wrapper">
                    <input
                        type="file"
                        accept=".csv"
                        onChange={handleFileChange}
                        className="file-input"
                        id="csv-file"
                    />
                    <label htmlFor="csv-file" className="file-input-label">
                        📁 Choose CSV File
                    </label>
                </div>
                
                {file && (
                    <div className="file-info">
                        <span>📄 {file.name}</span>
                        <span className="file-size">({(file.size / 1024).toFixed(1)} KB)</span>
                    </div>
                )}
            </div>

            <div className="upload-actions">
                <button 
                    className="btn btn-primary"
                    onClick={handleUpload}
                    disabled={!file || uploading}
                >
                    {uploading ? (
                        <>
                            <div className="spinner" style={{width: '16px', height: '16px'}}></div>
                            Uploading...
                        </>
                    ) : (
                        <>
                            🚀 Upload & Schedule Messages
                        </>
                    )}
                </button>
            </div>

            {message && (
                <div className={`message-feedback ${message.includes('❌') ? 'error' : 'success'}`}>
                    {message}
                </div>
            )}
        </div>
    );
};

export default CsvUpload;
