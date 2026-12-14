export interface Hub {
    _id: string;
    roomNumber: number;
    capacity: '1-2' | '3-5' | '6-10';
    equipment?: ('Cable' | 'TV' | 'Projector')[];
    price?: number;
}

export interface CreateHubDto {
    roomNumber: number;
    capacity: '1-2' | '3-5' | '6-10';
    equipment?: ('Cable' | 'TV' | 'Projector')[];
}

export interface UpdateHubDto {
    roomNumber?: number;
    capacity?: '1-2' | '3-5' | '6-10';
    equipment?: ('Cable' | 'TV' | 'Projector')[];
}