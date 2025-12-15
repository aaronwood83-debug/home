# Quick Start Guide

Get started with the Job Application Automation tool in 3 minutes!

## Step 1: Install Dependencies (1 minute)

```bash
pip install -r requirements.txt
```

## Step 2: Setup Your Configuration (1 minute)

1. Copy the example config:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` with your favorite editor:
   ```bash
   nano .env   # or vim .env, or code .env
   ```

3. Add your Anthropic API key and personal info:
   - Get API key from: https://console.anthropic.com/
   - Update YOUR_NAME, YOUR_EMAIL, YOUR_PHONE

## Step 3: Generate Your First Cover Letter (1 minute)

### Option A: Try with example job description
```bash
python main.py apply --company "Example Tech" --position "Software Engineer" --job-file example_job_description.txt
```

### Option B: Use a real job posting
```bash
python main.py apply
```
Then follow the prompts:
1. Enter company name
2. Enter position title
3. Paste the job description
4. Press Ctrl+D (Mac/Linux) or Ctrl+Z (Windows) when done

## You're Done! 🎉

Your cover letter PDF will be in the `cover_letters/` directory!

## What's Next?

### View your applications:
```bash
python main.py list
```

### Update application status:
```bash
python main.py update 1 "Interview Scheduled"
```

### Search for applications:
```bash
python main.py search "Google"
```

## Common Commands Cheat Sheet

```bash
# Apply for a job (interactive)
python main.py apply

# Apply with a job description file
python main.py apply --company "Company" --position "Role" --job-file job.txt

# List all applications
python main.py list

# List by status
python main.py list --status "Interview"

# View application details
python main.py show 1

# Update status
python main.py update 1 "Interview"

# Search applications
python main.py search "keyword"
```

## Need Help?

See the full [README.md](README.md) for detailed documentation.
