const transporter = require("../config/emailConfig");

const sendMail = async (to, subject, html) => {

    try {

        const mailOptions = {
            from: process.env.EMAIL_FROM,
            to,
            subject,
            html
        };

        const info = await transporter.sendMail(mailOptions);

        console.log("Email Sent Successfully");
        console.log(info.messageId);

        return info;

    } catch (error) {

        console.log(error);

        throw new Error("Unable to send email");

    }

};

module.exports = sendMail;