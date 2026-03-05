// --- A. Define Types and Structures ---

type Department = "Engineering" | "HR" | "Sales" | "Marketing";

enum Role { 
    Developer = "Developer", 
    QA = "QA", 
    Manager = "Manager", 
    Designer = "Designer" 
}

interface TeamMember {
    id: number;
    fullName: string;
    email: string;
    role: Role;
    department: Department;
    skills: string[];
    available: boolean;
    availabilityPercentage: number;
}

// --- B. Create and Populate Data ---

const team: TeamMember[] = [
    {
        id: 1,
        fullName: "Alice Johnson",
        email: "alice@intrasync.com",
        role: Role.Developer,
        department: "Engineering",
        skills: ["TypeScript", "React"],
        available: true,
        availabilityPercentage: 80
    },
    {
        id: 2,
        fullName: "Bob Smith",
        email: "bob@intrasync.com",
        role: Role.QA,
        department: "Engineering",
        skills: ["Selenium", "Jest"],
        available: false,
        availabilityPercentage: 0
    },
    {
        id: 3,
        fullName: "Charlie Davis",
        email: "charlie@intrasync.com",
        role: Role.Manager,
        department: "HR",
        skills: ["Leadership", "Recruiting"],
        available: true,
        availabilityPercentage: 100
    },
    {
        id: 4,
        fullName: "Dana Lee",
        email: "dana@intrasync.com",
        role: Role.Designer,
        department: "Marketing",
        skills: ["Figma", "UI/UX"],
        available: true,
        availabilityPercentage: 50
    },
    {
        id: 5,
        fullName: "Evan Wright",
        email: "evan@intrasync.com",
        role: Role.Developer,
        department: "Engineering",
        skills: ["Node.js", "TypeScript", "Docker"],
        available: true,
        availabilityPercentage: 90
    }
];

// --- C. Utility Functions ---

function getAvailableMembers(team: TeamMember[]): TeamMember[] {
    return team.filter(m => m.available);
}

function filterByDepartment(team: TeamMember[], dept: Department): TeamMember[] {
    return team.filter(m => m.department === dept);
}

function calculateAverageAvailability(team: TeamMember[]): number {
    const total = team.reduce((acc, m) => acc + m.availabilityPercentage, 0);
    return team.length > 0 ? total / team.length : 0;
}

function listMembersWithSkill(team: TeamMember[], skill: string): TeamMember[] {
    return team.filter(m => m.skills.includes(skill));
}

function groupByRole(team: TeamMember[]): Record<string, TeamMember[]> {
    return team.reduce((acc, m) => {
        const roleName = m.role;
        if (!acc[roleName]) acc[roleName] = [];
        acc[roleName].push(m);
        return acc;
    }, {} as Record<string, TeamMember[]>);
}

// --- D. Bonus Tasks ---

type SkillMatrix = Record<string, number>;

/** Generates a count of members per skill */
function getSkillMatrix(team: TeamMember[]): SkillMatrix {
    const matrix: SkillMatrix = {};
    team.forEach(m => {
        m.skills.forEach(skill => {
            matrix[skill] = (matrix[skill] || 0) + 1;
        });
    });
    return matrix;
}

/** Tuple representation of name and availability */
const availabilityList: [string, number][] = team.map(m => [m.fullName, m.availabilityPercentage]);

// --- E. Console Output & Initialization ---

console.log("Total Team Members:", team.length);
console.log("Available Members:", getAvailableMembers(team));
console.log("Average Availability:", calculateAverageAvailability(team).toFixed(2) + "%");
console.log("Skill Matrix:", getSkillMatrix(team));
console.log("Availability List (Tuples):", availabilityList);

// Function to populate the HTML UI
function renderUI(members: TeamMember[]): void {
    const tableBody = document.getElementById('member-table-body');
    if (!tableBody) return;

    tableBody.innerHTML = members.map(m => `
        <tr>
            <td>${m.id}</td>
            <td><strong>${m.fullName}</strong><br><small>${m.email}</small></td>
            <td>${m.role} [${m.department}]</td>
            <td>${m.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}</td>
            <td>
                <span class="badge ${m.available ? 'available' : 'busy'}">
                    ${m.available ? 'Available' : 'Busy'}
                </span>
                <div class="progress-container">
                    <div class="progress-bar"><div class="progress-fill" style="width:${m.availabilityPercentage}%"></div></div>
                    <small>${m.availabilityPercentage}%</small>
                </div>
            </td>
        </tr>
    `).join('');
}

window.onload = () => renderUI(team);