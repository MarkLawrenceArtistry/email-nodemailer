const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(bodyParser.json());
app.use(express.static('public')); // Serve your HTML/CSS/JS from a 'public' folder

// Configure the email transporter
const transporter = nodemailer.createTransport({
    service: 'gmail', // Use your email service provider (e.g., 'gmail', 'Outlook365')
    auth: {
        user: ' ', // Your email address
        pass: ' '   // Your email password or app-specific password
    }
});

// Define the API endpoint to send the email
app.post('/send-email', (req, res) => {
    const { recipient, subject, message } = req.body;

    const mailOptions = {
        from: 'your_email@gmail.com',
        to: recipient,
        subject: subject,
        text: message
        // You can also use 'html: "<p>HTML message</p>"' for rich text
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error(error);
            res.status(500).send('Error sending email.');
        } else {
            console.log('Email sent: ' + info.response);
            res.status(200).send('Email sent successfully!');
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
