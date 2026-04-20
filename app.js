const { useState, useEffect, useRef } = React;

const STORAGE_KEY = "dev_routine_v2";

const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

const SCHEDULE = {
  Monday: {
    focus: "HTML Foundations",
    blocks: [
      {
        type: "html", time: "7:00 – 8:00 AM", title: "HTML Structure & Semantics",
        tasks: [
          "Learn HTML5 boilerplate",
          "Practice semantic tags (header, main, section, article)",
          "Build a simple webpage skeleton"
        ]
      },
      { type: "break", time: "8:00 – 8:15 AM", title: "☕ Break", tasks: [] },
      {
        type: "js", time: "8:15 – 9:30 AM", title: "JavaScript Basics",
        tasks: [
          "Variables: var, let, const",
          "Data types & type coercion",
          "Functions & arrow functions"
        ]
      },
      {
        type: "css", time: "6:00 – 7:00 PM", title: "CSS Basics",
        tasks: [
          "Selectors, specificity & the cascade",
          "Box model deep dive",
          "Display: block, inline, inline-block"
        ]
      },
    ]
  },
  Tuesday: {
    focus: "Forms, Flexbox & DOM",
    blocks: [
      {
        type: "html", time: "7:00 – 8:00 AM", title: "HTML Forms & Media",
        tasks: [
          "All input types & attributes",
          "Form validation (required, pattern)",
          "Embed images, audio, video"
        ]
      },
      { type: "break", time: "8:00 – 8:15 AM", title: "☕ Break", tasks: [] },
      {
        type: "css", time: "8:15 – 9:30 AM", title: "CSS Flexbox",
        tasks: [
          "flex-direction, justify-content, align-items",
          "flex-wrap & align-content",
          "Build a navbar with Flexbox"
        ]
      },
      {
        type: "js", time: "6:00 – 7:00 PM", title: "DOM Manipulation",
        tasks: [
          "querySelector & querySelectorAll",
          "createElement, appendChild, innerHTML",
          "Handle click & keyboard events"
        ]
      },
    ]
  },
  Wednesday: {
    focus: "Layout & JS Logic",
    blocks: [
      {
        type: "css", time: "7:00 – 8:00 AM", title: "CSS Grid",
        tasks: [
          "grid-template-columns & rows",
          "grid-area & named areas",
          "Build a responsive page layout"
        ]
      },
      { type: "break", time: "8:00 – 8:15 AM", title: "☕ Break", tasks: [] },
      {
        type: "js", time: "8:15 – 9:30 AM", title: "JS Arrays & Objects",
        tasks: [
          "map, filter, reduce, forEach",
          "Destructuring & spread operator",
          "Object methods & JSON.parse/stringify"
        ]
      },
      {
        type: "html", time: "6:00 – 7:00 PM", title: "Accessibility & SEO",
        tasks: [
          "ARIA roles & labels",
          "Meta tags for SEO",
          "Alt text & keyboard navigation"
        ]
      },
    ]
  },
  Thursday: {
    focus: "Async JS & Responsive CSS",
    blocks: [
      {
        type: "js", time: "7:00 – 8:30 AM", title: "Async JavaScript",
        tasks: [
          "Promises & .then()/.catch()",
          "async / await syntax",
          "fetch() API — GET & POST requests"
        ]
      },
      { type: "break", time: "8:30 – 8:45 AM", title: "☕ Break", tasks: [] },
      {
        type: "css", time: "8:45 – 9:30 AM", title: "Responsive Design",
        tasks: [
          "Media queries (mobile-first)",
          "clamp(), rem vs px vs em",
          "Responsive images & fluid typography"
        ]
      },
      {
        type: "react", time: "6:00 – 7:00 PM", title: "React Intro",
        tasks: [
          "What is React & why use it?",
          "Create React App / Vite setup",
          "JSX syntax & rules"
        ]
      },
    ]
  },
  Friday: {
    focus: "React Core Concepts",
    blocks: [
      {
        type: "react", time: "7:00 – 9:00 AM", title: "React Components & Props",
        tasks: [
          "Functional components",
          "Props — passing & destructuring",
          "Component composition & children"
        ]
      },
      { type: "break", time: "9:00 – 9:15 AM", title: "☕ Break", tasks: [] },
      {
        type: "react", time: "9:15 – 10:00 AM", title: "useState Hook",
        tasks: [
          "Basic state with useState",
          "Controlled inputs",
          "Conditional rendering"
        ]
      },
      {
        type: "js", time: "6:00 – 7:00 PM", title: "JS Modules & ES6+",
        tasks: [
          "import / export syntax",
          "Classes & prototypes",
          "Optional chaining & nullish coalescing"
        ]
      },
    ]
  },
  Saturday: {
    focus: "React Hooks + Mini Project",
    blocks: [
      {
        type: "react", time: "9:00 – 10:30 AM", title: "useEffect & Data Fetching",
        tasks: [
          "useEffect syntax & deps array",
          "Fetch data from a public API",
          "Handle loading & error states"
        ]
      },
      { type: "break", time: "10:30 – 10:45 AM", title: "☕ Break", tasks: [] },
      {
        type: "react", time: "10:45 AM – 12:30 PM", title: "Mini Project: Todo App",
        tasks: [
          "Build a full Todo app",
          "Add / remove / toggle tasks",
          "Style with CSS modules or inline styles"
        ]
      },
      {
        type: "css", time: "3:00 – 4:00 PM", title: "CSS Animations",
        tasks: [
          "@keyframes & animation properties",
          "Transition on hover & focus",
          "Animate your Todo app"
        ]
      },
    ]
  },
  Sunday: {
    focus: "Review, Practice & Plan",
    blocks: [
      {
        type: "js", time: "10:00 – 11:00 AM", title: "JS Problem Solving",
        tasks: [
          "Solve 3 easy problems on Codewars/LeetCode",
          "Review array & string methods",
          "Debug previous exercises"
        ]
      },
      { type: "break", time: "11:00 – 11:15 AM", title: "☕ Break", tasks: [] },
      {
        type: "react", time: "11:15 AM – 12:30 PM", title: "Weekly React Review",
        tasks: [
          "Refactor mini project code",
          "Add React Router (basic navigation)",
          "Read React docs for 30 min"
        ]
      },
      {
        type: "html", time: "3:00 – 4:00 PM", title: "Portfolio Page",
        tasks: [
          "Build or update your portfolio",
          "Apply HTML + CSS + JS skills",
          "Push to GitHub Pages"
        ]
      },
    ]
  }
};

const BADGE_CLASS = { html:"badge-html", css:"badge-css", js:"badge-js", react:"badge-react", break:"badge-break" };
const BLOCK_CLASS = { html:"html", css:"css", js:"js", react:"react", break:"break" };

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch (e) {
    console.warn("Failed to load progress:", e);
    return {};
  }
}

function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn("Failed to save progress:", e);
  }
}

function App() {
  const [activeDay, setActiveDay] = useState("Monday");
  const [activeTab, setActiveTab] = useState("routine");
  const [done, setDone] = useState(loadProgress);
  const [saveMsg, setSaveMsg] = useState("");
  const saveTimer = useRef(null);

  useEffect(() => {
    saveProgress(done);
    setSaveMsg("✅ Progress saved!");
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => setSaveMsg(""), 2000);
  }, [done]);

  const toggleTask = (day, blockIdx, taskIdx) => {
    const key = `${day}__${blockIdx}__${taskIdx}`;
    setDone(prev => {
      const updated = { ...prev, [key]: !prev[key] };
      return updated;
    });
  };

  const totalTasks = Object.values(SCHEDULE).reduce((acc, d) =>
    acc + d.blocks.reduce((a, b) => a + b.tasks.length, 0), 0);
  const doneTasks = Object.keys(done).filter(k => done[k]).length;
  const progress = Math.round((doneTasks / totalTasks) * 100);

  const getDayProgress = (day) => {
    const dayBlocks = SCHEDULE[day].blocks;
    let total = 0, completed = 0;
    dayBlocks.forEach((block, bi) => {
      block.tasks.forEach((_, ti) => {
        total++;
        const key = `${day}__${bi}__${ti}`;
        if (done[key]) completed++;
      });
    });
    return total === 0 ? 0 : Math.round((completed / total) * 100);
  };

  const handleReset = () => {
    if (window.confirm("Reset ALL progress? This cannot be undone.")) {
      setDone({});
    }
  };

  const dayData = SCHEDULE[activeDay];

  return (
    <div>
      <div className="header">
        <h1>🚀 Dev Learning Routine</h1>
        <p>HTML · CSS · JavaScript · React — Daily Schedule</p>
      </div>

      <div className="progress-bar-container">
        <div className="progress-info">
          <span>📊 Weekly Progress</span>
          <span>{doneTasks} / {totalTasks} tasks — {progress}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="tabs">
        {["routine","roadmap"].map(t => (
          <button key={t} className={`tab-btn ${activeTab === t ? "active" : ""}`}
            onClick={() => setActiveTab(t)}>
            {t === "routine" ? "📅 Daily Routine" : "🗺️ Learning Roadmap"}
          </button>
        ))}
      </div>

      {activeTab === "routine" && (
        <>
          <div className="tabs">
            {DAYS.map(d => {
              const pct = getDayProgress(d);
              return (
                <button key={d}
                  className={`tab-btn ${activeDay === d ? "active" : ""}`}
                  onClick={() => setActiveDay(d)}
                  title={`${d}: ${pct}% done`}>
                  {d.slice(0,3)} {pct === 100 ? "✅" : pct > 0 ? `${pct}%` : ""}
                </button>
              );
            })}
          </div>

          <div className="section-title">
            {activeDay} — {dayData.focus}
          </div>

          {dayData.blocks.map((block, bi) => (
            <div key={bi} className={`time-block ${BLOCK_CLASS[block.type]}`}>
              <div className="block-header">
                <span className="block-title">{block.title}</span>
                <span className={`block-badge ${BADGE_CLASS[block.type]}`}>{block.type}</span>
              </div>
              <div className="block-time">{block.time}</div>

              {block.tasks.length > 0 && (
                <div className="block-tasks">
                  {block.tasks.map((task, ti) => {
                    const key = `${activeDay}__${bi}__${ti}`;
                    const isDone = !!done[key];
                    return (
                      <div
                        key={ti}
                        className={`task-item ${isDone ? "done" : ""}`}
                        onClick={() => toggleTask(activeDay, bi, ti)}
                      >
                        <div className="task-checkbox">
                          {isDone && <span className="check-icon">✓</span>}
                        </div>
                        <span className="task-text">{task}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}

          <div className="save-indicator">{saveMsg}</div>

          <div className="tip-box">
            <strong>💡 Daily Tip:</strong> Always code along — never just read or watch. After each block, close your notes and rebuild it from scratch. The struggle is the learning.
          </div>

          <div className="bottom-actions">
            <button className="reset-btn" onClick={handleReset}>
              🗑️ Reset All Progress
            </button>
          </div>
        </>
      )}

      {activeTab === "roadmap" && (
        <div className="roadmap-grid">
          {[
            {
              title: "🟠 HTML", color: "#e34c26",
              skills: [
                { name: "Boilerplate & Structure", week: 1 },
                { name: "Semantic Elements", week: 1 },
                { name: "Forms & Validation", week: 1 },
                { name: "Tables & Lists", week: 1 },
                { name: "Accessibility (ARIA)", week: 2 },
                { name: "SEO Meta Tags", week: 2 },
                { name: "Canvas & SVG basics", week: 4 },
              ]
            },
            {
              title: "🔵 CSS", color: "#264de4",
              skills: [
                { name: "Selectors & Specificity", week: 1 },
                { name: "Box Model", week: 1 },
                { name: "Flexbox", week: 1 },
                { name: "CSS Grid", week: 2 },
                { name: "Responsive / Media Queries", week: 2 },
                { name: "Animations & Transitions", week: 3 },
                { name: "CSS Variables", week: 3 },
                { name: "CSS Modules / Tailwind", week: 4 },
              ]
            },
            {
              title: "🟡 JavaScript", color: "#f7df1e",
              skills: [
                { name: "Variables, Types & Functions", week: 1 },
                { name: "Arrays & Objects", week: 1 },
                { name: "DOM Manipulation", week: 2 },
                { name: "Events & Event Delegation", week: 2 },
                { name: "Async / Promises / Await", week: 2 },
                { name: "Fetch API & REST", week: 3 },
                { name: "ES6+ Modules", week: 3 },
                { name: "Error Handling", week: 3 },
                { name: "LocalStorage", week: 4 },
              ]
            },
            {
              title: "🩵 React", color: "#00d4ff",
              skills: [
                { name: "JSX & Components", week: 3 },
                { name: "Props & State (useState)", week: 3 },
                { name: "useEffect Hook", week: 3 },
                { name: "Conditional Rendering", week: 3 },
                { name: "Lists & Keys", week: 4 },
                { name: "React Router", week: 4 },
                { name: "Context API", week: 5 },
                { name: "Custom Hooks", week: 5 },
                { name: "useReducer", week: 6 },
              ]
            }
          ].map((card, ci) => (
            <div key={ci} className="roadmap-card">
              <h3 style={{ color: card.color }}>{card.title}</h3>
              {card.skills.map((s, si) => (
                <div key={si} className="skill-item">
                  <div className="skill-row">
                    <div className="skill-dot" style={{ background: card.color }} />
                    {s.name}
                  </div>
                  <span className="week-label">Wk {s.week}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);