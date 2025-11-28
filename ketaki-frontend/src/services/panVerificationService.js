// panVerificationService.js
import panDatabase from '../data/panDatabase.json';

/**
 * Simulates PAN verification using local JSON database
 * In production, this would call the actual government API
 */
export const verifyPAN = async (panNumber, dateOfBirth) => {
  return new Promise((resolve, reject) => {
    // Simulate API delay
    setTimeout(() => {
      const panData = panDatabase[panNumber.toUpperCase()];
      
      if (!panData) {
        reject({
          success: false,
          message: 'PAN not found in our records. Please check and try again.'
        });
        return;
      }
      
      // Verify DOB matches
      if (panData.dateOfBirth !== dateOfBirth) {
        reject({
          success: false,
          message: 'Date of birth does not match PAN records.'
        });
        return;
      }
      
      // Success - return user data
      resolve({
        success: true,
        message: 'PAN verified successfully',
        data: panData
      });
    }, 1500); // 1.5 second delay to simulate API call
  });
};

/**
 * Get all available test PANs (for development/demo purposes)
 */
export const getTestPANs = () => {
  return Object.keys(panDatabase);
};

/**
 * Validate PAN format
 */
export const validatePANFormat = (pan) => {
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  return panRegex.test(pan);
};