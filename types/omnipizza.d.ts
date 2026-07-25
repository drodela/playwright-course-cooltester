export type CountryCoded= "MX"|"US"|"CH"|"JP";
export type Currency= "MXN"|"USD"|"CHF"|"JPY";
export type  Role = "customer";

export interface User{
username: string;
password: string;
role: Role;
description?: string;
}

export interface Market{
  code: CountryCoded;
  currency: Currency;
  fullName: string;
  country: string;
  phone: string;
  address: string;
  colonia?: string;
  zipCode: string;
  taxRate?: number;
}