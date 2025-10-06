# 📱 Multi-Platform Message Scheduler Application

A comprehensive message scheduling application that allows users to send messages across **Telegram**, **WhatsApp**, and **Viber** platforms with advanced features like template management, bulk messaging, and real-time scheduling.



## 🚀 Features

### Core Features
- **Multi-Platform Messaging**: Send messages simultaneously to Telegram, WhatsApp, and Viber
- **Message Scheduling**: Schedule messages for future delivery with precise timing
- **Template Management**: Create and manage message templates with variable substitution
- **Bulk Messaging**: Upload CSV files for mass message distribution
- **Real-time Dashboard**: Monitor message status and delivery statistics
- **Priority Queue**: Efficient message processing with priority-based scheduling

### Advanced Features
- **Cross-Platform Delivery**: Single message sent to all three platforms automatically
- **Template Variables**: Dynamic content with placeholder substitution
- **CSV Import/Export**: Bulk operations for large-scale messaging
- **Error Handling**: Robust error handling with detailed logging
- **RESTful API**: Complete API for integration with external systems

![Application Screenshots](images/app-screenshots.png)
*[Placeholder for application screenshots - to be added]*

## 🏗️ Architecture

### System Architecture
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Frontend │    │  Spring Boot    │    │   External APIs │
│                 │    │    Backend       │    │                 │
│  - Message Form │◄──►│  - REST API     │◄──►│  - Telegram API │
│  - Templates    │    │  - Scheduling   │    │  - Green API    │
│  - CSV Upload   │    │  - Queue Mgmt   │    │  - Infobip API  │
│  - Dashboard    │    │  - Multi-Platform│   │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Technology Stack

#### Backend
- **Java 21** - Modern Java with latest features
- **Spring Boot 3.1.0** - Enterprise-grade framework
- **Maven** - Dependency management and build tool
- **Jackson** - JSON processing
- **Logback** - Logging framework

#### Frontend
- **React 17** - Modern UI library
- **Axios** - HTTP client for API calls
- **CSS3** - Modern styling
- **HTTP Proxy Middleware** - Development proxy

#### External APIs
- **Telegram Bot API** - Telegram messaging
- **Green API** - WhatsApp Business API
- **Infobip API** - Viber messaging

## 📋 Prerequisites

### System Requirements
- **Java 21** or higher
- **Node.js 16+** and npm
- **Maven 3.6+**
- **Git** for version control

### API Credentials Required
- **Telegram Bot Token** - Create a bot via @BotFather
- **Green API Credentials** - Instance ID and API token
- **Infobip API Token** - For Viber messaging

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
```

### 2. Backend Setup

#### Configure API Credentials
Edit `backend/src/main/resources/application.properties`:

```properties
# Telegram Configuration
telegram.bot.token=YOUR_TELEGRAM_BOT_TOKEN

# Green API Configuration (WhatsApp)
green.api.instance.id=YOUR_INSTANCE_ID
green.api.token=YOUR_GREEN_API_TOKEN

# Viber API Configuration (Infobip)
viber.api.url=https://YOUR_API_ID.api.infobip.com/viber/2/messages
viber.api.token=YOUR_INFOBIP_API_TOKEN
viber.sender.name=YOUR_SENDER_NAME
```

#### Build and Run Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### 3. Frontend Setup

#### Install Dependencies
```bash
cd frontend
npm install
```

#### Start Development Server
```bash
npm start
```

The frontend will start on `http://localhost:3000`

### 4. Production Build
```bash
# Backend
cd backend
mvn clean package
java -jar target/message-scheduler-app-1.0-SNAPSHOT.jar

# Frontend
cd frontend
npm run build
```

## 🔧 API Configuration

### Telegram Bot Setup
1. Message @BotFather on Telegram
2. Create a new bot with `/newbot`
3. Get your bot token
4. Add the token to `application.properties`

### Green API Setup (WhatsApp)
1. Register at [Green API](https://green-api.com/)
2. Create an instance
3. Get your Instance ID and API token
4. Configure in `application.properties`

### Infobip Setup (Viber)
1. Register at [Infobip](https://www.infobip.com/)
2. Create a Viber channel
3. Get your API token and sender name
4. Configure in `application.properties`

![API Configuration](images/api-setup.png)
*[Placeholder for API configuration screenshots - to be added]*

## 📚 API Documentation

### REST Endpoints

#### Message Management
```http
POST /api/messages
Content-Type: application/json

{
  "phoneNumber": "+1234567890",
  "telegramUserId": "123456789",
  "text": "Hello World!",
  "deliveryTime": "2024-01-01T12:00:00"
}
```

#### Template Management
```http
GET /api/messages/templates
GET /api/messages/templates/category/{category}
GET /api/messages/templates/{id}
POST /api/messages/templates/process
POST /api/messages/templates/schedule
```

#### Bulk Operations
```http
POST /api/messages/csv/upload
Content-Type: multipart/form-data

POST /api/messages/csv/schedule
Content-Type: application/json
```

### Request/Response Examples

#### Schedule Message
```json
{
  "phoneNumber": "+1234567890",
  "telegramUserId": "123456789",
  "text": "Scheduled message content",
  "deliveryTime": "2024-01-01T12:00:00"
}
```

#### Template Processing
```json
{
  "templateId": "welcome_template",
  "variables": {
    "name": "John Doe",
    "company": "Acme Corp"
  }
}
```

## 🎯 Usage Guide

### 1. Compose Messages
- Navigate to the "Compose" tab
- Enter recipient details (phone number and/or Telegram user ID)
- Write your message
- Set delivery time
- Click "Schedule Message"

### 2. Use Templates
- Go to "Templates" tab
- Select a template category
- Choose a template
- Fill in variables
- Preview processed message
- Schedule or send immediately

### 3. Bulk Messaging
- Navigate to "CSV Upload" tab
- Prepare CSV file with columns: phoneNumber, telegramUserId, message, scheduledTime
- Upload and process
- Monitor delivery status

### 4. Monitor Dashboard
- View message statistics
- Track delivery status
- Monitor system performance

![Usage Guide](images/usage-guide.png)
*[Placeholder for usage guide screenshots - to be added]*

## ❌ Why We Did Not Use Other APIs

During development, we explored multiple APIs for WhatsApp and Viber before finalizing **Green API** and **Infobip API**. Below are the reasons for rejecting other APIs:

### WhatsApp APIs Tried
- **Wati API**
  - Required official business registration (GST, utility bills, office proof).
  - Message templates needed approval (up to 2 days waiting).
  - Limited flexibility for dynamic messaging.
  - **Decision**: Not suitable for fast prototyping and developer testing.
  
- **Official WhatsApp Business API**
  - Similar restrictions to Wati (strict verification & template approval).
  - High maintenance overhead for small-scale projects.
  - **Decision**: Better suited for enterprise setups, not developers.

- **Green API (Chosen)**
  - Free developer tier for testing.
  - Smooth upgrade path to official WhatsApp Business API at minimal cost.
  - Flexible message formats without heavy restrictions.

### Viber APIs Tried
- **Official Viber REST API**
  - $100/month subscription required for chatbot maintenance.
  - Costly for testing and small-scale use.
  - **Decision**: Too expensive at the early development stage.
  
- **Infobip API (Chosen)**
  - Free tier available for developers.
  - Scalable pricing when moving to production.
  - Well-documented and easier integration.

### Other APIs Explored
- **Twilio API**
  - Powerful and multi-channel but had higher per-message costs.
  - Required credit purchase upfront.
  - **Decision**: Not cost-efficient compared to Green API + Infobip.
  
- **MessageBird**
  - Good dashboard and integrations but limited free trial.
  - Pricing less competitive for long-term usage.
  - **Decision**: Rejected due to higher costs for bulk messaging.

---

## 🔍 Challenges & Solutions

### API Integration Challenges

#### 1. Telegram API Challenges
**Challenge**: Rate limiting and message formatting
**Solution**: Implemented proper error handling and message encoding
```java

String encodedMessage = URLEncoder.encode(message, StandardCharsets.UTF_8);
```

#### 2. WhatsApp (Green API) Challenges
**Challenge**: Phone number formatting and API authentication
**Solution**: Automatic phone number formatting with @c.us suffix
```java

String chatId = recipient;
if (!chatId.contains("@c.us")) {
    chatId = recipient + "@c.us";
}
```

#### 3. Viber (Infobip) Challenges
**Challenge**: Complex payload structure and authentication
**Solution**: Structured payload creation with proper headers
```java
Map<String, Object> destination = new HashMap<>();
destination.put("to", recipient);
```

### Technical Challenges

#### 1. Message Scheduling
**Challenge**: Precise timing and timezone handling
**Solution**: Priority queue with LocalDateTime comparison
```java
private final PriorityBlockingQueue<MessageRequest> messageQueue = 
    new PriorityBlockingQueue<>(11, (MessageRequest a, MessageRequest b) -> 
        a.getDeliveryTime().compareTo(b.getDeliveryTime()));
```

#### 2. Cross-Platform Delivery
**Challenge**: Ensuring messages reach all platforms
**Solution**: Individual error handling per platform
```java

boolean telegramSuccess = false;
boolean whatsappSuccess = false;
boolean viberSuccess = false;
```

#### 3. Error Handling
**Challenge**: Graceful degradation when APIs fail
**Solution**: Comprehensive error logging and partial success reporting
```java
if (successCount == 3) {
    System.out.println("🎉 All messages sent successfully");
} else if (successCount > 0) {
    System.out.println("⚠️ Partial success: " + successCount + "/3 platforms");
}
```

## 📊 Performance & Monitoring

### Queue Management
- **Priority Queue**: Messages processed by delivery time
- **Thread Pool**: Efficient task scheduling
- **Real-time Processing**: 1-second interval checks

### Logging & Debugging
- **Structured Logging**: Detailed message processing logs
- **Error Tracking**: Platform-specific error reporting
- **Performance Metrics**: Delivery success rates

### Scalability Considerations
- **Horizontal Scaling**: Stateless backend design
- **Database Integration**: Ready for persistent storage
- **Load Balancing**: API rate limit management

## 🔒 Security Considerations

### API Security
- **Token Management**: Secure credential storage
- **Input Validation**: Message content sanitization
- **Rate Limiting**: API call throttling

### Data Protection
- **Message Privacy**: No message content logging
- **Credential Security**: Environment variable configuration
- **CORS Configuration**: Restricted cross-origin requests



## 📈 Future Enhancements

### Planned Features
- **Database Integration**: Persistent message storage
- **User Authentication**: Multi-user support
- **Message Analytics**: Detailed delivery reports
- **Webhook Support**: Real-time status updates
- **Mobile App**: Native mobile interface

### API Improvements
- **Rate Limiting**: Intelligent API throttling
- **Retry Logic**: Automatic retry for failed messages
- **Message Templates**: Advanced template engine
- **Scheduling Rules**: Complex scheduling patterns

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### Code Standards
- **Java**: Follow Spring Boot conventions
- **JavaScript**: Use  ES6+ features
- **Documentation**: Update README for new features
- **Testing**: Maintain test coverage

## 🆘 Support

### Common Issues
1. **API Authentication**: Verify all API tokens are correct
2. **Message Delivery**: Check recipient phone numbers and Telegram IDs
3. **Scheduling**: Ensure delivery times are in the future
4. **CSV Format**: Verify CSV column headers match expected format

### Getting Help
- **Documentation**: Check this README for detailed instructions
- **Issues**: Create GitHub issues for bugs or feature requests
- **Discussions**: Use GitHub discussions for questions

---

## 📞 Contact

For questions, suggestions, or support, please contact:
- **Email**: [keshav.chandak@iiitb.ac.in]
- **GitHub**: [https://github.com/Chandak-Keshav/Viber-Notifcation-Mosip]
- **Phone**: 9051061872

---
