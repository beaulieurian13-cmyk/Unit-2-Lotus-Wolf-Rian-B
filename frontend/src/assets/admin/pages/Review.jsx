import { useParams } from "react-router";

const Review = () => {
  const { id } = useParams();

  return (
    <div className="review-page">
      <h3>Reviewing application #{id}</h3>
    </div>
  );
};

export default Review;
