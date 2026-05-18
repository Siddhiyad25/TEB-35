# Notification System Design

## Project Overview

This project is a React-based notification system.

It displays notifications based on:
- Priority
- Latest timestamp
- Notification type

## Features

- Placement > Result > Event priority
- Latest notifications first
- Top 10 notification display
- Filtering by notification type
- Pagination support
- Auto-refresh updates

## Folder Structure

notification-app-fe/
├── src
├── components
├── services
├── utils

## Priority Logic

Priority weights:
- Placement = 3
- Result = 2
- Event = 1

Notifications are sorted using:
1. Priority
2. Timestamp

## Pagination

Pagination is implemented using:
- page
- limit

## Filtering

Notifications can be filtered by:
- Placement
- Result
- Event

## Technologies Used

- React
- JavaScript
- Vite

## Future Improvements

- Backend database integration
- Authentication
- Real-time websocket updates