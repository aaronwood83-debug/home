# Job Application Cover Letter Automation

Automate your job application process by generating professional cover letters using AI and tracking all your applications in one place.

## Features

- 🤖 **AI-Powered Cover Letters**: Generate professional, tailored cover letters using Claude AI
- 📄 **PDF Generation**: Automatically create formatted PDFs named `aaron_wood_cover_letter_[company]_[timestamp].pdf`
- 📊 **Application Tracking**: Keep track of all jobs you've applied to with status updates
- 🔍 **Search & Filter**: Easily find and review past applications
- ⚡ **Simple CLI**: Easy-to-use command-line interface

## What This Replaces

This tool automates your current manual process:
- ❌ Copy job description → paste to Google Gemini
- ❌ Copy results → paste to Word → ask Copilot to refine
- ❌ Save as PDF manually
- ✅ **Now**: One command does it all!

## Setup

### 1. Install Python Dependencies

```bash
pip install -r requirements.txt
```

### 2. Configure Your API Key and Personal Info

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your information:
   ```
   ANTHROPIC_API_KEY=your_actual_api_key_here
   YOUR_NAME=Aaron Wood
   YOUR_EMAIL=your.email@example.com
   YOUR_PHONE=555-123-4567
   YOUR_ADDRESS=Your City, State (optional)
   ```

3. Get your Anthropic API key from: https://console.anthropic.com/

### 3. Make the script executable (optional)

```bash
chmod +x main.py
```

## Usage

### Generate Cover Letter and Apply to a Job

**Interactive mode** (recommended):
```bash
python main.py apply
```
You'll be prompted for:
- Company name
- Position title
- Job description (paste and press Ctrl+D or Ctrl+Z when done)

**With job description from file**:
```bash
python main.py apply --company "Google" --position "Software Engineer" --job-file job_desc.txt
```

**Example**:
```bash
python main.py apply --company "Microsoft" --position "Senior Developer"
# Then paste the job description and press Ctrl+D (Linux/Mac) or Ctrl+Z (Windows)
```

The tool will:
1. Generate a professional cover letter using AI
2. Refine and polish it
3. Show you a preview
4. Create a PDF in the `cover_letters/` directory
5. Track the application in your database

### List All Applications

```bash
python main.py list
```

**Filter by status**:
```bash
python main.py list --status "Interview"
```

### View Application Details

```bash
python main.py show 1
```
Shows complete details including job description and cover letter for application #1

### Update Application Status

```bash
python main.py update 1 "Interview Scheduled"
```

Common statuses: `Applied`, `Interview`, `Interview Scheduled`, `Offer`, `Rejected`, `Withdrawn`

### Search Applications

```bash
python main.py search "Google"
```
Searches company names and positions

## File Structure

```
.
├── main.py                      # Main CLI application
├── cover_letter_generator.py    # AI cover letter generation
├── pdf_generator.py             # PDF creation
├── job_tracker.py               # Application tracking database
├── requirements.txt             # Python dependencies
├── .env                         # Your configuration (DO NOT commit)
├── .env.example                 # Example configuration
├── job_applications.json        # Your application database
└── cover_letters/               # Generated PDFs
    └── aaron_wood_cover_letter_*.pdf
```

## Examples

### Complete Workflow

1. **Apply for a job**:
   ```bash
   python main.py apply --company "Tesla" --position "Software Engineer"
   # Paste job description, press Ctrl+D
   ```

2. **View all applications**:
   ```bash
   python main.py list
   ```

3. **Update status after interview**:
   ```bash
   python main.py update 1 "Interview Scheduled"
   ```

4. **Search for specific company**:
   ```bash
   python main.py search "Tesla"
   ```

## Tips

- Keep your `.env` file updated with accurate contact information
- The job description can include the full posting - the AI will extract relevant parts
- PDFs are saved in `cover_letters/` directory with timestamps for easy organization
- You can edit the generated cover letter in the PDF if needed before sending
- Use descriptive status updates to track your application progress

## Troubleshooting

**"ANTHROPIC_API_KEY not found"**
- Make sure you've created a `.env` file (copy from `.env.example`)
- Add your API key from https://console.anthropic.com/

**"Module not found"**
- Run `pip install -r requirements.txt`

**PDF not generating**
- Check that the `cover_letters/` directory is writable
- Ensure fpdf2 is installed: `pip install fpdf2`

## Future Enhancements

Possible additions:
- Email integration to send applications directly
- Resume attachment
- Application deadline reminders
- Statistics and analytics
- Export to CSV/Excel
- Web interface

## License

MIT License - Feel free to modify and use as needed!
