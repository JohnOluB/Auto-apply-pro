import type { UserProfile, Job, Application } from "@/lib/types";

export const mockUserProfile: UserProfile = {
  id: "user-1",
  name: "Alex Doe",
  email: "alex.doe@example.com",
  skills: ["React", "TypeScript", "Node.js", "Next.js", "GraphQL"],
  experience: "5 years of experience as a Senior Frontend Developer at TechCorp. Led the development of a major e-commerce platform, improving performance by 30%. Skilled in agile methodologies and team collaboration.",
  resume: `Alex Doe
Senior Frontend Developer

Summary:
A highly motivated and experienced frontend developer with 5 years of experience in building and maintaining web applications using modern technologies. Proven ability to lead projects and mentor junior developers.

Experience:
Senior Frontend Developer, TechCorp (2019-Present)
- Led development of a new e-commerce platform.
- Optimized application performance, resulting in a 30% speed increase.
- Collaborated with UX/UI designers to implement responsive designs.

Skills:
- JavaScript, TypeScript, React, Next.js
- HTML5, CSS3, Tailwind CSS
- GraphQL, REST APIs
- Webpack, Babel, Git`,
  coverLetter: `Dear Hiring Manager,

I am writing to express my interest in the Frontend Developer position advertised on your company website. With 5 years of experience in frontend development, specializing in React and Next.js, I am confident that I have the skills and experience you are looking for.

In my previous role at TechCorp, I was instrumental in developing and launching a high-traffic e-commerce platform. I am passionate about creating performant and user-friendly web applications and I am always eager to learn new technologies.

I am excited about the opportunity to bring my skills to your team and contribute to your company's success. Thank you for your time and consideration.

Sincerely,
Alex Doe`,
};

export const mockJobs: Job[] = [
  {
    id: "job-1",
    title: "Senior Frontend Engineer",
    company: "Innovate Inc.",
    location: "Remote",
    salary: "$120,000 - $150,000",
    description: "Innovate Inc. is looking for a Senior Frontend Engineer to join our team. The ideal candidate will have extensive experience with React, TypeScript, and modern frontend build pipelines. You will be responsible for building and maintaining our core platform.",
    url: "https://example.com/job/1",
    isEasyApply: false,
    postedAt: "2024-05-20T10:00:00Z"
  },
  {
    id: "job-2",
    title: "Full Stack Developer",
    company: "Solutions Co.",
    location: "Remote (US)",
    salary: "$110,000 - $140,000",
    description: "We are seeking a Full Stack Developer with expertise in Node.js and React. You will work on both the frontend and backend of our application, contributing to new features and improvements. Experience with AWS is a plus.",
    url: "https://example.com/job/2",
    isEasyApply: false,
    postedAt: "2024-05-19T14:30:00Z"
  },
  {
    id: "job-3",
    title: "React Native Developer",
    company: "MobileFirst",
    location: "Remote (EU)",
    description: "Join our mobile team as a React Native Developer. You will be building cross-platform mobile applications for our clients. Strong proficiency in JavaScript and experience with mobile development is required.",
    url: "https://example.com/job/3",
    isEasyApply: true,
    postedAt: "2024-05-18T09:00:00Z"
  },
  {
    id: "job-4",
    title: "Software Engineer, AI",
    company: "Future AI",
    location: "Remote",
    salary: "$140,000 - $180,000",
    description: "Future AI is at the forefront of AI innovation. We are looking for a Software Engineer to work on our core machine learning products. Experience with Python, TensorFlow, or PyTorch is highly desirable.",
    url: "https://example.com/job/4",
    isEasyApply: false,
    postedAt: "2024-05-21T11:00:00Z"
  },
  {
    id: "job-5",
    title: "Junior Web Developer",
    company: "WebWeavers",
    location: "Remote",
    description: "An exciting opportunity for a Junior Web Developer to grow with us. You'll learn from senior developers and work on a variety of projects using HTML, CSS, and JavaScript. A passion for coding is a must.",
    url: "https://example.com/job/5",
    isEasyApply: false,
    postedAt: "2024-05-17T16:00:00Z"
  }
];

export const mockApplications: Application[] = [
  {
    id: "app-1",
    job: mockJobs[1],
    status: "Applied",
    submittedAt: "2024-05-20T11:00:00Z",
    tailoredCoverLetter: "This is a tailored cover letter for the Full Stack Developer role at Solutions Co."
  },
  {
    id: "app-2",
    job: mockJobs[2],
    status: "Under Review",
    submittedAt: "2024-05-19T15:00:00Z",
    tailoredCoverLetter: "This is a tailored cover letter for the React Native Developer role at MobileFirst."
  },
];
