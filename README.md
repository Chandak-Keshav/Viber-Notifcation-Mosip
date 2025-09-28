# Message Scheduler Application

This project is a message scheduling application that allows users to send messages to a specified recipient at a designated time using a React frontend and a Spring Boot backend. The application utilizes the Telegram API to deliver messages.

## Project Structure

```
message-scheduler-app
├── backend                # Spring Boot backend application
│   ├── src
│   │   ├── main
│   │   │   ├── java
│   │   │   │   └── com
│   │   │   │       └── example
│   │   │   │           └── scheduler
│   │   │   │               ├── SchedulerApplication.java
│   │   │   │               ├── controller
│   │   │   │               │   └── MessageController.java
│   │   │   │               ├── service
│   │   │   │               │   └── MessageService.java
│   │   │   │               ├── model
│   │   │   │               │   └── MessageRequest.java
│   │   │   │               └── config
│   │   │   │                   └── TelegramConfig.java
│   │   │   └── resources
│   │   │       ├── application.properties
│   │   │       └── logback.xml
│   └── pom.xml            # Maven configuration file
├── frontend               # React frontend application
│   ├── public
│   │   └── index.html     # Main HTML file
│   ├── src
│   │   ├── App.js         # Main App component
│   │   ├── components
│   │   │   ├── MessageForm.js  # Form for inputting messages
│   │   │   └── MessageList.js  # Displays scheduled messages
│   │   ├── services
│   │   │   └── api.js     # API calls to the backend
│   │   └── index.js       # Entry point for the React application
│   ├── package.json       # npm configuration file
└── README.md              # Overall project documentation
```

## Features

- **Message Scheduling**: Users can input a message and specify a delivery time.
- **Priority Queue**: Messages are managed in a priority queue to ensure timely delivery.
- **Telegram Integration**: Messages are sent via the Telegram API to predefined recipients.

## Getting Started

### Prerequisites

- Java 11 or higher
- Node.js and npm
- Maven

### Backend Setup

1. Navigate to the `backend` directory.
2. Run `mvn clean install` to build the project.
3. Configure the `application.properties` file with your settings.
4. Start the Spring Boot application using `mvn spring-boot:run`.

### Frontend Setup

1. Navigate to the `frontend` directory.
2. Run `npm install` to install dependencies.
3. Start the React application using `npm start`.

## Usage

- Access the frontend application at `http://localhost:3000`.
- Use the form to schedule messages, which will be processed by the backend and sent via Telegram.

## License

This project is licensed under the MIT License.