import { AssignmentService } from './assignment.service';
export declare class AssignmentController {
    private readonly assignmentService;
    constructor(assignmentService: AssignmentService);
    findByCourierId(courierId: string): Promise<import("./assignment.service").Assignment[]>;
    findActiveByCourierId(courierId: string): Promise<import("./assignment.service").Assignment[]>;
    findCompletedByCourierId(courierId: string): Promise<import("./assignment.service").Assignment[]>;
    findById(id: string): Promise<import("./assignment.service").Assignment>;
}
