import React from 'react';

const MessageList = ({ messages }) => {
    return (
        <div>
            <h2>Scheduled Messages</h2>
            <ul>
                {messages.map((message, index) => (
                    <li key={index}>
                        <strong>Message:</strong> {message.text} <br />
                        <strong>Delivery Time:</strong> {new Date(message.deliveryTime).toLocaleString()}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default MessageList;