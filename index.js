const functions = require('@google-cloud/functions-framework');
const sgMail = require('@sendgrid/mail');
const mysql = require('mysql');
const dotenv = require('dotenv');
dotenv.config();


sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// Configure the MySQL connection
const connection = mysql.createConnection({
  host: process.env.HOST,
  user: process.env.USERNAME,
  password: process.env.PASSWORD,
  database: process.env.DATABASE,
  port: 3306
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to Cloud SQL:', err);
    return;
  }
  console.log('Connected to Cloud SQL');
});

functions.cloudEvent('helloPubSub', cloudEvent => {
  const eventData = JSON.parse(Buffer.from(cloudEvent.data.message.data, 'base64'));
  const { email, verificationToken } = eventData;

  const msg = {
    to: email,
    from: 'testmail@paracloud.site',
    subject: 'Email Verification',
    html: `<p>Click <a href="https://paracloud.site/v1/user/verify/${verificationToken}">here</a> to verify your email address.</p>`,
    text: `Click the following link to verify your email address: https://paracloud.site/v1/user/verify/${verificationToken}`
  };

  // Send email using SendGrid
  sgMail.send(msg)
    .then(() => {
      console.log(`Email sent to ${email}`);
      
      // Update the field in the database
      const updateQuery = `UPDATE Users SET mailSentAt = CURRENT_TIMESTAMP() WHERE email = ?`;
      connection.query(updateQuery, [email], (error, results, fields) => {
        if (error) {
          console.error('Error updating field in database:', error);
          return;
        }
        console.log(`Field mailSentAt updated for ${email}`);
        console.log('Timestamp when email sent:', results);
      });
    })
    .catch((error) => {
      console.error('Error sending email:', error);
    });
});
