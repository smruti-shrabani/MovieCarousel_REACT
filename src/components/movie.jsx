import { useState, useEffect, use, useContext } from "react";
import { useNavigate } from "react-router-dom";
import HomePage from "./homepage";

function Movie({currentId}) {
  const navigate = useNavigate();
  const [item, setItem] = useState(currentId);
  const [length, setLength] = useState(0);
  const [resObj, setResObj] = useState({});


  useEffect(() => {
    fetch(`https://movie-carousel-express.vercel.app/movies`)
      .then((res) => res.json())
      .then((array) => {
        setLength(length + array.length);
      });
  }, []);

  useEffect(() => {
    fetch(`https://movie-carousel-express.vercel.app/movies/${item}`)
      .then((res) => res.json())
      .then((j) => {
        // console.log("test", j);
        setResObj(j);
      })
      .catch((err) => console.log(err));
  }, [item]);

  // useEffect(() => {
  //   console.log(item);
  // }, [item]);

  const counterAppNext = () => {
    //iterate for array length then set item=0 if it exceeds the length
    //using modular intead of for loop
    setItem((item % length) + 1);
  };

  const counterAppPrevious = () => {
    if (item % length <= 1) {
      setItem((item % length) + (length - 1));
    } else {
      setItem((item % length) - 1);
    }
  };

  return (
    <>
      <div className="bg-white max-w-4xl mx-auto mt-16 p-8 rounded-xl shadow-lg font-sans">
        <header className="mb-4 border-b pb-4 ">
          <button
            onClick={() => navigate("/")}
            type="button"
            className="flex items-center gap-1.5 rounded-md border border-slate-300 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-50 px-3 py-1.5 text-sm text-white shadow-sm transition hover:opacity-80 focus:opacity-100 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="w-4 h-4"
            >
              <path d="M3 11.25L12 4l9 7.25V20a1 1 0 01-1 1h-5.25a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75v4.5a.75.75 0 01-.75.75H4a1 1 0 01-1-1v-8.75z" />
            </svg>
            <span className="sr-only">Home button</span>
          </button>

          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            {resObj.title}
          </h2>
          <nav className="mb-3">
            <a
              href={resObj?.genre_url}
              className="text-sm text-blue-500 opacity-75 hover:underline"
            >
              {resObj?.genre}
            </a>
          </nav>
        </header>

        <main className="flex flex-row gap-6 items-center">
          <div>
            <button
              onClick={counterAppPrevious}
              type="button"
              className="h-15 content-center text-white bg-linear-to-r from-cyan-500 to-blue-500 opacity-50 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm p-2.5 text-center inline-flex items-center me-2 shadow-sm transition hover:opacity-80 focus:opacity-100 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
            >
              <svg
                className="size-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 10"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 5H1m0 0l4-4M1 5l4 4"
                />
              </svg>
              <span className="sr-only">Back</span>
            </button>
          </div>

          <div className="movie-poster shrink-0">
            <img
              src={resObj?.poster_url}
              alt="movie poster"
              className="h-64 w-48 object-cover rounded-lg shadow-md"
            />
          </div>

          <div className="about-movie flex-1 self-start">
            <h4 className="text-xl font-semibold text-gray-700 mb-3">
              About the Movie
            </h4>
            <p className="text-gray-600 text-pretty">{resObj?.about}</p>
          </div>
          <div>
            <button
              onClick={counterAppNext}
              type="button"
              className="h-15 text-white bg-linear-to-r from-cyan-500 to-blue-500 opacity-50 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm p-2.5 text-center inline-flex items-center me-2 shadow-sm transition hover:opacity-80 focus:opacity-100 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
            >
              <svg
                className="size-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 10"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M1 5h12m0 0L9 1m4 4L9 9"
                />
              </svg>
              <span className="sr-only">Next</span>
            </button>
          </div>
        </main>
      </div>
    </>
  );
}

export default Movie;
