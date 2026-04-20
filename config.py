import os
import json

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Try multiple paths to find the dataset
for candidate in [
    os.path.join(BASE_DIR, "jobs_dataset.json"),
    os.path.join(BASE_DIR, "..", "dataset", "jobs_dataset.json"),
    os.path.join(BASE_DIR, "dataset", "jobs_dataset.json"),
]:
    if os.path.exists(candidate):
        DATASET_PATH = candidate
        break
else:
    raise FileNotFoundError("jobs_dataset.json not found. Place it in the same folder as config.py.")

with open(DATASET_PATH, "r") as f:
    JOBS_DATA = json.load(f)

# ─────────────────────────────────────────────
# SKILL ALIASES
# ─────────────────────────────────────────────
SKILL_ALIASES = {
    "js": "javascript", "ts": "typescript", "ml": "machine learning",
    "dl": "deep learning", "ai": "machine learning", "nlp": "nlp",
    "cv": "computer vision", "css3": "css", "html5": "html",
    "node": "nodejs", "node.js": "nodejs", "react.js": "react",
    "vue.js": "vue", "next.js": "nextjs", "fast api": "fastapi",
    "fast-api": "fastapi", "postgres": "postgresql", "mongo": "mongodb",
    "k8s": "kubernetes", "tf": "tensorflow", "pt": "pytorch",
    "sk-learn": "scikit-learn", "sklearn": "scikit-learn",
    "pbi": "power bi", "msexcel": "excel", "ms excel": "excel",
    "powerpoint": "ms powerpoint", "c plus plus": "c++", "c sharp": "c#",
    "aws cloud": "aws", "gcp": "gcp", "azure cloud": "azure",
    "photoshop": "adobe photoshop", "illustrator": "adobe illustrator",
    "xd": "adobe xd", "ui": "ui design", "ux": "ux research",
    "devops": "ci/cd", "sec": "security", "infosec": "security",
}

# ATS keywords by category — used for ATS scoring
ATS_KEYWORDS_BY_CATEGORY = {
    "Data Science": ["python", "machine learning", "data analysis", "sql", "pandas", "numpy",
                     "scikit-learn", "tensorflow", "pytorch", "statistics", "visualization",
                     "feature engineering", "model deployment", "jupyter"],
    "Web Development": ["javascript", "react", "nodejs", "html", "css", "restful api",
                        "typescript", "git", "responsive design", "webpack", "mongodb", "sql"],
    "DevOps": ["docker", "kubernetes", "jenkins", "ci/cd", "aws", "linux", "bash",
               "terraform", "ansible", "monitoring", "git", "python"],
    "Design": ["figma", "ui design", "ux research", "adobe photoshop", "prototyping",
               "wireframing", "user testing", "typography", "color theory"],
    "Mobile": ["flutter", "react native", "android", "ios", "swift", "kotlin", "java",
               "mobile ui", "api integration"],
    "Security": ["penetration testing", "security", "networking", "linux", "python",
                 "ethical hacking", "vulnerability assessment", "firewalls"],
    "Business": ["excel", "data analysis", "sql", "power bi", "communication",
                 "project management", "presentation", "leadership"],
}

# Career roadmap templates per category
ROADMAP_TEMPLATES = {
    "Data Science": [
        "Master Python fundamentals — loops, functions, OOP",
        "Learn data manipulation with Pandas and NumPy",
        "Study statistics: mean, variance, distributions, hypothesis testing",
        "Practice SQL for data querying and joins",
        "Build 2 end-to-end ML projects and put them on GitHub",
        "Learn model evaluation, cross-validation, and tuning",
        "Apply to junior Data Analyst or ML Engineer roles"
    ],
    "Web Development": [
        "Solidify HTML, CSS, and JavaScript basics",
        "Learn React or Vue for frontend development",
        "Build a full-stack project using Node.js + MongoDB",
        "Understand REST APIs and how to consume them",
        "Learn Git workflows — branching, PRs, merging",
        "Deploy a project on Vercel or Netlify",
        "Apply to Frontend or Full Stack Developer roles"
    ],
    "DevOps": [
        "Master Linux command line and bash scripting",
        "Learn Docker — build, run, and manage containers",
        "Set up a CI/CD pipeline using Jenkins or GitHub Actions",
        "Understand Kubernetes at a conceptual level",
        "Practice cloud deployment on AWS or GCP free tier",
        "Build a pipeline project and document it on GitHub",
        "Apply to DevOps Engineer or Cloud Engineer roles"
    ],
    "Design": [
        "Learn Figma — components, auto layout, prototyping",
        "Study UX principles: user research, personas, journey maps",
        "Rebuild 3 real app screens from scratch as practice",
        "Create a 4-project portfolio on Behance or Dribbble",
        "Learn accessibility standards for UI design",
        "Practice presenting your design decisions clearly",
        "Apply to Product Designer or UI/UX Designer roles"
    ],
    "Mobile": [
        "Learn Dart/Flutter or React Native fundamentals",
        "Build a simple CRUD app with local storage",
        "Integrate a REST API into a mobile app",
        "Learn state management (Provider, BLoC, or Redux)",
        "Publish a small app to Play Store or TestFlight",
        "Apply to Mobile Developer or Flutter Developer roles"
    ],
    "Security": [
        "Learn networking fundamentals — TCP/IP, DNS, HTTP",
        "Study ethical hacking basics with Kali Linux",
        "Practice on platforms like TryHackMe or HackTheBox",
        "Understand OWASP Top 10 vulnerabilities",
        "Get CompTIA Security+ certification",
        "Apply to Security Analyst or Penetration Tester roles"
    ],
    "Business": [
        "Master Excel — pivot tables, VLOOKUP, dashboards",
        "Learn SQL for querying business databases",
        "Build Power BI or Tableau dashboards with real data",
        "Study business communication and presentation skills",
        "Work on a real data analysis project and publish it",
        "Apply to Business Analyst or Data Analyst roles"
    ],
}

# Interview question bank by category
INTERVIEW_BANK = {
    "Data Science": [
        {
            "q": "What is the difference between supervised and unsupervised learning?",
            "ideal_keywords": ["labeled data", "unlabeled", "classification", "regression", "clustering", "prediction"],
            "tip": "Mention real examples — classification (email spam) for supervised, k-means clustering for unsupervised."
        },
        {
            "q": "How do you handle missing data in a dataset?",
            "ideal_keywords": ["imputation", "mean", "median", "drop", "forward fill", "model-based"],
            "tip": "Show you know multiple strategies — don't just say 'drop the rows'."
        },
        {
            "q": "Explain overfitting and how you prevent it.",
            "ideal_keywords": ["training", "generalization", "regularization", "cross-validation", "dropout", "pruning"],
            "tip": "Give concrete techniques — L1/L2 regularization, early stopping, more data."
        },
        {
            "q": "What is the bias-variance tradeoff?",
            "ideal_keywords": ["bias", "variance", "underfitting", "overfitting", "complexity", "balance"],
            "tip": "Draw the mental picture: high bias = underfits, high variance = overfits."
        },
    ],
    "Web Development": [
        {
            "q": "What is the difference between REST and GraphQL?",
            "ideal_keywords": ["endpoints", "query", "overfetching", "schema", "flexible", "single endpoint"],
            "tip": "REST uses fixed endpoints; GraphQL lets clients request exactly what they need."
        },
        {
            "q": "Explain the virtual DOM in React.",
            "ideal_keywords": ["reconciliation", "diff", "real dom", "performance", "state", "re-render"],
            "tip": "Explain how React diffs the virtual DOM and only updates what changed — key to performance."
        },
        {
            "q": "How does async/await work in JavaScript?",
            "ideal_keywords": ["promise", "asynchronous", "callback", "event loop", "non-blocking", "await"],
            "tip": "Show you understand promises first, then how async/await is syntactic sugar over them."
        },
        {
            "q": "What is CORS and why does it exist?",
            "ideal_keywords": ["cross-origin", "security", "browser", "header", "policy", "preflight"],
            "tip": "It's a browser security feature — explain why it matters for frontend-backend communication."
        },
    ],
    "DevOps": [
        {
            "q": "What is the difference between Docker and a virtual machine?",
            "ideal_keywords": ["container", "os", "lightweight", "hypervisor", "isolation", "kernel", "image"],
            "tip": "Containers share the host OS kernel — they're faster and lighter than full VMs."
        },
        {
            "q": "Explain CI/CD in simple terms.",
            "ideal_keywords": ["continuous integration", "continuous delivery", "automation", "test", "deploy", "pipeline"],
            "tip": "Use your Jenkins example — push code, Jenkins triggers build, test, deploy automatically."
        },
        {
            "q": "What is Kubernetes and why is it needed?",
            "ideal_keywords": ["orchestration", "container", "scaling", "cluster", "pod", "load balancing"],
            "tip": "Docker runs containers; Kubernetes manages hundreds of them at scale."
        },
        {
            "q": "How do you secure secrets in a CI/CD pipeline?",
            "ideal_keywords": ["environment variables", "secrets manager", "jenkins credentials", "vault", "never hardcode"],
            "tip": "This is your DevSecOps story — Jenkins Credentials, GitHub Secrets, runtime injection."
        },
    ],
    "Design": [
        {
            "q": "Walk me through your design process for a new feature.",
            "ideal_keywords": ["research", "user", "wireframe", "prototype", "test", "iterate", "feedback"],
            "tip": "Show you don't just jump to Figma — research first, wireframe, prototype, test."
        },
        {
            "q": "What is the difference between UX and UI?",
            "ideal_keywords": ["experience", "interface", "research", "visual", "flow", "usability", "aesthetic"],
            "tip": "UX is about how it works; UI is about how it looks. You need both."
        },
    ],
    "Business": [
        {
            "q": "How do you turn raw data into a business insight?",
            "ideal_keywords": ["clean", "analyze", "visualize", "trend", "recommendation", "stakeholder"],
            "tip": "Walk through a real example — data cleaning → analysis → dashboard → recommendation."
        },
        {
            "q": "What is the difference between a KPI and a metric?",
            "ideal_keywords": ["key performance indicator", "goal", "measure", "business objective", "tracking"],
            "tip": "All KPIs are metrics, but not all metrics are KPIs. KPIs tie directly to business goals."
        },
    ],
}

# Fallback questions for unmatched categories
GENERIC_INTERVIEW_QUESTIONS = [
    {
        "q": "Tell me about a project you built and the biggest challenge you faced.",
        "ideal_keywords": ["challenge", "solution", "learned", "team", "result", "impact"],
        "tip": "Use the STAR method — Situation, Task, Action, Result."
    },
    {
        "q": "How do you stay updated with trends in your field?",
        "ideal_keywords": ["blogs", "courses", "github", "community", "practice", "build"],
        "tip": "Mention specific sources — YouTube channels, communities, side projects."
    },
]
