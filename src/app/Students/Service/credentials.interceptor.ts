import { HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';

export const credentialsInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn) => {
  const clonacionPagina = req.clone({ withCredentials: true });
  return next(clonacionPagina);
};

export default credentialsInterceptor;
