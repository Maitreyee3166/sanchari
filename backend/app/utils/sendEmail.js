const transporter = require("../config/emailconfig");
const OtpModel = require("../models/otp");

const sendEmail = async (req, user) => {
  // Generate a random 4-digit number
  const otp = Math.floor(1000 + Math.random() * 9000);

  // Save OTP in Database
  const gg = await new OtpModel({ userId: user._id, otp: otp }).save();
  //console.log('otp',gg);

  //  OTP Verification Link
  //const otpVerificationLink = `${process.env.FRONTEND_HOST}/account/verify-email`;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: user.email,
    subject: "OTP - Verify your account",
    text: "",
    html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Email Verification - Sanchari</title>
</head>

<body style="
  margin: 0;
  padding: 0;
  background-color: #f4f7f9;
  font-family: Arial, Helvetica, sans-serif;
  color: #263238;
">

  <table width="100%" cellpadding="0" cellspacing="0"
    style="background-color: #f4f7f9; padding: 40px 15px;">
    <tr>
      <td align="center">

        <table width="100%" cellpadding="0" cellspacing="0"
          style="
            max-width: 550px;
            background-color: #ffffff;
            border-radius: 12px;
            overflow: hidden;
            border: 1px solid #e5e7eb;
          ">

          <!-- Header -->
          <tr>
            <td align="center"
              style="
                background-color: #087f8c;
                padding: 30px 20px;
              ">
              <h1 style="
                margin: 0;
                color: #ffffff;
                font-size: 30px;
                font-weight: 700;
                letter-spacing: 1px;
              ">
                SANCHARI
              </h1>

              <p style="
                margin: 8px 0 0;
                color: #d9f3f4;
                font-size: 13px;
              ">
                Connecting journeys, creating connections.
              </p>
            </td>
          </tr>

         
          <tr>
            <td style="padding: 35px 30px 20px;">

              <h2 style="
                margin: 0 0 20px;
                font-size: 23px;
                color: #172b3a;
              ">
                Verify Your Email Address
              </h2>

              <p style="
                font-size: 15px;
                line-height: 1.7;
                margin: 0 0 15px;
              ">
                Dear, <strong>${user.name}</strong>,
              </p>

              <p style="
                font-size: 15px;
                line-height: 1.7;
                color: #52616b;
                margin: 0 0 20px;
              ">
                Thank you for registering with <strong>Sanchari</strong>!
                We're excited to have you on board.
              </p>

              <p style="
                font-size: 15px;
                line-height: 1.7;
                color: #52616b;
                margin: 0 0 25px;
              ">
                To complete your registration and activate your
                account, please verify your email address using
                the One-Time Password (OTP) below.
              </p>

             
              <table width="100%" cellpadding="0" cellspacing="0"
                style="
                  background-color: #effafa;
                  border: 1px dashed #087f8c;
                  border-radius: 10px;
                  margin: 20px 0;
                ">
                <tr>
                  <td align="center" style="padding: 25px 15px;">

                    <p style="
                      margin: 0 0 12px;
                      color: #52616b;
                      font-size: 14px;
                      font-weight: 600;
                    ">
                      YOUR VERIFICATION CODE
                    </p>

                    <h1 style="
                      margin: 0;
                      color: #087f8c;
                      font-size: 36px;
                      letter-spacing: 12px;
                    ">
                      OTP: ${otp}
                    </h1>

                    <p style="
                      margin: 15px 0 0;
                      font-size: 13px;
                      color: #64748b;
                    ">
                      Valid for 15 minutes
                    </p>

                  </td>
                </tr>
              </table>

              <p style="
                font-size: 14px;
                line-height: 1.7;
                color: #52616b;
                margin: 25px 0 15px;
              ">
                For security reasons, please do not share this
                OTP with anyone.
              </p>

              <p style="
                font-size: 14px;
                line-height: 1.7;
                color: #52616b;
                margin: 0 0 25px;
              ">
                If you did not initiate this registration,
                please disregard this email. No further action
                is required.
              </p>

              <p style="
                font-size: 15px;
                line-height: 1.7;
                color: #52616b;
                margin: 0;
              ">
                Thank you for choosing Sanchari!
              </p>

              <p style="
                font-size: 14px;
                line-height: 1.7;
                margin: 20px 0 0;
                color: #263238;
              ">
                Best regards,<br />
                <strong style="color: #087f8c;">
                  Sanchari Team
                </strong>
              </p>

            </td>
          </tr>

          <tr>
            <td align="center"
              style="
                background-color: #f8fafc;
                padding: 22px 20px;
                border-top: 1px solid #e5e7eb;
              ">

              <p style="
                margin: 0 0 8px;
                font-size: 12px;
                color: #64748b;
              ">
                © 2026 Sanchari. All rights reserved.
              </p>

              <p style="
                margin: 0;
                font-size: 12px;
                color: #94a3b8;
              ">
                This is an automated email. Please do not reply.
              </p>

            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>`,
  });

  return otp;
};

module.exports = sendEmail;
