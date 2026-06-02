# Inventory & Order Management System

A production-ready full-stack application built with FastAPI, React, PostgreSQL, and Docker.

## Features
* **Inventory Management:** Create, update, and track products. SKU uniqueness & positive stock validation.
* **Order Engine:** Automatic stock deduction, total calculation, and rollback on insufficient inventory.
* **Dashboard:** Real-time metrics via Material UI.

## Local Setup (Docker)

The fastest way to run this locally is using Docker Compose.

1. Ensure Docker and Docker Compose are installed.
2. In the root directory, run:
   ```bash
   docker-compose up --build