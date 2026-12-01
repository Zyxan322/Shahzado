/** Keep the site's names, navigation, copy, and image choices together here. */

import giftsImage from "@/assets/birthday/gifts.jpg";
import teddyImage from "@/assets/birthday/teddy.jpg";
import rosesImage from "@/assets/birthday/roses.jpg";
import letterImage from "@/assets/birthday/letter.jpg";

export const images = {
  gifts: giftsImage,
  teddy: teddyImage,
  roses: rosesImage,
  letter: letterImage,
};

export const couple = {
  beloved: "Shahzado",
  monogram: "S ♡",
};

export const nav = [
  { label: "Home", href: "#top" },
  { label: "Our Love", href: "#our-love" },
  { label: "A Letter", href: "#letter" },
  { label: "Little Moments", href: "#moments" },
  { label: "Always", href: "#always" },
];

export const hero = {
  kicker: "A little something from my heart",
  title: "For Shahzado",
  message: "You make the ordinary feel beautiful, and every quiet moment feel like home.",
  signature: "Always, with love ♡",
  cta: "Read my heart",
  image: images.roses,
  imageAlt: "A quiet arrangement of white flowers, kept close as a symbol of love",
};

export const loveNotes = {
  kicker: "The little things I adore",
  heading: "You are my favorite feeling",
  subheading: "Nothing grand. Just all the small ways you make my world softer.",
  items: [
    {
      icon: "sun",
      title: "Your warmth",
      text: "You have a way of making even the longest day feel lighter.",
    },
    {
      icon: "camera",
      title: "Our laughter",
      text: "The little moments with you are the ones I want to keep close.",
    },
    {
      icon: "heart",
      title: "Your kindness",
      text: "The care you give so freely says everything about your heart.",
    },
    {
      icon: "star",
      title: "Simply you",
      text: "I would choose your company in every quiet moment, every time.",
    },
  ],
};

export const letter = {
  kicker: "Just for you",
  heading: "A little letter from my heart",
  image: images.letter,
  imageAlt: "A handwritten love note sealed with a simple heart",
  salutation: "My dearest Shahzado,",
  paragraphs: [
    "There is something about you that makes life feel a little gentler. Even the simplest moments become precious when I get to share them with you.",
    "I love your laughter, your softness, and all the little things that make you exactly who you are. You make my heart feel understood, safe, and full.",
    "No fancy words could hold all of it, so let this be the simplest truth: I am grateful for you, and I love you more than I know how to say.",
  ],
  signature: "All my love ♡",
};

export const moments = {
  kicker: "Kept close",
  heading: "Little Moments",
  subheading: "A few lovely things that remind me how lucky I am to love you.",
  items: [
    { src: images.roses, caption: "A softer kind of love", note: "Gentle, quiet, and always growing." },
    { src: images.teddy, caption: "Your comfort", note: "A little reminder that you are always held close." },
    { src: images.letter, caption: "Words I keep", note: "Every thought finds its way back to you." },
    { src: images.gifts, caption: "Little surprises", note: "Because seeing you smile is its own kind of magic." },
  ],
};

export const finale = {
  kicker: "And always",
  heading: "My heart is yours",
  message: [
    "Wherever life takes us, I hope we keep finding our way back to each other — in the laughter, the quiet, and all the little things in between.",
    "You are loved, Shahzado. More gently, more deeply, and more completely than these words can hold.",
  ],
  closing: "If I have you, I have my favorite place in the world. ♡",
};

export const footer = {
  line1: "Made with love for Shahzado ♡",
  line2: "Always, with love",
};