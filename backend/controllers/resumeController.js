const fs = require('fs')
const User = require('../models/User')

const scoreResume = (resumeText) => {
  const text = resumeText.toLowerCase()

  const technicalSkills = [
    'python', 'javascript', 'typescript', 'java', 'c++', 'c#', 'ruby', 'go', 'rust', 'php',
    'react', 'angular', 'vue', 'nextjs', 'nodejs', 'express', 'django', 'flask', 'spring',
    'mongodb', 'mysql', 'postgresql', 'sqlite', 'redis', 'firebase',
    'html', 'css', 'tailwind', 'bootstrap', 'sass',
    'git', 'github', 'docker', 'kubernetes', 'aws', 'azure', 'gcp', 'linux',
    'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'pandas', 'numpy',
    'rest api', 'graphql', 'microservices', 'agile', 'scrum'
  ]

  const softSkills = [
    'leadership', 'teamwork', 'communication', 'problem solving', 'critical thinking',
    'time management', 'collaboration', 'adaptability', 'creativity'
  ]

  const sectionKeywords = {
    education: ['education', 'university', 'college', 'bachelor', 'master', 'degree', 'b.tech', 'b.e', 'm.tech'],
    experience: ['experience', 'internship', 'intern', 'worked', 'employed', 'company', 'organization'],
    projects: ['project', 'projects', 'built', 'developed', 'created', 'implemented'],
    certifications: ['certification', 'certified', 'certificate', 'course', 'coursera', 'udemy', 'nptel'],
    skills: ['skills', 'technologies', 'tools', 'frameworks', 'languages'],
    contact: ['email', 'phone', 'linkedin', 'github', 'portfolio']
  }

  const actionVerbs = [
    'built', 'developed', 'designed', 'implemented', 'created', 'managed',
    'led', 'improved', 'optimized', 'deployed', 'integrated', 'automated',
    'analyzed', 'collaborated', 'maintained', 'launched', 'delivered'
  ]

  const detectedSkills = technicalSkills.filter(skill => text.includes(skill))
  const detectedSoftSkills = softSkills.filter(skill => text.includes(skill))
  const missingSkills = technicalSkills.filter(skill => !text.includes(skill)).slice(0, 6)

  const sectionsFound = {}
  Object.keys(sectionKeywords).forEach(section => {
    sectionsFound[section] = sectionKeywords[section].some(kw => text.includes(kw))
  })

  const actionVerbsFound = actionVerbs.filter(verb => text.includes(verb))

  let score = 0
  let strengths = []
  let suggestions = []

  if (detectedSkills.length >= 8) { score += 30; strengths.push('Excellent technical skills coverage') }
  else if (detectedSkills.length >= 5) { score += 22; strengths.push('Good range of technical skills') }
  else if (detectedSkills.length >= 3) { score += 15; strengths.push('Some technical skills present') }
  else { score += 5; suggestions.push('Add more technical skills like Python, JavaScript, React, Node.js') }

  if (sectionsFound.education) { score += 10; strengths.push('Education section is present') }
  else { suggestions.push('Add an education section with your degree and university') }

  if (sectionsFound.experience) { score += 15; strengths.push('Work or internship experience included') }
  else { suggestions.push('Add internship or work experience even if it is a short one') }

  if (sectionsFound.projects) { score += 15; strengths.push('Projects section shows practical experience') }
  else { suggestions.push('Add at least 2 projects with description and technologies used') }

  if (sectionsFound.certifications) { score += 10; strengths.push('Certifications add credibility') }
  else { suggestions.push('Add certifications from Coursera, Udemy or NPTEL to stand out') }

  if (sectionsFound.contact) { score += 5; strengths.push('Contact information is present') }
  else { suggestions.push('Add your email, phone number, GitHub and LinkedIn') }

  if (actionVerbsFound.length >= 5) { score += 10; strengths.push('Strong use of action verbs') }
  else { suggestions.push('Use action verbs like built, developed, designed, implemented') }

  if (detectedSoftSkills.length >= 2) { score += 5; strengths.push('Soft skills are mentioned') }
  else { suggestions.push('Mention soft skills like teamwork, leadership, communication') }

  if (text.includes('github')) { score += 5; strengths.push('GitHub profile linked') }
  else { suggestions.push('Add your GitHub profile link to showcase your code') }

  score = Math.min(score, 100)

  let experienceLevel = 'Beginner'
  if (score >= 75) experienceLevel = 'Advanced'
  else if (score >= 50) experienceLevel = 'Intermediate'

  let summary = ''
  if (score >= 75) summary = 'Your resume is strong and well-structured. You have good technical skills and project experience. A few improvements can make it even better.'
  else if (score >= 50) summary = 'Your resume has a good foundation. Adding more projects, certifications and technical skills will significantly improve your score.'
  else summary = 'Your resume needs improvement. Focus on adding technical skills, projects, certifications and internship experience to stand out to recruiters.'

  return { resumeScore: score, detectedSkills, missingSkills, suggestions, strengths, experienceLevel, summary }
}

const analyzeResume = async (req, res) => {
  try {
    console.log('Resume analysis started')

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' })
    }

    const filePath = req.file.path
    const dataBuffer = fs.readFileSync(filePath)
    console.log('File read successfully, size:', dataBuffer.length)

    let resumeText = ''
    try {
      const pdfParse = require('pdf-parse')
      const pdfData = await pdfParse(dataBuffer)
      resumeText = pdfData.text.trim()
      console.log('PDF text extracted, length:', resumeText.length)
    } catch (pdfError) {
      console.error('PDF parse error:', pdfError.message)
    }

    try { fs.unlinkSync(filePath) } catch (e) {}

    if (!resumeText || resumeText.length < 50) {
      return res.status(400).json({
        success: false,
        message: 'Your PDF appears to be image-based or scanned. Please follow these steps to fix it: 1) Open your resume in Google Docs, 2) Go to File and Download as PDF, 3) Upload the new PDF here.'
      })
    }

    const analysis = scoreResume(resumeText)
    console.log('Resume score calculated:', analysis.resumeScore)

    if (req.user) {
      try {
        await User.findByIdAndUpdate(req.user.id, {
          skills: analysis.detectedSkills,
          readinessScore: analysis.resumeScore
        })
      } catch (dbError) {
        console.log('DB update skipped:', dbError.message)
      }
    }

    return res.status(200).json({ success: true, data: analysis })

  } catch (error) {
    console.error('Resume analysis error:', error.message)
    return res.status(500).json({ success: false, message: error.message })
  }
}

module.exports = { analyzeResume }