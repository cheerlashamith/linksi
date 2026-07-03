// LinkedIn Integration Utilities

export const getLinkedInCompanyPage = (companyName: string): string => {
  // Clean company name for LinkedIn URL
  const cleanName = companyName
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '-');
  
  return `https://www.linkedin.com/company/${cleanName}`;
};

export const getLinkedInJobSearch = (jobTitle: string, companyName: string): string => {
  const keywords = encodeURIComponent(`${jobTitle} ${companyName}`);
  return `https://www.linkedin.com/jobs/search/?keywords=${keywords}`;
};

export const openLinkedInPage = (url: string): void => {
  window.open(url, '_blank', 'noopener,noreferrer');
};

// Company mappings for accurate LinkedIn URLs
export const companyLinkedInMap: Record<string, string> = {
  'Google': 'https://www.linkedin.com/company/google',
  'Microsoft': 'https://www.linkedin.com/company/microsoft',
  'Meta': 'https://www.linkedin.com/company/meta',
  'Facebook': 'https://www.linkedin.com/company/meta',
  'Apple': 'https://www.linkedin.com/company/apple',
  'Amazon': 'https://www.linkedin.com/company/amazon',
  'Netflix': 'https://www.linkedin.com/company/netflix',
  'Tesla': 'https://www.linkedin.com/company/tesla-motors',
  'SpaceX': 'https://www.linkedin.com/company/spacex',
  'Uber': 'https://www.linkedin.com/company/uber-com',
  'Airbnb': 'https://www.linkedin.com/company/airbnb',
  'Twitter': 'https://www.linkedin.com/company/twitter',
  'X': 'https://www.linkedin.com/company/twitter',
  'LinkedIn': 'https://www.linkedin.com/company/linkedin',
  'Salesforce': 'https://www.linkedin.com/company/salesforce',
  'Oracle': 'https://www.linkedin.com/company/oracle',
  'IBM': 'https://www.linkedin.com/company/ibm',
  'Intel': 'https://www.linkedin.com/company/intel-corporation',
  'Adobe': 'https://www.linkedin.com/company/adobe',
  'Cisco': 'https://www.linkedin.com/company/cisco',
  'Samsung': 'https://www.linkedin.com/company/samsung-electronics',
  'Dell': 'https://www.linkedin.com/company/dell',
  'HP': 'https://www.linkedin.com/company/hp',
  'Sony': 'https://www.linkedin.com/company/sony',
  'Goldman Sachs': 'https://www.linkedin.com/company/goldman-sachs',
  'Morgan Stanley': 'https://www.linkedin.com/company/morgan-stanley',
  'JP Morgan': 'https://www.linkedin.com/company/jpmorganchase',
  'Bank of America': 'https://www.linkedin.com/company/bank-of-america',
  'Citigroup': 'https://www.linkedin.com/company/citi',
  'Wells Fargo': 'https://www.linkedin.com/company/wells-fargo',
  'Deloitte': 'https://www.linkedin.com/company/deloitte',
  'PwC': 'https://www.linkedin.com/company/pwc',
  'EY': 'https://www.linkedin.com/company/ernstandyoung',
  'KPMG': 'https://www.linkedin.com/company/kpmg',
  'Accenture': 'https://www.linkedin.com/company/accenture',
  'McKinsey': 'https://www.linkedin.com/company/mckinsey',
  'BCG': 'https://www.linkedin.com/company/boston-consulting-group',
  'Bain': 'https://www.linkedin.com/company/bain-and-company',
};

export const getCompanyLinkedInURL = (companyName: string): string => {
  // Check if we have a direct mapping
  if (companyLinkedInMap[companyName]) {
    return companyLinkedInMap[companyName];
  }
  
  // Otherwise generate URL from company name
  return getLinkedInCompanyPage(companyName);
};
