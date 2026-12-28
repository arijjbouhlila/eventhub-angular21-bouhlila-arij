import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DatePipe, CurrencyPipe } from '@angular/common';

import { Event } from '../../models/event.model';
import { EVENTS } from '../../data/events';

@Component({
  selector: 'app-event-details',
  standalone: true,
  imports: [DatePipe, CurrencyPipe],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css'
})
export class EventDetails implements OnInit {
  event: Event | undefined;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.event = EVENTS.find(event => event.id === id);
  }
}