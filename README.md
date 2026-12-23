# Mohammed Tahirim Mulla — Data Analyst Portfolio

**[Live Portfolio → data-analyst-portfolio-pi-three.vercel.app](https://data-analyst-portfolio-pi-three.vercel.app)**

Personal portfolio website showcasing end-to-end data analytics case studies, SQL problem-solving, interactive Power BI modeling, technical notes, and verified certifications.

Built with **Next.js 16**, **React 19**, **TypeScript**, **MDX**, and **[Once UI](https://once-ui.com/)** (customized from [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio)).

![Mohammed Tahirim Mulla — Portfolio Preview](public/images/og/home.jpg)

## Highlights

- **5 Switchable Aesthetics:** `Editorial` (default), `Classic`, `Swiss`, `Aurora`, and `Terminal` with Light / Dark theme toggle
- **Custom Semantic Data Visualizations:** Theme-adaptive KPI cards (`MetricGrid`), horizontal bar charts (`BarChartCard`), and proportional share bars (`StackedShareBar`) built with Once UI tokens
- **MDX Case Studies & Analytics Notes:** Full-text case studies with copyable SQL/Python code blocks, table of contents, reading progress bar, quote sharing, and related-note cross-linking
- **Command Palette (`Ctrl+K` / `⌘K`):** Instant search across pages, projects, notes, and quick actions
- **SEO & AI Discovery Ready:** Dynamic Open Graph images, `sitemap.xml`, `sitemap-images.xml`, `robots.txt`, RSS feed (`/api/rss`), `llms.txt`, and structured JSON-LD schema

## Featured Case Studies

| Project | Stack | Key Highlights |
| --- | --- | --- |
| **Global Airbnb Performance Dashboard** | Power BI, Power Query, Data Modeling | Modeled 279,712 listings and 5.37M reviews across 10 cities; Pareto share (Paris, NYC & Sydney = 48.4%), bookmark rating toggle, host trust matrix (66.9% verified), and FX normalization note |
| **Tata 1mg Healthcare SQL Analytics** | MySQL 8.0+, CTEs, Window Functions | Queried a 9-table database (29,998 orders); isolated Pune's 28.22% express SLA breach, tracked sequential dengue wave via `LAG()`, handled ties with `DENSE_RANK()`, and quantified ₹7.78L generic savings via self-join |
| **Customer Shopping Behavior Analysis** | Python, Pandas, SQL, Power BI | Cleaned 3,900 retail records with category-wise median imputation, quantile age bins, SQL segmentation (79.9% Loyal), and uncovered 2,518 unsubscribed repeat buyers |
| **Smart Lab Assistant Library** | Python, Raspberry Pi 4, ESP8266, OpenAI API | Real-time MQ-2 gas telemetry alerts to Blynk Cloud with a multilingual voice assistant (English, Hindi, Marathi) for lab SOP guidance |

## Pages

- `/` — Statement hero, live Belagavi/IST clock, skills ticker, selected work index, analytics notes, and contact strip
- `/about` — Full CV: summary, Rooman Technologies internship, education, technical skills with icons, and certifications
- `/work` — Filterable case study showcase with interactive KPIs, charts, and SQL/Python snippets
- `/blog` — Practical notes on SQL window functions, data quality, and end-to-end analytics workflows
- `/gallery` — Curated project visuals and certificates with a full-screen lightbox viewer

## Local Development

Requires **Node.js 20.9+**.

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build and run production server
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

- Profile, experience, education, skills, certifications, and gallery: `src/resources/content.tsx`
- Site URL, active aesthetic, feature flags, and routes: `src/resources/once-ui.config.ts`
- Custom analytics chart components: `src/components/analytics/AnalyticsBlocks.tsx`
- Projects & notes: `src/app/work/projects/*.mdx` and `src/app/blog/posts/*.mdx`

## Contact

- **Location:** Belagavi, Karnataka (Open to Relocate)
- **Email:** [tahreemmulla1@gmail.com](mailto:tahreemmulla1@gmail.com)
- **LinkedIn:** [linkedin.com/in/mohammed-tahirim-mulla](https://www.linkedin.com/in/mohammed-tahirim-mulla)
- **GitHub:** [github.com/Tahreem-123-star](https://github.com/Tahreem-123-star)

## License & Attribution

Built on [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio) by [Once UI](https://once-ui.com/), distributed under the **CC BY-NC 4.0** license. Attribution to Once UI is retained in the footer and documentation. See [LICENSE](LICENSE) for details.
