import { Component, OnInit, OnDestroy, ElementRef, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit, OnDestroy {
  constructor(private elementRef: ElementRef, private renderer: Renderer2) { }

  ngOnInit(): void {
    window.addEventListener('scroll', this.handleScroll);
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.handleScroll);
  }

  handleScroll(): void {
    const navbar = document.querySelector('header')!;
    if (window.pageYOffset > navbar.offsetTop) {
      navbar.classList.add('sticky');
    } else {
      navbar.classList.remove('sticky');
    }
  }

  openNavbModal(): void {
    const modal = this.elementRef.nativeElement.querySelector('#navbModal');
    if (modal) {
      modal.classList.add('show');
      this.renderer.addClass(document.body, 'modal-open');
    }
  }

  closeNavbModal(): void {
    const modal = this.elementRef.nativeElement.querySelector('#navbModal');
    if (modal) {
      modal.classList.remove('show');
      this.renderer.removeClass(document.body, 'modal-open');
      // Ensure the modal backdrop is removed
      const backdrop = document.querySelector('.modal-backdrop');
      if (backdrop) {
        backdrop.remove();
      }
    }
  }

  resetBodyClass(): void {
    this.renderer.removeClass(document.body, 'modal-open');
  }
}