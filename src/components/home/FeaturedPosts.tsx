import { useGetFeaturedPostsQuery } from "../../features/posts/postApi";
import LoadingState from "../common/LoadingState";
import ErrorState from "../common/ErrorState";

const FeaturedPosts = () => {
  const {
    data: posts,
    isLoading,
    isError,
    refetch,
  } = useGetFeaturedPostsQuery();

  return (
    <section className="section featured-posts">
      <div className="container">
        <div className="section-heading">
          <span className="section-eyebrow">Practice Advice</span>
          <h2 className="section-title">
            <span className="featured-posts-title-mobile">
              Featured Products
            </span>
            <span className="featured-posts-title-desktop">Featured Posts</span>
          </h2>
        </div>

        {isLoading && <LoadingState label="Loading posts..." />}

        {isError && (
          <ErrorState
            message="We couldn't load posts right now."
            onRetry={refetch}
          />
        )}

        {posts && (
          <div className="posts-grid">
            {posts.map((post) => (
              <article className="post-card" key={post.id}>
                <div className="post-card-image">
                  <img src={post.image} alt={post.title} loading="lazy" />
                  <span className="post-card-badge">New</span>
                </div>
                <div className="post-card-body">
                  <div className="post-card-tags">
                    <span className="post-card-tag post-card-tag-featured">
                      Google
                    </span>
                    <span className="post-card-tag">Trending</span>
                    <span className="post-card-tag">New</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="post-card-meta">
                    <span className="post-card-meta-date">
                      <img
                        src="/assets/icons/post-meta-calendar.svg"
                        alt=""
                        className="post-meta-icon"
                      />
                      {post.date}
                    </span>
                    <span className="post-card-meta-comments">
                      <img
                        src="/assets/icons/post-meta-comment.svg"
                        alt=""
                        className="post-meta-icon"
                      />
                      {post.commentCount} comments
                    </span>
                  </div>
                  <a href="#" className="post-card-link">
                    Learn More{" "}
                    <span className="post-card-link-arrow">&rsaquo;</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedPosts;
