import dotenv from 'dotenv';
dotenv.config();

export const CUSTOMER_PACKAGE = process.env.CUSTOMER_PACKAGE || 'com.snapecab.customer';
export const PARTNER_PACKAGE = process.env.PARTNER_PACKAGE || 'com.snapecab.partner';