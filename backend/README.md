# Backend

## Packages Used

1. cors : We can allows the frontend ip to access backend
2. dotenv : Using this we can use enviorment variables
3. express : Using this we can we can create apis
4. jsonwebtoken : Using this we can enables the user authentication so that user can login
5. mongoose : this will manage our database connectivity
6. multer : This will allows us to store our images on our coludinary storage
7. nodemon : this will restart our app when use make any changes in backend
8. validator : we validate the user data coming from frontend
9. cloudinary : this is a popular cloud-based image and video management service
10. bcrypt : using this we will encrypt our user password and stored in database

## Resetting the Database and Admin Credentials

To wipe all user/doctor/appointment data and configure a known admin account, run the new npm script:

```bash
cd backend
npm run reset-db
```

This will delete all documents from the three master collections and will create (or update) a `.env` file
with the following default values:

```
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=password123
JWT_SECRET=your_jwt_secret_here
MONGODB_URI=your_mongodb_uri
```

After running the script you can start the server and log in as the admin with the above email/password.  Adjust
or remove any variables from `.env` as appropriate for your environment.
