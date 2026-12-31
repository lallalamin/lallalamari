import lilyValley from "../../assets/contact/lillyValley.png";
import "./GradientFlowers.css";

export default function GradientFlowers() {
  return (
    <div className="gradient-flowers" aria-hidden="true">
      {Array.from({ length: 7 }, (_, i) => (
        <div
          key={i}
          className={`airbrush-orb orb-${i + 1}`}
        />
      ))}

      <img
        src={lilyValley}
        className="gradient-flower flower-left"
        alt=""
        draggable={false}
      />
    </div>
  );
}