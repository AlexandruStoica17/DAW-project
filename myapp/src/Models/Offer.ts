export interface Offer {
   
    id: number,
    name: string,
    review: number,
    location: string,
    price: number,
    feedback: string,
    url: string,
    startDate: Date,
    endDate: Date,
    status:Boolean,
    perioada:number,
    unavailableDates: Date[];
    
}