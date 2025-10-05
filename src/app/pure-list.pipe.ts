import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pureList'
})
export class PureListPipe implements PipeTransform {

  transform(value: string[]): string {
    console.log('Pure pipe executed');
    return value.join(', ');
  }

}