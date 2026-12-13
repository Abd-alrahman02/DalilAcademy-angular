
import { Directive, ElementRef, HostListener } from '@angular/core';

const ALLOWED_KEYS = [
  'Backspace',
  'Delete',
  'Tab',
  'ArrowLeft',
  'ArrowRight',
  'Home',
  'End'
];

const ONLY_NUMBERS = /^[0-9]$/;
const NOT_NUMBERS = /[^0-9]/g;

@Directive({
  selector: '[appPhoneOnly]'
})
export class PhoneOnly {

  constructor(private el: ElementRef<HTMLInputElement>) {}

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {

    // Print every pressed key in the console
    console.log('You pressed:', event.key);

    // Allow Copy, Paste, Cut and Select All shortcuts
    if (event.ctrlKey || event.metaKey) {
      const key = event.key.toLowerCase();

      if (['a', 'c', 'v', 'x'].includes(key)) {
        return;
      }
    }

    // Allow control keys
    if (ALLOWED_KEYS.includes(event.key)) {
      return;
    }

    // Allow numbers only
    if (!ONLY_NUMBERS.test(event.key)) {
      event.preventDefault();
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent) {
    event.preventDefault();

    const text = event.clipboardData?.getData('text') ?? '';
    const numbers = text.replace(NOT_NUMBERS, '');

    const input = this.el.nativeElement;

    input.setRangeText(
      numbers,
      input.selectionStart ?? 0,
      input.selectionEnd ?? 0,
      'end'
    );

    input.dispatchEvent(new Event('input', { bubbles: true }));
  }

  @HostListener('input')
  onInput() {
    const input = this.el.nativeElement;
    const numbers = input.value.replace(NOT_NUMBERS, '');

    if (numbers !== input.value) {
      input.value = numbers;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }
}
