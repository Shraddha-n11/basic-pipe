import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'summarypipe'
})
export class SummarypipePipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
