export interface UserAddress {
    address: string;
    city: string;
    state: string;
    stateCode: string;
    postalCode: string;
    country: string;
}

export interface UserCompany {
    department: string;
    name: string;
    title: string;
    address: UserAddress;
}

export interface UserHair {
    color: string;
    type: string;
}

export interface DummyUser {
    id: number;
    firstName: string;
    lastName: string;
    maidenName: string;
    age: number;
    gender: string;
    email: string;
    phone: string;
    username: string;
    birthDate: string;
    image: string;
    bloodGroup: string;
    height: number;
    weight: number;
    eyeColor: string;
    hair: UserHair;
    university: string;
    address: UserAddress;
    company: UserCompany;
    role: string;
}

export interface UsersApiResponse {
    users: DummyUser[];
    total: number;
    skip: number;
    limit: number;
}
