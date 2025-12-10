import { Component, OnInit } from '@angular/core';
import { EndPoints } from '../data/end-points';
import { AllRooms, BookedRoom } from '../shared/model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-booked-rooms',
  standalone: false,
  templateUrl: './booked-rooms.html',
  styleUrl: './booked-rooms.scss',
})
export class BookedRooms implements OnInit {
  constructor(private EndPoints: EndPoints, private Http: HttpClient) {}

  booked: BookedRoom[] = [];
  bookedRoomsImg: AllRooms[] = [];

  ngOnInit(): void {
    this.loadBookedRooms();
    this.loadBookedRoomsImg();
  }

  loadBookedRooms(): void {
    this.EndPoints.getDataBookedRooms().subscribe(
      (response) => {
        this.booked = response;
      },
      (error: any) => {
        console.error('Error loading booked rooms:', error);
      }
    );
  }

  loadBookedRoomsImg() {
    this.EndPoints.getDataRoomsAll().subscribe(
      (response) => {
        this.bookedRoomsImg = response
      },
      (error: any) => {
        console.error('eroor loading booled rooms', error);
        
      }
    )
  }

  deleteBookedItem(bookedId: number, index: number): void {
    if (confirm('Are you sure you want to cancel this booking?')) {
      this.EndPoints.deleteBooking(bookedId).subscribe(
        (response) => {
          console.log('Booking deleted successfully:', response);
          this.booked.splice(index, 1);
        },
        (error: any) => {
          console.error('Error deleting item:', error);
        }
      );
    }
  }
}
