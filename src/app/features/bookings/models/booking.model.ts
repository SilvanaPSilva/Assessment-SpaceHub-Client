export interface Booking {
  _id: string;
  customerName: string;
  hubId: string;
  checking: string;
  checkout: string;
  totalDays?: number;
  invoice?: number;
}

export interface CreateBookingDto {
  customerName: string;
  hubId: string;
  checking: string;
  checkout: string;
}

export interface UpdateBookingDto {
  customerName?: string;
  hubId?: string;
  checking?: string;
  checkout?: string;
}