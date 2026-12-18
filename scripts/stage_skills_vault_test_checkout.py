#!/usr/bin/env python3
"""Build an offline oAudrey test-checkout page from site/apps/index.html."""
import argparse
import html
import re
from pathlib import Path
from urllib.parse import urlsplit


GUMROAD = (
    '<a class="btn" href="https://angelreporter.gumroad.com/l/oefmwi">'
    'Buy on Gumroad — $99</a>'
)
NOTICE = 'Paid checkout is on Gumroad.'
SITE_ROOT = (Path(__file__).resolve().parents[1] / 'site').resolve()
# Add only an exact owner-controlled origin after its Bitcoin test network is verified.
VERIFIED_BTCPAY_TEST_HOSTS = frozenset()


def render(source, stripe=None, bitcoin=None):
    if not (stripe or bitcoin):
        raise ValueError('Provide at least one test checkout URL')
    if source.count(GUMROAD) != 1 or source.count(NOTICE) != 1:
        raise ValueError('Storefront has changed; review before applying this overlay')
    links = []
    if stripe:
        if not re.fullmatch(r'https://buy\.stripe\.com/test_[a-zA-Z0-9]+', stripe):
            raise ValueError('Use a Stripe test-mode Payment Link')
        links.append(('Test card checkout', stripe))
    if bitcoin:
        u = urlsplit(bitcoin)
        if (u.scheme != 'https' or not u.hostname or
            u.hostname not in VERIFIED_BTCPAY_TEST_HOSTS or u.netloc != u.hostname or
            not u.path.strip('/') or u.fragment or
            any(c.isspace() for c in bitcoin) or '\\' in bitcoin):
            raise ValueError('No matching owner-verified BTCPay testnet host is configured')
        links.append(('Test Bitcoin checkout', bitcoin))
    rendered = '\n        '.join(
        f'<a class="btn" href="{html.escape(value, quote=True)}">{label}</a>'
        for label, value in links
    )
    return source.replace(NOTICE, 'Test preview. Do not publish or use real funds. ' + NOTICE, 1).replace(
        GUMROAD, rendered + '\n        ' + GUMROAD, 1
    )


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--stripe')
    p.add_argument('--bitcoin')
    p.add_argument('--source', type=Path, default=Path('site/apps/index.html'))
    p.add_argument('--output', type=Path, required=True)
    a = p.parse_args()
    if a.output.suffixes[-2:] != ['.checkout-preview', '.html'] or SITE_ROOT in a.output.resolve().parents:
        p.error('Output must end in .checkout-preview.html and be outside the site tree')
    try:
        staged = render(a.source.read_text(encoding='utf-8'), a.stripe, a.bitcoin)
        with a.output.open('x', encoding='utf-8') as out:
            out.write(staged)
    except (OSError, ValueError) as e:
        p.error(str(e))


if __name__ == '__main__':
    main()
