import { Observable } from 'rxjs';

import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Booking, CreateBookingDto, UpdateBookingDto } from '../models/booking.model';

import { environment } from '../../../../environments/environment';

@Service()
export class BookingService {
    private http = inject(HttpClient);    
    private readonly apiUrl = `${environment.apiUri}/bookings`;

    getAllBookings(): Observable<Booking[]> {
        return this.http
            .get<Booking[]>(this.apiUrl);
    }

    getBookingById(id: string): Observable<Booking> {
        return this.http.get<Booking>(`${this.apiUrl}/${id}`);
    }

    createBooking(booking: CreateBookingDto): Observable<Booking> {
        return this.http.post<Booking>(this.apiUrl, booking,
            {
                headers: {
                    'x-api-key': environment.xApikey
                }
            }
        )
    }

    updateBooking(id: string, changes: UpdateBookingDto): Observable<Booking> {
        return this.http.put<Booking>(`${this.apiUrl}/${id}`, changes, {
            headers: {
                'x-api-key': environment.xApikey
            }
        });
    }
    
    deleteBooking(id: string): Observable<{ message: string; data: Booking}> {
        return this.http.delete<{ message: string; data: Booking}>
        (`${this.apiUrl}/${id}`);
    }
}