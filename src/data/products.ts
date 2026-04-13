export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: "kitchen" | "bar" | "cafe";
  spiritBase?: string;
  flavorProfile?: string;
}

export const products: Product[] = [
  // COZINA
  {
    id: "wagyu-sliders",
    name: "Signature Wagyu Sliders",
    description: "Carne añejada, alioli de trufa, chalotas caramelizadas, brioche artesanal.",
    price: "S/ 48.00",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbJJZYwNiSClIbig2psEnPX-Mdo5zKxDM6gr3F7yIqILH53pI8HkJjGqaaQJwHPYepFv7xcr_ZlReJe9dwct1RVSfeRxx7VA3sXbGlJ5wdXNMiUFSEkEyY3b7CMmUXRwA-SU5-CpJpW76lh2xqzWI1-vUtqCaL72Z7asOnNwWToiiiEOaRbD_t5HjlZapKUUw2f05U3kUBJzRCbUV01JH8Db86RO2hXjLsftEL-DcMf2gMC5n9qTXtBnvOb9VZDIL4S5i5yqpbspLx",
    category: "kitchen"
  },
  {
    id: "calamari-crujiente",
    name: "Calamari Crujiente",
    description: "Calamar Humboldt frito, ralladura de limón, alioli de tinta de calamar.",
    price: "S/ 32.00",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfQlZjJx754kd3X0vYU8L9mbKauteFDnYDK-qYnEHdwTAzdpMVGRD6ZUHOzYxMETKfhnkWnNFoxB04DMndtkTfu8H0JMbd6q5wuVL29afW8KVXZC1t_aNa56N3JDOWa-UPbzsxaWVlyoy5ZTmc8ZNUXFNXMLI-XFmNW7OSorocxDYETFsloHV7q40k36toWXqKAE8ltAwPkKhMEVJr32OmNdAmvt7IFKO3xuyLkAHg8BQW1R9ibdV9a0Ja08BBbes24_jGZt5dsUCC",
    category: "kitchen"
  },
  {
    id: "pulpo-fuego",
    name: "Tentáculos de Pulpo al Fuego",
    description: "Espuma de papa al azafrán, aceite de pimentón ahumado.",
    price: "S/ 54.00",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuQmH6FjMmwLQIH_N1iSfVqCh9rgUHbFs_3Nhfazulcmyl6yeHCMbdU6Oa3TCdf5fJP4WWoWAsNLPZ9aB4YkJNtZh9HNBzSaxCOsIL2srqZCF3PNDCD3OwfFcr_LbB8hnwyrR4CtvVCRJSJ8qyiY8OATZVlnhe-tC6rrKta4XiiMcjW7tmjzMjytK8vW4EF2fHRhdhcnAfiePkkvIXDyDyleikZrYUUCGZYwIeM31F-ZQHM0qnR_M2LLR-kUqgxUrK_djoRTQD62e4",
    category: "kitchen"
  },
  {
    id: "ribeye",
    name: "Sunset Ribeye",
    description: "Añejado por 35 días, servido con mantequilla de tuétano y sal de mar ahumada.",
    price: "S/ 95.00",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBAIiKdT7SYdiYPwO90-eL2k0sPpnMIspEgYCnjxhkhgu-tjX4DHZAlHuY0Gjc_yRzP3KiJccSXtAaoprfGrlwQDImUbN8LOb2wLBnpGYt7z70_R3pwc-LpqEoH0rMPy2M4N1Wnz6lilGGHIJY0F8NfklZsUCYKtaM145-1uPG_115ES5URGjqDkS7ROWC8PvvJ9RzQSqDIkwNlstPL9wymPHZNZEAotSy68xirS7a0gIKp0S3IaLBvf8oDBDVXVyhtUA0sjKHYsDyg",
    category: "kitchen"
  },
  
  // BAR
  {
    id: "midnight-rye",
    name: "The Midnight Rye",
    description: "Roble carbonizado, reducción de arce y bourbon de lote pequeño de 12 años.",
    price: "S/ 42.00",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCPjlOTiD26wEr8BzjtUNM3xjwCJMfbJnjjKSQnXACUheJwnqv2J2rhHLY7mbVbAKZejLGYIe11bCFcq67Uo5u_jyhhfUjlKgGm5vM6ysOi3vxB-g4J8LrU5SOQOtH_UNTfu2ybToyn5glM4WOGhhlVOQvalAULw06F7u12TbSOUaki6ltEiTmO7XkjJoIANoJ0qpbG8-z6-iskGPIW_h-aN5FCK0XuioGj4uRtYR5Df4VF9PCAsq0KyetaSHszoCnN5SmjQvde4Pm5",
    category: "bar",
    spiritBase: "Bourbon de Centeno",
    flavorProfile: "Ahumado y Robusto"
  },
  {
    id: "botanista",
    name: "Reserva Botanista",
    description: "Infuisión de pepino, vermut seco, bruma de saúco.",
    price: "S/ 38.00",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOCxXYf-roj5G6XIUiqdm3HuHbve4LsnlmqM1SDL9AOVeFKIRKxlpsE1IunyBWd7UMELPYKevItVnBNggslOcBUGGIJ2WjkES2NO7DGvojK744Yhb2sHBD_Lp8XoT0J9mrrstCD3QHNeqmbsVb2AP0TW5GxAaPfduMAlPVVG4EX0gcMN07L7dKAibcDs46anw-u-98qcweoSNND72M2gyE4RMmXsztVIvwd3678SfA3XyOzLcIAUOS0ZX0zcThnpML5vPO83DglPV7",
    category: "bar",
    spiritBase: "Ginebra Premium",
    flavorProfile: "Fresco y Floral"
  },
  {
    id: "midnight-gold",
    name: "Midnight Gold",
    description: "Una mezcla cinemática de bourbon de roble carbonizado, reducción de cereza negra prensada a mano y un toque de humo líquido. Terminado con láminas de oro de 24k.",
    price: "S/ 89.00",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgStS4B2-hohIitIA7tQZSDBmq2em-1XrGS3uBUmz5FfZZaBwe594reCCPglUwvZGkcGxCCZ4jLJ4M_SKb0kmGRq0BLur2ULs2Qg99NiwLhQPW5oJOPRoFOPwVPBV9yOIfQOjV-Awni3yAkHlucBAQfXhhzGjxyeC9fCkCgoTsPpEHsj6OpQ8aPBRpO6g1fNH3RzIJT5j72iqRvMeFKYEuxucJEIQwMxeo4fN09AI-hH1cjiGC-2yaDmEqjMaJDzb-BmxVS7-31N3S",
    category: "bar",
    spiritBase: "Reserve Bourbon",
    flavorProfile: "Ahumado y Dulce"
  },

  // CAFE
  {
    id: "espresso-medianoche",
    name: "Espresso de Medianoche",
    description: "Arábica de origen único, crema aterciopelada, ralladura de naranja.",
    price: "S/ 12.00",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBogKy7H8TKggn9u010VJgbuHQ2sJqxmwyMCuAXNEkLNOVMZXvFZ-TrRwyzisIve5sexCc4fSlEKiN08T4BGTRJcKGK4CqQBdlyYrPbMhZ7-TE7VU9Z5W1fwCeZkRqHv3ZgZZZeDRcHLpEFx2FfddPOGzXynMHmYij7-i22tiZCWMewuJY2oNTWiujz8vIPlWag5MLXk6QD8Toy3LbBEHgtiBzY1RISVY4pg0FatyB70hqWZyMvAjw9IgLt3LAeubHKVGIkebbNXFOR",
    category: "cafe"
  },
  {
    id: "pain-au-choc",
    name: "Pain au Choc Dorado",
    description: "Masa fermentada por 24 horas, cacao oscuro al 70%.",
    price: "S/ 18.00",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBa9huJ90fKQBUSAAMgeXwnhU_1efwA-6oZHgBRbhROU63vkzr7f-OsfoeepRfZ5DsHol563kCpShahU3I9HzOY25y06Z-ouWPyNh1Z9BaKf8JLcR0MbZvn2PyhQWKZ9-HyOyQLyIKR8kyNRLvvA_VrkqccR1nwA3j6S_crp7QVAN00pAjP1plLft30co53KDSKwQs1t6oaYlZ3683taT8P4RuTDQ0QdxB0opOuM_7IfAcJQTTNJPIoorftRlSG9sBQkZFbG-cs_ac",
    category: "cafe"
  }
];
