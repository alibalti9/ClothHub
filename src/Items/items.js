const Item = ({ name = "Product Name", price = "$19.99", image = "/placeholder.png" }) =>  {
    return (
        <div style={{
            width: '220px',
            borderRadius: '14px',
            boxShadow: '0 2px 12px rgba(44,62,80,0.12)',
            background: '#fff',
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            margin: '12px',
        }}>
            <img src={image} alt={name} style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '10px', marginBottom: '12px' }} />
            <h3 style={{ fontSize: '1.1rem', color: '#2d3748', margin: '0 0 8px 0', fontWeight: '600' }}>{name}</h3>
            <span style={{ fontSize: '1rem', color: '#4299e1', fontWeight: 'bold', marginBottom: '10px' }}>{price}</span>
            <button
                style={{
                    padding: '8px 18px',
                    background: '#63b3ed',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'background 0.2s, border 0.2s',
                }}
                onMouseOver={e => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.border = '#63b3ed 1px solid';
                    e.currentTarget.style.color = '#63b3ed';
                }}
                onMouseOut={e => {
                    e.currentTarget.style.background = '#63b3ed';
                    e.currentTarget.style.border = 'none';
                    e.currentTarget.style.color = '#fff';
                }}
            >Add to Cart</button>
        </div>
    )   
};

export default Item;