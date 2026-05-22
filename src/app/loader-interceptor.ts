import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { Xelsawyo } from './xelsawyo';

export const loaderInterceptor: HttpInterceptorFn = (req, next) => {



  let service = inject(Xelsawyo)

  service.loaderManqana.next(true)

  return next(req).pipe(
    finalize( () => {
      service.loaderManqana.next(false)

    } )
  );
};
