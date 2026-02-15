# DataVision - Workflow and Data Visualization Platform

A modern web application built with React (TypeScript) frontend and Django REST Framework backend for managing workflows, documents, and data visualizations.

## Features

- **User Authentication**: Register, login, and manage user profiles
- **Workflow Management**: Create and manage workflows with steps
- **Document Management**: Upload, organize, and manage documents
- **Data Visualization**: Create charts and dashboards from data sources
- **Modern UI**: Responsive design with intuitive navigation

## Tech Stack

### Backend
- Django 4.2.7
- Django REST Framework
- SQLite (default, easily configurable for PostgreSQL)
- Token Authentication

### Frontend
- React 18.2.0 with TypeScript
- React Router for navigation
- Axios for API calls
- Modern CSS with responsive design

## Getting Started

### Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (recommended):
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run migrations:
```bash
python manage.py makemigrations
python manage.py migrate
```

5. Create a superuser (optional):
```bash
python manage.py createsuperuser
```

6. Start the development server:
```bash
python manage.py runserver
```

The backend will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`

## Project Structure

```
mandate/
├── backend/
│   ├── datavision/          # Main Django project
│   ├── users/               # User authentication app
│   ├── workflows/           # Workflow management app
│   ├── documents/           # Document management app
│   ├── visualizations/      # Data visualization app
│   ├── manage.py
│   └── requirements.txt
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/      # Reusable React components
    │   ├── contexts/        # React contexts (Auth)
    │   ├── pages/           # Page components
    │   ├── services/        # API service layer
    │   └── App.tsx
    ├── package.json
    └── tsconfig.json
```

## API Endpoints

### Authentication
- `POST /api/auth/users/register` - Register new user
- `POST /api/auth/users/login` - Login user
- `POST /api/auth/users/logout` - Logout user
- `GET /api/auth/users/me` - Get current user

### Workflows
- `GET /api/workflows/` - List all workflows
- `POST /api/workflows/` - Create workflow
- `GET /api/workflows/{id}/` - Get workflow details
- `PATCH /api/workflows/{id}/` - Update workflow
- `DELETE /api/workflows/{id}/` - Delete workflow

### Documents
- `GET /api/documents/` - List all documents
- `POST /api/documents/` - Upload document
- `GET /api/documents/{id}/` - Get document details
- `DELETE /api/documents/{id}/` - Delete document

### Visualizations
- `GET /api/visualizations/` - List all visualizations
- `POST /api/visualizations/` - Create visualization
- `GET /api/visualizations/{id}/` - Get visualization details

## Development

### Backend Development

- Admin panel: `http://localhost:8000/admin/`
- API root: `http://localhost:8000/api/`

### Frontend Development

- Development server: `http://localhost:3000`
- Hot reload is enabled by default

## Configuration

### Environment Variables

Create a `.env` file in the frontend directory (optional):
```
REACT_APP_API_URL=http://localhost:8000/api
```

### Database

The project uses SQLite by default. To use PostgreSQL, update `settings.py`:

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'datavision',
        'USER': 'your_user',
        'PASSWORD': 'your_password',
        'HOST': 'localhost',
        'PORT': '5432',
    }
}
```

## Publish to GitHub

The project is already a Git repository with an initial commit. To push it to GitHub:

1. **Create a new repository on GitHub**
   - Go to [github.com/new](https://github.com/new)
   - Name it (e.g. `datavision` or `mandate`)
   - Do **not** initialize with a README, .gitignore, or license (this repo already has them)
   - Click **Create repository**

2. **Add the remote and push** (replace `YOUR_USERNAME` and `YOUR_REPO` with your GitHub username and repo name):

```bash
cd /Users/aryaman/Desktop/mandate
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

Or with SSH:

```bash
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

## License

This project is for educational/demonstration purposes.

## Support

For issues or questions, please check the documentation or create an issue in the repository.
