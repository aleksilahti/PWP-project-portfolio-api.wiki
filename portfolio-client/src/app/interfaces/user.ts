import { TimeInterval, Timestamp } from "rxjs";

export interface User{
    id: number;
    name: string;
    authenticated: boolean;
    admin: boolean;
    valid: Date;
    created: Date;
    updated: Date;
    lastLogin: Date; // Maybe delete guest users that haven't logged in for some time (1 month?, 2 months?, 6 months?)
  }