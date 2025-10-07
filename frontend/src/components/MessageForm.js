import React, { useState } from 'react';
import api from '../services/api';

const MessageForm = ({ onMessageScheduled, selectedTemplate, processedMessage, setProcessedMessage }) => {
    const [text, setText] = useState('');
    const [deliveryTime, setDeliveryTime] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [telegramUserId, setTelegramUserId] = useState('');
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

        if (!phoneNumber.trim() && !telegramUserId.trim()) {
            setMessage('❌ Error: Please enter at least a phone number or Telegram user ID.');
            setLoading(false);
            return;
        }

        try {
            const messageData = {
                phoneNumber: phoneNumber,
                telegramUserId: telegramUserId,
                text: messageText,
                deliveryTime: scheduledTime.toISOString()
            };

            const response = await api.scheduleMessage(messageData);
            onMessageScheduled(response.data);
            
            // Reset form
            setText('');
            setDeliveryTime('');
            setPhoneNumber('');
            setTelegramUserId('');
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
                    <label htmlFor="phoneNumber">📱 Phone Number (WhatsApp & Viber)</label>
                    <input
                        type="text"
                        id="phoneNumber"
                        className="form-control"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="Enter phone number (e.g., 919876543210)"
                    />
                    <small className="form-help">
                        Used for WhatsApp and Viber messaging
                    </small>
                </div>

                <div className="form-group">
                    <label htmlFor="telegramUserId">📱 Telegram User ID</label>
                    <input
                        type="text"
                        id="telegramUserId"
                        className="form-control"
                        value={telegramUserId}
                        onChange={(e) => setTelegramUserId(e.target.value)}
                        placeholder="Enter Telegram user ID (e.g., 123456789)"
                    />
                    <small className="form-help">
                        Used for Telegram messaging (get this from @userinfobot). 
                    </small>
                    <small className="form-help">
                        Also send "Hi" to this bot to get your user id:{" "}
                        <a
                          href="https://t.me/mosip_bot"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          https://t.me/mosip_bot
                        </a>
                    </small>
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