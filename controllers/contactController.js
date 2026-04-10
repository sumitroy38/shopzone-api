const nodemailer = require('nodemailer');

exports.sendMessage = (req, res) => {
  const { name, email, message } = req.body;
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });
  transporter.sendMail({
    from: email,
    to: process.env.EMAIL_USER,
    subject: `Contact from ${name}`,
    text: message,
  }, (err) => {
    if (err) return res.status(500).json({ message: 'Failed to send' });
    res.json({ message: 'Message sent!' });
  });
};