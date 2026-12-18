import re
import random

NAME_POOL = ["Alex Morgan", "Taylor Reed", "Jordan Blake", "Casey Nguyen"]
ORG_POOL = ["Acme Labs", "Pioneer Biotech", "Greenfield Pharma"]


def replace_entities(text):
    """
    Very crude replacements for demo only.
    Replace person names and org names with random placeholders.
    """
    # Replace Person Names
    text = re.sub(
        r"\b[A-Z][a-z]+ [A-Z][a-z]+\b",
        lambda m: random.choice(NAME_POOL),
        text,
    )

    # Replace simple orgs "Something Labs", "Something Pharma" etc.
    text = re.sub(
        r"\b[A-Z][a-z]+\s+(Inc|LLC|Ltd|Corp|Labs|Pharma)\b",
        lambda m: random.choice(ORG_POOL),
        text,
    )

    return text


def make_decoy_from_text(original_text, keywords):
    """Mask entities + basic keyword redaction."""
    decoy = replace_entities(original_text)

    # Keyword masking demo
    for kw in keywords:
        decoy = decoy.replace(kw, "[REDACTED]")

    return decoy
