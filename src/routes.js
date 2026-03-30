import { Router } from 'express';
import UserController from './app/Controllers/UserController.js';
import SessionController from './app/Controllers/SessionController.js';
import ProductController from './app/Controllers/ProductController.js';
import multer from 'multer';
import multerConfig from './config/multer.cjs';
import authMiddleware from './app/middlewares/auth.js';
import CategoryController from './app/Controllers/CategoryController.js';
import adminMiddleware from './app/middlewares/admin.js';
import OrderController from './app/Controllers/OrderController.js';
import CreatePaymentIntentController from './app/Controllers/stripe/CreatePaymentIntentController.js'

const routes = new Router();
// Métodos http -> get, post, put, delete

const upload = multer(multerConfig);

routes.post('/users', UserController.store);
routes.post('/sessions', SessionController.store);

routes.use(authMiddleware);

routes.post(
    '/products',
    adminMiddleware,
    upload.single('file'),
    ProductController.store,
);
routes.put(
    '/products/:id',
    adminMiddleware,
    upload.single('file'),
    ProductController.update,
);
routes.get('/products', ProductController.index);

routes.post(
    '/categories',
    adminMiddleware,
    upload.single('file'),
    CategoryController.store,
);
routes.put(
    '/categories/:id',
    adminMiddleware,
    upload.single('file'),
    CategoryController.update,
);
routes.get('/categories', CategoryController.index);

routes.post('/orders', OrderController.store);
routes.get('/orders', OrderController.index);

routes.put(
    '/orders/:id',
    adminMiddleware,
    OrderController.update,
);

routes.post("/create-payment-intent", CreatePaymentIntentController.store);


export default routes;
