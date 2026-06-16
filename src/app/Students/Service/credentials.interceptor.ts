import { HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';

export const credentialsInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn) => {
  const cloned = req.clone({ withCredentials: true });
  return next(cloned);
};

export default credentialsInterceptor;
