import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'highlight',
})
export class HighlightPipe implements PipeTransform {
  transform(value: string, search: string) {
    if (!search) return value;

    const lowerValue = value.toLowerCase();
    const lowerSearch = search.toLowerCase();
    const startIndex = lowerValue.indexOf(lowerSearch);

    if (startIndex === -1) return value;
    
    const endIndex = startIndex + search.length;

    return value.slice(0, startIndex) +
           `<span class="highlight">${value.slice(startIndex, endIndex)}</span>` +
           value.slice(endIndex);
  }
}
