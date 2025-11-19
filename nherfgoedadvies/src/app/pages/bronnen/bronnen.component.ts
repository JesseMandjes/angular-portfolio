import { Component, OnInit } from '@angular/core';
import { ErfgoedDetailsService } from 'src/app/services/order-details.service';

@Component({
  selector: 'app-bronnen',
  templateUrl: './bronnen.component.html',
  styleUrls: ['./bronnen.component.css']
})
export class bronnenComponent implements OnInit {

  constructor(private service: ErfgoedDetailsService) { }
  erfgoedData: any;
  ngOnInit(): void {
    this.erfgoedData = this.service.erfgoedDetails;
  }

}
