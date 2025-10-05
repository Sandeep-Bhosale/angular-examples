import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'impureList',
  pure: false

})
export class ImpureListPipe implements PipeTransform {

 transform(value: string[]): string {
    console.log('Impure pipe executed');
    return value.join(', ');
  }

}