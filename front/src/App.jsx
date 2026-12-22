import { useEffect } from 'react';
import markup from './stitch.html?raw';
export default function App() {
 useEffect(() => {

    const scenes = {
      juego: {
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrAsm4Bw_ZlxIHIkSvsmXktp6ehv6UNouBh42zio8hK9WbKnXUmxIXAuLG11WvkIbLK00wEi8Tq0_nBlkEtNCSIoux2XotnlkxwW3qxLN4_6f4T0tn7S0hSMr2SbtzcS7uiQkWSkg5iRD5pqeavGIItsjp41G_FTgi_kdzuvj7KU0LtGz_8PZCgU1J0qNx2-bFIOdGxpsQRuNrJuCpwlC-6lScz8U1HimA55CR8RormnM5_jZMuISS2Ddw',
        caption: 'Iluminación indirecta violeta y cian sin reflejos en pantalla, panelado acústico y cableado invisible.',
      },
      streaming: {
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrDbQmJ1E-0gHaKa2I4UIT9NEFm8i-hwPgIu8mcsLJyMhSDREKH_0MAorcmspIA1MdhilNwd6wvHAOZhcQo5IPY4SLWJ_bVZCl6aFt2NTlOAVughvJHv09FcwT8BZFVPrK3Gq2n3llLjCVOP7siNnfsTb6cXt7fs0YdL3U6P3ucGr4ZlZPpmCPlciEm0Z6fSwCzSw6YyTojuzSLROLwb5gxD-LkDtI7KeJqZwzaU02SL2lH5-N1zCbkYukcdPuqfDUV-Fg',
        caption: 'Fondo escenográfico con profundidad de campo, acústica controlada y luz de recorte lista para transmitir.',
      },
      lounge: {
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrAeS6kSnrWk2_JXO7YlSquDVX4laQMQnfuG8VSCHlamRmsTojN_dujNObrOWIdqcfi4DyhvYqgwKnouMDPLjJGr4x7XG5cJfLVTfWh6SaUJggaiwcZFo9MYVQMB8GpJLwO9eGGFK0rEIq3g0i_pI-d54K32F4m3f8FzVfweDrkcF4XFm1d_v8dt3iFnQOY7YwjRJzlb__NwLvNdP0G76_YYypfzYHbKIZpKo4LR0ZGrUHsdvu-KlTuvGop1QzsFAfI',
        caption: 'Ambientación de bajo contraste para consola PlayStation, pantalla OLED y sesiones de cine nocturno.',
      },
    };
    const controller = new AbortController();
    document.querySelectorAll('.scene-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const data = scenes[btn.getAttribute('data-scene')];
        if (!data) return;
        document.getElementById('scene-image').src = data.img;
        document.getElementById('scene-caption').textContent = data.caption;
        document.querySelectorAll('.scene-btn').forEach((b) => {
          b.classList.remove('bg-panel', 'border-violetbrand', 'text-bone');
          b.classList.add('bg-obsidian/50', 'border-hairline', 'text-stone');
        });
        btn.classList.remove('bg-obsidian/50', 'border-hairline', 'text-stone');
        btn.classList.add('bg-panel', 'border-violetbrand', 'text-bone');
      }, { signal: controller.signal });
    });
    return () => controller.abort();
  
 }, []);
 return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
