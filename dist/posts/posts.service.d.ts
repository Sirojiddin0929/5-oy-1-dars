import { Model } from 'mongoose';
import { Post, PostDocument } from './schemas/posts.schemas';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
export declare class PostsService {
    private postModel;
    constructor(postModel: Model<PostDocument>);
    findAll(): Promise<Post[]>;
    findOne(id: string): Promise<Post>;
    create(createPostDto: CreatePostDto): Promise<Post>;
    update(id: string, updatePostDto: UpdatePostDto): Promise<Post>;
    delete(id: string): Promise<void>;
}
