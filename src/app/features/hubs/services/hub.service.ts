import { Observable } from 'rxjs';

import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Hub, CreateHubDto, UpdateHubDto } from '../models/hub.model';

import { environment } from '../../../../environments/environment';

@Service()
export class HubService {
    private http = inject(HttpClient);    
    private readonly apiUrl = `${environment.apiUri}/hubs`;

    getAllHubs(): Observable<Hub[]> {
        return this.http
            .get<Hub[]>(this.apiUrl);
    }

    getHubById(id: string): Observable<Hub> {
        return this.http.get<Hub>(`${this.apiUrl}/${id}`);
    }

    createHub(hub: CreateHubDto): Observable<Hub> {
        return this.http.post<Hub>(this.apiUrl, hub,
            {
                headers: {
                    'x-api-key': environment.xApikey
                }
            }
        )
    }

    updateHub(id: string, changes: UpdateHubDto): Observable<Hub> {
        return this.http.put<Hub>(`${this.apiUrl}/${id}`, changes, {
            headers: {
                'x-api-key': environment.xApikey
            }
        });
    }
    
    deleteHub(id: string): Observable<{ message: string; data: Hub}> {
        return this.http.delete<{ message: string; data: Hub}>
        (`${this.apiUrl}/${id}`);
    }
}