export interface rideCard {
    id: number;
    to: string;
    from: string;
    date: string;
    time: string;
    duration: string;
    driver: string;
    rating: string;
    rides?: number;
    seats: number;
    price: string;
    car: string;
    color: string;
    initials: string;
  
}

export interface RideCardProps {
  ride: rideCard;
}