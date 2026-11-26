import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ThumbsUp, ThumbsDown, Calendar, ArrowRight } from "lucide-react";
import "./blog.css";

export default function Blog() {
  const defaultPosts = [
    {
      id: 1,
      category: "AI & Technology",
      title: "Exploring AI Through Real-World Projects",
      text: "Building AI projects has helped me understand how artificial intelligence can be applied to practical problems. I enjoy exploring machine learning, AI-powered applications, and the challenges involved in turning an idea into a working solution.",
      date: "2026",
    },
    {
      id: 2,
      category: "Development",
      title: "My Journey into Full-Stack Development",
      text: "Learning full-stack development introduced me to how frontend interfaces, backend services, APIs, and databases work together. Working with Python, React, and modern web technologies has strengthened my understanding of building complete applications.",
      date: "2026",
    },
    {
      id: 3,
      category: "Cybersecurity",
      title: "Why I'm Exploring Cybersecurity and AI",
      text: "Cybersecurity is becoming increasingly connected with artificial intelligence. I'm interested in understanding how AI can help identify threats, analyze suspicious activity, and support security teams in detecting anomalies more effectively.",
      date: "2026",
    },
    {
      id: 4,
      category: "Learning",
      title: "What I'm Learning and Building",
      text: "My current focus is improving my Python development skills, strengthening my understanding of web development, and exploring AI and cybersecurity. I believe consistent learning and building practical projects are the best ways to grow as a developer.",
      date: "2026",
    },
  ];

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const savedVotes = JSON.parse(
      localStorage.getItem("kd_blog_votes") || "{}"
    );

    const votedByUser = JSON.parse(
      localStorage.getItem("kd_blog_voted") || "{}"
    );

    const withVotes = defaultPosts.map((p) => ({
      ...p,
      agree: savedVotes[p.id]?.agree || 0,
      disagree: savedVotes[p.id]?.disagree || 0,
      userVote: votedByUser[p.id] || null,
    }));

    setPosts(withVotes);
  }, []);

  function vote(id, type) {
    const votedByUser = JSON.parse(
      localStorage.getItem("kd_blog_voted") || "{}"
    );

    if (votedByUser[id]) return;

    const next = posts.map((p) =>
      p.id === id
        ? {
            ...p,
            [type]: p[type] + 1,
            userVote: type,
          }
        : p
    );

    setPosts(next);

    const votes = Object.fromEntries(
      next.map((p) => [
        p.id,
        {
          agree: p.agree,
          disagree: p.disagree,
        },
      ])
    );

    localStorage.setItem("kd_blog_votes", JSON.stringify(votes));

    localStorage.setItem(
      "kd_blog_voted",
      JSON.stringify({
        ...votedByUser,
        [id]: type,
      })
    );
  }

  return (
    <motion.section
      className="blog-section"
      id="blog"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <motion.div
        className="blog-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* <span className="blog-label">MY THOUGHTS & LEARNING</span> */}

        <h2 className="blog-title">
           <span>📝 My Blog</span>
        </h2>

        <p className="blog-sub">
          Thoughts, experiences, lessons, and ideas from my journey through
          software development, AI, and cybersecurity.
        </p>
      </motion.div>

      {/* Blog Grid */}
      <div className="blog-grid">
        {posts.map((p, idx) => (
          <motion.article
            key={p.id}
            className="blog-post"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: idx * 0.12,
            }}
            whileHover={{
              y: -8,
              boxShadow: "0 0 30px rgba(0,255,200,0.12)",
            }}
          >
            {/* Category */}
            <div className="post-top">
              <span className="post-category">
                {p.category}
              </span>

              <span className="post-date">
                <Calendar size={14} />
                {p.date}
              </span>
            </div>

            {/* Title */}
            <h3 className="post-title">
              {p.title}
            </h3>

            {/* Content */}
            <p className="post-text">
              {p.text}
            </p>

            {/* Read More */}
            <div className="post-footer">
              {/* <button className="read-more"> */}
                {/* Read More
                <ArrowRight size={16} /> */}
              {/* </button> */}

              {/* Voting */}
              <div className="vote-container">
                <motion.button
                  onClick={() => vote(p.id, "agree")}
                  disabled={!!p.userVote}
                  whileTap={{ scale: 0.85 }}
                  whileHover={{ scale: 1.1 }}
                  className={`vote-btn-circle agree ${
                    p.userVote === "agree" ? "active" : ""
                  }`}
                  title="Agree"
                >
                  <ThumbsUp size={17} />

                  <motion.span
                    key={p.agree}
                    initial={{
                      opacity: 0,
                      y: -4,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    className="vote-count"
                  >
                    {p.agree}
                  </motion.span>
                </motion.button>

                <motion.button
                  onClick={() => vote(p.id, "disagree")}
                  disabled={!!p.userVote}
                  whileTap={{ scale: 0.85 }}
                  whileHover={{ scale: 1.1 }}
                  className={`vote-btn-circle disagree ${
                    p.userVote === "disagree" ? "active" : ""
                  }`}
                  title="Disagree"
                >
                  <ThumbsDown size={17} />

                  <motion.span
                    key={p.disagree}
                    initial={{
                      opacity: 0,
                      y: -4,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    className="vote-count"
                  >
                    {p.disagree}
                  </motion.span>
                </motion.button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}