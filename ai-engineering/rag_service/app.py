#!/usr/bin/env python3
"""
Local RAG Engineering Reference Service (Python + FastAPI-compatible pipeline).
Implements:
1. Document ingestion
2. Sliding-window chunking with overlap
3. Normalized TF-IDF dense vector embeddings + cosine similarity retrieval
   (designed with a clean vector-store interface compatible with Qdrant/pgvector)
4. Two-stage lexical + semantic reranking
5. Grounded answer synthesis with inline citations and strict no-answer refusal
"""
from __future__ import annotations

import math
import re
import time
from collections import Counter
from dataclasses import dataclass
from typing import Any, Dict, List, Tuple

SAMPLE_DOCUMENTS = [
    {
        "doc_id": "DOC-01",
        "title": "SIWI GPS Telemetry Pipeline",
        "section": "Ingestion & Protocols",
        "text": (
            "The SIWI Enterprise GPS Tracking Platform ingests multi-protocol GPS tracker frames over MQTT "
            "and TCP/IP through Python and FastAPI backend services. Decoded telemetry packets are normalized "
            "and stored in MongoDB for live vehicle positions, historical route playback, geofence boundary alerts, "
            "device access control, and automated PDF and Excel operational reports on native Java Android apps."
        ),
    },
    {
        "doc_id": "DOC-02",
        "title": "SIWI AI Fleet Intelligence Assistant",
        "section": "Tool-Calling Architecture",
        "text": (
            "The SIWI AI Fleet Intelligence Assistant runs as an isolated Python and FastAPI conversational backend "
            "connected to MongoDB and existing GPS tracking services. Rather than letting an LLM fabricate telemetry, "
            "it routes user intent through typed read-only tool-calling handlers for live vehicle status, trip summaries, "
            "and fleet records."
        ),
    },
    {
        "doc_id": "DOC-03",
        "title": "MEDIX Healthcare Field CRM",
        "section": "Mobile & Flask Backend",
        "text": (
            "MEDIX is a 16-screen cross-platform healthcare field-sales CRM built with React Native Expo, TypeScript, "
            "Zustand, and React Native Maps. Its Python Flask and MongoDB backend provides email OTP registration, "
            "JWT authentication, GPS-tagged enquiries, call-duration tracking, WhatsApp templates, SheetJS bulk Excel "
            "geocoding imports, and eight embedded AI assistant modules."
        ),
    },
    {
        "doc_id": "DOC-04",
        "title": "BLE Sensor Configurator & UART Utility",
        "section": "IoT Hardware Integration",
        "text": (
            "The native Android BLE Sensor Configurator matches physical devices via QR code identification, "
            "discovers Bluetooth Low Energy peripherals, reads and writes UART serial hardware parameters for "
            "external sensor configuration, and detects BLE student attendance cards."
        ),
    },
    {
        "doc_id": "DOC-05",
        "title": "School Management Suite & Live Bus Tracking",
        "section": "EdTech & Socket.IO",
        "text": (
            "The School Management Application Suite connects Parent, Teacher, and Administrator native Android apps "
            "with BLE student ID card attendance and notifications, paired with a React.js, Node.js, MongoDB, "
            "Socket.IO, and React Leaflet web application for real-time school bus monitoring."
        ),
    },
    {
        "doc_id": "DOC-06",
        "title": "AttendancePro & OpenStreetMap Geofencing",
        "section": "Location Intelligence",
        "text": (
            "AttendancePro integrates OSMDroid, OpenStreetMap, Nominatim location search, and OpenRouteService "
            "routing to deliver geofence boundary alerts, off-route detection, and GPS plus ZXing barcode-verified "
            "attendance backed by SQL storage."
        ),
    },
]

STOP_WORDS = {
    "the", "a", "an", "is", "are", "was", "were", "in", "on", "of", "to", "for", "and", "or",
    "how", "what", "does", "do", "with", "about", "explain", "tell", "me", "my", "your", "use",
}


def tokenize(text: str) -> List[str]:
    return [
        t for t in re.sub(r"[^a-z0-9+/.-]+", " ", text.lower()).split()
        if len(t) >= 2 and t not in STOP_WORDS
    ]


@dataclass
class Chunk:
    chunk_id: str
    doc_id: str
    title: str
    section: str
    text: str
    tokens: List[str]


class InMemoryVectorRAG:
    """Reproducible local RAG index with chunking, TF-IDF cosine vectors, and reranking."""

    def __init__(self, docs: List[Dict[str, str]], chunk_words: int = 38, overlap_words: int = 10):
        self.chunks: List[Chunk] = []
        for doc in docs:
            words = doc["text"].split()
            step = max(1, chunk_words - overlap_words)
            idx = 0
            part = 1
            while idx < len(words):
                seg = " ".join(words[idx : idx + chunk_words])
                self.chunks.append(
                    Chunk(
                        chunk_id=f"{doc['doc_id']}-C{part}",
                        doc_id=doc["doc_id"],
                        title=doc["title"],
                        section=doc["section"],
                        text=seg,
                        tokens=tokenize(f"{doc['title']} {doc['section']} {seg}"),
                    )
                )
                if idx + chunk_words >= len(words):
                    break
                idx += step
                part += 1

        # Build IDF dictionary across chunks
        df: Counter[str] = Counter()
        for ch in self.chunks:
            for tok in set(ch.tokens):
                df[tok] += 1
        n = max(1, len(self.chunks))
        self.idf = {tok: math.log((n + 1) / (count + 1)) + 1.0 for tok, count in df.items()}
        self.chunk_vectors = [self._embed(ch.tokens) for ch in self.chunks]

    def _embed(self, tokens: List[str]) -> Dict[str, float]:
        tf = Counter(tokens)
        vec = {tok: (count / max(1, len(tokens))) * self.idf.get(tok, 1.0) for tok, count in tf.items()}
        norm = math.sqrt(sum(v * v for v in vec.values())) or 1.0
        return {k: v / norm for k, v in vec.items()}

    @staticmethod
    def _cosine(a: Dict[str, float], b: Dict[str, float]) -> float:
        return sum(val * b.get(k, 0.0) for k, val in a.items())

    def query(self, question: str, top_k: int = 2, min_score: float = 0.16) -> Dict[str, Any]:
        started = time.perf_counter()
        q_tokens = tokenize(question)
        q_vec = self._embed(q_tokens)

        # Stage 1: Vector cosine retrieval
        candidates: List[Tuple[float, float, Chunk]] = []
        for ch, cvec in zip(self.chunk_vectors, self.chunks):
            pass
        for ch, cvec in zip(self.chunks, self.chunk_vectors):
            cos = self._cosine(q_vec, cvec)
            # Stage 2: Lightweight title/token overlap reranker
            overlap = len(set(q_tokens) & set(ch.tokens)) / max(1, len(set(q_tokens)))
            rerank_score = round(0.72 * cos + 0.28 * overlap, 4)
            if rerank_score >= min_score:
                candidates.append((rerank_score, round(cos, 4), ch))

        candidates.sort(key=lambda x: x[0], reverse=True)
        # Deduplicate by doc_id keeping best chunk per doc
        selected = []
        seen_docs = set()
        for rr, cos, ch in candidates:
            if ch.doc_id in seen_docs:
                continue
            seen_docs.add(ch.doc_id)
            selected.append((rr, cos, ch))
            if len(selected) >= top_k:
                break

        elapsed_ms = round((time.perf_counter() - started) * 1000, 2)
        if not selected:
            return {
                "grounded": False,
                "chunksIndexed": len(self.chunks),
                "retrieved": [],
                "citations": [],
                "answer": "Cannot ground an answer from the indexed sample knowledge base.",
                "latencyMs": elapsed_ms,
            }

        citations = [f"[{ch.doc_id}: {ch.title}]" for _, _, ch in selected]
        return {
            "grounded": True,
            "chunksIndexed": len(self.chunks),
            "retrieved": [
                {
                    "chunkId": ch.chunk_id,
                    "docId": ch.doc_id,
                    "title": ch.title,
                    "cosineScore": cos,
                    "rerankScore": rr,
                    "text": ch.text,
                }
                for rr, cos, ch in selected
            ],
            "citations": citations,
            "answer": f"Grounded synthesis {' '.join(citations)}: {selected[0][2].text}",
            "latencyMs": elapsed_ms,
        }


if __name__ == "__main__":
    import json

    rag = InMemoryVectorRAG(SAMPLE_DOCUMENTS)
    print(json.dumps({
        "grounded_test": rag.query("How does SIWI GPS ingest MQTT and TCP tracker data?"),
        "refusal_test": rag.query("What is the current share price of Apple?"),
    }, indent=2))
