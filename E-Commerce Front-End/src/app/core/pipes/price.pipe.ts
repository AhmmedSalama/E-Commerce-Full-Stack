import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'egp', standalone: true })
export class EgpPipe implements PipeTransform {
  transform(value: number): string {
    if (value == null) return '';
    return 'EGP ' + Math.round(value).toLocaleString('en-EG');
  }
}
