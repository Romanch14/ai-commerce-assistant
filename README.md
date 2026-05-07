# AI Commerce Assistant

AI-powered commerce backend designed for modern e-commerce platforms.

This project combines semantic search, vector retrieval, hybrid ranking, analytics tracking, and AI-assisted product recommendations to create an intelligent shopping experience through a modern chat interface.

---

# Features

* AI-powered conversational product search
* Semantic search using embeddings
* Supabase vector database integration (pgvector)
* Hybrid ranking system (keyword + vector similarity)
* Exact intent routing for product-specific searches
* Product recommendation engine
* Search analytics tracking
* Product click tracking
* WooCommerce API integration
* Modular Express.js backend architecture
* Caching layer for performance optimization
* Railway deployment support
* Dockerized backend setup
* Staging-first deployment workflow

---

# Example Queries

* gift for girlfriend
* minimal decor
* cozy mugs
* plates under 500
* aesthetic room decor

---

# Tech Stack

Backend:

* Node.js
* Express.js
* Axios

AI / Search:

* Hugging Face Embeddings
* Semantic Search
* Vector Similarity Search

Database:

* Supabase
* PostgreSQL
* pgvector

Deployment:

* Railway
* Docker

---

# Architecture

E-commerce Platform
↓
Embedded AI Chat Widget
↓
Node.js Backend (Railway)
↓
Supabase Vector Database
↓
Semantic Retrieval + Ranking

---

# Project Structure

src/
├── config/
├── routes/
├── services/
├── utils/

---

# Core Engineering Features

## Semantic Search

Uses embeddings to understand user intent beyond exact keyword matching.

Example:
"minimal cozy mug"

can retrieve semantically relevant products even if exact wording differs.

---

## Hybrid Ranking System

Combines:

* keyword relevance
* semantic similarity
* intent detection
* product scoring

to improve recommendation quality.

---

## Exact Intent Routing

Direct product queries such as:

* mugs
* bowls
* plates
* vase

use strict exact matching for higher precision.

Broader queries such as:

* gifts
* decor
* aesthetic room setup

use semantic vector retrieval.

---

## Analytics Tracking

Tracks:

* search queries
* product clicks
* recommendation behavior

for business insights and future personalization.

---

## Performance Optimization

Implemented:

* in-memory caching
* API request reduction
* fallback retrieval logic
* rate limiting

to improve reliability and reduce latency.

---

# API Endpoints

AI Product Search:

```http
POST /ai-search
```

Example request:

```json
{
  "query": "mugs"
}
```

Product Click Tracking:

```http
POST /track-click
```

Example request:

```json
{
  "productName": "Ceramic Mug",
  "productLink": "https://example.com/product"
}
```

---

# Key Engineering Decisions

* Used semantic embeddings instead of keyword-only search
* Combined vector retrieval with exact ranking logic for better precision
* Added exact-search routing for direct product intent
* Separated backend into modular architecture for maintainability
* Implemented caching to reduce WooCommerce API calls
* Designed staging-first deployment workflow for safer production updates
* Added analytics tracking for business intelligence and future personalization

---

# Future Improvements

* Session memory

---


Recommended:

* Chat UI
* AI recommendations
* Analytics dashboard
* Supabase logs
* Architecture diagram

---

# Disclaimer

This project focuses on practical AI-assisted commerce search and recommendation systems using semantic retrieval and hybrid ranking techniques.

It is not a custom-trained LLM or ChatGPT clone.
f
