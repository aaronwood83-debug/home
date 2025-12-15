import os
from anthropic import Anthropic
from dotenv import load_dotenv

class CoverLetterGenerator:
    """Generates cover letters using Claude API"""

    def __init__(self):
        load_dotenv()
        api_key = os.getenv("ANTHROPIC_API_KEY")
        if not api_key:
            raise ValueError("ANTHROPIC_API_KEY not found in .env file")

        self.client = Anthropic(api_key=api_key)
        self.name = os.getenv("YOUR_NAME", "Aaron Wood")
        self.email = os.getenv("YOUR_EMAIL", "")
        self.phone = os.getenv("YOUR_PHONE", "")
        self.address = os.getenv("YOUR_ADDRESS", "")

    def generate(self, job_description: str, company: str = "", position: str = "") -> str:
        """Generate a cover letter based on job description"""

        prompt = f"""Based on the following job description, write a professional cover letter for {self.name}.

Job Description:
{job_description}

Instructions:
1. Create a compelling cover letter that highlights relevant skills and experience
2. Match the tone and requirements from the job description
3. Keep it professional and concise (3-4 paragraphs)
4. Make it specific to this role, not generic
5. Include an engaging opening, relevant qualifications in the body, and a strong closing

Format the cover letter as a complete professional letter ready to send."""

        response = self.client.messages.create(
            model="claude-sonnet-4-5-20250929",
            max_tokens=2000,
            messages=[{"role": "user", "content": prompt}]
        )

        return response.content[0].text

    def refine(self, draft_cover_letter: str) -> str:
        """Refine and polish the cover letter"""

        prompt = f"""Review and refine the following cover letter to make it more professional and polished:

{draft_cover_letter}

Instructions:
1. Improve clarity and flow
2. Enhance professional tone
3. Fix any grammar or style issues
4. Make it more compelling and specific
5. Ensure it's well-structured and impactful
6. Keep the length appropriate (not too long)

Return the refined version."""

        response = self.client.messages.create(
            model="claude-sonnet-4-5-20250929",
            max_tokens=2000,
            messages=[{"role": "user", "content": prompt}]
        )

        return response.content[0].text

    def generate_and_refine(self, job_description: str, company: str = "", position: str = "") -> str:
        """Generate and refine a cover letter in one step"""
        draft = self.generate(job_description, company, position)
        refined = self.refine(draft)
        return refined
