export type CountryCoded= "MX"|"US"|"CH"|"JP";
export type Corrency= "MXN"|"USD"|"CHF"|"JPY";
export type  Role = "customer";

export interface Use{
username: string;
password: string;
role: Role;
description?: string;
}

export interface Market{
  code: CountryCoded;
  currency: Currency;
  fullname: string;
  country: string;
  phone: string;
  address: string;
  colonia?: string;
  zipcode: string;
  taxRate?: number;
}