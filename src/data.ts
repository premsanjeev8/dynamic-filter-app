import type { Employee } from './types';

const departments = ['Engineering', 'Sales', 'HR', 'Marketing', 'Product'];
const roles = ['Junior', 'Senior', 'Lead', 'Manager', 'Intern'];
// const skillsList = ['React', 'TypeScript', 'Node.js', 'Python', 'Java'];
const cities = [
    { city: 'Vizag', state: 'AP' },
    { city: 'Hyderabad', state: 'TG' },
    { city: 'Chennai', state: 'TN' },
    { city: 'Bangalore', state: 'KA' }
];
const skillsList = [
    { id: '1', skill: 'React' },
    { id: '2', skill: 'TypeScript' },
    { id: '3', skill: 'Node.js' },
    { id: '4', skill: 'Python' },
    { id: '5', skill: 'Java' }
];

export const generateMockData = (): Employee[] => {
    const employees = [];

    for (let i = 0; i < 50; i++) {
        const dept = departments[Math.floor(Math.random() * departments.length)];
        const cityData = cities[Math.floor(Math.random() * cities.length)];
        const skillData = skillsList[Math.floor(Math.random() * skillsList.length)];


        employees.push({
            id: i + 1,
            name: `Employee ${i + 1}`,
            email: `employee${i + 1}@company.com`,
            department: dept,
            role: roles[Math.floor(Math.random() * roles.length)],
            salary: 50000 + Math.floor(Math.random() * 100000),
            joinDate: new Date(Date.now() - Math.floor(Math.random() * 100000000000)).toISOString().split('T')[0],
            isActive: Math.random() > 0.2,
            skills: skillData,
            address: cityData,
            projects: Math.floor(Math.random() * 10),
            lastReview: new Date(Date.now() - Math.floor(Math.random() * 5000000000)).toISOString().split('T')[0],
            performanceRating: Number((Math.random() * 5).toFixed(1)),
        });
    }

    return employees;
};

export const fetchEmployees = () => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(generateMockData()), 800);
    });
};