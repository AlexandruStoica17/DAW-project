const serverURL: string = "http://localhost:8080";

export namespace PersonRoutes {
    export const GET_ALL: string = `${serverURL}/GetAll`;
    export const LOGIN: string = `${serverURL}/Login`;
    export const getMessage: string =`${serverURL}/GetName`
    }

    export namespace UserRoutes {
        export const insert : string = `${serverURL}/User/Insert`
        export const REGISTER: string = `${serverURL}/Register`;
        export const LOGIN: string = `${serverURL}/User/Login`; 
    }
  
export namespace CarRoutes {
    export const INSERT: string = `${serverURL}/Car/Insert`;
    export const GET_ALL: string = `${serverURL}/Car/GetAll`;
}

export namespace OfferRoutes {
    export const FilterDest: string = `${serverURL}/Offer/GetByDest`;
    export const GetAll: string = `${serverURL}/Offer/GetAll`;
    export const GetByOfferId: string = `${serverURL}/Offer/GetByOfferId`;
    export const Update: string = `${serverURL}/Offer/Update`;
    export const UpdateDates: string = `${serverURL}/Offer/UpdateDates`;
    export const UpdateUnavailableDates: string = `${serverURL}/Offer/UpdateUnavailableDates`;
    export const CheckUnavailableDates: string = `${serverURL}/Offer/CheckUnavailableDates`;
    
}
export namespace ReservationRoutes {
    export const GetById: string = `${serverURL}/Reservation/GetById`;
    export const Insert: string = `${serverURL}/Reservation/Insert`;
    export const Update: string = `${serverURL}/Reservation/Update`;
   
    
}

