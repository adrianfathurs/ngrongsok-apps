import { PickupService } from './pickup.service';
import { CreatePickupDto } from './dto/create-pickup.dto';
export declare class PickupController {
    private readonly pickupService;
    constructor(pickupService: PickupService);
    create(createPickupDto: CreatePickupDto): Promise<import("./pickup.service").PickupRequest>;
    findBySellerId(sellerId: string): Promise<import("./pickup.service").PickupRequest[]>;
    findByStatus(status: string): Promise<import("./pickup.service").PickupRequest[]>;
    findById(id: string): Promise<import("./pickup.service").PickupRequest>;
}
