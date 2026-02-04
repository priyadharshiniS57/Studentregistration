import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router";
import { useEffect } from "react";

import "./dashboard.css";

function Dashboard() {
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState(0);
  const [reviews, setReviews] = useState([]);

  const navigate=useNavigate();

 const user = JSON.parse(localStorage.getItem("user"));

useEffect(() => {
  if (!user) {
    navigate("/");
  }
}, [user]);

  const handleLogout = () => {
  localStorage.removeItem("user");
  navigate("/");
};



  function Feedbacksubmit() {
  

     fetch("http://localhost:4000/api/review", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
  body: JSON.stringify({
 rating,
 feedback,
 userName: user.userName,
 degree: user.degree
}),

  })
    .then(res => res.json())
    .then(data => {
      console.log(data);
      
    })
    .catch(err => console.log(err));
    if (feedback && rating) {
      setReviews([...reviews, {
  feedback,
  rating,
  userName: user.userName,
  degree: user.degree
}]);

      setFeedback("");
      setRating(0);
    } else {
      alert("Please enter feedback and rating");
    }
  }

  function ReviewStars(count) {
    const stars = [];
    for (let i = 0; i < count; i++) {
      stars.push(<FaStar key={i} size={20} color="yellow" />);
    }
    return stars;
  }


  return (
    <div className="dashboard-container">
      
      <div className="namecircle">
      <div className="top-circle">
        {user?.userName?.charAt(0)}
       </div>

          <p className="username">{user?.userName}</p>

    <button onClick={handleLogout} className="logout-btn">
  Logout
</button>


      </div>

     

      <div className="feedbackempty">
        <h1>Reviews</h1>
        <div className="stars">
          {[1, 2, 3, 4, 5].map((num) => (
            <FaStar
              key={num}
              size={25}
              onClick={() => setRating(num)}
              className={rating >= num ? "staractive" : "star"}
            />
          ))}
        </div>

        
        <textarea
          placeholder="Enter your feedback..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          className="feedback-input"
        />

      
        <button onClick={Feedbacksubmit} className="submit-btn">
          Submit
        </button>
      </div>

      <div className="feedbackcard">
        
        <div className="review-section">
          {reviews.map((rev, index) => (
            <div className="review-card" key={index}>
             
              <div className="review-stars">
                {ReviewStars(rev.rating)}
              </div>
              <h3>{rev.userName}</h3>
               <h4>{rev.degree}</h4>
               <p>{rev.feedback}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
