# Boxing Lab – Frontend

**Boxing Lab** is a personal boxing skill-development and training management application. It provides a structured way to organise boxing skills, build combinations, record training sessions, monitor skill progression, and analyse training activity over time.

The frontend provides an interactive interface for managing different stages of boxing development, from learning individual techniques to tracking practical training and reviewing progress.

## Project Overview

Boxing Lab brings together boxing skill management, combination building, training records, and performance analytics in one application.

The application is built around the idea that boxing development can be approached systematically: individual skills can be learned and mastered, combined into practical sequences, applied during training, and reviewed through historical training data.

## Key Features

### 1. Dashboard
- Provides an overview of boxing development and training activity.
- Presents relevant training statistics and progress information.
- Displays recent training activity.

### 2. Skills Library
- Browse and manage individual boxing skills.
- Create and maintain a structured collection of techniques.
- Track skill mastery.
- Associate skills with supporting media where available.

### 3. Combination Builder
- Build boxing combinations using skills from the skills library.
- Organise individual techniques into sequences.
- Reuse combinations during training sessions.

### 4. AI-Assisted Combination Suggestions

- Generate boxing combination suggestions using AI.
- Use the available boxing skills as context for generating combinations.
- Provide structured combination ideas to support boxing practice and skill development.

### 5. Training Sessions
- Record boxing training sessions.
- Include combinations and skills practised during a session.
- Capture overall session duration.
- Maintain a record of completed training.

### 6. Training History
- Review previously recorded training sessions.
- View training records grouped by date.
- Expand and collapse historical training entries.

### 7. Training Analytics
- Visualise training activity over time.
- Review activity across a six-week period.
- Display training totals and average activity.
- Use date-range information to understand training patterns.

### 8. Development Intelligence
- Support structured analysis of boxing development using available skill and combination information.
- Provide AI-assisted development insights based on supplied application data.

## Technology Stack

| Area | Technology |
|---|---|
| Frontend framework | React |
| Programming language | TypeScript |
| Styling | Tailwind CSS |
| Frontend hosting | Vercel |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL |
| Backend hosting | Render |
| AI integration | OpenAI API |

## Frontend Architecture

The frontend is organised around distinct application responsibilities and feature areas.

The architecture aims to maintain separation between the application shell, navigation, feature-specific functionality, shared capabilities, and backend communication.

### Frontend Architecture Diagram

> **Diagram placeholder:** Insert your frontend architecture diagram here.

`[Insert Frontend Architecture Diagram]`

### Architecture Responsibilities

| Area | Responsibility |
|---|---|
| Application Shell | Provides the main application structure. |
| Authentication | Proposed capability for establishing user identity. |
| Application Routing | Handles navigation between application features. |
| Feature Modules | Encapsulate individual application capabilities. |
| API Integration | Handles communication with backend API endpoints. |
| Shared Capabilities | Provides reusable functionality where required. |

*Note: Authentication is not currently implemented. It is shown as a potential architectural extension.*

## Feature Modules

The frontend is organised around the application's primary functional areas:

- Dashboard
- Skills Library
- Combination Builder
- Training Sessions
- Training History
- Training Analytics

Each feature represents a distinct area of application functionality.

### Feature Structure Diagram

> **Diagram placeholder:** Insert your feature/module breakdown diagram here.

`[Insert Feature Structure Diagram]`

## Backend Integration

The frontend communicates with a separate backend application through API endpoints.

The backend is responsible for application business logic, data processing, and database operations.

The frontend consumes backend responses and presents the resulting information through the user interface.

### Data Flow Diagram

> **Diagram placeholder:** Insert your frontend-to-backend data flow diagram here.

`[Insert Data Flow Diagram]`

## System Architecture

Boxing Lab follows a client-server architecture.

| Component | Technology | Responsibility |
|---|---|---|
| Frontend | React, TypeScript, Tailwind CSS | User interface and application interactions |
| Backend | Node.js, Express, TypeScript | API endpoints and application business logic |
| Database | PostgreSQL | Persistent application data |
| AI Integration | OpenAI API | AI-assisted development insights |

### System Architecture Diagram

> **Diagram placeholder:** Insert your overall system architecture diagram here.

`[Insert System Architecture Diagram]`

## Deployment

The application is deployed using separate frontend and backend hosting environments.

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend API | Render |
| Database | Render PostgreSQL |

**Application URLs**

- Frontend: https://boxing-development.vercel.app
- Backend API: https://boxing-lab-api.onrender.com

## Engineering Considerations

The project provides an opportunity to apply software engineering principles to a real-world application.

Key considerations include:

- **Separation of concerns:** Keeping application responsibilities distinct.
- **Modularity:** Organising functionality into independent feature areas.
- **Maintainability:** Structuring the application to support future changes.
- **Scalability:** Allowing additional capabilities to be introduced without unnecessarily coupling existing features.
- **Reusability:** Identifying functionality that can be shared across feature modules.
- **Type safety:** Using TypeScript to improve consistency and reduce errors.
- **Data visualisation:** Presenting training activity and development information in a meaningful way.

## Future Enhancements

Potential areas for further development include:

- User authentication and account management.
- Authorisation and user-specific access control.
- Additional training analytics.
- Expanded boxing skill and combination management.
- Further development of AI-assisted training intelligence.

## Project Purpose

Boxing Lab is both a practical boxing development tool and a software engineering project.

It demonstrates the application of modern frontend development practices, API integration, modular application design, data visualisation, and full-stack system development within a real-world domain.