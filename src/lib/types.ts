export interface UserProfile {
  id: string;
  name: string;
  email: string;
  skills: string[];
  experience: string;
  resume: string;
  coverLetter: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary?: string;
  description: string;
  url: string;
  isEasyApply: boolean;
  postedAt: string;
}

export type ApplicationStatus = 'Applied' | 'Under Review' | 'Interview' | 'Rejected' | 'Offer';

export interface Application {
  id: string;
  job: Job;
  status: ApplicationStatus;
  submittedAt: string;
  tailoredCoverLetter: string;
}
