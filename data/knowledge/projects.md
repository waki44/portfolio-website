# Projects

## BillMind — AI Invoice Automation

An AI accounts-payable system that reads supplier invoices from email and uploads, extracts and validates fields, cross-checks totals (subtotal + tax must equal the total, otherwise it never auto-posts), predicts GL coding, matches purchase orders, flags duplicates and mismatches for human review, routes by confidence, and posts approved bills to QuickBooks. Built with Python, FastAPI, React, PostgreSQL, Docker, Gemini Vision and the QuickBooks API. Benchmark: all fields correct on 20 clean, hand-labelled invoices; scanned or messy invoices are not benchmarked yet. Live at billmind.vercel.app, code at github.com/waki44/billmind.

## Clockwrk Question Bot — Grounded RAG Chatbot

A question bot for clockwrk.io built as a Clockwrk trial task; Syed was selected for the Clockwrk AI internship in December 2026 after the walkthrough. It answers only from 17 public clockwrk.io pages split into 242 chunks, retrieved with BM25 plus optional Gemini embeddings, with clickable source-page links on every answer. It refuses questions the pages do not cover (suggesting a free call instead), off-topic questions and prompt-injection attempts, and supports English and Roman Urdu. Test results: 14/15 on a 15-question suite in no-API mode at $0 per question, 15/15 with Gemini embeddings. Code at github.com/waki44/clockwrk-question-bot.

## Misbah-ul-Huda — Shia Islamic Companion App

A Qaza namaz tracker app and installable PWA with Jafari prayer times, per-prayer Qaza tracking including Namaz-e-Ayat, a Qaza Khatam Plan, a Tasbeeh counter, and a library of 8 Arabic texts with English translation including Ziyarat-e-Ashura and Dua-e-Kumayl. Also written Qadha and Jaafari; Urdu terms include قضا نماز, جعفری اوقات نماز, زیارت عاشورہ and دعائے کمیل. Built with JavaScript, Supabase, PostgreSQL and Adhan.js. Live at waki44.github.io/islamic-companion, code at github.com/waki44/islamic-companion.

## Automated Database Code Audit Tool

Built with Python, database schema analysis, security and compliance techniques. It automates schema and query analysis to find vulnerabilities and optimise performance. Available at github.com/waki44/Autonomous-code-autitor

## GymPro Gym Management System

Built with React.js, FastAPI, MongoDB, Tailwind CSS, and Recharts. Features include member registration, membership records, fee tracking, expiry alerts, dashboard analytics, workout filters, and monthly revenue charts. Demo: workout-fee-manager.preview.emergentagent.com

## DataNest AI Assistant

Built with Python, CustomTkinter, and the Google Gemini API. A Windows desktop AI operator with a custom GUI. Available at github.com/waki44/DataNest-AI-Assistant

## AI Content Detector

Built with HTML, CSS, JavaScript, the Claude API, and the Hugging Face Inference API. It provides text and image analysis with confidence scores and explanations. (The GitHub repository was deleted by the owner and is no longer available.)

## Image Caption Generator

Built with Python, PyTorch, Hugging Face Transformers, Salesforce BLIP, and Gradio. It uses BLIP for image captioning with a Gradio UI.

## RumiCloud Share Space

A full-stack cloud storage project built with Lovable AI. Features include uploads, shareable links, and file management. Demo: preview--rumicloud-share-space.lovable.app

## RAG Portfolio Agent & LLM Utilities

Built with Python, vector databases, semantic search, LLM APIs, and REST APIs. Includes a conversational portfolio agent with semantic retrieval and RAG, a local multi-model API wrapper and testing environment, and utilities for file organisation, web scraping, and data processing.

## AI Sentiment Analyzer

Built with Python, Scikit-Learn, TF-IDF, and Streamlit. An end-to-end ML web app that classifies customer reviews into positive or negative sentiments. Available at github.com/waki44/ai-sentiment-analyzer

## FBR TaxEngine — Tax & Wealth Statement CLI

Built in Python. A Pakistan FBR tax calculator and wealth-statement CLI for salaried individuals and freelancers, designed as an IRIS helper. Tax slabs change each year, so check figures against the current 2026-27 rates before filing. Available at github.com/waki44/FBR-TaxEngine
