import { Product } from '../types';

const productNames = [
    'Semen Padang', 'Cat Dulux', 'Keramik Putih', 'Paku Beton', 'Lampu LED Philips', 'Kunci Pintu Dekkson',
    'Baja Ringan', 'Pasir Pasang', 'Batu Bata Merah', 'Kayu Meranti', 'Pipa PVC Rucika', 'Kawat Las',
    'Tangga Aluminium', 'Palu Kambing', 'Obeng Set', 'Kuas Cat', 'Tinner A Special', 'Semen Putih',
    'Gypsum Board', 'Compound Gypsum', 'Grendel Pintu', 'Engsel Kupu-kupu', 'Kran Air Stainless',
    'Shower Mandi', 'Wastafel Toto', 'Kloset Duduk', 'Tandon Air Penguin', 'Pompa Air Shimizu',
    'Kabel Eterna', 'Sakelar Panasonic', 'Stop Kontak', 'Fitting Lampu', 'Isolasi Listrik',
    'Baut Roofing', 'Sekrup Kayu', 'Sealant Silicone', 'Lem Fox PVAc', 'Amplas Kertas',
    'Meteran Baja', 'Waterpass', 'Siku Tukang', 'Gergaji Kayu', 'Pahat Beton', 'Linggis Baja',
    'Cangkul Baja', 'Sekop Pasir', 'Gerobak Celeng', 'Jaring Paranet', 'Terpal Plastik', 'Kawat Duri'
];

const categories = [
    'Material Bangunan', 'Cat & Perlengkapan', 'Lantai & Dinding', 'Alat & Perangkat Keras',
    'Kelistrikan', 'Kunci & Aksesoris', 'Plumbing & Sanitari', 'Pertukangan'
];

const images = [
    '/products/semen-padang.png',
    '/products/dulux-weathershield.png',
    '/products/keramik-putih.png',
    '/products/paku-beton.png',
    '/products/philips-led.png',
    '/products/kunci-dekkson.png'
];

const generateProducts = (): Product[] => {
    return Array.from({ length: 500 }, (_, i) => {
        const nameIdx = i % productNames.length;
        const imgIdx = i % images.length;
        const catIdx = i % categories.length;

        return {
            id: (i + 1).toString(),
            name: `${productNames[nameIdx]} Variant ${Math.floor(i / productNames.length) + 1}`,
            description: `Kualitas terbaik dari ${productNames[nameIdx]} untuk kebutuhan proyek Anda. Tahan lama dan terjamin kualitasnya.`,
            price: 15000 + (Math.random() * 500000),
            stock: Math.floor(Math.random() * 100) + 1,
            category: categories[catIdx],
            images: [images[imgIdx]],
        };
    });
};

export const DUMMY_PRODUCTS = generateProducts();
