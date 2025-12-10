export interface HotelsModel {
  id: number;
  name: string;
  address: 'string';
  city: 'string';
  featuredImage: 'string';
  rooms: [];
}

export interface BookedRoom {
  id: number;
  roomID: number;
  checkInDate: string;
  checkOutDate: string;
  totalPrice: number;
  isConfirmed: boolean;
  customerName: string;
  customerId: string;
  customerPhone: string;
}

export interface AllRooms {
  id: number;
  name: string;
  hotelId: number;
  pricePerNight: number;
  available: boolean;
  maximumGuests: number;
  roomTypeId: number;
  bookedDates: [
    {
      id: number;
      date: string;
      roomId: number;
    }
  ];
  images: [
    {
      id: number;
      source: string;
      roomId: number;
    }
  ];
}

export interface RoomsByHotelId {
  id: number;
  name: string;
  address: string;
  city: string;
  featuredImage: string;
  rooms: [
    {
      id: number;
      name: string;
      hotelId: number;
      roomTypeId: number;
      pricePerNight: number;
      available: boolean;
      maximumGuests: number;
      bookedDates: [
        {
          id: number;
          date: string;
          roomId: number;
        }
      ];
      images: [
        {
          id: number;
          source: string;
          roomId: number;
        }
      ];
    }
  ];
}

export interface RoomInfo {
  id: number;
  name: string;
  hotelId: number;
  roomTypeId: number;
  pricePerNight: number;
  available: boolean;
  maximumGuests: number;
  bookedDates: [
    {
      id: number;
      date: string;
      roomId: number;
    }
  ];
  images: [
    {
      id: number;
      source: string;
      roomId: number;
    }
  ];
}

export interface PostBooking {
  id: number;
  roomID: number;
  checkInDate: string;
  checkOutDate: string;
  totalPrice: number;
  isConfirmed: boolean;
  customerName: string;
  customerId: string;
  customerPhone: string;
}

export interface PostRegister {
  phoneNumber: string;
  password: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

export interface PostLogIn {
  phoneNumber: string;
  password: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

export interface PostLogInResponse {
  email: string;
  phoneNumber: string;
  firstName: string;
  lastName: string;
  role: string;
  passwordHash?: string;
  passwordSalt?: string;
  favoriteCars?: any;
  message?: any[];
  [key: string]: any;
}
