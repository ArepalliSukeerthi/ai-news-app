import { summarizeNews } from "@/lib/gemini";

export async function GET(req) {
  const { searchParams } = new URL(req.url);

  const query = searchParams.get("q");

  const API_KEY = process.env.NEWS_API_KEY;

  let url = "";

  if (query) {
    url = `https://newsapi.org/v2/everything?q=${query}&apiKey=${API_KEY}`;
  } else {
    url = `https://newsapi.org/v2/top-headlines?country=in&apiKey=${API_KEY}`;
  }

  const response = await fetch(url);

  const data = await response.json();

  const articles = await Promise.all(
    data.articles.slice(0, 6).map(async (article) => {
      const summary = await summarizeNews(
        article.description || article.title
      );

      return {
        ...article,
        summary,
      };
    })
  );

  return Response.json({ articles });
}