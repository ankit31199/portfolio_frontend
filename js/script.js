// 1. Project Data Structure
const projects = [
    {
        title: "Enterprise RAG Pipeline",
        category: "AI/Cloud",
        description: "Implemented a Retrieval-Augmented Generation (RAG) system using Spring AI and AWS Bedrock to query private enterprise documentation with 95% accuracy.",
        tech: ["Spring Boot", "AWS Bedrock", "Vector DB", "Java 17"],
        link: "#",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "Microservices Orchestration",
        category: "Backend",
        description: "Built a resilient microservices ecosystem using Spring Cloud Gateway, Resilience4j for circuit breaking, and Kafka for event-driven communication.",
        tech: ["Java", "Spring Cloud", "Apache Kafka", "Docker"],
        link: "#",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "AWS Serverless Inventory System",
        category: "AI/Cloud",
        description: "A serverless backend designed for global scaling using AWS Lambda, DynamoDB, and Cognito for secure user authentication.",
        tech: ["AWS Lambda", "Node.js", "DynamoDB", "Terraform"],
        link: "#",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
    }
];

// 2. Render Projects with Filtering Logic
function renderProjects(filter = 'all') {
    const projectGrid = document.getElementById('project-grid');
    const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.category === filter);

    projectGrid.innerHTML = filteredProjects.map(project => `
        <div class="group border-b border-zinc-800 pb-12 hover:border-emerald-500 transition-colors" data-aos="fade-up">
            <div class="flex flex-col md:flex-row gap-8">
                <div class="md:w-1/2 h-64 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                    <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover">
                </div>
                <div class="md:w-1/2 flex flex-col justify-center">
                    <span class="text-emerald-500 font-mono text-[10px] tracking-widest mb-4 uppercase font-bold">${project.category}</span>
                    <h3 class="text-3xl font-bold mb-4 tracking-tighter uppercase italic">${project.title}</h3>
                    <p class="text-zinc-500 mb-6 text-sm leading-relaxed">${project.description}</p>
                    <div class="flex flex-wrap gap-3 mb-8">
                        ${project.tech.map(t => `<span class="bg-zinc-900 border border-zinc-800 px-3 py-1 text-[10px] font-mono text-zinc-300 uppercase">${t}</span>`).join('')}
                    </div>
                    <a href="${project.link}" target="_blank" class="flex items-center gap-2 font-bold hover:text-emerald-400 transition text-xs">
                        SOURCE_CODE.sh <i class="fas fa-arrow-right text-[10px]"></i>
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

// 3. Initialize Project Filters
function initFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('text-emerald-500'));
            btn.classList.add('text-emerald-500');
            renderProjects(btn.getAttribute('data-filter'));
        });
    });
}

// 4. AI Assistant Logic
const ankitBio = "Ankit Tiwari is a System Engineer at TCS with expertise in Java, Spring Boot, AWS, and Generative AI.";

document.getElementById('ai-ask-btn').addEventListener('click', () => {
    const input = document.getElementById('ai-input').value.toLowerCase();
    const responseBox = document.getElementById('ai-response');
    const responseText = document.getElementById('ai-text');

    responseBox.classList.remove('hidden');
    responseText.innerText = "System: Processing query...";

    setTimeout(() => {
        if (input.includes("java") || input.includes("spring")) {
            responseText.innerText = "Ankit is a Java Backend specialist using Spring Boot to build microservices at TCS.";
        } else if (input.includes("ai") || input.includes("genai")) {
            responseText.innerText = "Ankit integrates LLMs into enterprise workflows, focusing on RAG pipelines and automation.";
        } else {
            responseText.innerText = "Query Result: " + ankitBio;
        }
    }, 1000);
});

// 5. API Modal Data & Logic
const profileData = {
    "status": "success",
    "data": {
        "identity": {
            "name": "Ankit Tiwari",
            "role": "System Engineer @ TCS",
            "focus": ["Backend Architecture", "Cloud Migration", "GenAI Integration"]
        },
        "technical_stack": {
            "languages": ["Java 17+", "Python", "SQL"],
            "frameworks": ["Spring Boot", "Spring Cloud", "React"],
            "cloud": ["AWS (EC2, Lambda, S3, RDS)", "Docker", "Terraform"]
        },
        "metrics": {
            "leetcode_solved": 200,
            "system_availability_maintained": "99.9%",
            "performance_increase": "40%"
        }
    }
};

function toggleAPIModal() {
    const modal = document.getElementById('api-modal');
    const jsonOutput = document.getElementById('json-output');
    
    modal.classList.toggle('hidden');
    
    if (!modal.classList.contains('hidden')) {
        jsonOutput.innerText = JSON.stringify(profileData, null, 4);
    }
}

// 6. System Boot Logs (Removes Black Screen)
const logs = [
    "[ OK ] Initializing Ankit_OS v2.0.25...",
    "[ OK ] Loading Spring Boot context...",
    "[ OK ] Establishing AWS Cloud handshake...",
    "[ OK ] Fetching GenAI integration modules...",
    "[ OK ] Mounting competitive_coding_stats...",
    "[ OK ] System verification complete.",
    "> STARTING_UI_SERVICES..."
];

function runBootLogs() {
    const container = document.getElementById('log-container');
    const overlay = document.getElementById('boot-logs');
    let delay = 0;

    logs.forEach((message, index) => {
        setTimeout(() => {
            const p = document.createElement('p');
            p.textContent = message;
            container.appendChild(p);

            // Hide the black overlay after the last message
            if (index === logs.length - 1) {
                setTimeout(() => {
                    overlay.style.opacity = '0';
                    setTimeout(() => overlay.style.display = 'none', 500);
                }, 800);
            }
        }, delay);
        delay += Math.random() * 400 + 100;
    });
}

// 7. Global Initialization
document.addEventListener('DOMContentLoaded', () => {
    runBootLogs();
    renderProjects();
    initFilters();
    AOS.init({ duration: 800, once: true });
});

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('api-modal');
    if (event.target == modal) {
        modal.classList.add('hidden');
    }
};