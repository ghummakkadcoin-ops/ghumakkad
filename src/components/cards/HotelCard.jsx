import { FaMapMarkerAlt, FaStar, FaWhatsapp } from "react-icons/fa";

const HotelCard = ({ hotel }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300">

      <img
        src={hotel.image}
        alt={hotel.name}
        className="w-full h-60 object-cover"
      />

      <div className="p-5">

        <div className="flex justify-between items-center mb-2">
          <h3 className="text-2xl font-bold">{hotel.name}</h3>

          <span className="flex items-center gap-1 text-yellow-500">
            <FaStar />
            {hotel.rating}
          </span>
        </div>

        <p className="flex items-center gap-2 text-gray-500 mb-4">
          <FaMapMarkerAlt />
          {hotel.location}
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {hotel.amenities.map((item) => (
            <span
              key={item}
              className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex justify-between items-center">

          <span className="text-xl font-bold text-green-700">
            {hotel.price}
          </span>

          <div className="flex gap-3">

            <a
              href={hotel.map}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg bg-gray-900 text-white"
            >
              Map
            </a>

            <a
              href={`https://wa.me/${hotel.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg bg-green-600 text-white flex items-center gap-2"
            >
              <FaWhatsapp />
              Book
            </a>

          </div>

        </div>

      </div>
    </div>
  );
};

export default HotelCard;