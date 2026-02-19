import { Component , signal,computed} from '@angular/core';

@Component({
  selector: 'app-editor-filtro',
  standalone: true,
  templateUrl: './editor-filtro.html',
  styleUrl: './editor-filtro.scss',
})
export class EditorFiltroComponent {
  brillo= signal(100);
  contraste = signal(100);
  blur = signal(0);
  antiguo = signal (false);

  filtroScss = computed(()=>{
    let filtroBase =`brightness(${this.brillo()}%) contrast(${this.contraste()}%) blur(${this.blur()}px)`;
    if (this.antiguo()) {
      filtroBase += ` grayscale(80%) sepia(40%) hue-rotate(-15deg) saturate(85%) brightness(90%) contrast(110%)`;
    }
    return filtroBase
  })

  actualizar (prop: string, evento: Event){
    const valor = (evento.target as HTMLInputElement).value;
    if (prop === 'brillo') this.brillo.set(+valor);
    if (prop === 'contraste') this.contraste.set(+valor);
    if (prop === 'blur') this.blur.set(+valor);
  }
  alternarAntiguo () {
    this.antiguo.set(!this.antiguo());
    
  }
}
