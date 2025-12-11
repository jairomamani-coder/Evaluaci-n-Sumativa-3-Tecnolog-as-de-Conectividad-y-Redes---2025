import { Component, signal, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-led-control',
  templateUrl: './led-control.html',
  styleUrls: ['./led-control.css'],
})
export class LedControl {

  estadoLed1 = signal(false);
  estadoLed2 = signal(false);
  estadoLed3 = signal(false);
  estadoLed4 = signal(false);

  @ViewChild('tiempoInput1') tiempoInput1!: ElementRef<HTMLInputElement>;
  @ViewChild('tiempoInput2') tiempoInput2!: ElementRef<HTMLInputElement>;
  @ViewChild('tiempoInput3') tiempoInput3!: ElementRef<HTMLInputElement>;
  @ViewChild('tiempoInput4') tiempoInput4!: ElementRef<HTMLInputElement>;

  // Métodos para LED 1
  encenderLed1() {
    this.estadoLed1.set(true);
    fetch("http://172.16.100.5/led1/on");
  }

  apagarLed1() {
    this.estadoLed1.set(false);
    fetch("http://172.16.100.5/led1/off");
  }

  // Métodos para LED 2
  encenderLed2() {
    this.estadoLed2.set(true);
    fetch("http://172.16.100.5/led2/on");
  }

  apagarLed2() {
    this.estadoLed2.set(false);
    fetch("http://172.16.100.5/led2/off");
  }




  // Métodos para LED 3
  encenderLed3() {
    this.estadoLed3.set(true);
    fetch("http://172.16.100.5/led3/on");
  }

  apagarLed3() {
    this.estadoLed3.set(false);
    fetch("http://172.16.100.5/led3/off");
  }
  // Métodos para LED 4
  encenderLed4() {
    this.estadoLed4.set(true);
    fetch("http://172.16.100.5/led4/on");
  }

  apagarLed4() {
    this.estadoLed4.set(false);
    fetch("http://172.16.100.5/led4/off");
  }




  // Temporizador para LED 1
  temporizadorLed1() {
    const tiempo = parseInt(this.tiempoInput1.nativeElement.value);

    if (isNaN(tiempo) || tiempo <= 0) {
      alert("Por favor ingresa un número válido en segundos.");
      return;
    }

    this.encenderLed1();

    setTimeout(() => {
      this.apagarLed1();
    }, tiempo * 1000);
  }

  // Temporizador para LED 2
  temporizadorLed2() {
    const tiempo = parseInt(this.tiempoInput2.nativeElement.value);

    if (isNaN(tiempo) || tiempo <= 0) {
      alert("Por favor ingresa un número válido en segundos.");
      return;
    }

    this.encenderLed2();

    setTimeout(() => {
      this.apagarLed2();
    }, tiempo * 1000);
  }
    // Temporizador para LED 3
  temporizadorLed3() {
    const tiempo = parseInt(this.tiempoInput3.nativeElement.value);

    if (isNaN(tiempo) || tiempo <= 0) {
      alert("Por favor ingresa un número válido en segundos.");
      return;
    }

    this.encenderLed3();

    setTimeout(() => {
      this.apagarLed3();
    }, tiempo * 1000);
  }
    // Temporizador para LED 4
  temporizadorLed4() {
    const tiempo = parseInt(this.tiempoInput4.nativeElement.value);

    if (isNaN(tiempo) || tiempo <= 0) {
      alert("Por favor ingresa un número válido en segundos.");
      return;
    }

    this.encenderLed4();

    setTimeout(() => {
      this.apagarLed4();
    }, tiempo * 1000);
  }
}

