const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
//const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

//Route
app.post("/api/timesheet", async (req, res) => {

    // if (!name || !email || !message) {
    //     return res.status(400).json({ error: "All field are required" });
    // }
    try {

        const { title, firstName, middleName, lastName, phone, email, studentId, date, timeIn, timeOut } = req.body;

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        const mailOption = {
            from: process.env.EMAIL_USER,
            to: process.env.ADMIN_EMAIL,
            subject: 'New TimeSheet Submission',
            html: `
            <h3>New Timesheet Submitted:</h3>
            <p><b>Name:</b>${title} ${firstName} ${middleName} ${lastName}</p>
            <p><b>phone:</b> ${phone}</p>
            <p><b>email:</b> ${email}</p>
            <p><b>Student Id:</b> ${studentId}</p>
            <p><b>Date:</b> ${date}</p>
            <p><b>Time In:</b> ${timeIn}</p>
            <p><b>Time Out:</b> ${timeOut}</p>
            `,
        };

        await transporter.sendMail(mailOption);
        res.status(200).json({ success: "Email sent Successfully" });
    }
    catch (err) {
        console.error('Email errro:', err);
        res.status(500).json({ error: 'Failed to send email' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));