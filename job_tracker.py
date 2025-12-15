import json
import os
from datetime import datetime
from typing import List, Dict, Optional

class JobTracker:
    """Manages tracking of job applications"""

    def __init__(self, db_file: str = "job_applications.json"):
        self.db_file = db_file
        self.applications = self._load_applications()

    def _load_applications(self) -> List[Dict]:
        """Load existing applications from JSON file"""
        if os.path.exists(self.db_file):
            with open(self.db_file, 'r') as f:
                return json.load(f)
        return []

    def _save_applications(self):
        """Save applications to JSON file"""
        with open(self.db_file, 'w') as f:
            json.dump(self.applications, f, indent=2)

    def add_application(self, company: str, position: str, job_description: str,
                       cover_letter: str, pdf_path: str) -> int:
        """Add a new job application"""
        app_id = len(self.applications) + 1
        application = {
            "id": app_id,
            "company": company,
            "position": position,
            "job_description": job_description,
            "cover_letter": cover_letter,
            "pdf_path": pdf_path,
            "date_applied": datetime.now().isoformat(),
            "status": "Applied"
        }
        self.applications.append(application)
        self._save_applications()
        return app_id

    def update_status(self, app_id: int, status: str):
        """Update application status"""
        for app in self.applications:
            if app["id"] == app_id:
                app["status"] = status
                app["last_updated"] = datetime.now().isoformat()
                self._save_applications()
                return True
        return False

    def get_application(self, app_id: int) -> Optional[Dict]:
        """Get a specific application"""
        for app in self.applications:
            if app["id"] == app_id:
                return app
        return None

    def list_applications(self, status: Optional[str] = None) -> List[Dict]:
        """List all applications, optionally filtered by status"""
        if status:
            return [app for app in self.applications if app["status"] == status]
        return self.applications

    def search_applications(self, query: str) -> List[Dict]:
        """Search applications by company or position"""
        query = query.lower()
        results = []
        for app in self.applications:
            if (query in app["company"].lower() or
                query in app["position"].lower()):
                results.append(app)
        return results
