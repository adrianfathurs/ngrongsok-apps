export declare enum UserRole {
    SELLER = "seller",
    COLLECTOR = "collector",
    COURIER = "courier",
    ADMIN = "admin"
}
export declare const ROLES_KEY = "roles";
export declare const Roles: (...roles: UserRole[]) => import("@nestjs/common").CustomDecorator<string>;
export declare const SellerOnly: () => import("@nestjs/common").CustomDecorator<string>;
export declare const CollectorOnly: () => import("@nestjs/common").CustomDecorator<string>;
export declare const CourierOnly: () => import("@nestjs/common").CustomDecorator<string>;
export declare const AdminOnly: () => import("@nestjs/common").CustomDecorator<string>;
