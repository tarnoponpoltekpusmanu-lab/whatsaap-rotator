# 🚀 WhatsApp Rotator (Stateless Link Ballistics)

![Version](https://img.shields.io/badge/version-2.0.0-00BBF9?style=for-the-badge)
![Architecture](https://img.shields.io/badge/architecture-Stateless_Base64-3DDC84?style=for-the-badge)
![UI Theme](https://img.shields.io/badge/UI-Super_Gummy_V5.3-FF006E?style=for-the-badge)

**WhatsApp Rotator** is an advanced, ultra-fast, and completely stateless link generator designed to distribute incoming WhatsApp chat traffic fairly across multiple Customer Service (CS) numbers.

Built for digital marketers, agencies, and business owners who run high-traffic ad campaigns (Facebook Ads, TikTok Ads, etc.) and need to prevent queue build-ups without relying on heavy, prone-to-crash server databases.

✨ **[TRY THE LIVE GENERATOR ON FLOWORK OS](https://floworkos.com/flow/whatsapp-rotator)** ✨

---

## 🎯 Why This Rotator?

Traditional rotators rely on databases (SQL/NoSQL) to track clicks and assign the next admin. This approach causes high latency (white-screen loading) and costs server resources.

We solved this using **Base64 Stateless Cryptography**:
1. You input your list of WhatsApp numbers and an auto-filled message.
2. The app encodes this data into a compressed Base64 string.
3. The generated URL contains this string (e.g., `https://.../?d=eyJ...`).
4. **The Link IS the Database.** No data is stored on our servers. Ultimate privacy, zero downtime.

## 🌈 Features

- **Zero Database (Stateless)**: Client-side URL generation. 100% immune to database crashes.
- **Round-Robin / Random Distribution**: Fairly distributes incoming leads to all active CS numbers.
- **Privacy-First**: We do not record, store, or track your internal CS numbers.
- **Super Gummy V5.3 UI**: A highly interactive, cyber-pop aesthetic interface built with advanced Vanilla JS DOM manipulation (No heavy frameworks like React/Vue).
- **Friendly Redirect Animation**: Customers clicking your link are greeted with a beautiful, mobile-first "Rainbow Bubble" connecting animation before seamlessly opening their WhatsApp app.

## 🛠️ Architecture & Tech Stack

This project is divided into two main parts:

1. **The Generator (Triad OS Micro-Frontend)**
   - Pure Vanilla JavaScript (`logic.js`) & HTML.
   - Dynamic DOM manipulation without virtual DOM overhead.
   - Triad OS Bridge integration for native-like Dock & System Dialogs.
   - Comprehensive `i18n.json` for seamless localization (EN & ID).

2. **The Redirector (Edge Worker / Serverless)**
   - Lightweight Node.js / Cloudflare Worker script.
   - Decodes the Base64 payload on the fly.
   - Renders a highly optimized, CSS-only connection animation to keep the user engaged during the transition.

## 🚀 How to Use

1. Visit the **[WhatsApp Rotator Web App](https://floworkos.com/flow/whatsapp-rotator)**.
2. Click **Deploy Rotator**.
3. Add as many Customer Service numbers as you need (e.g., `628123456789`).
4. Draft an auto-fill message to reduce buyer friction.
5. Click **Generate** (⚡) in the Action Dock.
6. Copy the link and paste it into your Instagram/TikTok Bio, Landing Page CTA, or Ads Manager!

## 🤝 Contribution

This module is part of the **Flowork Neural Division**. We embrace atomic isolation, zero logic mutation rules, and strict design guidelines. If you wish to contribute, please ensure any UI updates follow the *Super Gummy V5.3* aesthetic pillars.

---
*Developed with ❤️ by [Flowork OS](https://floworkos.com)*