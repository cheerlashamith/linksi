export interface LinkedInSchool {
  linkedin_id: string | null;
  linkedin_url: string | null;
  location: {
    state: string | null;
    country: string | null;
    city: string | null;
    name: string | null;
  } | null;
  website: string | null;
  name: string | null;
}

export interface LinkedInEducation {
  minors: string[];
  activities: string | null;
  majors: string[];
  grade: string | null;
  description: string | null;
  degrees: string[];
  school: LinkedInSchool | null;
  end_date: string | null;
  start_date: string | null;
}

export interface LinkedInCompany {
  social_media: any[];
  industries: string[];
  founded: string | null;
  canonical_name: string | null;
  industry: string | null;
  size: string | null;
  locations: any[];
  name: string | null;
  website: string | null;
  id: string | null;
}

export interface LinkedInExperience {
  start_date: string | null;
  description: string | null;
  location: string[];
  end_date: string | null;
  status: string | null;
  function: string | null;
  seniority: string[];
  company: LinkedInCompany | null;
}

export interface LinkedInSocialMedia {
  join_date: string | null;
  entity_id: string | null;
  url_status: string | null;
  followers: string | null;
  id: string | null;
  network: string | null;
  connections: string | null;
  url: string | null;
}

export interface LinkedInProfile {
  id: string;
  first_name: string | null;
  last_name: string | null;
  full_name: string | null;
  work_email: string | null;
  personal_emails: string[];
  about: string | null;
  headline: string | null;
  linkedin_url: string | null;
  image_url: string | null;
  current_title: string | null;
  current_location: string | null;
  current_company_name: string | null;
  education: LinkedInEducation[];
  experience: LinkedInExperience[];
  skills: string[];
  smart_tags: string[];
  social_media: LinkedInSocialMedia[];
  certifications: any[];
  created_at: string | null;
  updated_at: string | null;
}

// Mock Data Generator
export const getMockProfiles = (): LinkedInProfile[] => {
  return [
    {
      id: "0cbd061c-59b2-4e35-a542-0321c940bf24",
      first_name: "Srinivasa",
      last_name: "Manikanta",
      full_name: "Srinivasa Manikanta",
      work_email: null,
      personal_emails: ["manikanta318@gmail.com"],
      about: "Passionate engineer focusing on robust implementations.",
      headline: "Software Engineer",
      linkedin_url: "linkedin.com/in/srinivasa-manikanta-8612713a",
      image_url: null,
      current_title: "Software Engineer",
      current_location: "Rajamahendri, Andhra Pradesh, India",
      current_company_name: null,
      education: [
        {
          minors: [],
          activities: null,
          majors: [],
          grade: null,
          description: null,
          degrees: ["Bachelor of Technology - BTech"],
          school: {
            linkedin_id: "213542",
            linkedin_url: "linkedin.com/school/sasi-institute-of-technology",
            location: {
              state: "Andhra Pradesh",
              country: "India",
              city: "Tadepallegudem",
              name: "Tadepallegudem, Andhra Pradesh, India"
            },
            website: "sasi.ac.in",
            name: "Sasi Institute of Technology & Engineering"
          },
          start_date: "2007",
          end_date: "2011"
        }
      ],
      experience: [],
      skills: ["React", "TypeScript", "Node.js"],
      smart_tags: ["Frontend", "Development"],
      social_media: [],
      certifications: [],
      created_at: "2023-11-09",
      updated_at: "2024-01-31"
    },
    {
      id: "b07b807e-9a9d-4417-967c-73acdf667512",
      first_name: "Bhavitha",
      last_name: "G.",
      full_name: "Bhavitha G.",
      work_email: null,
      personal_emails: [],
      about: null,
      headline: "Student at Sasi Institute of Technology & Engineering",
      linkedin_url: "linkedin.com/in/bhavitha-g-ab58a0228",
      image_url: null,
      current_title: null,
      current_location: "Tādepallegūdem, Andhra Pradesh, India",
      current_company_name: null,
      education: [
        {
          minors: [],
          activities: null,
          majors: ["Electronics and communication Engineering"],
          grade: null,
          description: null,
          degrees: ["Bachelor of Technology - BTech"],
          school: {
            linkedin_id: "15117118",
            linkedin_url: "linkedin.com/school/sasi-institute-of-technology",
            location: {
              state: null,
              country: null,
              city: null,
              name: "Tādepallegūdem, Andhra Pradesh, India"
            },
            website: "sasi.ac.in",
            name: "Sasi Institute of Technology & Engineering"
          },
          start_date: "2019-01-01",
          end_date: "2023-01-01"
        }
      ],
      experience: [],
      skills: ["Electronics", "Communication", "C++"],
      smart_tags: ["Engineering Student", "ECE"],
      social_media: [],
      certifications: [],
      created_at: "2025-03-18",
      updated_at: "2026-01-28"
    }
  ];
};
