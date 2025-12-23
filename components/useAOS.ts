import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

export default function useAOS() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 80,
    });
  }, []);
}
