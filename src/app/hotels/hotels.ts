import { Component, OnInit } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { Inject } from '@angular/core';
import { Home } from '../home/home';
import { HotelsModel } from '../shared/model';
import { EndPoints } from '../data/end-points';

@Component({
  selector: 'app-hotels',
  standalone: false,
  templateUrl: './hotels.html',
  styleUrl: './hotels.scss',
})
export class Hotels extends Home implements OnInit {

  constructor(
    @Inject(DOCUMENT) document: Document,
    @Inject(PLATFORM_ID) platformId: Object,
    private EndPoints: EndPoints
  ){
    super(document, platformId);
  }

  override scrollToTop(): void {
    super.scrollToTop();
  }

  hotels: HotelsModel[] = [];

  ngOnInit(): void {
    this.EndPoints.getData().subscribe(
      (response) => {
        this.hotels = response;
      },
      (error) => {
        console.error(error)
      }
    )
  }

}
