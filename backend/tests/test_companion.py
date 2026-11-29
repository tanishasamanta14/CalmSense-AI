import unittest
from fastapi.testclient import TestClient
from pydantic import ValidationError

from app.core.config import settings
from app.main import app
from app.schemas.companion import CompanionChatRequest
from app.services.nvidia_client import parse_suggested_action


class TestCompanionBackend(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client = TestClient(app)

    def test_config_security_and_standardization(self):
        """Verify NVIDIA settings standardization and key masking."""
        self.assertEqual(settings.NVIDIA_MODEL_ID, "nvidia/nemotron-3.5-bolt-e4b")
        self.assertEqual(settings.NVIDIA_BASE_URL, "https://integrate.api.nvidia.com/v1")
        self.assertTrue(bool(settings.NVIDIA_API_KEY))

        # Ensure repr masks the key and does not leak the secret
        rep = repr(settings)
        self.assertNotIn(settings.NVIDIA_API_KEY, rep)
        self.assertIn("key_status='configured", rep)

    def test_parse_suggested_action(self):
        """Verify action tag extraction from model responses."""
        text_with_box = (
            "Take a slow breath through your nose.\n\n[SUGGESTED_ACTION: Try Box Breathing]"
        )
        clean, action = parse_suggested_action(text_with_box)
        self.assertEqual(clean, "Take a slow breath through your nose.")
        self.assertEqual(action, "Try Box Breathing")

        text_with_somatic = (
            "Drop your shoulders gently.\n[SUGGESTED_ACTION: Somatic Release]"
        )
        clean2, action2 = parse_suggested_action(text_with_somatic)
        self.assertEqual(clean2, "Drop your shoulders gently.")
        self.assertEqual(action2, "Somatic Release")

        text_without_action = "Notice how your feet feel against the ground."
        clean3, action3 = parse_suggested_action(text_without_action)
        self.assertEqual(clean3, text_without_action)
        self.assertIsNone(action3)

    def test_companion_schema_validation(self):
        """Verify input validation on CompanionChatRequest."""
        req = CompanionChatRequest(message="I am feeling overwhelmed.")
        self.assertEqual(req.message, "I am feeling overwhelmed.")

        with self.assertRaises(ValidationError):
            CompanionChatRequest(message="")

    def test_chat_endpoint_requires_auth(self):
        """Verify endpoint rejects unauthenticated requests with 401."""
        res = self.client.post("/api/companion/chat", json={"message": "Hello"})
        self.assertEqual(res.status_code, 401)
        self.assertIn("Authentication credentials are required", res.json().get("detail", ""))

    def test_chat_endpoint_rejects_invalid_token(self):
        """Verify endpoint rejects invalid Bearer tokens with 401."""
        res = self.client.post(
            "/api/companion/chat",
            headers={"Authorization": "Bearer invalid_token_12345"},
            json={"message": "Hello"},
        )
        self.assertEqual(res.status_code, 401)

    def test_health_endpoint(self):
        """Verify health endpoint reports correct model and status."""
        res = self.client.get("/health")
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertEqual(data["status"], "ok")
        self.assertEqual(data["model"], "nvidia/nemotron-3.5-bolt-e4b")
        self.assertTrue(data["nvidia_configured"])


if __name__ == "__main__":
    unittest.main()
