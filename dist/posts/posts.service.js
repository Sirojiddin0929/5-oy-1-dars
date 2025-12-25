"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const posts_schemas_1 = require("./schemas/posts.schemas");
let PostsService = class PostsService {
    postModel;
    constructor(postModel) {
        this.postModel = postModel;
    }
    async findAll() {
        return this.postModel.find().populate('author').exec();
    }
    async findOne(id) {
        const post = await this.postModel.findById(id).populate('author').exec();
        if (!post)
            throw new common_1.NotFoundException('Post not found');
        return post;
    }
    async create(createPostDto) {
        const created = new this.postModel(createPostDto);
        return created.save();
    }
    async update(id, updatePostDto) {
        const updated = await this.postModel.findByIdAndUpdate(id, updatePostDto, { new: true }).populate('author');
        if (!updated)
            throw new common_1.NotFoundException('Post not found');
        return updated;
    }
    async delete(id) {
        const result = await this.postModel.findByIdAndDelete(id);
        if (!result)
            throw new common_1.NotFoundException('Post not found');
    }
};
exports.PostsService = PostsService;
exports.PostsService = PostsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(posts_schemas_1.Post.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], PostsService);
//# sourceMappingURL=posts.service.js.map