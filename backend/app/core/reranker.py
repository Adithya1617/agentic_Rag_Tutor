import os
import shutil
from sentence_transformers import CrossEncoder
from typing import List, Dict, Any

MODEL_ID = "cross-encoder/ms-marco-MiniLM-L-6-v2"
_ce_instance = None  # Lazy-initialized singleton

def _model_cache_dir(model_id: str) -> str:
    cache_root = os.getenv("HF_HOME") or os.path.expanduser("~/.cache/huggingface")
    return os.path.join(cache_root, "hub", "models--" + model_id.replace("/", "--"))

def _get_cross_encoder() -> CrossEncoder:
    global _ce_instance
    if _ce_instance is not None:
        return _ce_instance
    # Try once, and on failure clear cache for the model and retry
    try:
        _ce_instance = CrossEncoder(MODEL_ID)
        return _ce_instance
    except Exception:
        # Remove potentially corrupted cache and retry once
        try:
            shutil.rmtree(_model_cache_dir(MODEL_ID), ignore_errors=True)
        except Exception:
            pass
        _ce_instance = CrossEncoder(MODEL_ID)
        return _ce_instance

def rerank(query: str, docs: List[Dict[str, Any]], keep: int = 5):
    if not docs:
        return []
    pairs = [(query, d.get("text", "")) for d in docs]
    ce = _get_cross_encoder()
    scores = ce.predict(pairs)
    for d, s in zip(docs, scores):
        d["_score"] = float(s)
    docs.sort(key=lambda x: x.get("_score", 0.0), reverse=True)
    return docs[:keep]
