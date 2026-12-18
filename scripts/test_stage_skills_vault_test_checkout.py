"""Offline checks against the current Apps storefront."""
import unittest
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

    def test_independent_bitcoin_preview(self):
        output = render(self.source, bitcoin=self.bitcoin)
        self.assertIn(self.bitcoin, output)
        self.assertNotIn('Test card checkout', output)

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

    def test_stops_on_stale_source(self):
        with self.assertRaises(ValueError):
            render(self.source.replace(GUMROAD, ''), stripe=self.stripe)


if __name__ == '__main__':
    unittest.main()
