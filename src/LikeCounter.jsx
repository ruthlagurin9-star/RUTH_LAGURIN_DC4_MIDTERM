import { useState } from 'react';

function LikeCounter() {
  const [LikeCount, setLikeCount] = useState(0);

  const like = () => {setLikeCount(LikeCounter + 1)};
  const unlike = () => {if (LikeCount > 0) {setLikeCount(LikeCounter - 1)}};
  const reset = () => {setLikeCount(0)};

  return (
    <div>
      <h2>LikeCounter</h2>
      <p>Likes: {LikeCounter}</p>
      <button onClick={like}>like</button>
      <button onClick={unlike}>unlike</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
export default LikeCounter
