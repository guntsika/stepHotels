import { Component, OnInit } from '@angular/core';
import { EndPoints } from '../data/end-points';
import { AllRooms, RoomsByHotelId } from '../shared/model';
import { ActivatedRoute } from '@angular/router';
import { ɵnormalizeQueryParams } from '@angular/common';

@Component({
  selector: 'app-rooms',
  standalone: false,
  templateUrl: './rooms.html',
  styleUrl: './rooms.scss',
})
export class Rooms implements OnInit {
  constructor(private EndPoints: EndPoints, private route: ActivatedRoute) {}

  hotel: AllRooms[] = [];
  filteredRooms: AllRooms[] = [];

  roomsByHotel: RoomsByHotelId | null = null;
  filteredRoomsByHotel: any[] = [];

  id: number = 1;
  fillterParams!: any;

  priceRange: { min: number; max: number } = { min: 0, max: 1000 };
  selectedRoomType: string = '';
  checkInDate: string = '';
  checkOutDate: string = '';
  guests: number = 1;

  roomTypes = ['Deluxe Room', 'Standard Room', 'Suite', 'Economy Room'];

  ngOnInit(): void {
    this.EndPoints.getDataRoomsAll().subscribe(
      (response) => {
        this.hotel = response;
        this.filteredRooms = response;
      },
      (error) => {
        console.error(error);
      }
    );

    this.loadRoomsByHotelId(1);

    this.route.queryParamMap.subscribe((params) => {
      this.fillterParams = params;
      const hotelId = Number(params.get('hotelId'));
      if (hotelId) {
        this.id = hotelId;
        this.loadRoomsByHotelId(hotelId);
      }
    });
  }

  loadRoomsByHotelId(hotelId: number): void {
    this.EndPoints.getRoomsByHotelId(hotelId).subscribe(
      (response) => {
        this.roomsByHotel = response;
        this.filteredRoomsByHotel = response.rooms || [];
      },
      (error) => {
        console.log(error);
      }
    );
  }


  applyFilter(): void {
    if (this.roomsByHotel && this.roomsByHotel.rooms) {
      this.filteredRoomsByHotel = this.roomsByHotel.rooms.filter((room: any) => {
        if (room.pricePerNight < this.priceRange.min || room.pricePerNight > this.priceRange.max) {
          return false;
        }

        if (room.maximumGuests < this.guests) {
          return false;
        }


        if (this.selectedRoomType && !room.name.includes(this.selectedRoomType)) {
          return false;
        }

        if (this.checkInDate && this.checkOutDate) {
          const checkIn = new Date(this.checkInDate);
          const checkOut = new Date(this.checkOutDate);


          const isAvailable = !room.bookedDates.some((bookedDate: any) => {
            const bookedDay = new Date(bookedDate.date);
            return bookedDay >= checkIn && bookedDay <= checkOut;
          });

          if (!isAvailable) {
            return false;
          }
        }

        return true;
      });
    } else {
      this.filteredRooms = this.hotel.filter((room) => {
        if (room.pricePerNight < this.priceRange.min || room.pricePerNight > this.priceRange.max) {
          return false;
        }

        if (room.maximumGuests < this.guests) {
          return false;
        }

        if (this.selectedRoomType && !room.name.includes(this.selectedRoomType)) {
          return false;
        }

        if (this.checkInDate && this.checkOutDate) {
          const checkIn = new Date(this.checkInDate);
          const checkOut = new Date(this.checkOutDate);

          const isAvailable = !room.bookedDates.some((bookedDate: any) => {
            const bookedDay = new Date(bookedDate.date);
            return bookedDay >= checkIn && bookedDay <= checkOut;
          });

          if (!isAvailable) {
            return false;
          }
        }

        return true;
      });
    }
  }

  resetFilter(): void {
    this.priceRange = { min: 0, max: 1000 };
    this.selectedRoomType = '';
    this.checkInDate = '';
    this.checkOutDate = '';
    this.guests = 1;

    if (this.roomsByHotel && this.roomsByHotel.rooms) {
      this.filteredRoomsByHotel = this.roomsByHotel.rooms;
    } else {
      this.filteredRooms = this.hotel;
    }
  }

  getTrackStyle(): { left: string; right: string } {
    const minPercent = (this.priceRange.min / 1000) * 100;
    const maxPercent = (this.priceRange.max / 1000) * 100;
    return {
      left: minPercent + '%',
      right: 100 - maxPercent + '%',
    };
  }

  getMinCheckOutDate(): string {
    if (!this.checkInDate) {
      return '';
    }
    const checkInDate = new Date(this.checkInDate);
    checkInDate.setDate(checkInDate.getDate() + 1);
    return checkInDate.toISOString().split('T')[0];
  }

  getTodayDate(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }
}
