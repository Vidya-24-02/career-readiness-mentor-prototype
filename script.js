function scrollToDemo() {
    document.getElementById("demo").scrollIntoView({ behavior: "smooth" });
}

function analyze() {

    const jobDesc = document.getElementById("jobInput").value.toLowerCase();
    const studentSkills = document.getElementById("studentInput").value
        .toLowerCase()
        .split(",")
        .map(s => s.trim());

    // Skill catalog (simulated tool / RAG)
    const skillCatalog = {
        python: {
            course: "Python for Everybody (Coursera)",
            task: "Write a Python script for data analysis"
        },
        sql: {
            course: "SQL Basics (Khan Academy)",
            task: "Practice 10 SELECT queries"
        },
        machine: {
            course: "Machine Learning Basics (Coursera)",
            task: "Implement a simple ML model"
        },
        statistics: {
            course: "Statistics Fundamentals (YouTube)",
            task: "Solve basic probability problems"
        }
    };

    let requiredSkills = [];
    for (let skill in skillCatalog) {
        if (jobDesc.includes(skill)) {
            requiredSkills.push(skill);
        }
    }

    // Output containers
    document.getElementById("output").classList.remove("hidden");
    document.getElementById("skillBadges").innerHTML = "";
    document.getElementById("roadmap").innerHTML = "";

    // Career role
    document.getElementById("careerRole").innerText =
        "Based on the job description, this role suits a Data / Software-related position.";

    // Skill badges
    let matched = 0;
    requiredSkills.forEach(skill => {
        const badge = document.createElement("span");
        badge.classList.add("badge");

        if (studentSkills.includes(skill)) {
            badge.classList.add("green");
            badge.innerText = skill.toUpperCase() + " ✓";
            matched++;
        } else {
            badge.classList.add("red");
            badge.innerText = skill.toUpperCase() + " ✗";
        }

        document.getElementById("skillBadges").appendChild(badge);
    });

    // Progress calculation
    let progressPercent = requiredSkills.length === 0
        ? 0
        : Math.round((matched / requiredSkills.length) * 100);

    document.getElementById("progressFill").style.width = progressPercent + "%";
    document.getElementById("progressText").innerText =
        `You match ${progressPercent}% of the job requirements`;

    // Roadmap
    let week = 1;
    requiredSkills.forEach(skill => {
        if (!studentSkills.includes(skill)) {
            const card = document.createElement("div");
            card.classList.add("roadmap-card");

            card.innerHTML = `
                <strong>Week ${week}: Learn ${skill.toUpperCase()}</strong>
                <p>Course: ${skillCatalog[skill].course}</p>
                <p>Practice Task: ${skillCatalog[skill].task}</p>
            `;

            document.getElementById("roadmap").appendChild(card);
            week++;
        }
    });
}
