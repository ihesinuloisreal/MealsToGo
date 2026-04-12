import { mockImages, mocks as rawMocks } from "./mock";

// type location = Record<'51.219448,4.402464' | '43.653225,-79.383186' | '41.878113,-87.629799' | '37.7749295,-122.4194155', string>;

type RestaurantsResponse = {
  results: any[];
  status: string;
};

const mocks: Record<string, RestaurantsResponse> = rawMocks;

export const RestaurantServices = async (
  location: string = "43.653225,-79.383186",
): Promise<RestaurantsResponse> => {
  const mock = await mocks[location];

  if (!mock) {
    throw new Error("Mock not found");
  }
  // console.log("SERVICE DATA:", mock);
  return mock;
};
export const restaurantsTransformed = ({
  results = [],
  status,
}: RestaurantsResponse): RestaurantsResponse => {
  const mappedResult = results.map((restaurant) => {
    restaurant.photos = restaurant.photos
      ? restaurant.photos.map(() => {
          return mockImages[
            Math.floor(Math.random() * (mockImages.length - 1))
          ];
        })
      : [];

    return {
      ...restaurant,
      isOpenNow: restaurant.opening_hours && restaurant.opening_hours.open_now,
      isClosedTemporary: restaurant.business_status === "CLOSED_TEMPORARILY",
    };
  });

  return {
    results: mappedResult,
    status,
  };
};
// RestaurantServices()
//   .then(restaurantsTransformed)
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((err: Error) => {
//     console.error(err.message);
//   });
