"""Load and checksum-check every installed model, without changing study data."""
import json
from app.config import get_settings
from app.ai.registry import ModelRegistry

if __name__ == '__main__':
    registry = ModelRegistry(get_settings())
    results = [registry.verify(kind) for kind in ['chest_xray', 'fracture', 'mri']]
    print(json.dumps([{k: row.get(k) for k in ['kind', 'name', 'status', 'reason', 'sha256']} for row in results], indent=2))
    raise SystemExit(0 if all(row['status'] == 'READY' for row in results) else 1)
