import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  AllRooms,
  BookedRoom,
  PostBooking,
  PostLogIn,
  PostLogInResponse,
  PostRegister,
  RoomInfo,
  RoomsByHotelId,
} from '../shared/model';

@Injectable({
  providedIn: 'root',
})
export class EndPoints {
  constructor(private Http: HttpClient) {}

  Id: number = 1;

  getData(): Observable<any> {
    return this.Http.get('https://hotelbooking.stepprojects.ge/api/Hotels/GetAll');
  }

  getDataBookedRooms(): Observable<BookedRoom[]> {
    return this.Http.get<BookedRoom[]>('https://hotelbooking.stepprojects.ge/api/Booking');
  }

  getDataRoomsAll(): Observable<AllRooms[]> {
    return this.Http.get<AllRooms[]>('https://hotelbooking.stepprojects.ge/api/Rooms/GetAll');
  }

  getRoomsByHotelId(id: number): Observable<RoomsByHotelId> {
    return this.Http.get<RoomsByHotelId>(
      `https://hotelbooking.stepprojects.ge/api/Hotels/GetHotel/${id}`
    );
  }

  getRoomById(id: number): Observable<RoomInfo> {
    return this.Http.get<RoomInfo>(`https://hotelbooking.stepprojects.ge/api/Rooms/GetRoom/${id}`);
  }

  postBookingDataUrl(data: PostBooking): Observable<any> {
    const url = 'https://hotelbooking.stepprojects.ge/api/Booking';
    return this.Http.post(url, data, { responseType: 'text' }).pipe(
      map((response) => {
        return {
          success: true,
          message: response,
          data: data,
        };
      })
    );
  }

  postUserRegister(data: any): Observable<PostRegister> {
    const url = 'https://rentcar.stepprojects.ge/api/Users/register';
    return this.Http.post<PostRegister>(url, data);
  }

  postUserLogIn(data: PostLogIn): Observable<PostLogInResponse> {
    const url = 'https://rentcar.stepprojects.ge/api/Users/login';
    return this.Http.post<PostLogInResponse>(url, data);
  }

  deleteBooking(bookedId: number): Observable<any> {
    const url = `https://hotelbooking.stepprojects.ge/api/Booking/${bookedId}`;
    return this.Http.delete(url, { responseType: 'text' }).pipe(
      map((response) => {
        return {
          success: true,
          message: response,
        };
      })
    );
  }
}
