import { useEffect, useRef } from 'react';

const Box = () => {
  const img1Ref = useRef(null);
  const img2Ref = useRef(null);

  useEffect(() => {
    let showingFirst = true;

    const animate = () => {
      if (img1Ref.current && img2Ref.current) {
        if (showingFirst) {
          // img1 slides out to the right
          img1Ref.current.style.transform = 'translateX(100%)';
          img1Ref.current.style.opacity = '0';
          img1Ref.current.style.zIndex = '1';

          // img2 comes in from right
          img2Ref.current.style.transform = 'translateX(0)';
          img2Ref.current.style.opacity = '1';
          img2Ref.current.style.zIndex = '2';
        } else {
          // img2 slides out to the right
          img2Ref.current.style.transform = 'translateX(100%)';
          img2Ref.current.style.opacity = '0';
          img2Ref.current.style.zIndex = '1';

          // img1 comes in from right
          img1Ref.current.style.transform = 'translateX(0)';
          img1Ref.current.style.opacity = '1';
          img1Ref.current.style.zIndex = '2';
        }
        showingFirst = !showingFirst;
      }
    };

    const interval = setInterval(animate, 3000); // every 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="box"
      style={{
        width: '100%',
        height: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(90deg, #e3fcec 0%, #bee3f8 100%)',
        // borderRadius: '18px',
        marginTop: '70px',
        boxShadow: '0 4px 24px rgba(44,62,80,0.08)',
      }}
    >
      {/* Text on the left side */}
      <div
      id="home"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          width: '70vw',
        }}
      >
        <span
          style={{
            color: '#2d3748',
            fontSize: '2.5rem',
            fontWeight: 'bold',
            textAlign: 'center',
            textShadow: '1px 1px 8px #bee3f8',
            background: 'rgba(255,255,255,0.7)',
            padding: '32px 48px',
            borderRadius: '16px',
            boxShadow: '0 2px 8px rgba(44,62,80,0.07)',
          }}
        >
          Welcome to Cloth Hub!
        </span>
      </div>

      {/* Image on the right side with smooth sliding animation */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          width: '30vw',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <img
          ref={img1Ref}
          src="/ardaGulerl.png"
          alt="Arda Guler"
          style={{
            width: '80%',
            height: '80%',
            objectFit: 'contain',
            opacity: 1,
            position: 'absolute',
            left: 0,
            top: 50,
            borderRadius: '14px',
            boxShadow: '0 2px 12px rgba(44,62,80,0.12)',
            background: '#fff',
            transition: 'transform 1s ease, opacity 1s ease',
            transform: 'translateX(0)', // initially in view
            zIndex: 2,
          }}
        />
        <img
          ref={img2Ref}
          src="/mbape.png"
          alt="Mbappe"
          style={{
            width: '80%',
            height: '80%',
            objectFit: 'contain',
            opacity: 0,
            position: 'absolute',
            left: 0,
            top: 50,
            borderRadius: '14px',
            boxShadow: '0 2px 12px rgba(44,62,80,0.12)',
            background: '#fff',
            transition: 'transform 1s ease, opacity 1s ease',
            transform: 'translateX(100%)', // start off-screen to the right
            zIndex: 1,
          }}
        />
      </div>
    </div>
  );
};

export default Box;
