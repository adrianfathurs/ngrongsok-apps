export declare class SignupDto {
    email: string;
    password: string;
    name: string;
    phone?: string;
    role: 'superadmin' | 'seller' | 'collector' | 'courier' | 'factory';
}
