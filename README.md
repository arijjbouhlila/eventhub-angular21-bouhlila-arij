# EventHub — Event Catalog

## 1. Project Description

EventHub is a web application developed with Angular 21 that allows users to discover and explore university events.

Users can browse events, filter them by category, view event details and manage their favorite events.

## 2. Technologies Used

- Angular 21
- TypeScript
- HTML5
- CSS3
- Angular Signals
- Angular Router

## 3. Main Features

- Display a catalog of events.
- Filter events by category.
- Add and remove favorite events.
- Display the number of favorite events.
- View detailed information about each event.
- Navigate between pages using Angular Router.
- Display a 404 page for unknown routes.
- Lazy-load the About page.
- Responsive interface for desktop and mobile.

## 4. Project Structure

```text
src/
└── app/
    ├── components/
    │   ├── header/
    │   ├── event-list/
    │   ├── event-card/
    │   ├── event-details/
    │   ├── about/
    │   └── not-found/
    ├── data/
    │   └── events.ts
    ├── models/
    │   └── event.model.ts
    ├── app.routes.ts
    ├── app.config.ts
    └── app.ts
```

## 5. Installation and Execution

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project:

```bash
cd EventhubArij
```

Install dependencies:

```bash
npm install
```

Run the application:

```bash
ng serve
```

Open your browser at:

`http://localhost:4200`

## 6. Application Routes

| Route | Description |
|---|---|
| `/events` | Events catalog |
| `/events/:id` | Event details |
| `/about` | About page |
| `/**` | Not Found page |

## 7. Application Screenshots

### Events Catalog

![EventHub Events Catalog](screenshots/events.png)

### Event Details

![Event Details](screenshots/event-details.png)

### About Page

![About Page](screenshots/about.png)

### Mobile Responsive Design

![EventHub Mobile View](screenshots/mobile.png)
