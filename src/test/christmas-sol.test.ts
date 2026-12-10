import { describe, expect, it } from 'vitest';
import { CHRISTMAS_SOL } from '../lib/christmasSol';

describe('Christmas SOL offer details', () => {
  it('uses the requested 24–26 December 2026 dates', () => {
    expect(CHRISTMAS_SOL.dates).toBe('24–26 December 2026');
  });

  it('uses the requested THB 3,500++ per-person price', () => {
    expect(CHRISTMAS_SOL.price).toBe('THB 3,500++ per person');
  });

  it('links reservations to the Christmas SOL SevenRooms experience', () => {
    expect(CHRISTMAS_SOL.bookingUrl).toBe('https://www.sevenrooms.com/experiences/solgroupfoodandbeveragecoltd/christmas-soul-the-festive-menu-5057061453021184');
  });

  it('uses the requested THB 270++ per-cocktail price', () => {
    expect(CHRISTMAS_SOL.cocktailPrice).toBe('THB 270++ per cocktail');
  });

  it('makes the festive cocktails available throughout December', () => {
    expect(CHRISTMAS_SOL.cocktailAvailability).toBe('Available all December');
  });
});