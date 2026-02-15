# Quick Setup Guide

Follow these steps to get DataVision running locally:

## Prerequisites

Make sure you have installed:
- Python 3.8+ (check with `python3 --version`)
- Node.js 16+ (check with `node --version`)
- npm (comes with Node.js)

## Step-by-Step Setup

### 1. Backend Setup

Open a terminal and navigate to the backend directory:

```bash
cd /Users/aryaman/Desktop/mandate/backend
```

Create a virtual environment (recommended):

```bash
python3 -m venv venv
source venv/bin/activate  # On macOS/Linux
# OR on Windows: venv\Scripts\activate
```

Install Python dependencies:

```bash
pip install -r requirements.txt
```

Run database migrations:

```bash
python manage.py makemigrations
python manage.py migrate
```

(Optional) Create a superuser for admin access:

```bash
python manage.py createsuperuser
```

Start the Django server:

```bash
python manage.py runserver
```

The backend should now be running at `http://localhost:8000`

### 2. Frontend Setup

Open a **NEW** terminal window (keep the backend server running) and navigate to the frontend directory:

```bash
cd /Users/aryaman/Desktop/mandate/frontend
```

Install Node.js dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm start
```

The frontend should now open in your browser at `http://localhost:3000`

## First Steps

1. **Register a new account** at `http://localhost:3000/register`
2. **Login** with your credentials
3. Explore the **Dashboard** to see your stats
4. Create **Workflows** to organize your processes
5. Upload **Documents** to manage your files
6. Create **Visualizations** to visualize your data

## Troubleshooting

### Backend Issues

- **Import errors**: Make sure your virtual environment is activated
- **Port already in use**: Change the port with `python manage.py runserver 8001`
- **Database errors**: Delete `db.sqlite3` and run migrations again

### Frontend Issues

- **Port already in use**: The app will ask to use a different port automatically
- **Module not found**: Run `npm install` again
- **API connection errors**: Make sure the backend is running on port 8000

## Accessing Admin Panel

If you created a superuser, you can access the Django admin panel at:
`http://localhost:8000/admin/`

## API Documentation

Once the backend is running, you can access the API at:
- API Root: `http://localhost:8000/api/`
- Auth: `http://localhost:8000/api/auth/`
- Workflows: `http://localhost:8000/api/workflows/`
- Documents: `http://localhost:8000/api/documents/`
- Visualizations: `http://localhost:8000/api/visualizations/`

## Development Tips

- Both servers support hot-reloading - changes will automatically refresh
- Check browser console (F12) for frontend errors
- Check terminal for backend errors
- Use Django admin panel to manage data directly

## Next Steps

- Customize the UI styling in `frontend/src/App.css` and component CSS files
- Add more features to the Django models in `backend/*/models.py`
- Extend API endpoints in `backend/*/views.py`
- Add more React components in `frontend/src/components/`

Happy coding! 🚀
