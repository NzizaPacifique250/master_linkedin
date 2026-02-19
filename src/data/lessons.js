export const lessons = [
  {
    id: 1,
    title: "Introduction to LinkedIn",
    summary: "Why LinkedIn is crucial for your career and how to get started.",
    content: `
      <h2>Why LinkedIn Matters</h2>
      <p>LinkedIn is not just a digital resume; it's a powerful networking platform with over 900 million members worldwide. It allows you to build your professional brand, connect with industry leaders, and discover opportunities that aren't advertised elsewhere.</p>
      
      <h3>Key Benefits:</h3>
      <ul>
        <li><strong>Visibility:</strong> Recruiters and potential clients can find you.</li>
        <li><strong>Networking:</strong> Connect with peers, mentors, and decision-makers.</li>
        <li><strong>Knowledge:</strong> Stay updated with industry trends and news.</li>
      </ul>
      
      <h3>Getting Started</h3>
      <p>If you haven't already, sign up for an account. Ensure you use a professional email address and a secure password.</p>
    `,
    duration: "5 min read"
  },
  {
    id: 2,
    title: "Profile Optimization",
    summary: "Crafting a profile that stands out to recruiters and peers.",
    content: `
      <h2>The All-Star Profile</h2>
      <p>A complete profile is 40 times more likely to receive opportunities. Here are the must-haves:</p>
      
      <h3>1. Professional Headshot</h3>
      <p>Your photo is your first impression. Use a high-quality image with good lighting, a clean background, and a professional dress code. Smile!</p>
      
      <h3>2. Compelling Headline</h3>
      <p>Don't just state your job title. Use the formula: <em>[Role] | [Specialty/Value Proposition] | [Key Achievement]</em>. Example: "Software Engineer | React & Node.js Specialist | Helping Startups Scale"</p>
      
      <h3>3. Engaging About Section</h3>
      <p>Tell your story. Who are you? What drives you? What problems do you solve? Use the first person ("I") and include keywords relevant to your industry.</p>
      
      <h3>4. Experience & Skills</h3>
      <p>List your roles with bullet points focusing on <strong>achievements</strong>, not just duties. Use action verbs (e.g., "Led," "Developed," "Increased").</p>
      
      <h3>5. Real-World Case Study: Nziza Aime Pacifique</h3>
      <p>The best way to learn is by example. Check out <a href="https://www.linkedin.com/in/nziza-aime-pacifique/" target="_blank" rel="noopener noreferrer">Nziza Aime Pacifique's profile</a> to see these principles in action.</p>
      
      <div class="profile-example">
        <img src="/assets/ai-headshot.png" alt="Nziza Aime Pacifique - LinkedIn Profile" class="img-responsive profile-shot" />
        <p class="caption">A verified, optimized profile example.</p>
      </div>

      <h3>6. Bonus: Generate Your Headshot with AI</h3>
      <p>Don't have a budget for a professional photographer? You can use AI to generate a professional headshot. Use the prompt below with tools like Midjourney or Dall-E:</p>
    `,
    duration: "12 min read",
    prompt: "Professional LinkedIn headshot of a young African man, wearing a navy blue blazer with a white t-shirt underneath, confident and calm expression, slight natural smile, looking directly at the camera, soft studio lighting, clean neutral light gray or white background, shallow depth of field, sharp facial features, high resolution portrait photography, 4K quality, professional corporate style",
    promptImage: "/assets/profile-screenshot.png"
  },

  {
    id: 3,
    title: "Networking Strategy",
    summary: "How to build and maintain meaningful professional connections.",
    content: `
      <h2>Quality Over Quantity</h2>
      <p>Networking isn't about collecting connections; it's about building relationships.</p>
      
      <h3>Sending Connection Requests</h3>
      <p>Always personalize your invite. Mention where you met, a mutual interest, or why you want to connect.</p>
      <p><em>"Hi [Name], I really enjoyed your recent post about [Topic]. I'm also working in [Industry] and would love to connect."</em></p>
      
      <h3>Engaging with Your Network</h3>
      <ul>
        <li>Comment on posts with thoughtful insights.</li>
        <li>Celebrate others' achievements.</li>
        <li>Share relevant articles or news.</li>
      </ul>
    `,
    duration: "8 min read"
  },
  {
    id: 4,
    title: "Content Creation",
    summary: "Establishing thought leadership by sharing your voice.",
    content: `
      <h2>Why Create Content?</h2>
      <p>Posting content increases your visibility and positions you as an expert in your field.</p>
      
      <h3>What to Post?</h3>
      <ul>
        <li><strong>Industry Insights:</strong> Share your take on recent news.</li>
        <li><strong>Behind the Scenes:</strong> Show your work process or projects.</li>
        <li><strong>Tips & Tutorials:</strong> Help others solve problems.</li>
        <li><strong>Personal Stories:</strong> Share lessons learned from your career journey.</li>
      </ul>
      
      <h3>Consistency is Key</h3>
      <p>Aim to post 1-3 times a week. Engage with comments on your posts to foster community.</p>
    `,
    duration: "12 min read"
  },
  {
    id: 5,
    title: "Job Hunting Strategy",
    summary: "Unlocking the hidden job market on LinkedIn.",
    content: `
      <h2>Beyond the "Jobs" Tab</h2>
      <p>While the Jobs tab is useful, many roles are filled through networking and referrals.</p>
      
      <h3>Strategies</h3>
      <ul>
        <li><strong>Follow Target Companies:</strong> Stay updated on their news and culture.</li>
        <li><strong>Connect with Recruiters:</strong> Find recruiters in your industry and reach out.</li>
        <li><strong>Use the "Open to Work" Feature:</strong> Let recruiters know you're available (you can control who sees this).</li>
        <li><strong>Informational Interviews:</strong> Ask professionals for 15 minutes to learn about their role and company.</li>
      </ul>
    `,
    duration: "7 min read"
  }
];
