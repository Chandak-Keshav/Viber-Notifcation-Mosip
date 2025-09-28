import React, { useState } from 'react';
import { sendMessage } from '../services/api';

const SendMessageForm = () => {
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await sendMessage(message);
            setStatus('Message sent successfully!');
        } catch (error) {
            setStatus('Failed to send message.');
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="message">Message:</label>
                <input
                    type="text"
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                />
                <button type="submit">Send Message</button>
            </form>
            {status && <p>{status}</p>}
        </div>
    );
};

export default SendMessageForm;