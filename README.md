# Serverless Email Verification Service

A Google Cloud Function that handles email verification for user registration, triggered by Pub/Sub messages.

## Features

- Processes user verification requests via Google Cloud Pub/Sub
- Sends verification emails using SendGrid
- Updates MySQL database with email sent timestamps
- Serverless architecture for scalable email processing

## Prerequisites

- Google Cloud Platform account with Cloud Functions enabled
- SendGrid account and API key
- MySQL database (Cloud SQL or external)
- Node.js environment

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with the following variables:
```env
SENDGRID_API_KEY=your_sendgrid_api_key
HOST=your_mysql_host
USERNAME=your_mysql_username
PASSWORD=your_mysql_password
DATABASE=your_database_name
```

## Configuration

### Database Schema
Ensure your MySQL database has a `Users` table with at least:
- `email` (VARCHAR)
- `mailSentAt` (TIMESTAMP)

### Pub/Sub Message Format
The function expects messages with the following JSON structure:
```json
{
  "email": "user@example.com",
  "verificationToken": "unique_verification_token"
}
```

## Deployment

Deploy to Google Cloud Functions:
```bash
gcloud functions deploy helloPubSub \
  --runtime nodejs18 \
  --trigger-topic your-topic-name \
  --entry-point helloPubSub
```

## How It Works

1. Function receives a Pub/Sub message containing email and verification token
2. Sends verification email via SendGrid with a verification link
3. Updates the database with the timestamp when email was sent
4. Verification link points to: `https://paracloud.site/v1/user/verify/{token}`

## Dependencies

- `@google-cloud/functions-framework` - Google Cloud Functions framework
- `@sendgrid/mail` - SendGrid email service
- `mysql` - MySQL database connector
- `dotenv` - Environment variable management

## License

Apache License 2.0
