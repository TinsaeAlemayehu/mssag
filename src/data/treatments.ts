export interface Treatment {
  id: number;
  name: string;
  description: string;
  icon: string;
}

export const treatments: Treatment[] = [
  {
    id: 1,
    name: "Sirodhara",
    description: "A continuous stream of warm medicated oil poured gently over the forehead. Highly effective for stress, insomnia, and mental fatigue.",
    icon: "Droplets",
  },
  {
    id: 2,
    name: "Pizhichil",
    description: "The 'Royal Treatment' where warm medicated oil is squeezed over the body. Excellent for arthritis, neurological disorders, and rejuvenation.",
    icon: "Waves",
  },
  {
    id: 3,
    name: "Njavara Kizhi",
    description: "Massage with boluses of medicated rice cooked in milk and herbal decoction. Strengthens muscles and improves skin texture.",
    icon: "CircleDot",
  },
  {
    id: 4,
    name: "Elakizhi",
    description: "Massage using poultices filled with herbal leaves and powders dipped in warm oil. Reduces inflammation and relieves chronic pain.",
    icon: "Leaf",
  },
  {
    id: 5,
    name: "Abhyanga",
    description: "Traditional full-body massage with warm herbal oils. Improves circulation, boosts immunity, and promotes deep relaxation.",
    icon: "Hand",
  },
  {
    id: 6,
    name: "Kativasthi",
    description: "A pool of warm medicated oil is held over the lower back using a dough dam. Specifically for lower back pain and spinal issues.",
    icon: "Shield",
  },
];
