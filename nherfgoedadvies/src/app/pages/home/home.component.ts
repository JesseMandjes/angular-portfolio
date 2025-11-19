import { Component, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { ErfgoedDetailsService } from 'src/app/services/order-details.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, AfterViewInit {
  erfgoedData: any;

  constructor(
    private service: ErfgoedDetailsService,
    private elementRef: ElementRef
  ) { }

  ngOnInit(): void {
    this.erfgoedData = this.service.erfgoedDetails;
  }

  ngAfterViewInit(): void {
    this.lazyLoadBackgroundImage();
  }

  lazyLoadBackgroundImage(): void {
    const bannerElement = this.elementRef.nativeElement.querySelector('.banner');
    const bannerImage = new Image();
    bannerImage.src = 'assets/img/banner-homepage.jpeg';

    bannerImage.onload = () => {
      bannerElement.style.backgroundImage = `url(${bannerImage.src})`;
    };
  }
}
