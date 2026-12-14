export interface Booking {
    _id: string;
  hubId: string;
  checking: string;
  checkout: string;
  totalDays?: number;
  invoice?: number;
}

export interface CreateBookingDto {
  hubId: string;
  checking: string;
  checkout: string;
}

export interface UpdateBookingDto {
  hubId?: string;
  checking?: string;
  checkout?: string;
}