import unittest
from fastapi.testclient import TestClient
from pydantic import ValidationError

from app.api.endpoints.assessment import (
    Q1_CONFIG,
    Q2_CONFIG,
    calculate_status_level,
)
from app.main import app
from app.schemas.assessment import JournalAnalysisRequest
from app.services.nvidia_client import sanitize_json_text


class TestJournalAssessmentBackend(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client = TestClient(app)

    def test_scoring_methodology_preservation(self):
        """Verify standard survey score mappings match existing CalmSense methodology."""
        self.assertEqual(Q1_CONFIG["relaxed"]["score"], 90)
        self.assertEqual(Q1_CONFIG["mild_shoulders"]["score"], 70)
        self.assertEqual(Q1_CONFIG["restless"]["score"], 45)
        self.assertEqual(Q1_CONFIG["heavy_fatigue"]["score"], 25)

        self.assertEqual(Q2_CONFIG["grounded"]["score"], 90)
        self.assertEqual(Q2_CONFIG["brief_worry"]["score"], 70)
        self.assertEqual(Q2_CONFIG["overthinking"]["score"], 50)
        self.assertEqual(Q2_CONFIG["overwhelmed"]["score"], 30)

    def test_status_level_calculation(self):
        """Verify status levels strictly conform to Supabase CHECK constraints."""
        self.assertEqual(calculate_status_level(90), "Grounded")
        self.assertEqual(calculate_status_level(80), "Grounded")
        self.assertEqual(calculate_status_level(75), "Moderate Calm")
        self.assertEqual(calculate_status_level(65), "Moderate Calm")
        self.assertEqual(calculate_status_level(50), "Mild Tension")
        self.assertEqual(calculate_status_level(45), "Mild Tension")
        self.assertEqual(calculate_status_level(30), "Elevated Tension")

    def test_request_schema_validation(self):
        """Verify JournalAnalysisRequest validates inputs properly."""
        req = JournalAnalysisRequest(
            q1="mild_shoulders",
            q2="brief_worry",
            reflection_notes="Testing my journal entry.",
        )
        self.assertEqual(req.q1, "mild_shoulders")
        self.assertEqual(req.q2, "brief_worry")
        self.assertEqual(req.reflection_notes, "Testing my journal entry.")

        # q1 and q2 are required
        with self.assertRaises(ValidationError):
            JournalAnalysisRequest(q1="relaxed")

    def test_sanitize_json_text(self):
        """Verify markdown code block stripping."""
        markdown_json = "```json\n{\"summary\": \"Test summary\"}\n```"
        clean = sanitize_json_text(markdown_json)
        self.assertEqual(clean, "{\"summary\": \"Test summary\"}")

    def test_journal_endpoint_requires_auth(self):
        """Verify endpoint rejects unauthenticated requests with 401."""
        res = self.client.post(
            "/api/assessment/journal-analysis",
            json={"q1": "relaxed", "q2": "grounded"},
        )
        self.assertEqual(res.status_code, 401)
        self.assertIn("Authentication credentials are required", res.json().get("detail", ""))

    def test_journal_endpoint_rejects_invalid_token(self):
        """Verify endpoint rejects invalid tokens with 401."""
        res = self.client.post(
            "/api/assessment/journal-analysis",
            headers={"Authorization": "Bearer fake_token_abc"},
            json={"q1": "relaxed", "q2": "grounded"},
        )
        self.assertEqual(res.status_code, 401)


if __name__ == "__main__":
    unittest.main()
