import React from 'react';
import './cardlist.css';
import Card from '../../../../Components/ui/card';

const CardList = () => {
  const products = [
    { id: 1, title: 'Saltwater Spinning Reel', price: '129.00', category: 'REELS', image: 'https://images.pexels.com/photos/6739266/pexels-photo-6739266.jpeg?auto=compress&w=800' },
    { id: 2, title: 'Carbon Fiber Rod', price: '89.00', oldPrice: '110.00', category: 'RODS', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiKZ2lbOpdaSbvC8qpg0aSZzYphFg28aFwGg&s' },
    { id: 3, title: 'Deep Sea Tackle Box', price: '45.00', category: 'TACKLE', image: 'https://content.osgnetworks.tv/photopacks/fs-tiny-tackle-boxes_517977/517979_fs-tinytackle1_hero_1200x800.jpg' },
    { id: 4, title: 'Waterproof Angler Jacket', price: '150.00', category: 'APPAREL', image: 'https://images.pexels.com/photos/19934165/pexels-photo-19934165.jpeg?auto=compress&w=800' },
    { id: 5, title: 'Offshore Trolling Lure', price: '18.50', category: 'BAIT', image: 'https://images.pexels.com/photos/6830974/pexels-photo-6830974.jpeg?auto=compress&w=800' },
    { id: 6, title: 'Polarized Fishing Glasses', price: '65.00', category: 'GEAR', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=500' },
    { id: 7, title: 'Professional Casting Net', price: '32.00', oldPrice: '45.00', category: 'NETS', image: 'https://images.pexels.com/photos/6831173/pexels-photo-6831173.jpeg?auto=compress&w=800' },
    { id: 8, title: 'Marine First Aid Kit', price: '55.00', category: 'SAFETY', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1CouHkzqkOuGEpRc-dd7A1UI0xzIPEGdRKA&s' },
  ];

  return (
    <section className="product-showcase">
      <h2 className="section-title">OUR TRENDY PRODUCTS</h2>
      <div className="filter-tabs">
        <span className="active">ALL</span>
        <span>NEW ARRIVALS</span>
        <span>BEST SELLER</span>
        <span>TOP RATED</span>
      </div>
      <div className="product-grid">
        {products.map(product => (
          <Card 
            key={product.id}
            image={product.image}
            title={product.title}
            price={product.price}
            oldPrice={product.oldPrice}
            category={product.category}
          />
        ))}
      </div>
    </section>
  );
};

export default CardList;