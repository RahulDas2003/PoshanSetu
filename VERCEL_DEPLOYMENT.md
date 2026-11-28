# Deploy PoshanSetu on Vercel

Deploy the frontend and API as two Vercel projects connected to the same GitHub repository. This keeps the Vite site and Express API on Vercel while allowing each project to use its own root directory and environment variables.

## 1. Frontend project

Create a Vercel project from `RahulDas2003/PoshanSetu` with these settings:

- Root Directory: `frontend`
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Production Branch: `main`

After creating the API project below, add this environment variable to the frontend project's Production environment:

```text
VITE_API_URL=https://<your-api-project>.vercel.app
```

Use the API project's origin only: do not append `/api` or a trailing slash. The frontend adds `/api` itself. Redeploy the frontend after setting or changing this value.

## 2. API project

Create a second Vercel project from the same GitHub repository:

- Root Directory: `backend`
- Framework Preset: Express (Vercel can also detect the exported Express app automatically)
- Production Branch: `main`

The API app is exported from `src/app.js`; Vercel runs it as a serverless function. Add these variables to the API project's Production environment:

| Variable | Value |
| --- | --- |
| `NODE_ENV` | `production` |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | A long, random secret |
| `JWT_EXPIRE` | `7d` |
| `COOKIE_EXPIRE` | `7` |
| `FRONTEND_URL` | Exact frontend production URL, such as `https://<your-site>.vercel.app` |
| `GROQ_API_KEY` | Optional; enables Groq AI features |
| `GEMINI_API_KEY` | Optional; enables Gemini AI features |
| `CALORIE_NINJAS_API_KEY` | Optional; enables CalorieNinjas lookup |

Set API secrets in Vercel's Environment Variables settings. Do not commit `.env` files. Allow the Vercel API's outbound database connections in MongoDB Atlas Network Access.

## 3. Deploy and connect them

Deploy the API first and copy its Vercel production URL into `VITE_API_URL` in the frontend project. Copy the frontend production URL into `FRONTEND_URL` in the API project. Redeploy both projects after setting the variables.

Check the API at:

```text
https://<your-api-project>.vercel.app/api/health
```

The food image endpoint accepts files up to 4 MB to stay below Vercel Functions' default request body limit.

## Automatic deployments

With both Vercel projects connected to the GitHub repository, pushes to `main` deploy both projects. A frontend `VITE_API_URL` change requires a new frontend build; a backend environment variable change requires a new API deployment.
