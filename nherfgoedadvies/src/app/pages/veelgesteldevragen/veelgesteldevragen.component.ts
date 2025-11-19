import { Component, OnInit } from '@angular/core';
import { ErfgoedDetailsService } from 'src/app/services/order-details.service';

@Component({
  selector: 'app-veelgesteldevragen',
  templateUrl: './veelgesteldevragen.component.html',
  styleUrls: ['./veelgesteldevragen.component.css']
})
export class veelgesteldevragenComponent implements OnInit {

  constructor(private service: ErfgoedDetailsService) { }
  erfgoedData: any;
  ngOnInit(): void {
    this.erfgoedData = this.service.erfgoedDetails;
  }

}
