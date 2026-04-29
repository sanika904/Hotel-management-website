import { useNavigate } from "react-router-dom";

export default function Card({ listing }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/listing/${listing.id}`);
  };

  return (
    <div onClick={handleClick} style={{ cursor: "pointer", border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <img src={listing.img} alt={listing.title} width="200" />
      <h3>{listing.title}</h3>
      <p>₹{listing.price}/night</p>
    </div>
  );
}
