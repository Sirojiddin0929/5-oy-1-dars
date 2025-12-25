import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(): Promise<import("./schemes/user.schemas").User[]>;
    findOne(id: string): Promise<import("./schemes/user.schemas").User>;
    create(createUserDto: CreateUserDto): Promise<import("./schemes/user.schemas").User>;
    update(updateUserDto: UpdateUserDto): Promise<import("./schemes/user.schemas").User>;
    remove(id: string): Promise<void>;
}
