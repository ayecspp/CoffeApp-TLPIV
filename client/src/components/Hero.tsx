import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Coffee_shop_hero_image_7f520ddd.png";

interface HeroProps {
  onExploreMenu?: () => void;
}

export default function Hero({ onExploreMenu }: HeroProps) {
  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6">
          Café de Especialidad
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
          Granos seleccionados, tostado artesanal, pastelería fresca cada día
        </p>
        <Button
          size="lg"
          onClick={onExploreMenu}
          className="text-lg px-8"
          data-testid="button-explore-menu"
        >
          Explorar Menú
        </Button>
        <div className="mt-12 flex items-center justify-center gap-8 text-white/80 text-sm">
          <span>Fresco Diariamente</span>
          <span>•</span>
          <span>Origen Local</span>
          <span>•</span>
          <span>Familia Artesana</span>
        </div>
      </div>
    </section>
  );
}
