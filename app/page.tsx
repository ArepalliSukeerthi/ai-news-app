"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaSearch,
  FaFire,
} from "react-icons/fa";

import NewsCard from "./components/NewsCard";

export default function Home() {

  const [articles, setArticles] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const recommendations = [
    "AI",
    "Technology",
    "Cricket",
    "Movies",
    "Business",
    "Health",
  ];

  async function fetchNews(query = "technology") {

    setLoading(true);

    try {

      const res = await fetch(
        `/api/news?q=${query}`
      );

      const data = await res.json();

      setArticles(data.articles || []);

    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  }

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <main className="min-h-screen bg-black text-white p-5">

      {/* Title */}

      <div className="text-center py-10">

        <h1 className="text-6xl font-extrabold bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
          AI NEWS HUB
        </h1>

        <p className="text-gray-400 mt-4 text-lg">
          Real-time intelligent news summaries
        </p>

      </div>

      {/* Recommendations at TOP */}

      <div className="mb-14">

        <div className="flex items-center gap-3 mb-6">

          <FaFire className="text-orange-400 text-3xl" />

          <h2 className="text-3xl font-bold">
            Trending Recommendations
          </h2>

        </div>

        <div className="flex flex-wrap gap-4">

          {recommendations.map((item, index) => (

            <motion.button
              key={index}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => fetchNews(item)}
              className="bg-white/10 border border-white/20 px-6 py-3 rounded-full hover:bg-cyan-500 transition duration-300"
            >
              {item}
            </motion.button>

          ))}
        </div>
      </div>

      {/* Search */}

      <div className="flex justify-center mb-12">

        <div className="bg-white/10 border border-white/20 rounded-2xl p-3 flex w-full max-w-2xl">

          <input
            type="text"
            placeholder="Search latest news..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent flex-1 outline-none text-white px-3"
          />

          <button
            onClick={() => fetchNews(search)}
            className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl flex items-center gap-2"
          >
            <FaSearch />
            Search
          </button>

        </div>
      </div>

      {/* Loading */}

      {loading && (

        <div className="flex justify-center mb-10">

          <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>

        </div>
      )}

      {/* News BELOW */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {articles.map((article, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
          >

            <NewsCard article={article} />

          </motion.div>

        ))}
      </div>
    </main>
  );
}