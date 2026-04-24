import { UserService } from './user.service';
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    findAll(): Promise<import("./user.service").User[]>;
    findById(id: string): Promise<import("./user.service").User>;
    findByRole(role: string): Promise<import("./user.service").User[]>;
}
