# Message Scheduler App - Frontend

This project is a React application that serves as the frontend for the Message Scheduler App. It allows users to schedule messages to be sent via Telegram at a specified time.

## Features

- User-friendly form to input message text and delivery time.
- Displays a list of scheduled messages.
- Real-time updates of the message list as new messages are scheduled.

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   ```

2. Navigate to the frontend directory:

   ```
   cd message-scheduler-app/frontend
   ```

3. Install the dependencies:

   ```
   npm install
   ```

### Running the Application

To start the development server, run:

```
npm start
```

The application will be available at `http://localhost:3000`.

### Usage

1. Fill in the message text and the desired delivery time in the form.
2. Submit the form to schedule the message.
3. View the list of scheduled messages, which will update in real-time.

### API Integration

The frontend communicates with the backend Spring Boot application to send message requests and retrieve scheduled messages. Ensure that the backend is running and accessible.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.