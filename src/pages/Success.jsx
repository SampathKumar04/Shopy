import React, { useEffect, useState } from "react";
import Confetti from "react-confetti";
import { useNavigate } from "react-router-dom";

export default function Success() {
  const navigate = useNavigate();
  const [count, setCount] = useState(7);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 1;
        }
        return prev - 1;
      });
    }, 1000);

    const timer = setTimeout(() => {
      navigate("/Dashboard");
    }, 7000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [navigate]);

  return (
    <>
      <Confetti numberOfPieces={420} gravity={0.15} />

      <div className="success-container">
        <h1>Order placed successfully!</h1>
        <p>Thank you for shopping with us.</p>
        <p>Redirecting in {count} seconds...</p>

        <button
          className="shop-more-btn"
          onClick={() => navigate("/Dashboard")}
        >
          Continue shopping
        </button>
      </div>
    </>
  );
}
