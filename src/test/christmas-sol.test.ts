import { describe, expect, it } from 'vitest';
import { CHRISTMAS_SOL } from '../lib/christmasSol';

describe('Christmas SOL offer details', () => {
  it('uses the requested 24–26 December 2026 dates', () => {
    expect(CHRISTMAS_SOL.dates).toBe('24–26 December 2026');
  });

  it('uses the requested THB 2,400++ per-set price', () => {
    expect(CHRISTMAS_SOL.price).toBe('THB 2,400++ per person');
  });

  it('links reservations to the Christmas SOL SevenRooms experience', () => {
    expect(CHRISTMAS_SOL.bookingUrl).toBe('https://www.sevenrooms.com/explore/solgroupfoodandbeveragecoltd/reservations/create/search?date=2026-12-25&party_size=2&start_time=ALL&utm_campaign=&utm_medium=organicsocial&utm_source=Google%20Business');
  });

  it('uses the requested THB 270++ per-cocktail price', () => {
    expect(CHRISTMAS_SOL.cocktailPrice).toBe('THB 270++ per cocktail');
  });

  it('makes the festive cocktails available throughout December', () => {
    expect(CHRISTMAS_SOL.cocktailAvailability).toBe('Available all December');
  });
});
