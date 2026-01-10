<h1>🏷️ Project Title</h1>
<h2>Enterprise-Scale Unified Business Intelligence & Lead Mining Engine</h2>
<p>
Cloud-native data extraction and business intelligence platform that aggregates and normalizes high-volume lead data from
Google Maps APIs, Google My Business via Playwright, and arbitrary websites using distributed BullMQ queues, Redis, MongoDB Atlas, and TypeScript.
</p>
<hr>

<h1>🧾 Executive Summary</h1>
<p>
This project implements a high-performance, production-grade, unified data extraction system capable of scraping, parsing, normalizing, and storing business-related data from:</p>
<ul>
<li>Google Maps Places API</li>
<li>Google My Business Keyword Search (Browser Automation)</li>
<li>General Web Data Extraction (Dynamic & Static Websites)</li>
</ul>
<p>
The system supports concurrency, scaling, structured storage, job monitoring, and async processing using BullMQ + Redis. It stores normalized business entities in MongoDB Atlas and exposes a REST API for job orchestration, analytics, and future CRM integration for Saubh Tech Campaign automation and lead enrichment.
</p>

<hr>

<h1>🧩 Project Overview</h1>
<p>
A scalable backend system that extracts and normalizes business details like name, address, phone, website, ratings, maps links, reviews, geo-coordinates, categories, operational data, and metadata. Uses APIs + Browser Automation + Web Scraping with clean storage and async processing.
</p>

<hr>

<h1>🎯 Objectives & Goals</h1>
<ul>
<li>Extract high-quality lead/business data</li>
<li>Process scraping asynchronously using a Queue Worker</li>
<li>Normalize heterogeneous sources into a single <code>Place</code> model</li>
<li>Provide REST APIs for CRM ingestion</li>
<li>Enable scaling via distributed workers & Redis</li>
</ul>

<hr>

<h1>✅ Acceptance Criteria</h1>
<ul>
<li>Google Maps data extracted & saved in MongoDB</li>
<li>GMB keyword scraping operational via Playwright Worker</li>
<li>Web scraping support for business websites</li>
<li>No blocking or synchronous bottlenecks</li>
<li>Queue must retry failed jobs</li>
<li>MongoDB must store normalized structure</li>
<li>Testable via curl, Postman, or API calls</li>
</ul>

<hr>

<h1>💻 Prerequisites</h1>
<ul>
<li>Node.js: >= 18.x</li>
<li>TypeScript: >= 5.x</li>
<li>MongoDB Atlas account</li>
<li>Google Maps API Key (Billing Enabled)</li>
<li>Redis Server or Memurai (Windows)</li>
<li>Playwright (Installed Automatically)</li>
</ul>

<hr>

<h1>⚙️ Installation & Setup</h1>
<pre>
git clone &lt;repo_url&gt;
cd backend
npm install
npx playwright install

# .env
PORT=5000
REDIS_HOST=localhost
REDIS_PORT=6379
MONGO_URI=mongodb+srv://...
GOOGLE_MAPS_API_KEY=xxxx
</pre>

<pre>
npm run dev
npx ts-node src/queue/extractWorker.ts
</pre>

<hr>

<h1>🔗 API Documentation</h1>
<table>
<tr><th>Method</th><th>Endpoint</th><th>Description</th></tr>
<tr><td>POST</td><td>/extract/google-maps</td><td>Triggers Google Places API extraction</td></tr>
<tr><td>POST</td><td>/extract/google-my-business</td><td>Triggers Playwright-based GMB scraping</td></tr>
<tr><td>POST</td><td>/extract/web-scrape</td><td>Triggers generic website extraction</td></tr>
</table>

<pre>
Client → Express API → BullMQ Queue → Worker → MongoDB Atlas
</pre>

<hr>

<h1>🖥️ UI / Frontend (Scope Placeholder)</h1>
<p><i>The frontend is intended for CRM visualization and trigger control. This backend supports any UI (Next.js recommended).</i></p>
<ul>
<li>Dashboard → Trigger extraction jobs</li>
<li>Display result table linked to MongoDB</li>
<li>Filter by keyword, listId, location</li>
<li>Network calls via fetch or axios</li>
<li>Styling through Tailwind / MUI</li>
</ul>

<hr>

<h1>🔢 Status Codes</h1>
<ul>
<li><b>200</b> Success / Data Found</li>
<li><b>202</b> Accepted (Job Queued)</li>
<li><b>400</b> Bad Input</li>
<li><b>401/403</b> Forbidden / Unauthorized API Key</li>
<li><b>404</b> Invalid Resource</li>
<li><b>500</b> Server Error / Worker Failure</li>
</ul>

<hr>

<h1>🚀 Features</h1>
<p>
This platform is designed as a full-scale enterprise data intelligence system that transforms raw web signals
into structured, CRM-ready business entities.
</p>
<ul>
<li><b>Multi-Source Data Mining</b> – Simultaneously extracts data from Google Maps API, Google My Business via Playwright, and generic websites.</li>
<li><b>Distributed Job Processing</b> – Uses BullMQ with Redis to process millions of extraction jobs asynchronously.</li>
<li><b>High-Volume Lead Generation</b> – Built for bulk keyword, location, and category based business discovery.</li>
<li><b>Unified Data Model</b> – Normalizes heterogeneous data into a single <code>Place</code> schema.</li>
<li><b>Fault Tolerance</b> – Automatic retries, job recovery, and dead-letter queues.</li>
<li><b>Cloud Native</b> – Works on Vercel, Docker, Kubernetes, and serverless platforms.</li>
<li><b>CRM & Analytics Ready</b> – Outputs structured data for enrichment, scoring, and sales pipelines.</li>
</ul>

<pre>
[Raw Web Data]
        ↓
[APIs + Browser Automation]
        ↓
[Normalized Business Intelligence]
</pre>
</section>

<hr>

<h1>🧱 Tech Stack & Architecture</h1>

<table>
<tr><th>Layer</th><th>Technology</th><th>Role</th></tr>
<tr><td>API Gateway</td><td>Express.js + TypeScript</td><td>Accepts extraction requests</td></tr>
<tr><td>Queue</td><td>BullMQ + Redis</td><td>Distributed job orchestration</td></tr>
<tr><td>Scraping</td><td>Google Places API, Playwright</td><td>Data acquisition</td></tr>
<tr><td>Processing</td><td>Node.js Workers</td><td>Normalization & validation</td></tr>
<tr><td>Storage</td><td>MongoDB Atlas</td><td>Unified business records</td></tr>
<tr><td>Cloud</td><td>Vercel, Atlas, Redis Cloud</td><td>Production deployment</td></tr>
</table>

<pre>
[Client]
    ↓
[Express API]
    ↓
[BullMQ Queue] ⇆ [Redis]
    ↓
[Distributed Workers]
    ↓
[Scraping Engines]
    ↓
[MongoDB Atlas]
</pre>
</section>

<hr>

<h1>🛠️ Workflow & Implementation</h1>

<pre>
1. User submits keyword + location
2. Express validates and queues job
3. Redis stores job metadata
4. Worker picks job
5. API / Browser scraping runs
6. Data normalized to Place schema
7. MongoDB Atlas stores results
8. Job status updated
9. CRM or dashboard consumes data
</pre>

<pre>
[User]
   ↓
[API Request]
   ↓
[Queue]
   ↓
[Worker]
   ↓
[Scrapers]
   ↓
[Normalizer]
   ↓
[Database]
</pre>
</section>

<hr>

<h1>🧪 Testing & Validation</h1>
<table>
<tr><th>ID</th><th>Test Area</th><th>Command</th><th>Expected Output</th><th>Explanation</th></tr>
<tr><td>T-01</td><td>Queue Trigger</td><td>curl POST /extract/google-maps</td><td>success=true, jobId</td><td>Request is accepted async</td></tr>
<tr><td>T-02</td><td>DB Insert</td><td>Check Mongo Atlas</td><td>50 docs saved</td><td>Normalized data persisted</td></tr>
<tr><td>T-03</td><td>Worker Logs</td><td>npx ts-node worker</td><td>Processing Job, Completed</td><td>Worker fetches & saves</td></tr>
<tr><td>T-04</td><td>ENV Load</td><td>console.log(process.env)</td><td>All keys visible</td><td>Secrets loaded</td></tr>
<tr><td>T-05</td><td>Redis Ping</td><td>memurai-cli ping</td><td>PONG</td><td>Queue backend alive</td></tr>
</table>

<hr>

<h1>🔍 Validation Summary</h1>
<ul>
<li>Google Maps → ✔ Data fetched and saved</li>
<li>MongoDB Atlas → ✔ Correct database and collection</li>
<li>Queue + Redis/Memurai → ✔ Functional</li>
<li>Worker → ✔ Async job execution complete</li>
<li>API → ✔ Accepting requests & returning job status</li>
</ul>

<hr>

<h1>🧰 Verification Tools & Commands</h1>
<ul>
<li>Postman / Thunder Client</li>
<li>memurai-cli → <code>ping</code></li>
<li>MongoDB Compass → visual DB checks</li>
<li>Google Cloud API console quotas</li>
<li>Browser DevTools for Playwright debug</li>
</ul>

<hr>

<h1>🧯 Troubleshooting & Debugging</h1>
<ul>
<li><b>No API results?</b> Enable billing and Places API (New)</li>
<li><b>Worker not saving?</b> Ensure <code>MONGO_URI</code> includes DB name</li>
<li><b>Queue Idle?</b> Start Memurai/Redis first</li>
<li><b>Browser blocked?</b> Change User-Agent + use proxy</li>
<li><b>Rate limit reached?</b> Add delay & limiter</li>
</ul>

<hr>

<h1>🔒 Security & Secrets</h1>
<ul>
<li>Never commit .env to Git</li>
<li>Use IP Whitelisting for MongoDB</li>
<li>Restrict Google API to <code>IP + Domain</code></li>
<li>Use HTTPS for remote Worker</li>
<li>Rotate keys quarterly</li>
</ul>

<hr>

<h1>☁️ Deployment (Vercel)</h1>
<ul>
<li>Build as Node backend serverless APIs</li>
<li>Store secrets in Vercel’s environment variables</li>
<li>Use external worker deployment (separate process)</li>
<li>MongoDB connects via cloud URI</li>
</ul>

<hr>

<h1>⚡ Quick-Start Cheat Sheet</h1>
<pre>
npm run dev
npx ts-node src/queue/extractWorker.ts
curl -X POST http://localhost:5000/extract/google-maps
memurai-cli ping
</pre>

<hr>

<h1>🧾 Usage Notes</h1>
<ul>
<li>Extraction is asynchronous</li>
<li>Worker must be kept running</li>
<li>GMB scraping may require proxies</li>
<li>Quota costs apply for Google</li>
</ul>

<hr>

<h1>🧠 Performance & Optimization</h1>
<ul>
<li>Reuse Playwright browser contexts (browserPool)</li>
<li>Batch DB writes using <code>bulkWrite</code></li>
<li>Normalize schema once, extend via metadata</li>
<li>Use distributed workers for scale</li>
</ul>

<hr>

<h1>🌟 Enhancements & Features</h1>
<ul>
<li>Admin Dashboard with job tracking</li>
<li>CRON scheduling for auto scraping</li>
<li>Advanced analytics / Lead scoring</li>
<li>CSV / Excel export via API</li>
<li>S3 media scraping support</li>
</ul>

<hr>

<h1>🧩 Maintenance & Future Work</h1>
<ul>
<li>Refactor into microservices if scaling grows</li>
<li>Add billing monitoring for API usage</li>
<li>Integrate lead enrichment services</li>
</ul>

<hr>

<h1>🏆 Key Achievements</h1>
<ul>
<li>Fully functional enterprise scraper</li>
<li>Normalized data model</li>
<li>Async queues with retries</li>
<li>Browser & API integration</li>
<li>Production-ready & secure</li>
</ul>

<hr>

<section>
<h1>🧮 High-Level Architecture</h1>

<pre>
┌─────────────┐
│ UI / CRM    │
└─────┬───────┘
      ↓
┌─────────────┐
│ Express API │
└─────┬───────┘
      ↓
┌─────────────┐
│ BullMQ      │
│ Redis       │
└─────┬───────┘
      ↓
┌─────────────────────┐
│ Distributed Workers │
└─────┬───────────────┘
      ↓
┌─────────────────────┐
│ Scraping Engines    │
│ (API + Browser)     │
└─────┬───────────────┘
      ↓
┌─────────────┐
│ MongoDB     │
└─────────────┘
</pre>
</section>
<hr>

<h1>🗂️ Project Structure</h1>

<pre>
backend/
└── src/
    ├── modules/
    │   ├── google-maps/
    │   ├── google-my-business/
    │   └── web-scraping/
    ├── queue/
    │   ├── queue.ts
    │   └── extractWorker.ts
    ├── database/
    │   └── place.model.ts
    ├── routes/
    │   └── extract.routes.ts
    ├── utils/
    ├── app.ts
    └── server.ts
</pre>

<p>
This modular structure allows each extraction engine to evolve independently while sharing
a common queue, database, and orchestration layer.
</p>

</section>

<hr>

<h1>🧭 How to Demonstrate Live</h1>
<ol>
<li>Run Memurai/Redis</li>
<li>Run Backend API → <code>npm run dev</code></li>
<li>Run Worker → <code>npx ts-node src/queue/extractWorker.ts</code></li>
<li>Send POST API request via curl to trigger scraping</li>
<li>Show MongoDB Atlas documents ingestion live</li>
</ol>

<hr>

<h1>💡 Summary, Closure & Compliance</h1>
<p>
All requirements of Saubh Tech Campaign data extraction pipeline are met with future-proof scalability, asynchronous processing, secure cloud storage, and enterprise compliance for data access, API billing, and storage privacy. System is production-ready and extendable to CRM, lead scoring, or marketing automation pipelines with minimal changes.
</p>

</body>
</html>
