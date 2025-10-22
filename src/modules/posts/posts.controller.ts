import { Controller } from '@nestjs/common';
import { PostsService } from './posts.service';

@Controller('posts')
export class PostsController {
  constructor(private readonly postService: PostsService) {}

  async createPost() {}

  async uploadFile() {}

  async updatePost() {}

  async deletePost() {}
}
