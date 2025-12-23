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
    fetchCodingStats();
    AOS.init({ duration: 800, once: true });
});

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('api-modal');
    if (event.target == modal) {
        modal.classList.add('hidden');
    }
};
// 1. Grab the elements
const aiInput = document.getElementById('ai-input');
const aiBtn = document.getElementById('ai-ask-btn');
const aiResponseDiv = document.getElementById('ai-response');
const aiText = document.getElementById('ai-text');
const aiStatus = document.getElementById('ai-status');

// 2. The Execution Function
aiBtn.addEventListener('click', async () => {
    const query = aiInput.value.trim();
    if (!query) return;

    // Show the response box and loading status
    aiResponseDiv.classList.remove('hidden');
    aiStatus.classList.remove('hidden');
    aiText.innerText = "Processing..."; // Clear previous text
    aiBtn.disabled = true;

    try {
        // 3. Call your Spring Boot Backend (Running on 8081)
        const response = await fetch(`http://localhost:8081/api/ai/chat?message=${encodeURIComponent(query)}`);
        
        if (!response.ok) throw new Error("Connection failed");

        const data = await response.json();

        // 4. Display the response
        aiText.innerText = data.response; // Matches Map.of("response", ...) in Java
    } catch (error) {
        aiText.innerText = "ERROR: Could not establish link to backend. Ensure Java server is active on Port 8081.";
        console.error(error);
    } finally {
        aiStatus.classList.add('hidden');
        aiBtn.disabled = false;
    }
});

// Optional: Execute on 'Enter' key
aiInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') aiBtn.click();
});

// 8. Fetch Real-Time Coding Stats (Robust Version)
async function fetchCodingStats() {
    const username = "ankit31199";
    const statusLabel = document.getElementById('lc-status');
    const ratingLabel = document.getElementById('lc-rating');
    const rankLabel = document.getElementById('lc-global-rank');
    
    try {
        statusLabel.innerText = "● SYNCING...";
        
        // --- 1. Fetch Solved Counts (Fast API) ---
        const solvedResponse = await fetch(`https://leetcode-stats-api.herokuapp.com/${username}`);
        const solvedData = await solvedResponse.json();

        if (solvedData.status === "success") {
            document.getElementById('lc-total').innerText = solvedData.totalSolved;
            document.getElementById('lc-easy-count').innerText = solvedData.easySolved;
            document.getElementById('lc-medium-count').innerText = solvedData.mediumSolved;
            document.getElementById('lc-hard-count').innerText = solvedData.hardSolved;

            const easyPct = (solvedData.easySolved / solvedData.totalSolved) * 100;
            const medPct = (solvedData.mediumSolved / solvedData.totalSolved) * 100;
            const hardPct = (solvedData.hardSolved / solvedData.totalSolved) * 100;

            document.getElementById('lc-easy-bar').style.width = `${easyPct}%`;
            document.getElementById('lc-medium-bar').style.width = `${medPct}%`;
            document.getElementById('lc-hard-bar').style.width = `${hardPct}%`;
        }

        // --- 2. Fetch Contest Ranking (Detailed API) ---
        // Note: This API might take 30s to wake up if it was sleeping
        const contestResponse = await fetch(`https://alfa-leetcode-api.onrender.com/userContestRankingInfo/${username}`);
        const contestData = await contestResponse.json();
        
        console.log("LeetCode Contest Response:", contestData); // <--- CHECK CONSOLE IF THIS FAILS

        // Check specifically for the nested structure
        if (contestData?.data?.userContestRanking) {
            const info = contestData.data.userContestRanking;
            ratingLabel.innerText = Math.round(info.rating);
            rankLabel.innerText = `#${info.globalRanking.toLocaleString()}`;
        } 
        // Fallback: Check if rating exists at root (different API version)
        else if (contestData?.contestRating) {
            ratingLabel.innerText = Math.round(contestData.contestRating);
            rankLabel.innerText = "Active"; 
        }
        else {
             // If data is null, the user might not have a public contest history or the API timed out
             console.warn("Contest data was null or undefined", contestData);
             ratingLabel.innerText = "N/A"; 
             rankLabel.innerText = "Unranked";
        }

        statusLabel.innerText = "● ONLINE";
        statusLabel.classList.remove('animate-pulse');

    } catch (error) {
        console.error("LeetCode Sync Failed:", error);
        statusLabel.innerText = "● ERROR";
        statusLabel.classList.add('text-red-500');
        
        // Keep stats as "..." if failed
    }
}

// 9. CI/CD Pipeline Simulation
function triggerPipeline() {
    const name = document.getElementById('sw-name').value;
    const email = document.getElementById('sw-email').value;
    const message = document.getElementById('sw-message').value;

    // Basic Validation
    if (!name || !email || !message) {
        alert("ERROR: JSON Payload incomplete. Please fill all fields.");
        return;
    }

    const modal = document.getElementById('pipeline-modal');
    const progressBar = document.getElementById('pipeline-progress');
    const responseBox = document.getElementById('api-response');
    const timestamp = document.getElementById('res-timestamp');

    // Reset State
    modal.classList.remove('hidden');
    responseBox.classList.add('hidden');
    progressBar.style.width = '0%';
    resetSteps();

    // Start Animation Sequence
    setTimeout(() => { progressBar.style.width = '100%'; }, 100);

    // Step 1: Validate
    activateStep(1, 500);
    // Step 2: Compile
    activateStep(2, 1200);
    // Step 3: SMTP
    activateStep(3, 2000);
    // Step 4: Finalize & Close
    activateStep(4, 2800, () => {
        setTimeout(() => {
            modal.classList.add('hidden');
            responseBox.classList.remove('hidden');
            timestamp.innerText = `"${new Date().toISOString()}"`;
            
            // Optional: Clear form
            // document.getElementById('sw-message').value = '';
        }, 500);
    });
}
//Swagger   
function activateStep(stepNum, delay, callback) {
    setTimeout(() => {
        const step = document.getElementById(`step-${stepNum}`);
        const icon = step.querySelector('.step-icon');
        
        // Set "Active" Style
        step.classList.remove('text-zinc-500');
        step.classList.add('text-white');
        
        // Add Checkmark Icon
        icon.innerHTML = '<i class="fas fa-check text-[8px] text-emerald-500"></i>';
        icon.classList.add('border-emerald-500');
        icon.classList.remove('border-zinc-600');

        if (callback) callback();
    }, delay);
}

function resetSteps() {
    for (let i = 1; i <= 4; i++) {
        const step = document.getElementById(`step-${i}`);
        const icon = step.querySelector('.step-icon');
        
        step.classList.add('text-zinc-500');
        step.classList.remove('text-white');
        icon.innerHTML = '';
        icon.classList.add('border-zinc-600');
        icon.classList.remove('border-emerald-500');
    }
}