import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

interface ColorOption {
  name: string;
  hex: string;
}

@Component({
  selector: 'app-add-item',
  templateUrl: './add-item.page.html',
  styleUrls: ['./add-item.page.scss'],
  standalone: false,
})
export class AddItemPage {
  addItemForm: FormGroup;
  selectedImage: string | null = null;
  
  // Definir colores como objetos con nombre y valor hexadecimal
  availableColors: ColorOption[] = [
    { name: 'Rojo', hex: '#f44336' },
    { name: 'Rosa', hex: '#e91e63' },
    { name: 'Púrpura', hex: '#9c27b0' },
    { name: 'Azul', hex: '#2196f3' },
    { name: 'Verde', hex: '#4caf50' },
    { name: 'Amarillo', hex: '#ffeb3b' },
    { name: 'Naranja', hex: '#ff9800' },
    { name: 'Negro', hex: '#000000' },
    { name: 'Blanco', hex: '#ffffff' },
    { name: 'Gris', hex: '#9e9e9e' },
    { name: 'Marrón', hex: '#795548' },
    { name: 'Beige', hex: '#d7ccc8' }
  ];

  availableSeasons: string[] = ['Primavera', 'Verano', 'Otoño', 'Invierno', 'Todo el año'];

  constructor(private formBuilder: FormBuilder) {
    this.addItemForm = this.createForm();
  }

  createForm(): FormGroup {
    return this.formBuilder.group({
      name: ['', Validators.required],
      category: ['', Validators.required],
      size: ['', Validators.required],
      brand: [''],
      color: ['', Validators.required],
      season: ['', Validators.required],
      shoeType: ['casual']
    });
  }

  // Método para abrir opciones de imagen
  openImageOptions(): void {
    // Aquí implementarías la lógica para seleccionar imagen
    console.log('Abrir opciones de imagen');
    // Simulación: establecer una imagen de prueba
    this.selectedImage = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2YwZjBmMCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkeT0iLjM1ZW0iIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjOTk5Ij5JbWFnZW4gZGUgcHJlbmRhPC90ZXh0Pjwvc3ZnPg==';
  }

  // Método para tomar foto
  takePicture(): void {
    console.log('Tomar foto');
    // Aquí implementarías la lógica para tomar foto con la cámara
  }

  // Método para seleccionar color
  selectColor(colorName: string): void {
    this.addItemForm.patchValue({ color: colorName });
  }

  // Método para seleccionar temporada
  selectSeason(season: string): void {
    this.addItemForm.patchValue({ season: season });
  }

  // Método para obtener icono de temporada
  getSeasonIcon(season: string): string {
    const seasonIcons: { [key: string]: string } = {
      'Primavera': 'flower-outline',
      'Verano': 'sunny-outline',
      'Otoño': 'leaf-outline',
      'Invierno': 'snow-outline',
      'Todo el año': 'refresh-outline'
    };
    return seasonIcons[season] || 'calendar-outline';
  }

  // Método para enviar formulario
  submitForm(): void {
    if (this.addItemForm.valid) {
      console.log('Formulario válido:', this.addItemForm.value);
      // Aquí implementarías la lógica para guardar la prenda
    } else {
      console.log('Formulario inválido');
      // Marcar todos los campos como touched para mostrar errores
      Object.keys(this.addItemForm.controls).forEach(key => {
        this.addItemForm.get(key)?.markAsTouched();
      });
    }
  }
}
