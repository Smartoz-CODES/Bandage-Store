interface StarRatingProps {
  rating: number;
}

const TOTAL_STARS = 5;

const StarRating = ({ rating }: StarRatingProps) => {
  const roundedRating = Math.round(rating);

  return (
    <div
      className="star-rating"
      role="img"
      aria-label={`Rated ${rating.toFixed(1)} out of 5`}
    >
      {Array.from({ length: TOTAL_STARS }, (_, index) => (
        <span
          key={index}
          className={
            index < roundedRating ? "star star-filled" : "star star-empty"
          }
          aria-hidden="true"
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default StarRating;
