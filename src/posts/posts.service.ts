import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post,PostDocument } from './schemas/posts.schemas';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(@InjectModel(Post.name) private postModel: Model<PostDocument>) {}

  async findAll(): Promise<Post[]> {
    return this.postModel.find().populate('author').exec(); // relation populate
  }

  async findOne(id: string): Promise<Post> {
    const post = await this.postModel.findById(id).populate('author').exec();
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  async create(createPostDto: CreatePostDto): Promise<Post> {
    const created = new this.postModel(createPostDto);
    return created.save();
  }

  async update(id: string, updatePostDto: UpdatePostDto): Promise<Post> {
    const updated = await this.postModel.findByIdAndUpdate(id, updatePostDto, { new: true }).populate('author');
    if (!updated) throw new NotFoundException('Post not found');
    return updated;
  }

  async delete(id: string): Promise<void> {
    const result = await this.postModel.findByIdAndDelete(id);
    if (!result) throw new NotFoundException('Post not found');
  }
}