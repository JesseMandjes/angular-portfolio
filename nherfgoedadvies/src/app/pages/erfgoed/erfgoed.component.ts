import { Component, OnInit } from '@angular/core';
import { ErfgoedDetailsService } from 'src/app/services/order-details.service';

@Component({
  selector: 'app-erfgoed',
  templateUrl: './erfgoed.component.html',
  styleUrls: ['./erfgoed.component.css']
})
export class ErfgoedComponent implements OnInit {

  constructor(private service: ErfgoedDetailsService) { }
  erfgoedData: any;
  ngOnInit(): void {
    this.erfgoedData = this.service.erfgoedDetails;
  }

}
