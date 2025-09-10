import OpenAI from 'openai'

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-api-key-here',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const generateDM = async (profileData, goal, customContext = '') => {
  try {
    // If no API key is provided, return a mock response
    if (!import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_OPENAI_API_KEY === 'your-api-key-here') {
      return generateMockDM(profileData, goal, customContext)
    }

    const prompt = buildPrompt(profileData, goal, customContext)
    
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert at writing personalized, engaging outreach messages. Create concise, genuine messages that feel personal and authentic. Keep messages under 150 words and avoid being overly formal or salesy."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 300,
      temperature: 0.7,
    })

    return completion.choices[0].message.content.trim()
  } catch (error) {
    console.error('AI generation error:', error)
    
    // Fallback to mock generation
    return generateMockDM(profileData, goal, customContext)
  }
}

const buildPrompt = (profileData, goal, customContext) => {
  const { login, name, bio, company, location, public_repos, followers } = profileData

  let prompt = `Write a personalized DM for the following GitHub profile:

Username: ${login}
Name: ${name || 'Not provided'}
Bio: ${bio || 'Not provided'}
Company: ${company || 'Not provided'}
Location: ${location || 'Not provided'}
Public Repositories: ${public_repos}
Followers: ${followers}

Goal: ${goal}
${customContext ? `Additional Context: ${customContext}` : ''}

Write a concise, personalized message that:
1. References specific details from their profile
2. Clearly states your goal
3. Provides value or a clear reason to respond
4. Feels genuine and not template-like
5. Is under 150 words

Message:`

  return prompt
}

const generateMockDM = (profileData, goal, customContext) => {
  const { login, name, bio, company, location, public_repos } = profileData
  
  const templates = {
    networking: [
      `Hi ${name || login}! 👋

I came across your GitHub profile and was impressed by your ${public_repos} repositories${company ? ` and work at ${company}` : ''}. ${bio ? `Your bio resonates with me - ${bio.split('.')[0]}` : 'Your projects show great technical depth'}.

I'm always looking to connect with fellow developers${location ? ` in ${location}` : ''}. Would love to learn more about your experience and potentially collaborate on interesting projects.

Best regards!`,

      `Hey ${name || login},

Your GitHub activity caught my attention - particularly impressed by your ${public_repos} public repos! ${company ? `Must be exciting working at ${company}.` : 'Your project diversity is impressive.'}

I'm building my network of talented developers and would love to connect. Always excited to share ideas and learn from others in the community.

Cheers!`
    ],
    
    job: [
      `Hi ${name || login},

I've been following your work on GitHub and I'm really impressed by your contributions${company ? ` at ${company}` : ''}. Your ${public_repos} repositories showcase strong technical skills.

I'm reaching out because we have some exciting opportunities that might align with your background${customContext ? `, particularly around ${customContext}` : ''}. 

Would you be open to a brief conversation about potential opportunities? Happy to share more details.

Best regards!`,

      `Hello ${name || login}!

Your GitHub profile shows impressive technical work - ${public_repos} repositories is quite substantial! ${bio ? `I particularly connect with your bio: "${bio.split('.')[0]}"` : 'Your project diversity caught my eye.'}

I'd love to discuss some career opportunities that might interest you. ${customContext ? `Especially given your interest in ${customContext}.` : 'Would be happy to share details about roles that match your skills.'}

Looking forward to connecting!`
    ],

    collaboration: [
      `Hi ${name || login}!

I've been exploring your GitHub projects and I'm really impressed by your work${company ? ` at ${company}` : ''}. Your ${public_repos} repositories show great depth in areas I'm passionate about too.

I'm working on ${customContext || 'some interesting projects'} and think there might be great synergy between our skills. Would you be interested in discussing potential collaboration?

Looking forward to hearing from you!`,

      `Hey ${name || login},

Your GitHub profile is impressive - love the variety in your ${public_repos} repositories! ${bio ? `Your bio caught my attention: "${bio.split('.')[0]}"` : 'Your technical breadth aligns well with what I\'m working on.'}

I have a project${customContext ? ` around ${customContext}` : ''} that could really benefit from someone with your expertise. Interested in exploring a collaboration?

Best!`
    ],

    mentorship: [
      `Hi ${name || login},

I came across your GitHub profile and I'm really impressed by your experience${company ? ` at ${company}` : ''} and your ${public_repos} public repositories. ${bio ? `Your background in "${bio.split('.')[0]}" is exactly what I'm looking to learn more about.` : 'Your technical expertise is exactly what I\'m hoping to learn from.'}

I'm ${customContext || 'early in my career'} and would be incredibly grateful for any guidance you might be able to share. Would you be open to a brief conversation about your career journey?

Thank you for considering!`,

      `Hello ${name || login}!

Your GitHub work is inspiring - particularly impressed by the ${public_repos} repositories you've built${location ? ` from ${location}` : ''}. ${company ? `Your experience at ${company} must provide great insights.` : 'Your diverse project experience is impressive.'}

I'm seeking mentorship${customContext ? ` in ${customContext}` : ''} and would be honored to learn from your experience. Would you be open to sharing some advice?

Much appreciated!`
    ],

    feedback: [
      `Hi ${name || login}!

I've been following your work on GitHub and really admire your ${public_repos} repositories${company ? ` and experience at ${company}` : ''}. Your technical expertise is exactly what I'm looking for feedback on.

I'm working on ${customContext || 'a project'} and would greatly value your perspective. Would you be willing to take a quick look and share any thoughts?

Thanks so much for considering!`,

      `Hey ${name || login},

Your GitHub profile shows impressive technical depth - love your ${public_repos} public repositories! ${bio ? `Your bio resonates: "${bio.split('.')[0]}"` : 'Your project variety is really inspiring.'}

I'd be incredibly grateful for your feedback on ${customContext || 'something I\'m building'}. Your expertise would be invaluable.

Hope to hear from you!`
    ]
  }

  const goalTemplates = templates[goal] || templates.networking
  const template = goalTemplates[Math.floor(Math.random() * goalTemplates.length)]
  
  return template
}