import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
// --- Unit Testing Helper Functions ---
export interface TestParkingSlot {
  id: string;
  slotNumber: string;
  zone: string;
  vehicleType: string;
  hourlyRate: number;
  status: 'available' | 'occupied' | 'maintenance';
}

export function calculateParkingFee(hourlyRate: number, hours: number): number {
  if (hourlyRate < 0 || hours <= 0) {
    throw new Error('Invalid hourly rate or duration');
  }
  return Number((hourlyRate * hours).toFixed(2));
}

export function formatBDT(amount: number): string {
  return `৳${amount.toFixed(2)}`;
}

export function filterAvailableSlots(
  slots: TestParkingSlot[],
  criteria: { zone: string; vehicleType: string }
): TestParkingSlot[] {
  return slots.filter(
    (slot) =>
      slot.status === 'available' &&
      slot.zone === criteria.zone &&
      slot.vehicleType === criteria.vehicleType
  );
}

export function validateBookingRequest(request: {
  slot: TestParkingSlot;
  vehiclePlate: string;
  hours: number;
}): { valid: boolean; error?: string } {
  if (!request.vehiclePlate || request.vehiclePlate.trim() === '') {
    return { valid: false, error: 'Vehicle plate is required' };
  }
  if (request.slot.status !== 'available') {
    return { valid: false, error: 'Selected slot is not available' };
  }
  return { valid: true };
}