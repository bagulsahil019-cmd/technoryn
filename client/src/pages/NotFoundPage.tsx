/*
From FreeFrontend / CodePen by Jon Kantner - https://codepen.io/jkantner/pen/YPwZWoy
https://freefrontend.com/css-animations/#2026-05-04-animated-404-face-svg-l
*/

import { useNavigate } from "react-router-dom";
import { NotFoundView } from "../components/Animated404Face";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <main className="page shell">
      <NotFoundView
        title="Page Not Found"
        message="The page or hardware specification you requested could not be located in the database."
        onGoHome={() => navigate("/")}
        onBrowseLaptops={() => navigate("/laptops")}
      />
    </main>
  );
}
