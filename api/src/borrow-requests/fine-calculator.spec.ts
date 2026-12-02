import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const dueDate = new Date('2026-12-01T00:00:00Z');

  it('should return zero when a book is returned on time', () => {
    const returnDate = new Date('2026-12-01T00:00:00Z');

    expect(calculateFine(dueDate, returnDate, 1000)).toBe(0);
  });

  it('should calculate a fine when a book is returned late', () => {
    const returnDate = new Date('2026-12-03T00:00:00Z');

    expect(calculateFine(dueDate, returnDate, 1000)).toBe(2000);
  });
});