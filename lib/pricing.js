/**
 * Simple pricing engine for cargo insurance premium calculation.
 * @param {object} details - The shipment details.
 * @param {number} details.baseRate - The provider's base percentage rate.
 * @param {number} details.declaredValue - The value of the cargo.
 * @returns {number} The calculated premium.
 */
export function computePremium({ baseRate, declaredValue, ...details }) {
  // Base premium calculation
  const basePremium = declaredValue * (baseRate / 100);
  
  // Risk factor can be expanded based on other details
  // For now, we'll use a simple multiplier
  const riskFactor = 1.1; // Example: 10% risk adjustment
  
  const finalPremium = basePremium * riskFactor;
  
  // Return premium rounded to 2 decimal places
  return Math.round(finalPremium * 100) / 100;
}