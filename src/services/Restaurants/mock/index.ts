import antwerp from "./antwerp.json";
import chicago from "./chicago.json";
import san_francisco from "./san_francisco.json";
import toronto from "./toronto.json";

type Restaurant = {
  name: string;
  vicinity: string;
  rating?: number;
  userRatingsTotal?: number;
  openingHours?: {
    openNow: boolean;
  };
};

type RestaurantsResponse = {
  results: Restaurant[];
  status: string;
};
type LocationKey =
  | "37.7749295,-122.4194155"
  | "51.219448,4.402464"
  | "43.653225,-79.383186"
  | "41.878113,-87.629799";

export const mocks: Record<LocationKey, RestaurantsResponse> = {
  "51.219448,4.402464": antwerp,
  "43.653225,-79.383186": toronto,
  "41.878113,-87.629799": chicago,
  "37.7749295,-122.4194155": san_francisco,
};

export const mockImages = [
  "https://media.istockphoto.com/id/1457433817/cs/fotografie/skupina-zdrav%C3%BDch-potravin-pro-flexitari%C3%A1nskou-stravu.jpg?s=612x612&w=0&k=20&c=JwN9ZVtPNaoIdQcVeH4-U0T3UZNuQJtHffSHNJTKWqk=",
  "https://pub-aaa82e9851064d22b954c3ebbafc9ae6.r2.dev/legacy/thumbnails/pizza-close-up-TeFcb0afSLRk_8XxoEgvH.webp",
  "https://pub-aaa82e9851064d22b954c3ebbafc9ae6.r2.dev/legacy/thumbnails/pizza-salami-DGmC7UGytWmaeO5xx0fbK.webp",
  "https://media.istockphoto.com/id/2194028854/photo/hand-spreading-tomato-sauce-on-pizza-dough-with-a-ladle-preparing-homemade-italian-pizza-on-a.jpg?s=1024x1024&w=is&k=20&c=6uNy31m-xPoGqJLcejOzrUbEBy_wk7PuvH1lmkGFxFQ=",
  "https://media.istockphoto.com/id/2169012093/photo/whats-on-your-pizza.jpg?s=1024x1024&w=is&k=20&c=ivIPWOLjI0CPuoRJ3P-tHb5LLCT1dQHCdYyqcezjYjM=",
  "https://pub-aaa82e9851064d22b954c3ebbafc9ae6.r2.dev/legacy/thumbnails/pizza-with-pineapple-and-thin-crust-VvglKzvbJ0IiJ1mFMWBG5.webp",
  "https://pub-aaa82e9851064d22b954c3ebbafc9ae6.r2.dev/legacy/thumbnails/pizza-fresh-out-of-oven-close-up-8TlGzKDUFdFzfAWhd9qVt.webp",
];
