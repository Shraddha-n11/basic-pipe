import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'summarypipe'
})
export class SummarypipePipe implements PipeTransform {

  transform(value: string) {
    return value.substring(0,20) + '...';
  }

}
