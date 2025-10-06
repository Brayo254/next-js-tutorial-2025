import Link from "next/link";
import React from "react";

const Home = () => {
  return (
    <>
      <h1>Home</h1>
      <ol>
        <li>
          <Link href="/blog">Blog</Link>
        </li>
        <li>
          <Link href="/products">Products</Link>
        </li>
        <li>
          <Link href="/articles/breaking-news-123?lang=en">
            Read in English
          </Link>
        </li>
        <li>
          {" "}
          <Link href="/articles/breaking-news-123?lang=fr">Read in French</Link>
        </li>
        <li>
          <Link href="/dashboard">Dashboard</Link>
        </li>
        <li>
          <Link href="/about">About</Link>
        </li>
      </ol>
    </>
  );
};

export default Home;
