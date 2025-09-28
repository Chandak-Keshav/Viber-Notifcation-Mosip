import React from 'react';

const Dashboard = ({ messages }) => {
    const totalMessages = messages.length;
    const scheduledMessages = messages.filter(msg => new Date(msg.deliveryTime) > new Date()).length;
    const sentMessages = messages.filter(msg => new Date(msg.deliveryTime) <= new Date()).length;
    const upcomingMessages = messages.filter(msg => {
        const deliveryTime = new Date(msg.deliveryTime);
        const now = new Date();
        const oneHourFromNow = new Date(now.getTime() + 60 * 60 * 1000);
        return deliveryTime > now && deliveryTime <= oneHourFromNow;
    }).length;

    return (
        <div className="dashboard">
            <div className="dashboard-stats">
                <div className="stat-card">
                    <div className="stat-number">{totalMessages}</div>
                    <div className="stat-label">Total Messages</div>
                </div>
                <div className="stat-card">
                    <div className="stat-number">{scheduledMessages}</div>
                    <div className="stat-label">Scheduled</div>
                </div>
                <div className="stat-card">
                    <div className="stat-number">{sentMessages}</div>
                    <div className="stat-label">Sent</div>
                </div>
                <div className="stat-card">
                    <div className="stat-number">{upcomingMessages}</div>
                    <div className="stat-label">Upcoming (1hr)</div>
                </div>
            </div>

            <div className="recent-messages">
                <h3>📋 Recent Messages</h3>
                {messages.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">📭</div>
                        <h4>No messages yet</h4>
                        <p>Start by composing a message or selecting a template to get started!</p>
                    </div>
                ) : (
                    <div className="message-list">
                        {messages.slice(-5).reverse().map((message, index) => (
                            <div key={index} className="message-item">
                                <div className="message-header">
                                    <div className="message-recipient">
                                        📱 {message.chatId}
                                    </div>
                                    <div className="message-time">
                                        {message.deliveryTime && !isNaN(new Date(message.deliveryTime))
                                            ? new Date(message.deliveryTime).toLocaleString()
                                            : "N/A"
                                        }
                                    </div>

                                </div>
                                <div className="message-content">
                                    {message.text?.length > 100 
                                        ? `${message.text.substring(0, 100)}...` 
                                        : message.text || ""
                                    }
                                </div>
                                <div className="message-status">
                                    {new Date(message.deliveryTime) > new Date() ? (
                                        <span className="status-scheduled">⏰ Scheduled</span>
                                    ) : (
                                        <span className="status-sent">✅ Sent</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
