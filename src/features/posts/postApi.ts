import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Post, CommentsResponse, FeaturedPost } from "./types";

const FEATURED_POST_COUNT = 3;
const EXCERPT_LENGTH = 110;

const POST_IMAGES = [
  "/assets/images/featured-post-1.png",
  "/assets/images/featured-post-2.png",
  "/assets/images/featured-post-3.png",
];
const POST_DATES = ["22 April 2026", "18 April 2026", "10 April 2026"];

const truncate = (text: string): string =>
  text.length > EXCERPT_LENGTH
    ? `${text.slice(0, EXCERPT_LENGTH).trim()}...`
    : text;

export const postsApi = createApi({
  reducerPath: "postsApi",

  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com" }),

  endpoints: (builder) => ({
    getFeaturedPosts: builder.query<FeaturedPost[], void>({
      async queryFn(_arg, _api, _extraOptions, baseQuery) {
        const postsResult = await baseQuery(
          `/posts?limit=${FEATURED_POST_COUNT}`,
        );

        if (postsResult.error) {
          return { error: postsResult.error };
        }

        const { posts } = postsResult.data as { posts: Post[] };

        const featured = await Promise.all(
          posts.map(async (post, index) => {
            const commentsResult = await baseQuery(
              `/posts/${post.id}/comments?limit=1`,
            );
            const commentCount = !commentsResult.error
              ? (commentsResult.data as CommentsResponse).total
              : 0;

            return {
              id: post.id,
              title: post.title,
              excerpt: truncate(post.body),
              commentCount,
              image: POST_IMAGES[index] ?? POST_IMAGES[0],
              date: POST_DATES[index] ?? POST_DATES[0],
            };
          }),
        );

        return { data: featured };
      },
    }),
  }),
});

export const { useGetFeaturedPostsQuery } = postsApi;
