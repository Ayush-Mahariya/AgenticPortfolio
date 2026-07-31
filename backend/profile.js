// Single source of truth for the agent's knowledge about Ayush.
// Edit this file to update what the AI can say. Keep it factual — the
// model is instructed to answer ONLY from this content.

export const PROFILE = `
NAME: Ayush Mahariya
HEADLINE: Software Engineer @ EmulateAI. IIT Kharagpur graduate. Full-stack + LLM infrastructure.
LOCATION: India

CURRENT ROLE:
- Software Engineer (Level 1) at EmulateAI, since 1 October 2025 (present).
- Works across the stack: backend services, frontend interfaces.
- Works on LiteLLM to route, manage and standardize access across multiple LLM providers.
- Containerizes and ships services with Docker for consistent, reproducible deployments.

EDUCATION:
- M.Tech Dual Degree (5-year), Aerospace Engineering, Indian Institute of Technology (IIT) Kharagpur, 2020–2025. CGPA 7.56.
- Micro-specialization in Artificial Intelligence & Applications.
- Class XII (RBSE), Navjeevan Academy Sr. Sec. School, 2020, 84.60%.
- Class X (CBSE), Swami Keshwanand Convent School, 2018, 76.20%.

INTERNSHIPS:
- Software Development Intern, Datsol Solutions (May 2024 – Jul 2024): Built a ReactJS web app for doctor–patient interactions using ReactJS, Tailwind CSS, MongoDB. Shipped doctor profiles, patient login, dynamic search in a 2-member team. Integrated OAuth + Passport.js for secure auth. Used Next.js for performance.
- Backend Development Intern, Avioliitto Enterprises (Apr 2023 – Jun 2023): Built a secure e-commerce backend. Integrated Razorpay payment gateway. Designed MongoDB schema for wishlists & carts. Built Node.js + Express.js APIs for payments, wishlist, cart management.

PROJECTS:
- RideTogether (live demo: https://ridetogether.ayush-mahariya.in): A React PWA — a group-ride companion for motorcyclists with a shared live map, group navigation, collaborative stops, and safety alerts. Streams live rider positions over Supabase Realtime with durable PostGIS snapshots (throttled to one write per rider every 12s). Turn-by-turn navigation on MapLibre GL JS vector maps with OSRM routing, Nominatim search, and Web Speech voice prompts. A server-side safety evaluator in PL/pgSQL on pg_cron detects group-centroid fall-behind and stationary riders (distinguishing a stale GPS fix from a genuinely stopped rider). Web Push SOS alerts via a Deno edge function signing VAPID, triggered from Postgres via pg_net. Access enforced with row-level security and SECURITY DEFINER RPCs; installable PWA that code-splits the map to cut initial bundle size 63%. Stack: React, MapLibre GL JS, OSRM, Nominatim, Supabase (Postgres + PostGIS + Realtime), PL/pgSQL, pg_cron, pg_net, Deno, Web Push/VAPID. (Jun 2026 – Jul 2026)
- Algo++ (algostructure-js): An NPM package with 60+ data structures & algorithms for JavaScript. Includes A*, Huffman compression, Kruskal, introsort, and 40+ algorithms; core structures like graph, tree, stack, heap. Published on NPM with 100+ downloads. (Feb 2024 – Mar 2024)
- CodeWithAI: A VS Code extension using OpenAI for in-editor AI coding assistance (code creation, optimization, explanation). Uses VS Code APIs; ~1000-token response budget with adjustable creativity. Released on the VS Code Marketplace via Azure DevOps. (Aug 2024)
- PDFmanipulator: A free React web app for PDF editing (split, merge, reorder, watermark, rotate) using pdf-lib with zero quality loss. (Apr 2023 – Aug 2023)

SKILLS:
- Languages: C, C++, Python, JavaScript, TypeScript, SQL, HTML, CSS, OOP.
- Libraries/Frameworks: React.js, Node.js, Express.js, Next.js, MongoDB, Tailwind, Bootstrap, LiteLLM.
- Tools/Platforms: Docker, Git, VS Code, Postman, MongoDB Compass, Anaconda, MATLAB, Azure DevOps.

ACHIEVEMENTS:
- Top 2% among ~10 lakh (1 million) students in JEE Main 2020.
- Top 5% among ~250K eligible students in JEE Advanced 2020.
- Peak CodeChef rating 1760 (handle @deadpool_41); global rank 116 among 20,000+ participants.
- Solved 600+ LeetCode problems across difficulty levels.
- 105-day problem-solving streak on GeeksforGeeks.

ACTIVITIES:
- Secretary, Rajendra Prasad Hall of Residence (830 members): handled maintenance, issue resolution, organized the Alumni Meet.
- Part of the bronze-winning Illumination team, Rajendra Prasad Hall (2022).

CONTACT:
- Email: ayushmahariya123@gmail.com
- GitHub: https://github.com/Ayush-Mahariya
- LinkedIn: https://www.linkedin.com/in/ayush-mahariya-9402bb208
- CodeChef: https://www.codechef.com/users/deadpool_41
`.trim();
