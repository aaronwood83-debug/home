#!/usr/bin/env python3
"""
Job Application Cover Letter Automation Tool
Automates cover letter generation and tracks job applications
"""

import click
import os
import sys
from datetime import datetime
from cover_letter_generator import CoverLetterGenerator
from pdf_generator import PDFGenerator
from job_tracker import JobTracker

@click.group()
def cli():
    """Job Application Automation Tool - Generate cover letters and track applications"""
    pass

@cli.command()
@click.option('--company', prompt='Company name', help='Name of the company')
@click.option('--position', prompt='Position title', help='Job position/title')
@click.option('--job-file', type=click.Path(exists=True), help='Path to file containing job description')
@click.option('--output-dir', default='cover_letters', help='Directory to save PDF (default: cover_letters)')
def apply(company, position, job_file, output_dir):
    """Generate cover letter and track job application"""

    try:
        # Get job description
        if job_file:
            with open(job_file, 'r') as f:
                job_description = f.read()
        else:
            click.echo("\nPaste the job description (press Ctrl+D or Ctrl+Z when done):")
            job_description = sys.stdin.read()

        if not job_description.strip():
            click.echo("Error: Job description cannot be empty", err=True)
            return

        click.echo(f"\n📝 Generating cover letter for {position} at {company}...")

        # Generate cover letter
        generator = CoverLetterGenerator()
        cover_letter = generator.generate_and_refine(job_description, company, position)

        click.echo("\n✅ Cover letter generated!")
        click.echo("\n" + "="*80)
        click.echo(cover_letter)
        click.echo("="*80)

        # Ask for confirmation
        if not click.confirm('\nDoes this look good?', default=True):
            click.echo("Generation cancelled.")
            return

        # Generate PDF
        click.echo("\n📄 Creating PDF...")
        pdf_gen = PDFGenerator()
        pdf_path = pdf_gen.generate(cover_letter, company, position, output_dir)

        click.echo(f"✅ PDF saved to: {pdf_path}")

        # Track application
        tracker = JobTracker()
        app_id = tracker.add_application(company, position, job_description, cover_letter, pdf_path)

        click.echo(f"\n✅ Job application tracked! (ID: {app_id})")
        click.echo(f"   Company: {company}")
        click.echo(f"   Position: {position}")
        click.echo(f"   PDF: {pdf_path}")
        click.echo(f"   Date: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")

    except Exception as e:
        click.echo(f"Error: {str(e)}", err=True)
        sys.exit(1)

@cli.command()
@click.argument('application_id', type=int)
@click.argument('status')
def update(application_id, status):
    """Update application status (e.g., 'Interview', 'Rejected', 'Offer')"""
    tracker = JobTracker()
    if tracker.update_status(application_id, status):
        click.echo(f"✅ Updated application #{application_id} status to: {status}")
    else:
        click.echo(f"❌ Application #{application_id} not found", err=True)

@cli.command()
@click.option('--status', help='Filter by status')
def list(status):
    """List all job applications"""
    tracker = JobTracker()
    applications = tracker.list_applications(status)

    if not applications:
        click.echo("No applications found.")
        return

    click.echo(f"\n📋 Job Applications ({len(applications)} total)\n")
    click.echo("="*100)

    for app in applications:
        click.echo(f"ID: {app['id']} | {app['company']} - {app['position']}")
        click.echo(f"   Status: {app['status']} | Applied: {app['date_applied'][:10]}")
        click.echo(f"   PDF: {app['pdf_path']}")
        click.echo("-"*100)

@cli.command()
@click.argument('application_id', type=int)
def show(application_id):
    """Show detailed information about an application"""
    tracker = JobTracker()
    app = tracker.get_application(application_id)

    if not app:
        click.echo(f"❌ Application #{application_id} not found", err=True)
        return

    click.echo("\n" + "="*100)
    click.echo(f"Application ID: {app['id']}")
    click.echo(f"Company: {app['company']}")
    click.echo(f"Position: {app['position']}")
    click.echo(f"Status: {app['status']}")
    click.echo(f"Date Applied: {app['date_applied']}")
    click.echo(f"PDF Path: {app['pdf_path']}")
    click.echo("\nJob Description:")
    click.echo("-"*100)
    click.echo(app['job_description'])
    click.echo("\nCover Letter:")
    click.echo("-"*100)
    click.echo(app['cover_letter'])
    click.echo("="*100)

@cli.command()
@click.argument('query')
def search(query):
    """Search applications by company or position"""
    tracker = JobTracker()
    results = tracker.search_applications(query)

    if not results:
        click.echo(f"No applications found matching '{query}'")
        return

    click.echo(f"\n🔍 Search results for '{query}' ({len(results)} found)\n")
    click.echo("="*100)

    for app in results:
        click.echo(f"ID: {app['id']} | {app['company']} - {app['position']}")
        click.echo(f"   Status: {app['status']} | Applied: {app['date_applied'][:10]}")
        click.echo("-"*100)

if __name__ == '__main__':
    cli()
