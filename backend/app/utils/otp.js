const crypto = require("crypto");
const redis = require("../config/redis");

const generateOTP = () => {
  return crypto.randomInt(100000, 1000000).toString();
};

const saveOTP = async (email, otp) => {
  const hashedOTP = crypto
    .createHash("sha256")
    .update(String(otp))
    .digest("hex");

  await redis.set(
    `email:otp:${email.toLowerCase().trim()}`,
    hashedOTP,
    { ex: 120 }
  );
};

module.exports = {
  generateOTP,
  saveOTP,
};