const programNames = {
    "202": "Bachelor of Science in Computer Science and Engineering",
    "211": "Master of Science in Computer Science and Engineering",
    "203": "Bachelor of Science in Electronics and Telecommunication Engineering",
    "207": "Bachelor of Science in Textile Engineering",
    "208": "Bachelor of Science in Textile Engineering (for Diploma Holders)",
    "101": "Bachelor of Business Administration (BBA)",
    "110": "Master of Business Administration (MBA)",
    "111": "Master of Business Administration (Regular)",
    "112": "Master of Business Administration (Executive)",
    "113": "Master of Business Administration (for BBA Holders)",
    "301": "Bachelor of Arts in English",
    "313": "Master of Arts (Preliminary) in English",
    "310": "Master of Arts in English Language Teaching (ELT)",
    "401": "Bachelor of Laws (LLB)",
    "511": "Master of Laws (LLM)",
    "204": "Bachelor of Science in Physiotherapy",
    "303": "Bachelor of Social Science in Sociology and Social Work",
    "413": "Master of Social Science in Sociology and Social Work",
    "412": "Master of Social Science in Political Science",
    "102": "Bachelor of Science in Tourism & Hospitality Management (THM)",
    "302": "Bachelor of Arts in Islamic Studies",
    "311": "Master of Arts (Preliminary) in Islamic Studies",
    "314": "Master of Arts (Final) in Islamic Studies",
    "305": "Bachelor of Arts in Islamic History & Culture",
    "316": "Master of Arts (Final) in Islamic History & Culture",
    "402": "Bachelor of Social Science in Political Science",
    "404": "Bachelor of Social Science in Economics",
    "415": "Master of Social Science in Economics"
};

const departmentShortNames = {
    "202": "CSE", "211": "CSE", "203": "ETE", "207": "TE", "208": "TE",
    "101": "BBA", "110": "MBA", "111": "MBA", "112": "MBA", "113": "MBA",
    "301": "English", "313": "English", "310": "English", "401": "Law",
    "511": "Law", "204": "Physiotherapy", "303": "Sociology", "413": "Sociology",
    "412": "Political Science", "102": "THM", "302": "Islamic Studies",
    "311": "Islamic Studies", "314": "Islamic Studies", "305": "Islamic History",
    "316": "Islamic History", "402": "Political Science", "404": "Economics",
    "415": "Economics"
};

const departmentMapping = {
    "202": "Computer Science and Engineering",
    "211": "Computer Science and Engineering",
    "203": "Electronics and Telecommunication Engineering",
    "207": "Textile Engineering",
    "208": "Textile Engineering",
    "101": "Business Administration",
    "110": "Business Administration",
    "111": "Business Administration",
    "112": "Business Administration",
    "113": "Business Administration",
    "301": "English",
    "313": "English",
    "310": "English",
    "401": "Law",
    "511": "Law",
    "204": "Physiotherapy",
    "303": "Sociology and Social Work",
    "413": "Sociology and Social Work",
    "412": "Political Science",
    "102": "Tourism & Hospitality Management",
    "302": "Islamic Studies",
    "311": "Islamic Studies",
    "314": "Islamic Studies",
    "305": "Islamic History & Culture",
    "316": "Islamic History & Culture",
    "402": "Political Science",
    "404": "Economics",
    "415": "Economics"
};

const resultsData = [
    // Result 01
    {
        id: "2026001",
        program: "202",
        type: "final",
        name: "NUSRAT FARIHA",
        regNo: "2026001",
        session: "2024-25",
        studentType: "Regular",
        cgpa: "4.00",
        status: "Passed",
        publicationDate: "09-03-2026",
    },
    {
        id: "2026001",
        program: "202",
        type: "semester",
        name: "NUSRAT FARIHA",
        regNo: "2026001",
        publicationDate: "09-03-2026",
        semesterResults: [
            {
                semesterName: "1st Year - 1st Semester",
                courses: [
                    { code: "CSE-111", title: "Introduction to Computer Systems", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MAT-111", title: "Differential and Integral Calculus", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "ENG-111", title: "English Language Skills", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "PHY-111", title: "Physics-I (Mechanics)", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "1st Year - 2nd Semester",
                courses: [
                    { code: "CSE-121", title: "Structured Programming Language", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-122", title: "Structured Programming Lab", credit: "1.50", grade: "A+", gp: "4.00" },
                    { code: "PHY-121", title: "Physics (Electricity and Magnetism)", credit: "3.00", grade: "B", gp: "3.00" },
                    { code: "MAT-121", title: "Coordinate Geometry", credit: "3.00", grade: "A-", gp: "3.50" }
                ],
                gpa: "3.63"
            },
            {
                semesterName: "1st Year - 3rd Semester",
                courses: [
                    { code: "CSE-131", title: "Discrete Mathematics", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "EEE-131", title: "Basic Electrical Engineering", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "CHM-131", title: "Chemistry", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "HUM-131", title: "Sociology and Government", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "2nd Year - 4th Semester",
                courses: [
                    { code: "CSE-211", title: "Object Oriented Programming", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-212", title: "Data Structures", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "MAT-211", title: "Linear Algebra & Complex Variable", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-213", title: "Digital Logic Design", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "2nd Year - 5th Semester",
                courses: [
                    { code: "CSE-221", title: "Algorithms Design and Analysis", credit: "3.00", grade: "B", gp: "3.00" },
                    { code: "CSE-222", title: "Database Management Systems", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-223", title: "Computer Architecture", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "MAT-221", title: "Statistics and Probability", credit: "3.00", grade: "B+", gp: "3.25" }
                ],
                gpa: "3.44"
            },
            {
                semesterName: "2nd Year - 6th Semester",
                courses: [
                    { code: "CSE-231", title: "Theory of Computation", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-232", title: "Data Communication", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-233", title: "Numerical Methods", credit: "3.00", grade: "B", gp: "3.00" },
                    { code: "HUM-231", title: "Economics and Accounting", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.63"
            },
            {
                semesterName: "3rd Year - 7th Semester",
                courses: [
                    { code: "CSE-311", title: "Operating Systems", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-312", title: "Microprocessor and Assembly Language", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "CSE-313", title: "Software Engineering", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-314", title: "System Analysis and Design", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "3rd Year - 8th Semester",
                courses: [
                    { code: "CSE-321", title: "Compiler Design", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-322", title: "Computer Networks", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-323", title: "Artificial Intelligence", credit: "3.00", grade: "B", gp: "3.00" },
                    { code: "CSE-324", title: "Computer Graphics", credit: "3.00", grade: "A-", gp: "3.50" }
                ],
                gpa: "3.50"
            },
            {
                semesterName: "3rd Year - 9th Semester",
                courses: [
                    { code: "CSE-331", title: "Information System Security", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-332", title: "Human Computer Interaction", credit: "3.00", grade: "A+", gp: "4.00" },
                    { code: "CSE-333", title: "Distributed Systems", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "CSE-334", title: "Mobile Application Development", credit: "3.00", grade: "A-", gp: "3.50" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "4th Year - 10th Semester",
                courses: [
                    { code: "CSE-411", title: "Machine Learning", credit: "3.00", grade: "A+", gp: "4.00" },
                    { code: "CSE-412", title: "Web Technologies", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-413", title: "Project/Thesis - Phase I", credit: "2.00", grade: "A", gp: "4.00" },
                    { code: "CSE-414", title: "Digital Signal Processing", credit: "3.00", grade: "B", gp: "3.00" }
                ],
                gpa: "3.73"
            },
            {
                semesterName: "4th Year - 11th Semester",
                courses: [
                    { code: "CSE-421", title: "Cyber Security and Ethics", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-422", title: "Advanced Database Management", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-423", title: "Internet of Things (IoT)", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-424", title: "Cloud Computing", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.88"
            },
            {
                semesterName: "4th Year - 12th Semester",
                courses: [
                    { code: "CSE-431", title: "Data Science and Analytics", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-432", title: "VLSI Design", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-433", title: "Project/Thesis - Phase II", credit: "4.00", grade: "A+", gp: "4.00" },
                    { code: "CSE-434", title: "Professional Ethics", credit: "2.00", grade: "A+", gp: "4.00" }
                ],
                gpa: "4.00"
            }
        ]
    },
    // Result 01 Ends

    // Result 02
    {
        id: "2026101",
        program: "211",
        type: "final",
        name: "NUSRAT FARIHA",
        regNo: "2026101",
        session: "2024-25",
        studentType: "Regular",
        cgpa: "3.90",
        status: "Passed",
        publicationDate: "19-03-2026",
    },
    {
        id: "2026101",
        program: "211",
        type: "semester",
        name: "NUSRAT FARIHA",
        regNo: "2026101",
        publicationDate: "19-03-2026",
        semesterResults: [
            {
                semesterName: "1st Year - 1st Semester",
                courses: [
                    { code: "CSE-511", title: "Advanced Algorithms", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-512", title: "Advanced Computer Architecture", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-513", title: "Math for Computer Science", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-514", title: "Advanced Data Structures", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.88"
            },
            {
                semesterName: "1st Year - 2nd Semester",
                courses: [
                    { code: "CSE-521", title: "Advanced Database Systems", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-522", title: "Machine Learning Theory", credit: "3.00", grade: "A+", gp: "4.00" },
                    { code: "CSE-523", title: "Cloud Computing", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "CSE-524", title: "Pattern Recognition", credit: "3.00", grade: "A-", gp: "3.50" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "1st Year - 3rd Semester",
                courses: [
                    { code: "CSE-531", title: "Formal Languages", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-532", title: "Soft Computing", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "CSE-533", title: "Object Oriented Design", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-534", title: "Unix System Programming", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "2nd Year - 4th Semester",
                courses: [
                    { code: "CSE-611", title: "Big Data Analytics", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-612", title: "Natural Language Processing", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "CSE-613", title: "Cryptography & Security", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-614", title: "Information Retrieval", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "2nd Year - 5th Semester",
                courses: [
                    { code: "CSE-621", title: "IoT Systems", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-622", title: "Distributed Systems", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-623", title: "Research Methodology", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-624", title: "Embedded Systems", credit: "3.00", grade: "B+", gp: "3.25" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "2nd Year - 6th Semester",
                courses: [
                    { code: "CSE-631", title: "Wireless Networks", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-632", title: "Data Mining", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-633", title: "Parallel Processing", credit: "3.00", grade: "B", gp: "3.00" },
                    { code: "CSE-634", title: "Graph Theory", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.63"
            },
            {
                semesterName: "3rd Year - 7th Semester",
                courses: [
                    { code: "CSE-711", title: "Deep Learning", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-712", title: "Human Computer Interaction", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "CSE-713", title: "Thesis Proposal", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-714", title: "Advanced Software Eng.", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "3rd Year - 8th Semester",
                courses: [
                    { code: "CSE-721", title: "Software Quality Assurance", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-722", title: "Digital Image Processing", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-723", title: "Technical Writing", credit: "3.00", grade: "B", gp: "3.00" },
                    { code: "CSE-724", title: "Virtual Reality", credit: "3.00", grade: "A-", gp: "3.50" }
                ],
                gpa: "3.50"
            },
            {
                semesterName: "3rd Year - 9th Semester",
                courses: [
                    { code: "CSE-731", title: "Mobile Computing", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-732", title: "Bioinformatics", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-733", title: "Semantic Web", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "CSE-734", title: "Agile Methodology", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "4th Year - 10th Semester",
                courses: [
                    { code: "CSE-811", title: "Robotics", credit: "3.00", grade: "A+", gp: "4.00" },
                    { code: "CSE-812", title: "High Performance Computing", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-813", title: "Thesis - Phase I", credit: "2.00", grade: "A", gp: "4.00" },
                    { code: "CSE-814", title: "Computer Vision", credit: "3.00", grade: "A-", gp: "3.50" }
                ],
                gpa: "3.86"
            },
            {
                semesterName: "4th Year - 11th Semester",
                courses: [
                    { code: "CSE-821", title: "Blockchain Technologies", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-822", title: "Ethical Hacking", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-823", title: "E-Commerce Security", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-824", title: "Game Development", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.88"
            },
            {
                semesterName: "4th Year - 12th Semester",
                courses: [
                    { code: "CSE-831", title: "Quantum Computing", credit: "3.00", grade: "A+", gp: "4.00" },
                    { code: "CSE-832", title: "Neural Networks Lab", credit: "2.00", grade: "A", gp: "4.00" },
                    { code: "CSE-833", title: "Thesis Final Defense", credit: "6.00", grade: "A+", gp: "4.00" },
                    { code: "CSE-834", title: "Startup Management", credit: "2.00", grade: "A", gp: "4.00" }
                ],
                gpa: "4.00"
            }
        ]
    },
    // Result 02 Ends

    // Result 03
    {
        id: "2026201",
        program: "203",
        type: "final",
        name: "NUSRAT FARIHA",
        regNo: "2026201",
        session: "2024-25",
        studentType: "Regular",
        cgpa: "3.90",
        status: "Passed",
        publicationDate: "19-03-2026",
    },
    {
        id: "2026201",
        program: "203",
        type: "semester",
        name: "NUSRAT FARIHA",
        regNo: "2026201",
        publicationDate: "19-03-2026",
        semesterResults: [
            {
                semesterName: "1st Year - 1st Semester",
                courses: [
                    { code: "GEN-101", title: "English Composition", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MAT-101", title: "Differential Calculus", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-101", title: "Introduction to Computing", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "PHY-101", title: "Physics I", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.88"
            },
            {
                semesterName: "1st Year - 2nd Semester",
                courses: [
                    { code: "MAT-102", title: "Integral Calculus", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "PHY-102", title: "Physics II", credit: "3.00", grade: "A+", gp: "4.00" },
                    { code: "CSE-102", title: "Structured Programming", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "EEE-101", title: "Basic Electrical Engineering", credit: "3.00", grade: "A-", gp: "3.50" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "1st Year - 3rd Semester",
                courses: [
                    { code: "MAT-103", title: "Linear Algebra", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "HUM-101", title: "Society and Ethics", credit: "3.00", grade: "B", gp: "3.00" },
                    { code: "CSE-103", title: "Digital Logic Design", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-104", title: "Computer Workshop Lab", credit: "1.50", grade: "A+", gp: "4.00" }
                ],
                gpa: "3.62"
            },
            {
                semesterName: "2nd Year - 4th Semester",
                courses: [
                    { code: "CSE-201", title: "Data Structures", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-202", title: "Object Oriented Programming", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "MAT-201", title: "Discrete Mathematics", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-203", title: "Electronic Devices & Circuits", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "2nd Year - 5th Semester",
                courses: [
                    { code: "CSE-204", title: "Algorithms", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-205", title: "Database Management Systems", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-206", title: "Computer Architecture", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "MAT-202", title: "Probability & Statistics", credit: "3.00", grade: "B+", gp: "3.25" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "2nd Year - 6th Semester",
                courses: [
                    { code: "CSE-207", title: "Theory of Computation", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-208", title: "Microprocessors & Interfacing", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-209", title: "Numerical Methods", credit: "3.00", grade: "B", gp: "3.00" },
                    { code: "HUM-201", title: "Economics and Accountancy", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.63"
            },
            {
                semesterName: "3rd Year - 7th Semester",
                courses: [
                    { code: "CSE-301", title: "Operating Systems", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-302", title: "Computer Networks", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "CSE-303", title: "Software Engineering", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-304", title: "System Analysis and Design", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "3rd Year - 8th Semester",
                courses: [
                    { code: "CSE-305", title: "Compiler Design", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-306", title: "Artificial Intelligence", credit: "3.00", grade: "B", gp: "3.00" },
                    { code: "CSE-307", title: "Data Communication", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-308", title: "Peripherals & Interfacing", credit: "3.00", grade: "B+", gp: "3.25" }
                ],
                gpa: "3.44"
            },
            {
                semesterName: "3rd Year - 9th Semester",
                courses: [
                    { code: "CSE-309", title: "Web Technologies", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-310", title: "Software Quality Assurance", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-311", title: "Parallel Processing", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "CSE-312", title: "Technical Writing", credit: "2.00", grade: "A+", gp: "4.00" }
                ],
                gpa: "3.66"
            },
            {
                semesterName: "4th Year - 10th Semester",
                courses: [
                    { code: "CSE-401", title: "Machine Learning", credit: "3.00", grade: "A+", gp: "4.00" },
                    { code: "CSE-402", title: "Computer Graphics", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-403", title: "Project Phase I", credit: "2.00", grade: "A", gp: "4.00" },
                    { code: "CSE-404", title: "Human Computer Interaction", credit: "3.00", grade: "B+", gp: "3.25" }
                ],
                gpa: "3.80"
            },
            {
                semesterName: "4th Year - 11th Semester",
                courses: [
                    { code: "CSE-405", title: "Network Security", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-406", title: "Cloud Computing", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-407", title: "Digital Image Processing", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "CSE-408", title: "Internet of Things (IoT)", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.88"
            },
            {
                semesterName: "4th Year - 12th Semester",
                courses: [
                    { code: "CSE-409", title: "Blockchain Technologies", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-410", title: "Big Data Analytics", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CSE-411", title: "Thesis / Final Defense", credit: "6.00", grade: "A+", gp: "4.00" },
                    { code: "CSE-412", title: "Professional Ethics", credit: "2.00", grade: "A", gp: "4.00" }
                ],
                gpa: "4.00"
            }
        ]
    },
    // Result 03 Ends

    // Result 04 
    {
        id: "2026301",
        program: "207",
        type: "final",
        name: "NUSRAT FARIHA",
        regNo: "2026301",
        session: "2024-25",
        studentType: "Regular",
        cgpa: "3.90",
        status: "Passed",
        publicationDate: "19-03-2026",
    },
    {
        id: "2026301",
        program: "207",
        type: "semester",
        name: "NUSRAT FARIHA",
        regNo: "2026301",
        publicationDate: "19-03-2026",
        semesterResults: [
            {
                semesterName: "1st Year - 1st Semester",
                courses: [
                    { code: "HUM-101", title: "English & Technical Communication", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MAT-101", title: "Mathematics I (Calculus)", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "TE-101", title: "Introduction to Textile Engineering", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CHM-101", title: "General Chemistry", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.88"
            },
            {
                semesterName: "1st Year - 2nd Semester",
                courses: [
                    { code: "PHY-101", title: "Physics for Engineers", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CHM-102", title: "Chemistry of Textiles", credit: "3.00", grade: "A+", gp: "4.00" },
                    { code: "MAT-102", title: "Mathematics II (Statistics)", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "ME-101", title: "Engineering Drawing", credit: "3.00", grade: "A-", gp: "3.50" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "1st Year - 3rd Semester",
                courses: [
                    { code: "TE-102", title: "Textile Raw Materials I", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "HUM-102", title: "Sociology & Government", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "CSE-101", title: "Computer Programming Fundamentals", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "MAT-103", title: "Differential Equations", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "2nd Year - 4th Semester",
                courses: [
                    { code: "TE-201", title: "Yarn Manufacturing I", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "TE-202", title: "Fabric Manufacturing I (Weaving)", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "ME-201", title: "Mechanical Engineering Fundamentals", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-203", title: "Textile Raw Materials II", credit: "3.00", gp: "3.50", grade: "A-" }
                ],
                gpa: "3.56"
            },
            {
                semesterName: "2nd Year - 5th Semester",
                courses: [
                    { code: "TE-204", title: "Wet Processing I", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-205", title: "Apparel Manufacturing I", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-206", title: "Textile Physics", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "EEE-201", title: "Electrical Technology", credit: "3.00", grade: "B+", gp: "3.25" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "2nd Year - 6th Semester",
                courses: [
                    { code: "TE-207", title: "Yarn Manufacturing II", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-208", title: "Fabric Manufacturing II (Knitting)", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "TE-209", title: "Quality Control in Textiles", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "STAT-201", title: "Applied Statistics", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "3rd Year - 7th Semester",
                courses: [
                    { code: "TE-301", title: "Wet Processing II", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "TE-302", title: "Textile Testing & Instruments", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-303", title: "Dyes & Chemicals Tech", credit: "3.00", grade: "B", gp: "3.00" },
                    { code: "HUM-301", title: "Industrial Economics", credit: "3.00", grade: "A-", gp: "3.50" }
                ],
                gpa: "3.50"
            },
            {
                semesterName: "3rd Year - 8th Semester",
                courses: [
                    { code: "TE-304", title: "Special Fabric Production", credit: "3.00", grade: "A+", gp: "4.00" },
                    { code: "TE-305", title: "Industrial Management", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-306", title: "Textile Machine Maintenance", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "ENV-301", title: "Environmental Science", credit: "3.00", grade: "B+", gp: "3.25" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "3rd Year - 9th Semester",
                courses: [
                    { code: "TE-307", title: "Technical Textiles", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-308", title: "Polymer Science", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "TE-309", title: "Textile Production Planning", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-310", title: "Lean Manufacturing", credit: "3.00", grade: "B+", gp: "3.25" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "4th Year - 10th Semester",
                courses: [
                    { code: "TE-401", title: "Supply Chain & Merchandising", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-402", title: "Advanced Textile Polymers", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-403", title: "Industrial Attachment Phase I", credit: "2.00", grade: "A", gp: "4.00" },
                    { code: "TE-404", title: "Nanotechnology in Textiles", credit: "3.00", grade: "B", gp: "3.00" }
                ],
                gpa: "3.73"
            },
            {
                semesterName: "4th Year - 11th Semester",
                courses: [
                    { code: "TE-405", title: "Fashion Design & Marketing", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-406", title: "Textile Composite Structures", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "TE-407", title: "Sustainable Textiles", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-408", title: "Industrial Safety & Law", credit: "3.00", grade: "B+", gp: "3.25" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "4th Year - 12th Semester",
                courses: [
                    { code: "TE-409", title: "Thesis / Portfolio Defense", credit: "6.00", grade: "A+", gp: "4.00" },
                    { code: "TE-410", title: "Entrepreneurship Development", credit: "2.00", grade: "A", gp: "4.00" },
                    { code: "TE-411", title: "Smart Textiles", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-412", title: "Comprehensive Viva", credit: "2.00", grade: "A+", gp: "4.00" }
                ],
                gpa: "4.00"
            }
        ]
    },
    // Result 04 Ends

    // Result 05
    {
        id: "2026401",
        program: "208",
        type: "final",
        name: "NUSRAT FARIHA",
        regNo: "2026401",
        session: "2024-25",
        studentType: "Regular",
        cgpa: "3.90",
        status: "Passed",
        publicationDate: "19-03-2026",
    },
    {
        id: "2026401",
        program: "208",
        type: "semester",
        name: "NUSRAT FARIHA",
        regNo: "2026401",
        publicationDate: "19-03-2026",
        semesterResults: [
            {
                semesterName: "1st Year - 1st Semester",
                courses: [
                    { code: "HUM-101", title: "English & Technical Communication", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MAT-101", title: "Mathematics I (Calculus)", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "TE-101", title: "Introduction to Textile Engineering", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CHM-101", title: "General Chemistry", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.88"
            },
            {
                semesterName: "1st Year - 2nd Semester",
                courses: [
                    { code: "PHY-101", title: "Physics for Engineers", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "CHM-102", title: "Chemistry of Textiles", credit: "3.00", grade: "A+", gp: "4.00" },
                    { code: "MAT-102", title: "Mathematics II (Statistics)", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "ME-101", title: "Engineering Drawing", credit: "3.00", grade: "A-", gp: "3.50" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "1st Year - 3rd Semester",
                courses: [
                    { code: "TE-102", title: "Textile Raw Materials I", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "HUM-102", title: "Sociology & Government", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "CSE-101", title: "Computer Programming Fundamentals", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "MAT-103", title: "Differential Equations", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "2nd Year - 4th Semester",
                courses: [
                    { code: "TE-201", title: "Yarn Manufacturing I", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "TE-202", title: "Fabric Manufacturing I (Weaving)", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "ME-201", title: "Mechanical Engineering Fundamentals", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-203", title: "Textile Raw Materials II", credit: "3.00", gp: "3.50", grade: "A-" }
                ],
                gpa: "3.56"
            },
            {
                semesterName: "2nd Year - 5th Semester",
                courses: [
                    { code: "TE-204", title: "Wet Processing I", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-205", title: "Apparel Manufacturing I", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-206", title: "Textile Physics", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "EEE-201", title: "Electrical Technology", credit: "3.00", grade: "B+", gp: "3.25" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "2nd Year - 6th Semester",
                courses: [
                    { code: "TE-207", title: "Yarn Manufacturing II", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-208", title: "Fabric Manufacturing II (Knitting)", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "TE-209", title: "Quality Control in Textiles", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "STAT-201", title: "Applied Statistics", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "3rd Year - 7th Semester",
                courses: [
                    { code: "TE-301", title: "Wet Processing II", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "TE-302", title: "Textile Testing & Instruments", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-303", title: "Dyes & Chemicals Tech", credit: "3.00", grade: "B", gp: "3.00" },
                    { code: "HUM-301", title: "Industrial Economics", credit: "3.00", grade: "A-", gp: "3.50" }
                ],
                gpa: "3.50"
            },
            {
                semesterName: "3rd Year - 8th Semester",
                courses: [
                    { code: "TE-304", title: "Special Fabric Production", credit: "3.00", grade: "A+", gp: "4.00" },
                    { code: "TE-305", title: "Industrial Management", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-306", title: "Textile Machine Maintenance", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "ENV-301", title: "Environmental Science", credit: "3.00", grade: "B+", gp: "3.25" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "3rd Year - 9th Semester",
                courses: [
                    { code: "TE-307", title: "Technical Textiles", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-308", title: "Polymer Science", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "TE-309", title: "Textile Production Planning", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-310", title: "Lean Manufacturing", credit: "3.00", grade: "B+", gp: "3.25" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "4th Year - 10th Semester",
                courses: [
                    { code: "TE-401", title: "Supply Chain & Merchandising", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-402", title: "Advanced Textile Polymers", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-403", title: "Industrial Attachment Phase I", credit: "2.00", grade: "A", gp: "4.00" },
                    { code: "TE-404", title: "Nanotechnology in Textiles", credit: "3.00", grade: "B", gp: "3.00" }
                ],
                gpa: "3.73"
            },
            {
                semesterName: "4th Year - 11th Semester",
                courses: [
                    { code: "TE-405", title: "Fashion Design & Marketing", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-406", title: "Textile Composite Structures", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "TE-407", title: "Sustainable Textiles", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-408", title: "Industrial Safety & Law", credit: "3.00", grade: "B+", gp: "3.25" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "4th Year - 12th Semester",
                courses: [
                    { code: "TE-409", title: "Thesis / Portfolio Defense", credit: "6.00", grade: "A+", gp: "4.00" },
                    { code: "TE-410", title: "Entrepreneurship Development", credit: "2.00", grade: "A", gp: "4.00" },
                    { code: "TE-411", title: "Smart Textiles", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "TE-412", title: "Comprehensive Viva", credit: "2.00", grade: "A+", gp: "4.00" }
                ],
                gpa: "4.00"
            }
        ]
    },
    // Result 05 Ends

    // Result 06
    {
        id: "2026501",
        program: "101",
        type: "final",
        name: "NUSRAT FARIHA",
        regNo: "2026501",
        session: "2024-25",
        studentType: "Regular",
        cgpa: "3.90",
        status: "Passed",
        publicationDate: "19-03-2026",
    },
    {
        id: "2026501",
        program: "101",
        type: "semester",
        name: "NUSRAT FARIHA",
        regNo: "2026501",
        publicationDate: "19-03-2026",
        semesterResults: [
            {
                semesterName: "1st Year - 1st Semester",
                courses: [
                    { code: "BUS-101", title: "Introduction to Business", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MAT-101", title: "Business Mathematics", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "ENG-101", title: "Business Communication", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "SOC-101", title: "Introduction to Sociology", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.88"
            },
            {
                semesterName: "1st Year - 2nd Semester",
                courses: [
                    { code: "ACT-101", title: "Financial Accounting", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "ECO-101", title: "Microeconomics", credit: "3.00", grade: "A+", gp: "4.00" },
                    { code: "CSB-101", title: "Computer Applications in Business", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "PSY-101", title: "Introduction to Psychology", credit: "3.00", grade: "A-", gp: "3.50" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "1st Year - 3rd Semester",
                courses: [
                    { code: "MGT-101", title: "Principles of Management", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "STA-101", title: "Basic Statistics", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "BUS-102", title: "Business Ethics & CSR", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "ENG-102", title: "Oral Communication", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "2nd Year - 4th Semester",
                courses: [
                    { code: "MKT-201", title: "Principles of Marketing", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "STA-201", title: "Business Statistics", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "ECO-201", title: "Macroeconomics", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "ACT-201", title: "Managerial Accounting", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "2nd Year - 5th Semester",
                courses: [
                    { code: "FIN-201", title: "Principles of Finance", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "ACT-202", title: "Cost Accounting", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "HRM-201", title: "Human Resource Management", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "MGT-202", title: "Operations Management", credit: "3.00", grade: "B+", gp: "3.25" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "2nd Year - 6th Semester",
                courses: [
                    { code: "BUS-201", title: "Business Law", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "FIN-202", title: "Corporate Finance", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MKT-202", title: "Marketing Management", credit: "3.00", grade: "B", gp: "3.00" },
                    { code: "MIS-201", title: "E-Commerce", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.63"
            },
            {
                semesterName: "3rd Year - 7th Semester",
                courses: [
                    { code: "BUS-301", title: "Business Environment", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MGT-301", title: "Organizational Behavior", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "FIN-301", title: "Financial Management", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "MKT-301", title: "Consumer Behavior", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "3rd Year - 8th Semester",
                courses: [
                    { code: "MIS-301", title: "Management Information Systems", credit: "3.00", grade: "B", gp: "3.00" },
                    { code: "BUS-302", title: "Taxation", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "FIN-302", title: "Investment Management", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MKT-302", title: "Service Marketing", credit: "3.00", grade: "B+", gp: "3.25" }
                ],
                gpa: "3.44"
            },
            {
                semesterName: "3rd Year - 9th Semester",
                courses: [
                    { code: "BUS-303", title: "Business Research", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "HRM-301", title: "Training & Development", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "FIN-303", title: "Bank Management", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MGT-302", title: "Project Management", credit: "3.00", grade: "B+", gp: "3.25" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "4th Year - 10th Semester",
                courses: [
                    { code: "BUS-401", title: "Strategic Management", credit: "3.00", grade: "A+", gp: "4.00" },
                    { code: "BUS-402", title: "Entrepreneurship Development", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "BUS-403", title: "Research Methodology", credit: "2.00", grade: "A", gp: "4.00" },
                    { code: "MKT-401", title: "Brand Management", credit: "3.00", grade: "B+", gp: "3.25" }
                ],
                gpa: "3.80"
            },
            {
                semesterName: "4th Year - 11th Semester",
                courses: [
                    { code: "BUS-404", title: "International Business", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "BUS-405", title: "Supply Chain Management", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "FIN-401", title: "Financial Derivatives", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "MGT-401", title: "Leadership & Change Mgt", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.88"
            },
            {
                semesterName: "4th Year - 12th Semester",
                courses: [
                    { code: "INT-406", title: "Internship & Report Defense", credit: "6.00", grade: "A+", gp: "4.00" },
                    { code: "BUS-406", title: "Total Quality Management", credit: "2.00", grade: "A", gp: "4.00" },
                    { code: "BUS-407", title: "Digital Marketing Strategy", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "BUS-408", title: "Comprehensive Viva", credit: "2.00", grade: "A+", gp: "4.00" }
                ],
                gpa: "4.00"
            }
        ]
    },
    // Result 06 Ends

    // Result 07
    {
        id: "2026601",
        program: "110",
        type: "final",
        name: "NUSRAT FARIHA",
        regNo: "2026601",
        session: "2024-25",
        studentType: "Regular",
        cgpa: "3.90",
        status: "Passed",
        publicationDate: "19-03-2026",
    },
    {
        id: "2026601",
        program: "110",
        type: "semester",
        name: "NUSRAT FARIHA",
        regNo: "2026601",
        publicationDate: "19-03-2026",
        semesterResults: [
            {
                semesterName: "1st Year - 1st Semester",
                courses: [
                    { code: "MBA-501", title: "Managerial Economics", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MBA-502", title: "Organizational Theory & Behavior", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "MBA-503", title: "Accounting for Managers", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MBA-504", title: "Business Math & Statistics", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.88"
            },
            {
                semesterName: "1st Year - 2nd Semester",
                courses: [
                    { code: "MBA-505", title: "Corporate Finance", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MBA-506", title: "Marketing Management", credit: "3.00", grade: "A+", gp: "4.00" },
                    { code: "MBA-507", title: "Operations & Supply Chain", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "MBA-508", title: "Legal Environment of Business", credit: "3.00", grade: "A-", gp: "3.50" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "1st Year - 3rd Semester",
                courses: [
                    { code: "MBA-509", title: "Management Information Systems", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MBA-510", title: "Human Resource Strategy", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "MBA-511", title: "Macroeconomic Policy", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "MBA-512", title: "Global Marketing Strategy", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "2nd Year - 4th Semester",
                courses: [
                    { code: "MBA-601", title: "Strategic Management", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "MBA-602", title: "Business Research Methods", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MBA-603", title: "Consumer Behavior Analysis", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MBA-604", title: "Financial Statement Analysis", credit: "3.00", grade: "B+", gp: "3.25" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "2nd Year - 5th Semester",
                courses: [
                    { code: "MBA-605", title: "Investment & Portfolio Mgt", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MBA-606", title: "International Business Strategy", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MBA-607", title: "Digital Marketing & Analytics", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "MBA-608", title: "E-Business Strategy", credit: "3.00", grade: "B", gp: "3.00" }
                ],
                gpa: "3.63"
            },
            {
                semesterName: "2nd Year - 6th Semester",
                courses: [
                    { code: "MBA-609", title: "Project Management", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "MBA-610", title: "Change Management", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MBA-611", title: "Corporate Governance & Ethics", credit: "3.00", grade: "B", gp: "3.00" },
                    { code: "MBA-612", title: "Entrepreneurship Development", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.63"
            },
            {
                semesterName: "3rd Year - 7th Semester",
                courses: [
                    { code: "MBA-701", title: "Risk Management & Insurance", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MBA-702", title: "Advanced Financial Mgt", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "MBA-703", title: "Leadership & Motivation", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "MBA-704", title: "Total Quality Management", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "3rd Year - 8th Semester",
                courses: [
                    { code: "MBA-705", title: "Supply Chain Analytics", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "MBA-706", title: "Taxation and Auditing", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MBA-707", title: "Conflict Resolution", credit: "3.00", grade: "B", gp: "3.00" },
                    { code: "MBA-708", title: "Retail Management", credit: "3.00", grade: "A-", gp: "3.50" }
                ],
                gpa: "3.50"
            },
            {
                semesterName: "3rd Year - 9th Semester",
                courses: [
                    { code: "MBA-709", title: "Customer Relationship Mgt", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MBA-710", title: "Capital Budgeting", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "MBA-711", title: "Brand Management", credit: "3.00", grade: "B+", gp: "3.25" },
                    { code: "MBA-712", title: "Sustainability in Business", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.69"
            },
            {
                semesterName: "4th Year - 10th Semester",
                courses: [
                    { code: "MBA-801", title: "Data Science for Business", credit: "3.00", grade: "A+", gp: "4.00" },
                    { code: "MBA-802", title: "Public Relations Strategy", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MBA-803", title: "Thesis Proposal Phase", credit: "2.00", grade: "A", gp: "4.00" },
                    { code: "MBA-804", title: "Negotiation Skills", credit: "3.00", grade: "A-", gp: "3.50" }
                ],
                gpa: "3.86"
            },
            {
                semesterName: "4th Year - 11th Semester",
                courses: [
                    { code: "MBA-805", title: "Crisis Management", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MBA-806", title: "Venture Capital & Equity", credit: "3.00", grade: "A", gp: "4.00" },
                    { code: "MBA-807", title: "Sales & Distribution", credit: "3.00", grade: "A-", gp: "3.50" },
                    { code: "MBA-808", title: "Corporate Social Responsibility", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "3.88"
            },
            {
                semesterName: "4th Year - 12th Semester",
                courses: [
                    { code: "MBA-809", title: "Master’s Thesis Final Defense", credit: "6.00", grade: "A+", gp: "4.00" },
                    { code: "MBA-810", title: "Innovation Management", credit: "2.00", grade: "A", gp: "4.00" },
                    { code: "MBA-811", title: "Strategic Leadership Viva", credit: "2.00", grade: "A+", gp: "4.00" },
                    { code: "MBA-812", title: "Industrial Attachment", credit: "3.00", grade: "A", gp: "4.00" }
                ],
                gpa: "4.00"
            }
        ]
    },
    // Result 07 Ends
];


document.querySelector('.btn-view').addEventListener('click', function () {
    const selectedProgram = document.querySelectorAll('select')[0].value;
    const selectedType = document.querySelectorAll('select')[1].value;
    const inputID = document.querySelector('input').value;

    const data = resultsData.find(item =>
        item.id === inputID && 
        item.program === selectedProgram &&
        item.type === selectedType
    );

    if (data) {
        const fullProgramName = programNames[data.program];
        const deptName = departmentMapping[data.program] || "N/A";

        let semesterTableHTML = "";


        if (selectedType === "semester" && data.semesterResults) {
            semesterTableHTML = `
            <div class="transcript-container">
                <table class="transcript-table">
                    <thead>
                        <tr>
                            <th style="width: 15%;">Course Code</th>
                            <th style="width: 45%;">COURSE TITLE</th>
                            <th style="width: 15%;">Credit Hour</th>
                            <th style="width: 12%;">Letter Grade</th>
                            <th style="width: 13%;">Grade Point</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${data.semesterResults.map(semester => `
                            <tr class="semester-header">
                                <td colspan="5"><b>${semester.semesterName}</b></td>
                            </tr>
                            ${semester.courses.map(course => `
                                <tr>
                                    <td>${course.code}</td>
                                    <td class="text-left">${course.title}</td>
                                    <td>${course.credit}</td>
                                    <td>${course.grade}</td>
                                    <td>${course.gp}</td>
                                </tr>
                            `).join('')}
                        `).join('')}
                    </tbody>
                </table>
            </div>`;
        }

        const resultHTML = `
        <div class="full-result-sheet">
            
            <div class="result-header">
                <img src="People's University Assets/images/resultpage img/download-removebg-preview.png" width="90" class="logo">
                <img src="People's University Assets/images/resultpage img/download-removebg-preview.png" class="background">
                <h2>THE PEOPLE'S UNIVERSITY OF BANGLADESH</h2>
                <p>Department of ${deptName}</p>
                <div class="academic-transcript-title">Academic Transcript</div>
                <p><b>${fullProgramName}</b></p>
            </div>

            ${selectedType === 'semester' ? `
                <div class="student-info-grid">
                    <span>Student's Name : <b>${data.name}</b></span>
                    <span class="text-right">ID No : <b>${data.regNo}</b></span>
                </div>
            ` : `
                <table class="info-table">
                    <tr><td>Student's Name</td><td>:</td><td><b>${data.name}</b></td></tr>
                    <tr><td>Programme Name</td><td>:</td><td>${fullProgramName}</td></tr>
                    <tr><td>Student ID No</td><td>:</td><td>${data.regNo}</td></tr>
                    <tr><td>Roll No</td><td>:</td><td>${data.id}</td></tr>
                    <tr><td>Session</td><td>:</td><td>${data.session}</td></tr>
                    <tr><td>Student Type</td><td>:</td><td>${data.studentType}</td></tr>
                    <tr><td>CGPA</td><td>:</td><td><b>${data.cgpa}</b></td></tr>
                    <tr><td>Result</td><td>:</td><td class="${data.status === 'Failed' ? 'fail' : 'pass'}">${data.status}</td></tr>
                </table>
            `}

            <div>${semesterTableHTML}</div>
            
            <div class="result-footer">
                <p>Result Publication Date: ${data.publicationDate}</p>
                <div class="signature-section">
                    <div class="signature">
                        <p>__________________________</p>
                        <p><b>Controller of Examinations</b></p>
                        <p>The People's University of Bangladesh</p>
                    </div>
                </div>
            </div>
            
            <div class="center no-print">
                <button onclick="window.location.reload()" class="btn-back">Back to Search</button>
                <button onclick="window.print()" class="btn-back">Print Result</button>
            </div>
        </div>`;

        document.body.innerHTML = resultHTML;
    } else {
        alert("Data not found!");
    }
});