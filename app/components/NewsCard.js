import { motion } from "framer-motion";

export default function NewsCard({ article }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl overflow-hidden shadow-2xl"
    >
      <img
        src={
          article.urlToImage ||
          "https://images.unsplash.com/photo-1504711434969-e33886168f5c"
        }
        alt="news"
        className="w-full h-56 object-cover"
      />

      <div className="p-6">
        <h2 className="text-2xl font-bold text-white mb-4">
          {article.title}
        </h2>

        <p className="text-gray-300 mb-5">
          {article.summary}
        </p>

        <div className="flex justify-between items-center">
          <span className="text-sm text-cyan-300">
            {article.source?.name}
          </span>

          <a
            href={article.url}
            target="_blank"
            className="bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2 rounded-xl text-white hover:scale-105 transition duration-300"
          >
            Read More
          </a>
        </div>
      </div>
    </motion.div>
  );
}