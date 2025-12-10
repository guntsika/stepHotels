import { Component, inject, OnInit } from '@angular/core';
import { EndPoints } from '../data/end-points';
import { PostBooking, RoomInfo } from '../shared/model';
import { ActivatedRoute } from '@angular/router';
import {
  FormControl,
  FormGroup,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';

@Component({
  selector: 'app-roompage',
  standalone: false,
  templateUrl: './roompage.html',
  styleUrl: './roompage.scss',
})
export class Roompage implements OnInit {
  private EndPoints = inject(EndPoints);
  private route = inject(ActivatedRoute);

  errorMessage: any = {};
  bookedDates: string[] = [];

  form = new FormGroup(
    {
      checkin: new FormControl('', [Validators.required]),
      checkout: new FormControl('', [Validators.required]),
      name: new FormControl('', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        this.nameValidator.bind(this),
      ]),
      phone: new FormControl('', [
        Validators.required,
        Validators.pattern(/^[0-9\s\-\+\(\)]+$/),
        Validators.minLength(7),
        Validators.maxLength(20),
      ]),
    },
    { updateOn: 'change' }
  );

  id!: number;
  room: RoomInfo = {
    id: 0,
    name: '',
    hotelId: 0,
    roomTypeId: 0,
    pricePerNight: 0,
    available: false,
    maximumGuests: 0,
    bookedDates: [
      {
        id: 0,
        date: '',
        roomId: 0,
      },
    ],
    images: [
      {
        id: 0,
        source: '',
        roomId: 0,
      },
    ],
  };

  postBookData: PostBooking = {
    id: 0,
    roomID: 0,
    checkInDate: new Date().toISOString(),
    checkOutDate: new Date().toISOString(),
    totalPrice: 0,
    isConfirmed: true,
    customerName: 'string',
    customerId: 'string',
    customerPhone: 'string',
  };

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      this.id = Number(params.get('roomId'));
      if (this.id) {
        this.loadRoom();
      }
    });
  }

  loadRoom(): void {
    this.EndPoints.getRoomById(this.id).subscribe({
      next: (response) => {
        this.room = response;
        this.bookedDates = response.bookedDates.map((b: any) => b.date);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  getTodayDate(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }

  nameValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }
    const nameValue = control.value.trim();
    if (!/^[a-zA-Z\s]+$/.test(nameValue)) {
      return { invalidName: true };
    }
    return null;
  }

  getMinCheckOutDate(): string {
    const checkinValue = this.form.controls.checkin.value;
    if (!checkinValue) {
      return '';
    }
    const checkInDate = new Date(checkinValue);
    checkInDate.setDate(checkInDate.getDate() + 1);
    return checkInDate.toISOString().split('T')[0];
  }

  isDateBooked(dateString: string): boolean {
    return this.bookedDates.some((bookedDate) => {
      const bookedDay = new Date(bookedDate).toISOString().split('T')[0];
      return bookedDay === dateString;
    });
  }

  validateCheckInDate(dateString: string): boolean {
    const today = new Date().toISOString().split('T')[0];
    return dateString >= today && !this.isDateBooked(dateString);
  }

  validateCheckOutDate(dateString: string): boolean {
    const checkinValue = this.form.controls.checkin.value;
    if (!checkinValue) {
      return false;
    }
    const checkInDate = new Date(checkinValue);
    checkInDate.setDate(checkInDate.getDate() + 1);
    const minDate = checkInDate.toISOString().split('T')[0];
    return dateString >= minDate && !this.isDateBooked(dateString);
  }

  bookNow() {
    this.errorMessage = {};

    if (this.form.invalid) {
      const controls = this.form.controls;

      if (controls['checkin'].hasError('required')) {
        this.errorMessage['checkin'] = 'Please select check-in date';
      }
      if (controls['checkout'].hasError('required')) {
        this.errorMessage['checkout'] = 'Please select check-out date';
      }
      if (controls['name'].hasError('required')) {
        this.errorMessage['name'] = 'Please enter your name';
      } else if (controls['name'].hasError('minlength')) {
        this.errorMessage['name'] = 'Name must be at least 2 characters';
      } else if (controls['name'].hasError('maxlength')) {
        this.errorMessage['name'] = 'Name must not exceed 50 characters';
      } else if (controls['name'].hasError('invalidName')) {
        this.errorMessage['name'] = 'Name can only contain letters and spaces';
      }
      if (controls['phone'].hasError('required')) {
        this.errorMessage['phone'] = 'Please enter your phone number';
      } else if (controls['phone'].hasError('minlength')) {
        this.errorMessage['phone'] = 'Phone number must be at least 7 digits';
      } else if (controls['phone'].hasError('maxlength')) {
        this.errorMessage['phone'] = 'Phone number must not exceed 20 characters';
      } else if (controls['phone'].hasError('pattern')) {
        this.errorMessage['phone'] =
          'Phone number can only contain numbers, spaces, dashes, and parentheses';
      }
      return;
    }

    const checkinValue = this.form.controls.checkin.value;
    const checkoutValue = this.form.controls.checkout.value;

    if (!this.validateCheckInDate(checkinValue!)) {
      this.errorMessage['checkin'] = 'Check-in date is not available';
      return;
    }

    if (!this.validateCheckOutDate(checkoutValue!)) {
      this.errorMessage['checkout'] = 'Check-out date is not available';
      return;
    }

    const checkinDate = new Date(checkinValue!);
    const checkoutDate = new Date(checkoutValue!);

    const dayDiff = (checkoutDate.getTime() - checkinDate.getTime()) / (1000 * 60 * 60 * 24);

    if (dayDiff <= 0) {
      this.errorMessage['checkout'] = 'Check-out date must be after check-in date';
      return;
    }

    this.postBookData = {
      id: 0,
      roomID: this.id,
      checkInDate: checkinDate.toISOString(),
      checkOutDate: checkoutDate.toISOString(),
      totalPrice: this.room.pricePerNight * dayDiff,
      isConfirmed: true,
      customerName: this.form.controls.name.value!,
      customerId: 'string',
      customerPhone: this.form.controls.phone.value!,
    };

    console.log(this.postBookData);

    this.EndPoints.postBookingDataUrl(this.postBookData).subscribe({
      next: (response) => {
        console.log('success', response);
        if (response) {
          alert('Booking successful! Your reservation has been confirmed.');
          this.form.reset();
          this.errorMessage = {};
        }
      },
      error: (error) => {
        console.error(error);
        this.errorMessage['submit'] = error?.error?.message || 'Booking failed. Please try again.';
      },
    });
  }
}
