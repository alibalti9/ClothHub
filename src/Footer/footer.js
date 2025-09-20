// const Footer = (id) =>/ {
const Footer = () => {
    return (
        <div id={"contact"} className="footer" style={{
            background: 'linear-gradient(90deg, #0f2027 0%, #2c5364 100%)',
            color: 'white',
            textAlign: 'center',
            padding: '56px 0 32px 0',
            marginTop: '48px',
            boxShadow: '0 -4px 32px rgba(0,0,0,0.18)',
            fontSize: '1rem',
            borderTopLeftRadius: '32px',
            borderTopRightRadius: '32px',
            letterSpacing: '0.5px',
        }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginBottom: '24px', flexWrap: 'wrap' }}>
                {/* Social media icons */}
                {['Instagram','Twitter','Facebook','YouTube','WhatsApp'].map((name, i) => (
                    <a key={name} href="#" style={{ color: 'white', transition: 'transform 0.2s, color 0.2s', borderRadius: '50%', padding: '6px', boxShadow: '0 2px 8px rgba(44,83,100,0.12)' }} aria-label={name}
                        onMouseOver={e => {e.currentTarget.style.color='#bee3f8';e.currentTarget.style.transform='scale(1.15)';}}
                        onMouseOut={e => {e.currentTarget.style.color='white';e.currentTarget.style.transform='scale(1)';}}
                    >
                        {/* ...SVGs as before... */}
                        {i===0 && (<svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm4.25 3.25a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.25.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/></svg>)}
                        {i===1 && (<svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.59-2.47.7a4.3 4.3 0 0 0 1.88-2.37c-.83.5-1.75.87-2.72 1.07A4.28 4.28 0 0 0 12 9.75c0 .34.04.67.1.99C8.09 10.6 4.8 8.8 2.67 6.15c-.37.64-.58 1.38-.58 2.17 0 1.5.77 2.82 1.94 3.6-.72-.02-1.4-.22-1.99-.55v.06c0 2.1 1.49 3.85 3.47 4.25-.36.1-.74.16-1.13.16-.28 0-.54-.03-.8-.08.54 1.7 2.1 2.94 3.95 2.97A8.6 8.6 0 0 1 2 19.54a12.13 12.13 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.38-.01-.57A8.7 8.7 0 0 0 24 4.59a8.5 8.5 0 0 1-2.54.7z"/></svg>)}
                        {i===2 && (<svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 5 3.66 9.13 8.44 9.88v-6.99H7.9v-2.89h2.54V9.41c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 17 22 12z"/></svg>)}
                        {i===3 && (<svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a2.994 2.994 0 0 0-2.112-2.112C19.413 3.5 12 3.5 12 3.5s-7.413 0-9.386.574A2.994 2.994 0 0 0 .502 6.186C0 8.159 0 12 0 12s0 3.841.502 5.814a2.994 2.994 0 0 0 2.112 2.112C4.587 20.5 12 20.5 12 20.5s7.413 0 9.386-.574a2.994 2.994 0 0 0 2.112-2.112C24 15.841 24 12 24 12s0-3.841-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>)}
                        {i===4 && (<svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.501-.669-.511-.173-.008-.372-.01-.571-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.348.71.306 1.263.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.004 2c-5.514 0-9.998 4.484-9.998 9.998 0 1.762.462 3.484 1.338 4.991L2 22l5.145-1.341c1.464.805 3.104 1.237 4.859 1.237 5.514 0 9.998-4.484 9.998-9.998S17.518 2 12.004 2z"/></svg>)}
                    </a>
                ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '48px', flexWrap: 'wrap', marginBottom: '24px' }}>
                {[{
                    title: 'Contact Us',
                    content: [
                        'Email: support@clothhub.com',
                        'Phone: +1 234 567 8901',
                        'Address: 123 Fashion Ave, New York, NY'
                    ]
                }, {
                    title: 'Quick Links',
                    content: [
                        <a key="home" href="#" style={{color: '#bee3f8', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s'}} onMouseOver={e=>e.currentTarget.style.color='#fff'} onMouseOut={e=>e.currentTarget.style.color='#bee3f8'}>Home</a>,
                        <a key="shop" href="#" style={{color: '#bee3f8', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s'}} onMouseOver={e=>e.currentTarget.style.color='#fff'} onMouseOut={e=>e.currentTarget.style.color='#bee3f8'}>Shop</a>,
                        <a key="about" href="#" style={{color: '#bee3f8', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s'}} onMouseOver={e=>e.currentTarget.style.color='#fff'} onMouseOut={e=>e.currentTarget.style.color='#bee3f8'}>About</a>,
                        <a key="contact" href="#" style={{color: '#bee3f8', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s'}} onMouseOver={e=>e.currentTarget.style.color='#fff'} onMouseOut={e=>e.currentTarget.style.color='#bee3f8'}>Contact</a>
                    ]
                }, {
                    title: 'Customer Care',
                    content: [
                        'FAQ',
                        'Returns & Exchanges',
                        'Shipping Info',
                        'Privacy Policy'
                    ]
                }].map((section, idx) => (
                    <div key={section.title} style={{
                        background: 'rgba(255,255,255,0.04)',
                        borderRadius: '18px',
                        boxShadow: '0 2px 12px rgba(44,83,100,0.10)',
                        padding: '24px 32px',
                        minWidth: '220px',
                        margin: '8px 0',
                        textAlign: 'left',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                    }}>
                        <h3 style={{marginBottom: '12px', fontWeight: 'bold', fontSize: '1.2rem', color: '#bee3f8', letterSpacing: '1px'}}>{section.title}</h3>
                        {section.content.map((item, i) => (
                            <p key={i} style={{margin: 0, marginBottom: '6px', color: idx===1 ? undefined : '#e3e3e3', fontSize: '1rem'}}>{item}</p>
                        ))}
                    </div>
                ))}
            </div>
            <p style={{fontSize: '1rem', marginTop: '18px', letterSpacing: '1px', color: '#bee3f8'}}>&copy; 2024 Cloth Hub. All rights reserved.</p>
        </div>
    );
};

export default Footer;