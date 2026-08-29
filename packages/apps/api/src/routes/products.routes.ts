import { Router } from 'express';
import { createdproductHandler, fetchproducthandler } from '../handlers/products.handler';

export const productsRouter = Router();

productsRouter.post('/', createdproductHandler);
productsRouter.get('/', fetchproducthandler);

