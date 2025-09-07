import { describe, it, expect } from 'vitest';
import { computePremium } from '../lib/pricing';

describe('Pricing Engine', () => {
  it('should calculate the premium correctly', () => {
    const details = {
      baseRate: 1.5, // 1.5%
      declaredValue: 50000,
    };

    const premium = computePremium(details);
    
    // Expected: (50000 * 0.015) * 1.1 = 825
    expect(premium).toBe(825);
  });

  it('should handle zero declared value', () => {
    const details = {
      baseRate: 2.0,
      declaredValue: 0,
    };
    
    expect(computePremium(details)).toBe(0);
  });
});