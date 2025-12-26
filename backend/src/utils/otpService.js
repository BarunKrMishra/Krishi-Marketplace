// OTP Service - For development, generates random OTP
// In production, integrate with MSG91, Twilio, etc.

const generateOTP = () => {
  // Generate 6-digit OTP
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const sendOTP = async (phoneNumber, retries = 3) => {
  if (!phoneNumber || typeof phoneNumber !== 'string') {
    throw new Error('Invalid phone number provided');
  }

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const otp = generateOTP();
      
      if (!otp || otp.length !== 6) {
        throw new Error('Failed to generate valid OTP');
      }
      
      // In production, send via SMS service
      // For now, we'll just log it (in development)
      if (process.env.NODE_ENV === 'development') {
        console.log(`📱 OTP for ${phoneNumber}: ${otp} (Attempt ${attempt})`);
      }
      
      // TODO: Integrate with MSG91/Twilio
      // try {
      //   await msg91Service.sendOTP(phoneNumber, otp);
      // } catch (smsError) {
      //   if (attempt < retries) {
      //     console.warn(`SMS send failed, retrying... (${attempt}/${retries})`);
      //     await new Promise(resolve => setTimeout(resolve, 1000 * attempt)); // Exponential backoff
      //     continue;
      //   }
      //   throw smsError;
      // }
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 100));
      
      return otp;
    } catch (error) {
      console.error(`❌ OTP generation attempt ${attempt} failed:`, error.message);
      if (attempt === retries) {
        throw new Error(`Failed to send OTP after ${retries} attempts: ${error.message}`);
      }
      // Wait before retry (exponential backoff)
      await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
    }
  }
  
  throw new Error('Failed to send OTP: Maximum retries exceeded');
};

module.exports = {
  generateOTP,
  sendOTP
};

