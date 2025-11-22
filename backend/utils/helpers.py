import secrets
import string
from datetime import datetime
from typing import Dict, Any
from bson import ObjectId

def generate_order_number() -> str:
    """Generate a unique order number."""
    timestamp = datetime.utcnow().strftime("%Y%m%d")
    random_part = ''.join(secrets.choice(string.digits) for _ in range(6))
    return f"ORD-{timestamp}-{random_part}"

def serialize_doc(doc: Dict[Any, Any]) -> Dict[str, Any]:
    """Serialize MongoDB document (convert ObjectId to string)."""
    if doc is None:
        return None
    
    serialized = {}
    for key, value in doc.items():
        if key == "_id":
            serialized["id"] = str(value)
        elif isinstance(value, ObjectId):
            serialized[key] = str(value)
        elif isinstance(value, list):
            serialized[key] = [serialize_doc(item) if isinstance(item, dict) else item for item in value]
        elif isinstance(value, dict):
            serialized[key] = serialize_doc(value)
        else:
            serialized[key] = value
    return serialized

def create_slug(text: str) -> str:
    """Create a URL-friendly slug from text."""
    # Romanian character replacements
    replacements = {
        'ă': 'a', 'â': 'a', 'î': 'i', 'ș': 's', 'ț': 't',
        'Ă': 'A', 'Â': 'A', 'Î': 'I', 'Ș': 'S', 'Ț': 'T'
    }
    
    for old, new in replacements.items():
        text = text.replace(old, new)
    
    # Convert to lowercase and replace spaces with hyphens
    slug = text.lower()
    slug = ''.join(c if c.isalnum() or c in '-_' else '-' for c in slug)
    slug = '-'.join(filter(None, slug.split('-')))
    
    return slug
