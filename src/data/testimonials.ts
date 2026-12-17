export interface Testimonial {
  name: string;
  status: string;
  response: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Colton Smith",
    status: "Verified Buyer",
    response:
      "We needed the same printed design as the one we had ordered a week prior. Not only did they find the original order, but we also received it in time. Excellent!",
    avatar: "image-colton.jpg",
  },
  {
    name: "Irene Roberts",
    status: "Verified Buyer",
    response:
      "Customer service is always excellent and very quick turn around. Completely delighted with the simplicity of the purchase and the speed of delivery.",
    avatar: "image-irene.jpg",
  },
  {
    name: "Anne Wallace",
    status: "Verified Buyer",
    response:
      "Put an order with this company and can only praise them for the very high standard. Will definitely use them again and recommend them to everyone!",
    avatar: "image-anne.jpg",
  },
];

export default testimonials;
