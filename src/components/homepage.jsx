import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function HomePage({setCurrentId}) {
  const navigate = useNavigate();
  const [movieData, setData] = useState([]);

  useEffect(() => {
    fetch(`https://movie-carousel-express.vercel.app/movies`)
      .then((res) => res.json())
      .then((arr) => {
        setData(arr);
      })
      .catch((err) => console.log(err));
  }, [movieData]);

  return (
    <>
      <div className="bg-white">
        <div className="mx-auto sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-10">
            {movieData.map((movie) => (
              <a
                key={movie.id}
                className="cursor-pointer"
                onClick={() => {
                  navigate("/movie");
                  setCurrentId(movie.id)
                }}
              >
                <img
                  src={movie.poster_url}
                  className="aspect-square w-full rounded-lg bg-gray-200 object-cover transition-shadow duration-300 ease-in-out hover:shadow-xl/50 xl:aspect-7/8"
                />
                <h3 className="mt-4 text-sm text-gray-700">{movie.title}</h3>
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default HomePage;
