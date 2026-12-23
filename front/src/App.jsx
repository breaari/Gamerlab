import { useEffect } from 'react';
import markup from './stitch.html?raw';
export default function App() {
 useEffect(() => {

    const scenes = {
      juego: {
        img: '/img_hero.png',
        caption: 'Iluminación indirecta violeta y cian sin reflejos en pantalla, panelado acústico y cableado invisible.',
      },
      streaming: {
        img: '/img_stream.jpg',
        caption: 'Fondo escenográfico con profundidad de campo, acústica controlada y luz de recorte lista para transmitir.',
      },
      lounge: {
        img: '/img_cine.jpg',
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
