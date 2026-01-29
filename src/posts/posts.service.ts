import { Injectable } from '@nestjs/common';
import { Post } from './post.interface';

@Injectable()
export class PostsService {
  private posts: Post[] = [];
  private idCounter = 1;

  create(title: string, content: string): Post {
    const newPost: Post = {
      id: this.idCounter++,
      title,
      content,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.posts.push(newPost);
    return newPost;
  }

  findAll(): Post[] {
    return this.posts;
  }

  findOne(id: number): Post | undefined {
    return this.posts.find((post) => post.id === id);
  }

  update(id: number, title: string, content: string): Post | undefined {
    const post = this.findOne(id);
    if (post) {
      post.title = title;
      post.content = content;
      post.updatedAt = new Date();
    }
    return post;
  }

  remove(id: number): boolean {
    const index = this.posts.findIndex((post) => post.id === id);
    if (index !== -1) {
      this.posts.splice(index, 1);
      return true;
    }
    return false;
  }
}
