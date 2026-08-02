import "./styles/style.css";
import "./js/script.js";

document.querySelector("#app").innerHTML = `

<!-- Hero Section -->
<section class="hero">

    <nav class="navbar">

        <h2 class="logo">Ashwini R</h2>

        <ul>

            <li><a href="#home">Home</a></li>

            <li><a href="#about">About</a></li>

            <li><a href="#skills">Skills</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#projects">Projects</a></li>

            <li><a href="#contact">Contact</a></li>

        </ul>

    </nav>

    <div class="hero-content">

        <div class="left">

            <p>Hello, I'm</p>

            <h1>Ashwini R</h1>

            <h3>Frontend Developer</h3>

            <p class="desc">
                Passionate about building modern web applications using
                React, Flutter, Java and AI technologies.
            </p>

            <a href="/Ashwini_Resume_final.pdf" download class="resume-button">
    Download Resume
</a>

        </div>

        <div class="profile-card">

                <div class="profile-circle">
                    <img src="/profile.jpg" alt="Ashwini R">
                </div>

            </div>

    </div>

</section>


<!-- ABOUT -->

<section class="about" id="about">

    <h2 class="section-title">
        About Me
    </h2>

    <div class="about-container">

        <div class="about-left">

            <div class="profile-card">

                <div class="profile-circle">
                    <img src="/profile.jpg" alt="Ashwini R">
                </div>

            </div>

        </div>

        <div class="about-right">

            <h3>Information Technology Student & Frontend Developer</h3>

            <p>

I am currently pursuing B.Tech in Information Technology at
St. Joseph's College of Engineering with a CGPA of 9.11.

I enjoy designing clean user interfaces and building scalable
applications using React, Flutter, Firebase and REST APIs.

Currently working on a Password Vault and Credential
Management application through Infosys Springboard.

            </p>

            <div class="info-grid">

                <div class="info-card">

                    <h4>Education</h4>

                    <p>
                    B.Tech Information Technology
                    </p>

                </div>

                <div class="info-card">

                    <h4>College</h4>

                    <p>
                    St. Joseph's College of Engineering
                    </p>

                </div>

                <div class="info-card">

                    <h4>CGPA</h4>

                    <p>
                    9.11
                    </p>

                </div>

                <div class="info-card">

                    <h4>Location</h4>

                    <p>
                    Chennai
                    </p>

                </div>

            </div>

        </div>

    </div>

</section>

<!-- ================= SKILLS ================= -->

<section class="skills" id="skills">

    <h2 class="section-title">Skills</h2>

    <p class="section-subtitle">
        Technologies and tools I use to build modern applications.
    </p>

    <div class="skills-grid">

        <div class="skill-card">
            <span>🌐</span>
            <h3>HTML5</h3>
        </div>

        <div class="skill-card">
            <span>🎨</span>
            <h3>CSS3</h3>
        </div>

        <div class="skill-card">
            <span>⚡</span>
            <h3>JavaScript</h3>
        </div>

        <div class="skill-card">
            <span>⚛️</span>
            <h3>React.js</h3>
        </div>

        <div class="skill-card">
            <span>📱</span>
            <h3>Flutter</h3>
        </div>

        <div class="skill-card">
            <span>☕</span>
            <h3>Java</h3>
        </div>

        <div class="skill-card">
            <span>🗄️</span>
            <h3>MySQL</h3>
        </div>

        <div class="skill-card">
            <span>🔥</span>
            <h3>Firebase</h3>
        </div>

        <div class="skill-card">
            <span>🔗</span>
            <h3>REST APIs</h3>
        </div>

        <div class="skill-card">
            <span>🎨</span>
            <h3>Figma</h3>
        </div>

        <div class="skill-card">
            <span>☁️</span>
            <h3>AWS</h3>
        </div>

        <div class="skill-card">
            <span>📂</span>
            <h3>Git & GitHub</h3>
        </div>

    </div>

</section>

<!-- ================= EXPERIENCE ================= -->

<section class="experience" id="experience">

    <h2 class="section-title">
        Experience
    </h2>

    <p class="section-subtitle">
        My professional journey and internship experience.
    </p>

    <div class="experience-container">

        <div class="experience-card">

            <div class="exp-header">

                <h3>Project Intern</h3>

                <span>Present</span>

            </div>

            <h4>Infosys Springboard Virtual Internship 7.0</h4>

            <p>

Currently working on a Password Vault and Credential Management
application.

Understanding project requirements, backend workflow,
authentication, APIs, database integration and secure
credential management.

            </p>

            <div class="tech-stack">

                <span>Java</span>
                <span>Spring Boot</span>
                <span>REST API</span>
                <span>MySQL</span>

            </div>

        </div>

        <div class="experience-card">

            <div class="exp-header">

                <h3>Student Intern</h3>

                <span>Jun 2025 - Aug 2025</span>

            </div>

            <h4>Annam.ai - IIT Ropar</h4>

            <p>

Built scalable React UI components for a Poll Automation
System.

Integrated Firebase Authentication, connected REST APIs
and prepared project documentation following modular
development practices.

            </p>

            <div class="tech-stack">

                <span>React</span>
                <span>Firebase</span>
                <span>REST API</span>
                <span>Git</span>

            </div>

        </div>

    </div>

</section>

<!-- ================= PROJECTS ================= -->

<section class="projects" id="projects">

    <h2 class="section-title">
        Featured Projects
    </h2>

    <p class="section-subtitle">
        A selection of projects showcasing my skills in web development, AI, and problem solving.
    </p>

    <div class="projects-grid">

        <!-- Project 1 -->

        <div class="project-card">

            <div class="project-image ai-law">
                AI Law Coach
            </div>

            <div class="project-content">

                <h3>AI Law Coach</h3>

                <p>

An AI-powered legal learning platform that helps law students
practice case arguments through AI-based evaluation and
IRAC-structured legal responses using RAG.

                </p>

                <div class="project-tags">

                    <span>React</span>
                    <span>Python</span>
                    <span>RAG</span>
                    <span>NLP</span>

                </div>


            </div>

        </div>

        <!-- Project 2 -->

        <div class="project-card">

            <div class="project-image gaming">
                Voice & Gesture Gaming
            </div>

            <div class="project-content">

                <h3>Voice & Gesture Controlled Gaming</h3>

                <p>

Developed a hands-free gaming system for differently-abled
users using gesture recognition and voice commands with
MediaPipe and OpenCV.

                </p>

                <div class="project-tags">

                    <span>Python</span>
                    <span>OpenCV</span>
                    <span>MediaPipe</span>

                </div>


            </div>

        </div>

        <!-- Project 3 -->

        <div class="project-card">

            <div class="project-image pexel">
                Pexel App
            </div>

            <div class="project-content">

                <h3>Pexel App</h3>

                <p>

A responsive Flutter application integrating REST APIs with
optimized data fetching, lazy loading and reusable UI
components.

                </p>

                <div class="project-tags">

                    <span>Flutter</span>
                    <span>Dart</span>
                    <span>REST API</span>

                </div>

            </div>

        </div>

    </div>

</section>

<!-- ================= ACHIEVEMENTS ================= -->

<section class="achievements" id="achievements">

    <h2 class="section-title">
        Achievements
    </h2>

    <p class="section-subtitle">
        Competitions, hackathons and milestones that shaped my learning journey.
    </p>

    <div class="achievement-grid">

        <div class="achievement-card">

            <div class="achievement-icon">
                🏆
            </div>

            <h3>Winner</h3>

            <h4>Make-a-thon 3.0</h4>

            <p>
                Developed an AI-powered RAG model for the NTRO department during the hackathon.
            </p>

        </div>

        <div class="achievement-card">

            <div class="achievement-icon">
                🥇
            </div>

            <h3>Winner</h3>

            <h4>Make-a-thon 1.0</h4>

            <p>
                Built a Voice and Gesture Controlled Gaming System for differently-abled users.
            </p>

        </div>

        <div class="achievement-card">

            <div class="achievement-icon">
                🌟
            </div>

            <h3>Finalist</h3>

            <h4>TNWISE 2025</h4>

            <p>
                Finalist under the Smart Assistive Technology theme with an innovative gaming solution.
            </p>

        </div>

        <div class="achievement-card">

            <div class="achievement-icon">
                🚀
            </div>

            <h3>Finalist</h3>

            <h4>Innothon '24</h4>

            <p>
                Developed a Job Recommendation Application during a statewide technical software hackathon.
            </p>

        </div>

    </div>

</section>

<!-- ================= CODING PROFILES ================= -->

<section class="coding" id="coding">

    <h2 class="section-title">
        Coding Profiles
    </h2>

    <p class="section-subtitle">
        Consistently improving my problem-solving skills through coding platforms.
    </p>

    <div class="coding-grid">

        <!-- LeetCode -->

        <div class="coding-card">

            <div class="coding-icon">
                💻
            </div>

            <h3>LeetCode</h3>

            <h1>230+</h1>

            <p>
                Problems Solved
            </p>

        </div>

        <!-- Skillrack -->

        <div class="coding-card">

            <div class="coding-icon">
                🏅
            </div>

            <h3>Skillrack</h3>

            <h1>1500+</h1>

            <p>
                Problems Solved
            </p>

            <div class="coding-extra">

                <span>382 Medals</span>

                <span>5 Certificates</span>

            </div>

        </div>

        <!-- HackerRank -->

        <div class="coding-card">

            <div class="coding-icon">
                ⚡
            </div>

            <h3>HackerRank</h3>

            <h1>50+</h1>

            <p>
                Programming Problems
            </p>

        </div>

    </div>

</section>

<!-- ================= CERTIFICATIONS ================= -->

<section class="certifications" id="certifications">

    <h2 class="section-title">
        Certifications
    </h2>

    <p class="section-subtitle">
        Courses and certifications that strengthened my technical foundation.
    </p>

    <div class="certificate-grid">

        <div class="certificate-card">

            <div class="certificate-icon">
                🎓
            </div>

            <h3>Frontend Developer</h3>

            <p>Infosys Springboard</p>

        </div>

        <div class="certificate-card">

            <div class="certificate-icon">
                📱
            </div>

            <h3>Introduction to Flutter</h3>

            <p>Infosys Springboard</p>

        </div>

        <div class="certificate-card">

            <div class="certificate-icon">
                🚀
            </div>

            <h3>Flutter & Dart</h3>

            <p>Coursera</p>

        </div>

        <div class="certificate-card">

            <div class="certificate-icon">
                🗄️
            </div>

            <h3>Introduction to MySQL</h3>

            <p>Scaler</p>

        </div>

        <div class="certificate-card">

            <div class="certificate-icon">
                📊
            </div>

            <h3>Introduction to Data Science</h3>

            <p>Cisco</p>

        </div>

        <div class="certificate-card">

            <div class="certificate-icon">
                ☕
            </div>

            <h3>Programming in Java & C</h3>

            <p>NPTEL</p>

        </div>

    </div>

</section>

<!-- ================= CONTACT ================= -->

<section class="contact" id="contact">

    <h2 class="section-title">
        Get In Touch
    </h2>

    <p class="section-subtitle">
        I'm always open to internships, collaborations, and exciting opportunities.
    </p>

    <div class="contact-container">

        <!-- LEFT -->

        <div class="contact-info">

            <div class="contact-card">

                <h3>Let's Connect</h3>

                <p>
                    Feel free to reach out for internships, projects or collaborations.
                </p>

                <div class="contact-item">

                    <span>📧</span>

                    <div>

                        <h4>Email</h4>

                        <p>ashwiniashwir@gmail.com</p>

                    </div>

                </div>

                <div class="contact-item">

                    <span>📱</span>

                    <div>

                        <h4>Phone</h4>

                        <p>+91 8778874505</p>

                    </div>

                </div>

                <div class="contact-item">

                    <span>📍</span>

                    <div>

                        <h4>Location</h4>

                        <p>Chennai, Tamil Nadu</p>

                    </div>

                </div>

                <div class="social-links">

                    <a href="https://github.com/Ashwini-R29" target="_blank">GitHub</a>

                    <a href="https://www.linkedin.com/in/ashwini-r-1756b4295/" target="_blank">LinkedIn</a>

                </div>

            

            </div>

        </div>

        <!-- RIGHT -->

        <div class="contact-form">

            <form action="https://formsubmit.co/ashwiniashwir@gmail.com" method="POST">

    <input
        type="text"
        name="name"
        placeholder="Your Name"
        required>

    <input
        type="email"
        name="email"
        placeholder="Your Email"
        required>

    <textarea
        name="message"
        rows="6"
        placeholder="Your Message"
        required></textarea>

    <!-- Disable Captcha -->
    <input type="hidden" name="_captcha" value="false">

    <!-- Subject -->
    <input type="hidden" name="_subject" value="New Portfolio Contact Message">

    <!-- Redirect after submit -->
    <input type="hidden" name="_next" value="https://portfolio-phi-steel-q0cem4tv2d.vercel.app/">

    <button type="submit">
        Send Message
    </button>

</form>

        </div>

    </div>

</section>

<!-- FOOTER -->

<footer>

    <h3>Ashwini R</h3>

    <p>
        Frontend Developer | React Developer | Flutter Developer
    </p>

    <p class="copyright">
        © 2026 Ashwini R. All Rights Reserved.
    </p>

</footer>

`;