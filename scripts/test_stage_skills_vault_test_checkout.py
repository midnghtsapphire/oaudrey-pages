"""Offline checks against the current Apps storefront."""
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch
from pathlib import Path

from stage_skills_vault_test_checkout import GUMROAD, render


class SkillsVaultPreviewTest(unittest.TestCase):
    source = (Path(__file__).resolve().parents[1] / 'site/apps/index.html').read_text(encoding='utf-8')
    stripe = 'https://buy.stripe.com/test_A1b2'
    bitcoin = 'https://testnet.checkout.example/invoices/example'

    def test_stripe_preview_retains_existing_checkout(self):
        output = render(self.source, stripe=self.stripe)
        self.assertIn(self.stripe, output)
        self.assertEqual(output.count(GUMROAD), 1)
        self.assertNotIn('Test Bitcoin checkout', output)

    @patch('stage_skills_vault_test_checkout.VERIFIED_BTCPAY_TEST_HOSTS', {'testnet.checkout.example'})
    def test_independent_bitcoin_preview(self):
        output = render(self.source, bitcoin=self.bitcoin)
        self.assertIn(self.bitcoin, output)
        self.assertNotIn('Test card checkout', output)

    @patch('stage_skills_vault_test_checkout.VERIFIED_BTCPAY_TEST_HOSTS', {'testnet.checkout.example'})
    def test_both_rails_and_preview_notice(self):
        output = render(self.source, self.stripe, self.bitcoin)
        for item in (self.stripe, self.bitcoin, 'Do not publish or use real funds.'):
            self.assertIn(item, output)

    def test_invalid_checkout_links_are_rejected(self):
        invalid = (
            ('https://buy.stripe.com/live123', None),
            ('https://buy.stripe.com.example/test_A', None),
            (None, 'https://payments.example/invoice/1'),
            (None, 'javascript:alert(1)'),
            (None, None),
        )
        for stripe, bitcoin in invalid:
            with self.subTest(stripe=stripe, bitcoin=bitcoin), self.assertRaises(ValueError):
                render(self.source, stripe, bitcoin)

    def test_unverified_bitcoin_host_stays_disabled(self):
        with self.assertRaisesRegex(ValueError, 'owner-verified'):
            render(self.source, bitcoin=self.bitcoin)

    def test_cli_refuses_deployable_path_but_accepts_unrelated_site_name(self):
        root = Path(__file__).resolve().parents[1]
        cli = [sys.executable, str(Path(__file__).with_name('stage_skills_vault_test_checkout.py')),
               '--stripe', self.stripe, '--output']
        blocked = root / 'site' / 'never-written.checkout-preview.html'
        rejected = subprocess.run([*cli, str(blocked)], cwd=root, capture_output=True, text=True)
        self.assertEqual(rejected.returncode, 2)
        self.assertIn('outside the site tree', rejected.stderr)
        self.assertFalse(blocked.exists())
        with tempfile.TemporaryDirectory() as work:
            outside = Path(work) / 'site'
            outside.mkdir()
            output = outside / 'vault.checkout-preview.html'
            result = subprocess.run([*cli, str(output)], cwd=root, capture_output=True, text=True)
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertIn(GUMROAD, output.read_text(encoding='utf-8'))

    def test_stops_on_stale_source(self):
        with self.assertRaises(ValueError):
            render(self.source.replace(GUMROAD, ''), stripe=self.stripe)


if __name__ == '__main__':
    unittest.main()
