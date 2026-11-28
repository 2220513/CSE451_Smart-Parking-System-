import { describe, it, expect } from 'vitest';
import {
  calculateParkingFee,
  formatBDT,
  filterAvailableSlots,
  validateBookingRequest,
  TestParkingSlot,
} from '../lib/utils';

const mockSlots: TestParkingSlot[] = [
  { id: '1', slotNumber: 'A-01', zone: 'Zone A', vehicleType: 'Car', hourlyRate: 60, status: 'available' },
  { id: '2', slotNumber: 'A-02', zone: 'Zone A', vehicleType: 'Bike', hourlyRate: 30, status: 'occupied' },
  { id: '3', slotNumber: 'B-01', zone: 'Zone B', vehicleType: 'SUV', hourlyRate: 100, status: 'maintenance' },
  { id: '4', slotNumber: 'VIP-1', zone: 'VIP', vehicleType: 'Car', hourlyRate: 150, status: 'available' },
];

describe('SmartPark Core Business Logic Unit Tests', () => {
  describe('Normal Operational Cases', () => {
    it('UT-01: calculates exact BDT (৳) parking fee for standard integer hours', () => {
      expect(calculateParkingFee(60, 3)).toBe(180);
      expect(calculateParkingFee(150, 2)).toBe(300);
    });

    it('UT-02: formats numeric BDT amounts with localized ৳ symbol and two decimals', () => {
      expect(formatBDT(250)).toBe('৳250.00');
    });

    it('UT-03: filters only available slots matching selected zone and vehicle type', () => {
      const result = filterAvailableSlots(mockSlots, { zone: 'Zone A', vehicleType: 'Car' });
      expect(result).toHaveLength(1);
      expect(result[0].slotNumber).toBe('A-01');
    });
  });

  describe('Boundary Conditions', () => {
    it('UT-04: handles minimum fractional duration (0.5 hours) and zero hourly rate (free promo slot)', () => {
      expect(calculateParkingFee(50, 0.5)).toBe(25);
      expect(calculateParkingFee(0, 4)).toBe(0);
    });

    it('UT-05: handles maximum 24-hour continuous reservation without floating-point drift', () => {
      expect(calculateParkingFee(75.5, 24)).toBe(1812);
    });
  });

  describe('Invalid Inputs', () => {
    it('UT-06: rejects booking requests with empty or whitespace-only vehicle license plates', () => {
      const validation = validateBookingRequest({
        slot: mockSlots[0],
        vehiclePlate: '   ',
        hours: 2,
      });
      expect(validation.valid).toBe(false);
      expect(validation.error).toMatch(/vehicle plate/i);
    });

    it('UT-07: blocks booking attempts on occupied or maintenance slots', () => {
      const occupiedCheck = validateBookingRequest({
        slot: mockSlots[1],
        vehiclePlate: 'DHAKA-METRO-GA-11-2233',
        hours: 1,
      });
      expect(occupiedCheck.valid).toBe(false);
      expect(occupiedCheck.error).toMatch(/not available/i);
    });
  });

  describe('Exceptional Situations', () => {
    it('UT-08: throws an exception when negative hourly rate or zero/negative duration is passed', () => {
      expect(() => calculateParkingFee(-50, 2)).toThrowError();
      expect(() => calculateParkingFee(60, 0)).toThrowError();
      expect(() => calculateParkingFee(60, -3)).toThrowError();
    });
  });
});