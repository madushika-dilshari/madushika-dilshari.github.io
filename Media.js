// Project screenshots and videos, and certificate links. This is the only file you need to edit.
// Paths are relative to index.html: use "/" (not "\"), and write spaces as %20.
// Folder and file names must match exactly (GitHub Pages is case-sensitive).
window.PORTFOLIO_MEDIA = {
  'medi-link': [
    'images/MediLink/Screen%20Recording%202026-09-12%20224844.mp4'
  ],
  'swiftdrop': [
    'images/2.png'
    // To also show the two diagrams, remove the // from the next two lines and add a comma after 'images/2.png':
    // 'images/swiftdrop-architecture.svg',
    // 'images/swiftdrop-ci.svg'
  ],
  'inquiry-management': [
    'images/Inquiry%20Management%20System/Screen%20Recording%202026-12-12%20145620.mp4',
    'images/Inquiry%20Management%20System/inquiry-management-2.png',
    'images/Inquiry%20Management%20System/inquiry-management-1.png'
  ],
  'quizbattle': [
    'images/QuizBattle/quizbattle-2.png',
    'images/QuizBattle/quizbattle-3.png',
    'images/QuizBattle/quizbattle-1.png',
    'images/QuizBattle/quizbattle-4.png'
  ],
  'city-explorer': [
    'images/City%20Explore/Screen%20Recording%202026-06-13%20110717.mp4'
  ],
  'student-management': [
    'images/Student%20management%20system/1789053818403.jpg',
    'images/Student%20management%20system/1789053820559.jpg',
    'images/Student%20management%20system/1789053820473.jpg'
  ],
  'sarasavi-library': [
    'images/Library%20management%20system/Screen%20Recording%202026-09-12%20122215.mp4'
  ]
};

// Certificates and awards. For each one you can set:
//   image: the certificate picture (you can leave off .png/.jpg and the page finds it) (shown in a popup when someone clicks "View certificate")
//   url:   the public link where anyone can verify it (shown as "Verify credential")
//   label: optional button text for the link (default: Verify credential)
//   id:    optional credential ID text (leave '' to hide it)
// Leave a value as '' to hide that button.
window.PORTFOLIO_CERTS = {
  'devops-containers': { image: 'images/certifications/1790364549643', url: 'https://www.linkedin.com/learning/certificates/54cd8204784db35b206b40188a5f86b1cd2c5f11048cca179d65839821ecd281', id: '' },
  'docker':            { image: 'images/certifications/1790196189601', url: 'https://www.linkedin.com/learning/certificates/3f803f2c53cc4ecd416944cc5bd102321add1765dba2a17e229daa6d8df14044', id: '' },
  'aws':               { image: 'images/certifications/aws', url: 'https://skillbuilder.aws/learn/94T2BEN85A/aws-cloud-practitioner-essentials/8D79F3AVR7', label: 'View course', id: '' },
  'kodekloud-git':     { image: 'images/certifications/kodekloud-course-completion-certificate', url: 'https://engineer.kodekloud.com/certificate-verification/d78f3e92-0a78-4d86-a02d-0bd8362ead32', id: '' },
  'microsoft':         { image: '', url: 'https://learn.microsoft.com/en-gb/users/madushikadilshari-0376/', label: 'View my profile', id: '' },
  'deno-ai':           { image: 'images/certifications/1790412374595', url: 'https://www.linkedin.com/learning/certificates/b22d64233f7855149260597324b4f13dfedd0945f637c349815480d9aa5ac8d6', id: '' },

   // Awards (letters)
  'award-intecs':      { image: 'images/PORTFOLIO_CERTS/award-intecs.jpg', url: '', id: '' },
  'award-careerx':     { image: 'images/PORTFOLIO_CERTS/award-careerx.jpg', url: '', id: '' },
  'award-leo':         { image: 'images/PORTFOLIO_CERTS/award-leo.jpg', url: '', id: '' }
};

// CV file (used by the "View my CV" and download buttons). Use "/" and write spaces as %20.
window.PORTFOLIO_CV = {
  devops: 'images/CV/Madushika%20Dilshari%20DevOps%20CV.pdf'
};