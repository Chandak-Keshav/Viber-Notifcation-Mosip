import React, { useState } from 'react';
import api from '../services/api';

const MessageForm = ({ onMessageScheduled, selectedTemplate, processedMessage, setProcessedMessage }) => {
    const [text, setText] = useState('');
    const [deliveryTime, setDeliveryTime] = useState('');
    const [recipient, setRecipient] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    // Use processed message from template if available
    const messageText = processedMessage || text;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const currentTime = new Date();
        const scheduledTime = new Date(deliveryTime);

        if (scheduledTime < currentTime) {
            setMessage('❌ Error: Delivery time must be in the future.');
            setLoading(false);
            return;
        }

        if (!recipient.trim()) {
            setMessage('❌ Error: Please enter a recipient.');
            setLoading(false);
            return;
        }

        try {
            const messageData = {
                chatId: recipient,
                text: messageText,
                deliveryTime: scheduledTime.toISOString()
            };

            const response = await api.scheduleMessage(messageData);
            onMessageScheduled(response.data);
            
            // Reset form
            setText('');
            setDeliveryTime('');
            setRecipient('');
            setProcessedMessage('');
            setMessage('✅ Message scheduled successfully!');
        } catch (error) {
            setMessage('❌ Error scheduling message. Please try again.');
            console.error('Error scheduling message:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleTextChange = (e) => {
        setText(e.target.value);
        if (processedMessage) {
            setProcessedMessage('');
        }
    };

    return (
        <div className="form-container">
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="recipient">📱 Recipient (Phone Number)</label>
                    <input
                        type="text"
                        id="recipient"
                        className="form-control"
                        value={recipient}
                        onChange={(e) => setRecipient(e.target.value)}
                        placeholder="Enter phone number (e.g., 919876543210)"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="message">💬 Message</label>
                    {selectedTemplate && processedMessage ? (
                        <div className="template-message-info">
                            <div className="template-info">
                                <strong>📋 Using Template:</strong> {selectedTemplate.name}
                            </div>
                            <textarea
                                id="message"
                                className="form-control"
                                value={messageText}
                                onChange={handleTextChange}
                                placeholder="Your message content..."
                                required
                                rows="4"
                            />
                        </div>
                    ) : (
                        <textarea
                            id="message"
                            className="form-control"
                            value={messageText}
                            onChange={handleTextChange}
                            placeholder="Type your message here..."
                            required
                            rows="4"
                        />
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="deliveryTime">⏰ Schedule Delivery</label>
                    <input
                        type="datetime-local"
                        id="deliveryTime"
                        className="form-control"
                        value={deliveryTime}
                        onChange={(e) => setDeliveryTime(e.target.value)}
                        required
                    />
                </div>

                <div className="form-actions">
                    <button 
                        type="submit" 
                        className="btn btn-primary"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <div className="spinner" style={{width: '16px', height: '16px'}}></div>
                                Scheduling...
                            </>
                        ) : (
                            <>
                                📅 Schedule Message
                            </>
                        )}
                    </button>
                    
                    {selectedTemplate && (
                        <button 
                            type="button" 
                            className="btn btn-secondary"
                            onClick={() => {
                                setProcessedMessage('');
                                setText('');
                            }}
                        >
                            🔄 Clear Template
                        </button>
                    )}
                </div>

                {message && (
                    <div className={`message-feedback ${message.includes('❌') ? 'error' : 'success'}`}>
                        {message}
                    </div>
                )}
            </form>
        </div>
    );
};

export default MessageForm;