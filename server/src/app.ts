import express from 'express'
import cors from 'cors'
import { config } from ' config/config';
import productRoute from './routes/product.route'
import stockProductRoute from './routes/stock-product.route'
import { setupSwagger } from 'swagger';

const app = express()

const BASE_URL = '/api'
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
];

app.use(
  cors({
    origin: (origin, callback) => {

      if (
        !origin ||
        origin.startsWith("chrome-extension://") ||
        allowedOrigins.includes(origin)
      ) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }

    },
    credentials: true,
  })
);
app.use(express.json())

app.use(express.urlencoded({ extended: true }));

const PORT = config.PORT || 4000

app.get(`${BASE_URL}/health`, (req, res) => {
    res.json({
        success: true,
        message: "Server is running",
    });
});



app.use(`${BASE_URL}/products`,productRoute)
app.use(`${BASE_URL}/stock`, stockProductRoute)
// app.use(`${BASE_URL}/email-templates`, EmailTemplateRoute)
// app.use(`${BASE_URL}/applications`,ApplicationRoute)

// app.use(errorHandler)

setupSwagger(app);

app.listen(PORT,()=>{
    console.log('Server is running on PORT: ', PORT);
})