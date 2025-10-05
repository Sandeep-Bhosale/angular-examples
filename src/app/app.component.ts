import { ChangeDetectionStrategy, Component, VERSION } from '@angular/core';

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: [ './app.component.css' ],
  changeDetection:ChangeDetectionStrategy.OnPush
})
export class AppComponent  {
  name = 'Angular ' + VERSION.major;
  items = ['Apple', 'Banana'];

  addItem() {
    // 👇 Mutating the same array (same reference)
    this.items.push('Mango');
  }

  replaceArray() {
    // 👇 Creating a new array reference
    this.items = [...this.items, 'Orange'];
  }
}
