import React from "react";
import { motion } from "framer-motion";

export default function Resume() {
  return (
    <section id="resume" className="container" style={{ padding: "60px 0" }}>
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          background: "#0b0b0b",
          borderRadius: 16,
          padding: "40px 30px",
          color: "#e5e5e5",
          boxShadow: "0 0 25px rgba(0, 153, 255, 0.1)",
        }}
      >
        {/* Resume Header */}
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            fontSize: 28,
            color: "#00b4ff",
            marginBottom: 12,
          }}
        >
          📄 Resume
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{
            color: "#aaa",
            marginBottom: 25,
          }}
        >
          A quick overview of my education, skills, projects, and development
          journey.
        </motion.p>

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: 20,
            background: "rgba(255,255,255,0.03)",
            padding: "24px 20px",
            borderRadius: 12,
          }}
        >
          <div>
            <h3
              style={{
                fontSize: 24,
                color: "#00b4ff",
                marginBottom: 4,
              }}
            >
              👨‍💻 Krishna Sai
            </h3>

            <p
              style={{
                marginTop: 10,
                fontSize: 15,
                color: "#ccc",
              }}
            >
              B.Tech Computer Science Engineering Graduate | 2022–2026
            </p>

            <p
              style={{
                margin: "4px 0",
                fontSize: 14,
                color: "#aaa",
              }}
            >
              📍 Vijayawada, Andhra Pradesh, India
            </p>

            <p
              style={{
                margin: "4px 0",
                fontSize: 14,
                color: "#aaa",
              }}
            >
              ✉️ mudigondakrishnasai2005@gmail.com | 📞 +91 6302056348
            </p>
          </div>

          {/* Professional Summary */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            style={{
              background:
                "linear-gradient(135deg, #00b4ff44, #0b0b0b)",
              borderRadius: 12,
              padding: "14px 20px",
              border: "1px solid rgba(255,255,255,0.1)",
              maxWidth: 560,
              fontSize: 14,
              lineHeight: 1.6,
            }}
          >
            <strong style={{ color: "#00b4ff" }}>
              Professional Summary:
            </strong>

            <p
              style={{
                marginTop: 6,
                color: "#ccc",
              }}
            >
              B.Tech Computer Science Engineering graduate with a strong
              interest in Python development, AI, cybersecurity, and
              full-stack web development. Experienced in academic and
              personal projects involving Python, React, web technologies,
              AI-based solutions, and IoT systems. Interested in applying
              problem-solving skills to real-world software development
              challenges.
            </p>
          </motion.div>
        </motion.div>

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            marginTop: 40,
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 12,
            padding: "20px 24px",
            background: "rgba(255,255,255,0.03)",
          }}
        >
          <h4
            style={{
              fontSize: 20,
              color: "#00b4ff",
              marginBottom: 12,
            }}
          >
            🎓 Education
          </h4>

          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              lineHeight: 1.8,
            }}
          >
            <li>
              <strong>
                B.Tech in Computer Science Engineering
              </strong>{" "}
              — PSCMR College of Engineering and Technology
              (JNTUK), 2022–2026
              <br />
              <span style={{ color: "#aaa" }}>
                CGPA: 7.1/10
              </span>
            </li>

            <li style={{ marginTop: 8 }}>
              <strong>
                12th Board — Sri Chaitanya Junior College
              </strong>{" "}
              (AP Board, 2022)
              <br />
              <span style={{ color: "#aaa" }}>
                CGPA: 7.8/10
              </span>
            </li>

            <li style={{ marginTop: 8 }}>
              <strong>
                10th Board — Nirmal English Medium High School
              </strong>{" "}
              (AP Board, 2020)
              <br />
              <span style={{ color: "#aaa" }}>
                CGPA: 9.3/10
              </span>
            </li>
          </ul>
        </motion.div>

        {/* Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          style={{ marginTop: 40 }}
        >
          <h4
            style={{
              fontSize: 20,
              color: "#00b4ff",
              marginBottom: 12,
            }}
          >
            💼 Projects
          </h4>

          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              lineHeight: 1.8,
            }}
          >
            <li>
              1️⃣ <strong>AGRIMART</strong> — AI-Driven Digital Agricultural
              Marketplace
            </li>

            <li>
              2️⃣ <strong>Threatnetra</strong> — AI-Powered Cybersecurity
              Threat Detection System  -working on it
            </li>

            <li>
              3️⃣ <strong>Notes management</strong> — A web application for managing and organizing notes, part of my personal development
            </li>

            <li>
              4️⃣ <strong>Buyroute E-commerce</strong> — E-commerce Web Application with python backend and mySQL database
            </li>
            <li>
              5️⃣  <strong>Personal Portfolio</strong> — React-based Developer
              Portfolio
            </li>
          </ul>
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          style={{ marginTop: 40 }}
        >
          <h4
            style={{
              fontSize: 20,
              color: "#00b4ff",
              marginBottom: 12,
            }}
          >
            ⚙️ Skills
          </h4>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            {[
              "Python",
              "JavaScript",
              "React",
              "HTML",
              "CSS",
              "SQL",
              "MySQL",
              "Git",
              "REST APIs",
              "AI",
              "Cybersecurity",
              "Problem Solving",
            ].map((skill) => (
              <motion.span
                key={skill}
                whileHover={{
                  scale: 1.1,
                  backgroundColor: "rgba(0,180,255,0.3)",
                }}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  padding: "6px 12px",
                  borderRadius: 8,
                  fontSize: 13,
                  color: "#ccc",
                }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 30,
            marginTop: 40,
            flexWrap: "wrap",
          }}
        >
          {[
            {
              name: "🏆 LeetCode",
              link: "https://leetcode.com/u/mr___sai___143/",
            },
            {
              name: "💻 GitHub",
              link: "https://github.com/msai2005",
            },
            {
              name: "💼 LinkedIn",
              link: "https://www.linkedin.com/in/krishna-sai-mudigonda-1448ab2a0/",
            },
          ].map((site) => (
            <motion.a
              key={site.name}
              href={site.link}
              target="_blank"
              rel="noreferrer"
              whileHover={{
                scale: 1.1,
                color: "#00b4ff",
              }}
              style={{
                color: "#ccc",
                textDecoration: "none",
                fontSize: 15,
                fontWeight: 500,
              }}
            >
              {site.name}
            </motion.a>
          ))}
        </motion.div>

        {/* PDF Viewer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          style={{
            marginTop: 50,
            borderRadius: 12,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <iframe
            src="/resume.pdf"
            title="Krishna Sai Resume"
            style={{
              width: "100%",
              height: "650px",
              border: "none",
              background: "#111",
            }}
          />
        </motion.div>

        {/* Download Button */}
        <motion.a
          href="/resume.pdf"
          download
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: "inline-block",
            marginTop: 20,
            background: "#00b4ff",
            color: "#fff",
            padding: "10px 22px",
            borderRadius: 8,
            textDecoration: "none",
            fontWeight: 500,
            letterSpacing: 0.3,
          }}
        >
          ⬇️ Download Resume
        </motion.a>
      </motion.div>
    </section>
  );
}