export interface Iuser {
  userName: string;
  userId: string;
  userRole: string;
  profileDescription: string;
  profileImage: string;
  skills: string[];
  experienceYears: number;
  isActive: boolean;
  address: Address;
}

export interface Address {
  current: current;
  permanent: permanent;
}

export interface current {
      city: string;
      state: string;
      country: string;
      zipcode: string;
    }

export interface permanent {
      city: string;
      state: string;
      country: string;
      zipcode: string;
    }
  


export interface Location {
  city: string;
  state: string;
  country: string;
  zipcode: string;
}

