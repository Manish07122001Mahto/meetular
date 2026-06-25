import { Player } from '@lottiefiles/react-lottie-player';

const NotFound = () => {
  return (
    <div className="not-found-wrapper">
      <div className="not-found-content">
        <Player
          autoplay
          loop
          src="https://lottie.host/be3fb52d-f0d5-4fe3-a012-075b0f5811fa/Q7HKA6Mv8b.json"
          className="not-found-animation"
        />
        <h1 className="not-found-title">404 - Page Not Found</h1>
        <p className="not-found-message">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="not-found-button">
          <button type="button">Back to Home</button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
