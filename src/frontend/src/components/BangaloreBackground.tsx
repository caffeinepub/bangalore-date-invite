export function BangaloreBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {/* Evening sky gradient background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{
          backgroundImage: 'url(/assets/generated/bangalore-evening-sky-bg.dim_1920x1080.png)',
        }}
      />
      
      {/* Streetlight and cafe silhouette overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: 'url(/assets/generated/bangalore-streetlight-cafe-silhouette.dim_1920x1080.png)',
        }}
      />
      
      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-romantic-cream/95 via-romantic-cream/90 to-romantic-blush/95" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 h-32 w-32 rounded-full bg-romantic-gold/10 blur-3xl" />
      <div className="absolute bottom-40 left-10 h-40 w-40 rounded-full bg-romantic-rose/10 blur-3xl" />
      <div className="absolute top-1/2 right-1/4 h-24 w-24 rounded-full bg-romantic-peach/10 blur-2xl" />
    </div>
  );
}
