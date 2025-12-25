import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
export declare class PostsController {
    private readonly postsService;
    constructor(postsService: PostsService);
    findAll(): Promise<import("./schemas/posts.schemas").Post[]>;
    findOne(id: string): Promise<import("./schemas/posts.schemas").Post>;
    create(createPostDto: CreatePostDto): Promise<import("./schemas/posts.schemas").Post>;
    update(updatePostDto: UpdatePostDto): Promise<import("./schemas/posts.schemas").Post>;
    remove(id: string): Promise<void>;
}
