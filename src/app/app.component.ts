import {
  Component,
  DestroyRef,
  effect,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';

import { interval, map, Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  private destroyRef = inject(DestroyRef);

  clickCount = signal(0);
  clickCount$ = toObservable(this.clickCount);

  interval$ = interval(3000);
  // intervalSignal = toSignal(this.interval$); //Observalble hae no initial value, when turned to Signal it gets an undefined value
  intervalSignal = toSignal(this.interval$, { initialValue: 0 });
  // intervalSignal = toSignal(this.interval$, {
  //   initialValue: 0,
  //   manualCleanup: true,
  // });

  customInterval$ = new Observable((subscriber) => {
    let timeExecuted = 0;

    const interval = setInterval(() => {
      if (timeExecuted >= 3) {
        clearInterval(interval);
        subscriber.complete();
        return;
      }

      console.log('Emitting new Value...');
      subscriber.next({ message: 'New value' });
      timeExecuted++;
    }, 2000);
  });

  constructor() {
    // effect(() => {
    //   console.log(`Clicked Button ${this.clickCount} times`);
    //   console.log(`Clicked Button ${this.clickCount()} times`);
    // });
  }

  ngOnInit() {
    // const subscription = interval(5000)
    //   .pipe(
    //     map((val) => {
    //       return val * 10;
    //     }),
    //   )
    //   .subscribe({
    //     next: (val) => console.log(val),
    //   });
    // this.destroyRef.onDestroy(() => {
    //   subscription.unsubscribe();
    // });

    // const subscription2 = this.clickCount$.subscribe({
    //   next: (val) => {
    //     console.log(`Clicked Button ${this.clickCount()} times`);
    //     console.log(val);
    //   },
    // });

    // this.destroyRef.onDestroy(() => {
    //   subscription2.unsubscribe();
    // });

    const subscription3 = this.customInterval$.subscribe({
      next: (val) => {
        console.log(val);
        // console.log(`Clicked Button ${this.clickCount()} times`);
      },

      complete: () => console.log('COMPLETED!'),
    });

    this.destroyRef.onDestroy(() => {
      subscription3.unsubscribe();
    });
  }

  onClick() {
    this.clickCount.update((prevCount) => prevCount + 1);
  }
}
