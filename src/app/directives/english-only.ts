
import { Directive, ElementRef, HostListener } from '@angular/core';

const ALLOWED_KEY = /^[a-zA-Z0-9 .,\-_@]$/;
const NOT_ALLOWED = /[^a-zA-Z0-9 .,\-_@]/g;

@Directive({
  selector: '[appEnglishOnly]',
})
export class EnglishOnly {
  constructor(private el: ElementRef<HTMLInputElement>) {}

  // Block unsupported characters while typing
  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    if (event.ctrlKey || event.metaKey) return;

    if (event.key.length > 1) return;

    if (!ALLOWED_KEY.test(event.key)) {
      event.preventDefault();
    }
  }

  // Clean unsupported characters from pasted text
  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent) {
    event.preventDefault();

    const text = event.clipboardData?.getData('text') ?? '';
    const clean = text.replace(NOT_ALLOWED, '');

    const input = this.el.nativeElement;

    input.setRangeText(
      clean,
      input.selectionStart ?? 0,
      input.selectionEnd ?? 0,
      'end'
    );

    input.dispatchEvent(new Event('input', { bubbles: true }));
  }

  // Handle input sources other than keyboard typing
  @HostListener('input')
  onInput() {
    const input = this.el.nativeElement;
    const clean = input.value.replace(NOT_ALLOWED, '');

    if (clean !== input.value) {
      input.value = clean;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }
}
