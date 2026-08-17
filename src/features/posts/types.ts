export interface Post {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: { likes: number; dislikes: number };
  views: number;
  userId: number;
}

export interface CommentsResponse {
  comments: unknown[];
  total: number;
  skip: number;
  limit: number;
}

export interface FeaturedPost {
  id: number;
  title: string;
  excerpt: string;
  commentCount: number;
  image: string;
  date: string;
}
